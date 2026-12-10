#!/usr/bin/env python3
"""Populate ignored V2 worker secrets from the canonical app UAT environment."""

from __future__ import annotations

import argparse
import importlib.util
import json
import secrets
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parents[2]
_contract_spec = importlib.util.spec_from_file_location(
    "database_target", ROOT / "tfp-ai-interface/src/tfp_ai_interface/database_target.py"
)
_contract = importlib.util.module_from_spec(_contract_spec)
_contract_spec.loader.exec_module(_contract)

SHARED_AI_KEY_NAMES = (
    "TFP_AI_INTERNAL_API_KEY",
    "MODERATION_REMOTE_AUTH_TOKEN",
    "TRANSLATION_REMOTE_AUTH_TOKEN",
    # Compatibility only for existing ignored UAT overlays.
    "AIP_INTERNAL_API_KEY",
    "AIP__SECURITY__INTERNAL_API_KEY",
)


def read_env(*paths: Path) -> dict[str, str]:
    values: dict[str, str] = {}
    for path in paths:
        for raw_line in path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            value = value.strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
                value = value[1:-1]
            values[key.strip()] = value
    return values


def update_env(path: Path, updates: dict[str, str]) -> None:
    lines = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    seen: set[str] = set()
    output: list[str] = []
    for line in lines:
        if "=" not in line or line.lstrip().startswith("#"):
            output.append(line)
            continue
        key = line.split("=", 1)[0].strip()
        if key in updates:
            output.append(f"{key}={updates[key]}")
            seen.add(key)
        else:
            output.append(line)
    if output and output[-1]:
        output.append("")
    output.extend(f"{key}={value}" for key, value in updates.items() if key not in seen)
    path.write_text("\n".join(output).rstrip() + "\n", encoding="utf-8")
    path.chmod(0o600)


def resolve_shared_ai_key(values: dict[str, str]) -> str:
    configured = {
        name: values[name]
        for name in SHARED_AI_KEY_NAMES
        if values.get(name)
    }
    if not configured:
        raise ValueError(
            f"Missing required app UAT secret: {' or '.join(SHARED_AI_KEY_NAMES[:3])}"
        )
    if len(set(configured.values())) != 1:
        raise ValueError("Configured app and AI internal authentication secrets must match")
    return next(iter(configured.values()))


def resolve_private_storage(values: dict[str, str]) -> dict[str, str]:
    """Use the app's private storage role; never borrow public/admin keys."""
    def required(*names: str) -> str:
        value = next((values.get(name, "").strip() for name in names
                      if values.get(name, "").strip()), "")
        if not value:
            raise ValueError(f"Missing required app UAT binding: {' or '.join(names)}")
        return value

    return {
        "TFP_AI_STORAGE_ENDPOINT": required("STORAGE_PRIVATE_ENDPOINT", "B2_ENDPOINT", "BACKBLAZE_ENDPOINT"),
        "TFP_AI_STORAGE_REGION": next((values.get(name, "").strip()
                                       for name in ("STORAGE_PRIVATE_REGION", "B2_REGION", "BACKBLAZE_REGION")
                                       if values.get(name, "").strip()), "us-east-005"),
        "TFP_AI_STORAGE_BUCKET": required("STORAGE_PRIVATE_BUCKET_NAME", "B2_PRIVATE_BUCKET_NAME"),
        "TFP_AI_STORAGE_ACCESS_KEY_ID": required("STORAGE_PRIVATE_ACCESS_KEY_ID", "B2_PRIVATE_ACCESS_KEY_ID"),
        "TFP_AI_STORAGE_SECRET_ACCESS_KEY": required("STORAGE_PRIVATE_SECRET_ACCESS_KEY", "B2_PRIVATE_SECRET_ACCESS_KEY"),
    }


def load_app_values(root: Path) -> dict[str, str]:
    result = subprocess.run([
        "bash", "-c", 'source "$1/scripts/deploy/load-service-env.sh"; '
        'load_service_deploy_env "$1" uat || exit 1; '
        "python3 -c 'import json, os; print(json.dumps(dict(os.environ)))'",
        "worker-env", str(root),
    ], capture_output=True, text=True, check=False)
    if result.returncode:
        raise ValueError("Could not resolve the canonical UAT application environment")
    return json.loads(result.stdout)


def check_worker_storage(app_values: dict[str, str], current: dict[str, str]) -> None:
    """A provider cutover must reach the AI reader as well as the application."""
    for name, expected in resolve_private_storage(app_values).items():
        if current.get(name, "").strip() != expected:
            # Report names only; endpoint credentials and access keys stay private.
            raise ValueError(f"AI worker private storage binding differs: {name}")


