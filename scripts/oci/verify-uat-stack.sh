#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
source "$ROOT_DIR/tfpphotographers/scripts/env/load-deployment-target.sh"
load_deployment_target uat "$ROOT_DIR" || exit 1
PUBLIC_URL="${OCI_UAT_PUBLIC_URL:-https://uat.tfpphotographers.com}"
SSH_OPTS=(-p "$DEPLOY_PORT" -o BatchMode=yes -o ConnectTimeout=15 -o StrictHostKeyChecking=accept-new)

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
EXPECTED_IMAGE_PROVIDER="$(python3 "$ROOT_DIR/scripts/oci/prepare-ai-worker-env.py" --check-image-provider)"

echo "Verifying OCI UAT service graph on $DEPLOY_USER@$DEPLOY_HOST"

ssh "${SSH_OPTS[@]}" "$DEPLOY_USER@$DEPLOY_HOST" EXPECTED_IMAGE_PROVIDER="$EXPECTED_IMAGE_PROVIDER" 'bash -s' <<'EOF'
set -euo pipefail

units=(
  postgresql.service
  tfp-main-uat-api.service
  tfp-main-uat-worker.service
  tfp-main-uat-web.service
  tfp-ai-interface.service
  tfp-ai-interface-worker.service
  tfp-collage-service.service
  cloudflared.service
)
# OpenRouter is remote; only the in-house adapter depends on the local classifier.
if [[ "$EXPECTED_IMAGE_PROVIDER" == "moderation_v2" ]]; then
  units+=(tfp-moderation-service.service)
fi

for unit in "${units[@]}"; do
  if ! systemctl is-active --quiet "$unit"; then
    echo "Required UAT unit is not active: $unit" >&2
    systemctl --no-pager --full status "$unit" >&2 || true
    exit 1
  fi
done

