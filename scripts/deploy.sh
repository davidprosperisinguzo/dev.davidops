#!/usr/bin/env bash
# Build, sync to the origin bucket, invalidate the edge cache.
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
    echo "→ building React application"
    npm run build
fi

if [ ! -f "dist/index.html" ] || [ ! -f "dist/blog/index.html" ]; then
    echo "React build did not emit dist/index.html and dist/blog/index.html" >&2
    exit 1
fi

# Partition the generated React dist output into cache classes.
echo "→ syncing versioned assets to s3://$BUCKET"
aws s3 sync dist "s3://$BUCKET" \
    --delete \
    --exclude "*" \
    --include "assets/*" \
    --cache-control "public, max-age=31536000, immutable"

echo "→ syncing files and images"
aws s3 sync dist "s3://$BUCKET" \
    --delete \
    --exclude "*" \
    --include "files/*" \
    --include "images/*" \
    --cache-control "public, max-age=86400"

echo "→ syncing HTML"
aws s3 sync dist "s3://$BUCKET" \
    --delete \
    --exclude "*" \
    --include "*.html" \
    --include "blog/*.html" \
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