def worker_database_bindings(app_values: dict[str, str], current: dict[str, str]) -> dict[str, str]:
    app_url = app_values.get("DATABASE_URL", "")
    _contract.database_target(app_url)
    parsed = urlsplit(app_url)
    existing_worker_url = urlsplit(current.get("TFP_AI_DATABASE_URL", ""))
    password = unquote(existing_worker_url.password or "") or secrets.token_urlsafe(36)
    host = f"[{parsed.hostname}]" if ":" in parsed.hostname else parsed.hostname
    worker_netloc = f"tfp_ai_worker:{quote(password, safe='')}@{host}:{parsed.port or 5432}"
    worker_url = urlunsplit(("postgresql", worker_netloc, parsed.path, parsed.query, ""))
    return {
        "TFP_AI_DATABASE_URL": worker_url,
        "TFP_EXPECTED_DATABASE_URL": _contract.database_target_url(app_url),
        "TFP_ENV_TARGET": "uat",
    }


def check_worker_database(app_values: dict[str, str], current: dict[str, str]) -> None:
    if current.get("TFP_ENV_TARGET") != "uat":
        raise ValueError("The AI worker environment must explicitly target UAT")
    _contract.assert_same_database(current.get("TFP_AI_DATABASE_URL", ""), app_values.get("DATABASE_URL", ""))
    _contract.assert_same_database(current.get("TFP_EXPECTED_DATABASE_URL", ""), app_values.get("DATABASE_URL", ""))
    if urlsplit(current["TFP_AI_DATABASE_URL"]).username != "tfp_ai_worker":
        raise ValueError("The AI worker must retain its dedicated database role")


def check_image_provider(values: dict[str, str]) -> str:
    spec = importlib.util.spec_from_file_location(
        "provider_ids", ROOT / "tfp-ai-interface/src/tfp_ai_interface/provider_ids.py"
    )
    providers = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(providers)
    provider = providers.parse_image_provider(values.get("TFP_AI_IMAGE_PROVIDER", ""))
    if provider not in {"openrouter", "moderation_v2"}:
        raise ValueError("UAT requires an explicitly selected OpenRouter or moderation_v2 provider")
    if values.get("TFP_AI_IMAGE_MAX_SIDE") != str(providers.IMAGE_DEFAULT_MAX_SIDE[provider]):
        raise ValueError("UAT image preprocessing must match the selected provider contract")
    return provider


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Read-only canonical application/worker DB comparison")
    parser.add_argument("--env-file", type=Path)
    parser.add_argument("--check-image-provider", action="store_true", help="Validate and print only the selected UAT image provider")
    args = parser.parse_args()
    target = args.env_file or ROOT / "tfp-ai-interface/.env.uat.local"
    current = read_env(target) if target.exists() else {}
    if args.check_image_provider:
        print(check_image_provider(current))
        return
    app_values = load_app_values(ROOT)
    if args.check:
        check_worker_database(app_values, current)
        check_worker_storage(app_values, current)
        print("AI worker database and private storage match the canonical UAT application environment")
        return

    update_env(target, {
        "TFP_AI_ENVIRONMENT": "production",
        "TFP_AI_REQUIRE_INTERNAL_API_KEY": "true",
        "TFP_AI_INTERNAL_API_KEY": resolve_shared_ai_key(app_values),
        "TFP_AI_WORKER_ENABLED": "true",
        **worker_database_bindings(app_values, current),
        **resolve_private_storage(app_values),
        "TFP_AI_WORKER_POLL_SECONDS": "2",
        "TFP_AI_WORKER_BATCH_SIZE": "4",
        "TFP_AI_WORKER_MAX_CONCURRENCY": "2",
        "TFP_AI_WORKER_MAX_ATTEMPTS": "36",
        "TFP_AI_WORKER_STALE_SECONDS": "300",
        "TFP_AI_LOCAL_MODEL_CACHE_DIR": "/srv/tfp-ai-interface/shared/models",
        "TFP_AI_LOCAL_MODELS_PRELOAD": "true",
        "TFP_AI_TRANSLATION_CONVERTED_MODEL_DIR": (
            "/srv/tfp-ai-interface/shared/models/m2m100-418m-ct2"
        ),
        "TFP_AI_TRANSLATION_BEAM_SIZE": "4",
    })
    print(f"Prepared {target} without printing secrets")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError) as exc:
        print(f"Failed to prepare V2 worker environment: {exc}", file=sys.stderr)
        raise SystemExit(1) from exc
