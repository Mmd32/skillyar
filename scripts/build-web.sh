#!/usr/bin/env bash
set -e

# ==============================================================================
# Skillyar Static Web Distribution Pipeline
# Builds a self-contained, deployable static SPA in dist-web/
# Suitable for Cloudflare Pages, GitHub Pages, or any static HTTP host
# ==============================================================================

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_WEB="$ROOT_DIR/dist-web"

echo "======================================================================"
echo "🌐 Building Skillyar Web Application (Static SPA)"
echo "======================================================================"

rm -rf "$DIST_WEB"
mkdir -p "$DIST_WEB"

# Copy static directory contents
echo "📂 Copying frontend assets..."
cp -R "$ROOT_DIR/static/"* "$DIST_WEB/"

# Ensure relative paths in index.html for root or subpath deployment (e.g. /skillyar/ or pages.dev)
echo "🔧 Normalizing asset paths for static web serving..."
sed -i '' 's|href="/|href="./|g' "$DIST_WEB/index.html"
sed -i '' 's|src="/|src="./|g' "$DIST_WEB/index.html"
sed -i '' "s|'/data/catalog.json'|'./data/catalog.json'|g" "$DIST_WEB/platform-adapter.js"

# Verify catalog.json exists
if [ ! -f "$DIST_WEB/data/catalog.json" ]; then
  echo "⚠️ Catalog JSON missing in dist-web! Generating..."
  mkdir -p "$DIST_WEB/data"
  cp "$ROOT_DIR/static/data/catalog.json" "$DIST_WEB/data/"
fi

TOTAL_FILES=$(find "$DIST_WEB" -type f | wc -l | tr -d ' ')
TOTAL_SIZE=$(du -sh "$DIST_WEB" | awk '{print $1}')

echo "======================================================================"
echo "🎉 Static Web Build Complete!"
echo "   Output Directory: $DIST_WEB"
echo "   Total Files: $TOTAL_FILES"
echo "   Total Size: $TOTAL_SIZE"
echo "   Deployment Ready: Cloudflare Pages / GitHub Pages / Static Hosting"
echo "======================================================================"