endpoints=(
  http://127.0.0.1:4000/health \
  http://127.0.0.1:4000/ready \
  http://127.0.0.1:8080/health \
  http://127.0.0.1:7011/health/live \
  http://127.0.0.1:7004/health/live \
  http://127.0.0.1:7003/health/live
)
if [[ "$EXPECTED_IMAGE_PROVIDER" == "moderation_v2" ]]; then
  endpoints+=(http://127.0.0.1:7001/health/live)
fi
for endpoint in "${endpoints[@]}"; do
  curl --fail --silent --show-error --max-time 15 "$endpoint" >/dev/null
done

sudo -u postgres pg_isready --host 127.0.0.1 --port 5432 --quiet

# Compare the actual PostgreSQL server/database through each service's own
# credentials. Host aliases and restricted roles may differ; the data target may not.
sudo /srv/tfp-ai-interface/current/.venv/bin/python - <<'PY'
import json
import subprocess
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from dotenv import dotenv_values
import psycopg

release = "/srv/tfp-main-uat/current"
resolved = subprocess.run(
    ["bash", f"{release}/scripts/run-node20.sh", f"{release}/scripts/env/resolve-env.mjs",
     "--target", "uat", "--no-runtime-overrides"],
    cwd=release, capture_output=True, text=True, check=False,
)
try:
    if resolved.returncode:
        raise ValueError()
    app = json.loads(resolved.stdout)["applied"]["DATABASE_URL"]
    # Matches run-main-uat-service.sh's explicit on-host loopback mapping.
    parsed = urlsplit(app)
    auth = parsed.netloc.rsplit("@", 1)[0] + "@" if "@" in parsed.netloc else ""
    app = urlunsplit((parsed.scheme, auth + "127.0.0.1:5432", parsed.path, parsed.query, ""))
    ai = dotenv_values("/etc/tfp/ai-interface.env")
    collage = dotenv_values("/etc/tfp/collage-service.env")
    urls = [app, ai.get("TFP_AI_DATABASE_URL") or "",
            collage.get("TFP_DATABASE_URL") or collage.get("DATABASE_URL") or ""]
    identities = []
    for raw in urls:
        parsed = urlsplit(raw)
        query = urlencode([(key, value) for key, value in parse_qsl(parsed.query) if key != "schema"])
        connection = urlunsplit((parsed.scheme, parsed.netloc, parsed.path, query, ""))
        with psycopg.connect(connection, connect_timeout=5, options="-c default_transaction_read_only=on") as client:
            identities.append(client.execute(
                "SELECT current_database(), oid, pg_postmaster_start_time() "
                "FROM pg_database WHERE datname = current_database()"
            ).fetchone())
    if any(identity != identities[0] for identity in identities[1:]):
        raise ValueError()
except Exception:
    raise SystemExit("Service database identity verification failed; inspect secure bindings without logging credentials") from None
print("app_ai_collage_database_identity=matched (read-only connections)")
PY

# Verify the running gateway, not just a prepared environment file. The image
# provider and preprocessing must match the explicitly selected UAT configuration.
sudo env EXPECTED_IMAGE_PROVIDER="$EXPECTED_IMAGE_PROVIDER" /srv/tfp-ai-interface/current/.venv/bin/python - <<'PY_IMAGE_MODERATION'
import json
import os
import subprocess
from pathlib import Path
from urllib.request import Request, urlopen
from tfp_ai_interface.provider_ids import IMAGE_DEFAULT_MAX_SIDE

pid = subprocess.check_output(
    ["systemctl", "show", "tfp-ai-interface.service", "-p", "MainPID", "--value"], text=True,
).strip()
try:
    entries = Path(f"/proc/{int(pid)}/environ").read_bytes().split(b"\0")
    bindings = dict(entry.split(b"=", 1) for entry in entries if b"=" in entry)
    request = Request("http://127.0.0.1:7011/health/ready", headers={
        "x-internal-api-key": bindings[b"TFP_AI_INTERNAL_API_KEY"].decode(),
    })
    with urlopen(request, timeout=20) as response:
        readiness = json.load(response)
    expected = os.environ["EXPECTED_IMAGE_PROVIDER"]
    if readiness.get("provider") != expected or readiness.get("status") != "ready":
        raise ValueError()
    if bindings.get(b"TFP_AI_IMAGE_MAX_SIDE") != str(IMAGE_DEFAULT_MAX_SIDE[expected]).encode():
        raise ValueError()
except Exception:
    raise SystemExit("UAT image moderation parity failed: running provider/preprocessing must match the selected UAT contract") from None
print(f"image_moderation_pipeline={expected} (authenticated running gateway)")
PY_IMAGE_MODERATION

listeners="$(ss -ltnH)"
# Check every binding, including simultaneous loopback and specific-address listeners.
awk -v image_provider="$EXPECTED_IMAGE_PROVIDER" '
BEGIN {
  split("4000 5432 7003 7004 7011 8080", required)
  for (i in required) { ports[required[i]]=1; needed[required[i]]=1 }
  ports[7001]=1
  if (image_provider == "moderation_v2") needed[7001]=1
}
{
  address=$4; port=address; sub(/^.*:/, "", port)
  host=address; sub(/:[^:]*$/, "", host)
  if (port in ports) {
    if (host != "127.0.0.1" && host != "[::1]" && host != "::1") {
      print "Private UAT port is exposed beyond loopback: " port > "/dev/stderr"; failed=1
    }
    if (host == "127.0.0.1") found[port]=1
  }
}
END {
  for (port in needed) if (!(port in found)) {
    print "Required loopback listener is missing: 127.0.0.1:" port > "/dev/stderr"; failed=1
  }
  exit failed
}' <<<"$listeners"

if [[ -e /srv/tfp-folder-moderation ]]; then
  echo "Retired folder-moderation path must remain absent from OCI UAT" >&2
  exit 1
fi

printf 'active_units=%s\n' "${#units[@]}"
printf 'reachable_loopback_endpoints=%s\n' "${#endpoints[@]}"
printf 'database=ready\n'
printf 'private_listeners=loopback-only\n'
EOF

public_status="$(curl --silent --show-error --output /dev/null --write-out '%{http_code}' --max-time 20 "$PUBLIC_URL")"
case "$public_status" in
  200|302|303|307|308) ;;
  *)
    echo "Public UAT route is not reachable through Cloudflare: HTTP $public_status" >&2
    exit 1
    ;;
esac

echo "public_route=$PUBLIC_URL status=$public_status"
echo "OCI UAT dependency verification passed."
