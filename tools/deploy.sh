#!/usr/bin/env bash
# Deploy the static site to Scaleway Object Storage (bucket clemetlouis.fr).
# Usage: tools/deploy.sh
# Reads credentials from .env (SCW_ACCESS_KEY, SCW_SECRET_KEY, ...), never uploads it.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
bucket=clemetlouis.fr
endpoint=https://s3.fr-par.scw.cloud

if [ ! -f "$root/.env" ]; then echo "Missing $root/.env" >&2; exit 1; fi
set -a; . "$root/.env"; set +a
if [ -z "${SCW_ACCESS_KEY:-}" ] || [ -z "${SCW_SECRET_KEY:-}" ]; then echo "SCW_ACCESS_KEY / SCW_SECRET_KEY missing in .env" >&2; exit 1; fi
export AWS_ACCESS_KEY_ID="$SCW_ACCESS_KEY"
export AWS_SECRET_ACCESS_KEY="$SCW_SECRET_KEY"
export AWS_DEFAULT_REGION=fr-par

# Stage only what is served: no .env, no sources, no font masters.
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp "$root"/index.html "$root"/error.html "$root"/favicon.svg "$stage"/
cp -r "$root"/css "$root"/js "$root"/assets "$stage"/
rm -rf "$stage/assets/fonts/ttf" "$stage/assets/fonts/french-charset.txt"

aws() { uvx --from awscli command aws --endpoint-url "$endpoint" "$@"; }
aws s3 sync "$stage" "s3://$bucket/" --cache-control "public, max-age=3600"

echo
echo "Deployed. Website: http://$bucket.s3-website.fr-par.scw.cloud/"
echo "Domain:          http://clemetlouis.fr/   (www redirects to it)"
