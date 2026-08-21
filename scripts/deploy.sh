#!/usr/bin/env bash
# Build, sync to the origin bucket, invalidate the edge cache.
#
# Replaces the old tarball-to-artifacts-bucket + SSM release path, which only
# made sense when the origin was an EC2 box running Nginx. The bucket and
# distribution are read from Terraform outputs rather than hardcoded, so this
# keeps working if the stack is ever rebuilt.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

BUCKET="${DEPLOY_BUCKET:-}"
DIST_ID="${DEPLOY_DISTRIBUTION_ID:-}"

# Locally these come from Terraform state. CI has no state file, so it passes
# both in as environment variables and terraform is never invoked.
[ -n "$BUCKET" ]  || BUCKET="$(terraform -chdir=infra output -raw site_bucket)"
[ -n "$DIST_ID" ] || DIST_ID="$(terraform -chdir=infra output -raw cloudfront_distribution_id)"

if [ -z "$BUCKET" ] || [ -z "$DIST_ID" ]; then
    echo "could not resolve bucket/distribution from terraform outputs" >&2
    exit 1
fi

if [ "${SKIP_BUILD:-0}" = "1" ]; then
    echo "→ skipping build (SKIP_BUILD=1)"
else
    echo "→ building"
    npm run build:all
fi

# Anything not part of the published site. Kept in one place so the two sync
# passes below cannot drift apart.
EXCLUDES=(
    --exclude ".git/*"
    --exclude ".github/*"
    --exclude ".claude/*"
    --exclude "infra/*"
    --exclude "scripts/*"
    --exclude "node_modules/*"
    --exclude "images/headshot-original.jpg"
    --exclude "*.md"
    --exclude "package.json"
    --exclude "package-lock.json"
    --exclude ".gitignore"
    --exclude ".DS_Store"
)

# Pass 1 — everything except HTML. CSS and JS are requested with a ?v= content
# hash, and images/PDFs change under a new name, so these are safe to pin for
# a year at the edge and in the browser.
echo "→ syncing assets to s3://$BUCKET"
aws s3 sync . "s3://$BUCKET" \
    --delete \
    "${EXCLUDES[@]}" \
    --exclude "*.html" \
    --cache-control "public, max-age=31536000, immutable"

# Pass 2 — HTML. Must revalidate every time or a deploy would not be visible
# until the browser cache expired, invalidation or not.
echo "→ syncing HTML"
aws s3 sync . "s3://$BUCKET" \
    --delete \
    "${EXCLUDES[@]}" \
    --exclude "*" \
    --include "*.html" \
    --cache-control "public, max-age=0, must-revalidate" \
    --content-type "text/html; charset=utf-8"

echo "→ invalidating $DIST_ID"
invalidation_id=$(aws cloudfront create-invalidation \
    --distribution-id "$DIST_ID" \
    --paths "/*" \
    --query 'Invalidation.Id' --output text)

echo "  invalidation $invalidation_id"
aws cloudfront wait invalidation-completed \
    --distribution-id "$DIST_ID" --id "$invalidation_id"

echo "✓ deployed"
