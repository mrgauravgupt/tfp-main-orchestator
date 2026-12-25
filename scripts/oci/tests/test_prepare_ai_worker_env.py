"""Credential-free checks for actual OCI worker configuration selection."""

import importlib.util
from pathlib import Path
import unittest
import tempfile
import os

script = Path(__file__).resolve().parents[1] / "prepare-ai-worker-env.py"
spec = importlib.util.spec_from_file_location("worker_env", script)
worker_env = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_env)


class DatabaseBindings(unittest.TestCase):
    def test_preparation_and_shell_loader_share_literal_env_semantics(self):
        import json
        import subprocess
        root = Path(__file__).resolve().parents[3]
        with tempfile.TemporaryDirectory(prefix="tfp-env-literals-") as directory:
            env_file = Path(directory) / "synthetic.env"
            env_file.write_text("export A = 'apostrophe $variable `literal` $(literal) \\\\ tail'\n"
                                'B="${placeholder}"\nC=\nD=  padded value  \ninvalid-key=ignored\n')
            expected = {"A": "apostrophe $variable `literal` $(literal) \\\\ tail",
                        "B": "${placeholder}", "C": "", "D": "padded value"}
            self.assertEqual(worker_env.read_env(env_file), expected)
            child = subprocess.run(["bash", "-c", 'source "$1/scripts/deploy/load-service-env.sh"; '
                                    'source_env_file_if_present "$2"; python3 -c '
                                    "'import os,json; print(json.dumps({k:os.environ[k] for k in [\"A\",\"B\",\"C\",\"D\"]}))'",
                                    "fixture", str(root), str(env_file)], capture_output=True, text=True, check=True)
            self.assertEqual(json.loads(child.stdout), expected)

    def test_selected_image_provider_matches_its_registered_preprocessing(self):
        for provider, size in [("openrouter", "600"), ("moderation_v2", "1024")]:
            values = {"TFP_AI_IMAGE_PROVIDER": provider, "TFP_AI_IMAGE_MAX_SIDE": size}
            self.assertEqual(worker_env.check_image_provider(values), provider)
            with self.assertRaises(ValueError):
                worker_env.check_image_provider({**values, "TFP_AI_IMAGE_MAX_SIDE": "123"})
        for provider in ["", "noop", "inhouse", "unknown"]:
            with self.assertRaises(ValueError):
                worker_env.check_image_provider({"TFP_AI_IMAGE_PROVIDER": provider, "TFP_AI_IMAGE_MAX_SIDE": "600"})


    def test_worker_inherits_application_endpoint_database_and_tls_but_keeps_role(self):
        app = {"DATABASE_URL": "postgresql://app:app-secret@db.internal:6432/uat_data?sslmode=require&schema=public"}
        actual = worker_env.worker_database_bindings(app, {"TFP_AI_DATABASE_URL": "postgres://tfp_ai_worker:pass%2540@old/other"})
        self.assertIn("tfp_ai_worker:pass%2540@db.internal:6432/uat_data?sslmode=require&schema=public", actual["TFP_AI_DATABASE_URL"])
        self.assertEqual(actual["TFP_EXPECTED_DATABASE_URL"], "postgresql://db.internal:6432/uat_data?schema=public")
        worker_env.check_worker_database(app, actual)
        self.assertNotIn("app-secret", str(actual))

    def test_deployment_check_rejects_old_environment_role_or_database(self):
        app = {"DATABASE_URL": "postgres://db.internal:5432/uat_data"}
        good = worker_env.worker_database_bindings(app, {})
        for updates in ({"TFP_ENV_TARGET": "production"}, {"TFP_AI_DATABASE_URL": "postgres://tfp_ai_worker@other/uat_data"},
                        {"TFP_AI_DATABASE_URL": "postgres://tfp_ai_worker@db.internal/prod_data"},
                        {"TFP_EXPECTED_DATABASE_URL": ""}, {"TFP_AI_DATABASE_URL": "postgres://app@db.internal/uat_data"}):
            with self.subTest(updates=list(updates)), self.assertRaises(ValueError):
                worker_env.check_worker_database(app, {**good, **updates})

    def test_real_service_loader_reuses_app_resolver_and_ignores_inherited_local_db(self):
        root = Path(__file__).resolve().parents[3]
        with tempfile.TemporaryDirectory(prefix="tfp-service-env-contract-") as directory:
            fixture = Path(directory)
            (fixture / "tfpphotographers").mkdir()
            (fixture / "scripts").symlink_to(root / "scripts", target_is_directory=True)
            scripts = fixture / "tfpphotographers/scripts"
            (scripts / "env").mkdir(parents=True)
            for name in ("resolve-env.mjs", "env-resolver.mjs", "env-file.mjs", "database-target.mjs", "parse-env-file.mjs", "load-deployment-target.sh", "deployment-target.mjs"):
                (scripts / "env" / name).write_text((root / "tfpphotographers/scripts/env" / name).read_text())
            (scripts / "run-node20.sh").write_text(f'#!/bin/bash\nexec bash "{root}/tfpphotographers/scripts/run-node20.sh" "$@"\n')
            (fixture / ".env.deploy.uat.local").write_text("DEPLOY_HOST=uat.example.test\nDEPLOY_USER=operator\n")
            (fixture / "tfpphotographers/.env.uat").write_text("DATABASE_URL=postgres://app:fixture@uat-db.internal:6432/uat_data\n")
            previous = {key: os.environ.get(key) for key in ("DATABASE_URL", "TFP_DATABASE_URL", "TFP_ENV_FILE", "DEPLOY_DATABASE_HOST_OVERRIDE")}
            try:
                for key in previous:
                    os.environ.pop(key, None)
                os.environ["DATABASE_URL"] = "postgres://local/wrong_local"
                os.environ["TFP_DATABASE_URL"] = "postgres://local/wrong_local"
                actual = worker_env.load_app_values(fixture)
                self.assertEqual(actual["TFP_ENV_TARGET"], "uat")
                self.assertEqual(actual["TFP_DATABASE_URL"], actual["DATABASE_URL"])
                self.assertEqual(actual["TFP_EXPECTED_DATABASE_URL"], "postgresql://uat-db.internal:6432/uat_data?schema=public")
                os.environ["DEPLOY_DATABASE_HOST_OVERRIDE"] = "127.0.0.1"
                actual = worker_env.load_app_values(fixture)
                self.assertEqual(actual["TFP_EXPECTED_DATABASE_URL"], "postgresql://127.0.0.1:5432/uat_data?schema=public")
                (fixture / ".env.deploy.uat.local").write_text("DATABASE_URL=postgres://prod-host/production_data\nTFP_DATABASE_URL=postgres://prod-host/production_data\n")
                with self.assertRaisesRegex(ValueError, "canonical UAT application environment"):
                    worker_env.load_app_values(fixture)
                (fixture / ".env.deploy.uat.local").write_text("DEPLOY_HOST=uat.example.test\nDEPLOY_USER=operator\n")
                explicit = fixture / "operator.env"
                explicit.write_text("TFP_ENV_TARGET=production\nDATABASE_URL=postgres://host/app\n")
                os.environ["TFP_ENV_FILE"] = str(explicit)
                with self.assertRaisesRegex(ValueError, "canonical UAT application environment"):
                    worker_env.load_app_values(fixture)
                explicit.write_text("TFP_ENV_TARGET=uat\nDATABASE_URL=postgres://host/app\nTFP_DATABASE_URL=postgres://host/app\n")
                self.assertEqual(worker_env.load_app_values(fixture)["TFP_ENV_TARGET"], "uat")
            finally:
                for key, value in previous.items():
                    if value is None:
                        os.environ.pop(key, None)
                    else:
                        os.environ[key] = value


