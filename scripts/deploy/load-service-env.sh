#!/usr/bin/env bash

_SERVICE_LOADER_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
source "$_SERVICE_LOADER_ROOT/tfpphotographers/scripts/env/load-deployment-target.sh"

canonical_service_env() {
  case "${1:-}" in
    local|development|uat|production)
      printf '%s' "$1"
      ;;
    *)
      return 1
      ;;
  esac
}

rewrite_service_postgres_host() {
  local raw_url="${1:-}"
  local host_override="${2:-}"
  local port_override="${3:-5432}"
  [[ -n "$raw_url" && -n "$host_override" ]] || {
    printf '%s' "$raw_url"
    return 0
  }

  python3 - "$raw_url" "$host_override" "$port_override" <<'PY'
import sys
from urllib.parse import quote, unquote, urlsplit, urlunsplit

raw, host, port = sys.argv[1:4]
parsed = urlsplit(raw)
if not parsed.scheme or not parsed.path:
    raise SystemExit("Invalid PostgreSQL URL supplied to deploy host override")

username = unquote(parsed.username or "")
password = unquote(parsed.password or "")
auth = ""
if username:
    auth = quote(username, safe="")
    if password:
        auth += ":" + quote(password, safe="")
    auth += "@"

print(urlunsplit((parsed.scheme, f"{auth}{host}:{port}", parsed.path, parsed.query, parsed.fragment)))
PY
}

source_env_file_if_present() {
  local env_file="$1"
  [[ -f "$env_file" ]] || return 0

  local assignments
  assignments="$(bash "$_SERVICE_LOADER_ROOT/tfpphotographers/scripts/run-node20.sh" \
    "$_SERVICE_LOADER_ROOT/tfpphotographers/scripts/env/parse-env-file.mjs" --shell "$env_file")" || return 1
  eval "$assignments"
}

load_service_deploy_env() {
  local root_dir="$1"
  local deploy_env="$2"
  local default_tfp_env_file="$root_dir/tfpphotographers/.env.${deploy_env}.local"
  if [[ "$deploy_env" == "local" ]]; then
    default_tfp_env_file="$root_dir/tfpphotographers/.env.local"
  fi
  local tfp_env_file="${TFP_ENV_FILE:-$default_tfp_env_file}"

  if [[ -n "${TFP_ENV_FILE:-}" ]]; then
    [[ -f "$tfp_env_file" ]] || { echo 'The configured service environment file is missing.' >&2; return 1; }
    unset TFP_ENV_TARGET
    source_env_file_if_present "$tfp_env_file" || return 1
    if [[ "$deploy_env" == "uat" || "$deploy_env" == "production" ]]; then
      [[ "${TFP_ENV_TARGET:-}" == "$deploy_env" ]] || { echo 'An explicit service environment file must declare its matching TFP_ENV_TARGET.' >&2; return 1; }
    fi
  else
    # The same profile resolver used by the app owns DB/storage/target defaults.
    # Never inherit a developer shell's local DB into a UAT/production deployment.
    local assignments
    assignments="$(bash "$root_dir/tfpphotographers/scripts/run-node20.sh" \
      "$root_dir/tfpphotographers/scripts/env/resolve-env.mjs" \
      --target "$deploy_env" --shell --no-runtime-overrides)" || return 1
    eval "$assignments"
  fi
  local canonical_database="${DATABASE_URL:-}"
  source_env_file_if_present "$root_dir/.env.deploy.local" || return 1
  source_env_file_if_present "$root_dir/.env.deploy.${deploy_env}.local" || return 1

  if [[ -n "${DEPLOY_DATABASE_HOST_OVERRIDE:-}" ]]; then
    local database_port_override="${DEPLOY_DATABASE_PORT_OVERRIDE:-5432}"
    canonical_database="$(rewrite_service_postgres_host "$canonical_database" "$DEPLOY_DATABASE_HOST_OVERRIDE" "$database_port_override")"
    DATABASE_URL="$(rewrite_service_postgres_host "${DATABASE_URL:-}" "$DEPLOY_DATABASE_HOST_OVERRIDE" "$database_port_override")"
    DATABASE_DIRECT_URL="$(rewrite_service_postgres_host "${DATABASE_DIRECT_URL:-${DATABASE_URL:-}}" "$DEPLOY_DATABASE_HOST_OVERRIDE" "$database_port_override")"
    if [[ -n "${TFP_DATABASE_URL:-}" ]]; then
      TFP_DATABASE_URL="$(rewrite_service_postgres_host "$TFP_DATABASE_URL" "$DEPLOY_DATABASE_HOST_OVERRIDE" "$database_port_override")"
      export TFP_DATABASE_URL
    fi
    export DATABASE_URL DATABASE_DIRECT_URL
  fi

  local expected_database
  expected_database="$(TFP_SERVICE_CANONICAL_DATABASE_URL="$canonical_database" bash "$root_dir/tfpphotographers/scripts/run-node20.sh" --input-type=module - "$root_dir" <<'JS'
import { pathToFileURL } from 'node:url';
const { assertSameDatabase, databaseTargetUrl } = await import(pathToFileURL(`${process.argv[2]}/tfpphotographers/scripts/env/database-target.mjs`));
try {
  assertSameDatabase(process.env.DATABASE_URL, process.env.TFP_SERVICE_CANONICAL_DATABASE_URL);
  if (process.env.TFP_DATABASE_URL) assertSameDatabase(process.env.TFP_DATABASE_URL, process.env.DATABASE_URL);
  process.stdout.write(databaseTargetUrl(process.env.DATABASE_URL));
} catch {
  console.error('Service database binding does not match the application environment.');
  process.exit(1);
}
JS
  )" || return 1

  if [[ "$deploy_env" == "uat" || "$deploy_env" == "production" ]]; then
    load_deployment_target "$deploy_env" "$root_dir" || return 1
  fi

  export TFP_ENV_TARGET="$deploy_env"
  export TFP_DATABASE_URL="$DATABASE_URL"
  export TFP_EXPECTED_DATABASE_URL="$expected_database"
  export B2_REGION="${B2_REGION:-us-east-005}"
  export B2_PRIVATE_ACCESS_KEY_ID="${B2_PRIVATE_ACCESS_KEY_ID:-}"
  export B2_PRIVATE_SECRET_ACCESS_KEY="${B2_PRIVATE_SECRET_ACCESS_KEY:-}"
  export B2_PRIVATE_BUCKET_NAME="${B2_PRIVATE_BUCKET_NAME:-}"
  export B2_PUBLIC_ACCESS_KEY_ID="${B2_PUBLIC_ACCESS_KEY_ID:-}"
  export B2_PUBLIC_SECRET_ACCESS_KEY="${B2_PUBLIC_SECRET_ACCESS_KEY:-}"
  export B2_PUBLIC_BUCKET_NAME="${B2_PUBLIC_BUCKET_NAME:-}"
  export MEDIA_PUBLIC_BASE_URL="${MEDIA_PUBLIC_BASE_URL:-}"
  export IMAGE_PROCESSING_SERVICE_API_KEY="${IMAGE_PROCESSING_SERVICE_API_KEY:-}"
}