class PrivateStorageBindings(unittest.TestCase):
    def legacy(self):
        return {"B2_ENDPOINT": "https://legacy.invalid", "B2_REGION": "legacy-region",
                "B2_PRIVATE_BUCKET_NAME": "private-fixture", "B2_PRIVATE_ACCESS_KEY_ID": "private-key",
                "B2_PRIVATE_SECRET_ACCESS_KEY": "synthetic-private-secret"}

    def test_canonical_private_role_wins_over_legacy_and_public(self):
        values = {**self.legacy(), "STORAGE_PRIVATE_ENDPOINT": "https://private.invalid",
                  "STORAGE_PRIVATE_REGION": "private-region", "STORAGE_PRIVATE_BUCKET_NAME": "canonical-private",
                  "STORAGE_PRIVATE_ACCESS_KEY_ID": "canonical-key", "STORAGE_PRIVATE_SECRET_ACCESS_KEY": "canonical-secret",
                  "STORAGE_PUBLIC_ENDPOINT": "https://public.invalid", "STORAGE_PUBLIC_ACCESS_KEY_ID": "public-key"}
        actual = worker_env.resolve_private_storage(values)
        self.assertEqual(actual, {"TFP_AI_STORAGE_ENDPOINT": "https://private.invalid",
                                 "TFP_AI_STORAGE_REGION": "private-region", "TFP_AI_STORAGE_BUCKET": "canonical-private",
                                 "TFP_AI_STORAGE_ACCESS_KEY_ID": "canonical-key",
                                 "TFP_AI_STORAGE_SECRET_ACCESS_KEY": "canonical-secret"})

    def test_legacy_scoped_role_remains_compatible(self):
        actual = worker_env.resolve_private_storage(self.legacy())
        self.assertEqual(actual["TFP_AI_STORAGE_BUCKET"], "private-fixture")
        self.assertEqual(actual["TFP_AI_STORAGE_REGION"], "legacy-region")

    def test_generic_and_public_credentials_cannot_fill_private_role(self):
        for missing in ["B2_PRIVATE_BUCKET_NAME", "B2_PRIVATE_ACCESS_KEY_ID", "B2_PRIVATE_SECRET_ACCESS_KEY"]:
            with self.subTest(binding=missing):
                values = self.legacy()
                del values[missing]
                values.update({"B2_BUCKET_NAME": "admin-bucket", "B2_ACCESS_KEY_ID": "admin-key",
                               "B2_SECRET_ACCESS_KEY": "do-not-leak-this-value", "STORAGE_PUBLIC_SECRET_ACCESS_KEY": "public-secret"})
                with self.assertRaises(ValueError) as caught:
                    worker_env.resolve_private_storage(values)
                self.assertIn(missing, str(caught.exception))
                self.assertNotIn("do-not-leak-this-value", str(caught.exception))

    def test_blank_canonical_values_use_configured_legacy_role(self):
        actual = worker_env.resolve_private_storage({**self.legacy(), "STORAGE_PRIVATE_ACCESS_KEY_ID": "   "})
        self.assertEqual(actual["TFP_AI_STORAGE_ACCESS_KEY_ID"], "private-key")

    def test_cutover_check_rejects_each_stale_worker_binding_without_secrets(self):
        values = {**self.legacy(), "STORAGE_PRIVATE_ENDPOINT": "https://account.r2.cloudflarestorage.com",
                  "STORAGE_PRIVATE_REGION": "auto"}
        expected = worker_env.resolve_private_storage(values)
        worker_env.check_worker_storage(values, expected)
        for name in expected:
            with self.subTest(binding=name), self.assertRaisesRegex(ValueError, name) as caught:
                worker_env.check_worker_storage(values, {**expected, name: "stale-private-secret"})
            self.assertNotIn("stale-private-secret", str(caught.exception))
            self.assertNotIn("synthetic-private-secret", str(caught.exception))


if __name__ == "__main__":
    unittest.main()
