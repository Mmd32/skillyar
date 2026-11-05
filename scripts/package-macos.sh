#!/usr/bin/env bash
set -e

# ==============================================================================
# Skillyar macOS Desktop Packaging Pipeline
# Builds a standalone, installable Skillyar.app and Skillyar-0.1.0-beta.1-arm64.dmg
# ==============================================================================

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_RELEASE="$ROOT_DIR/dist/release"
APP_NAME="Skillyar"
VERSION="0.1.0-beta.1"
BUNDLE_ID="ai.skillyar.desktop"
ARCH="arm64"
DMG_NAME="Skillyar-${VERSION}-${ARCH}.dmg"

echo "======================================================================"
echo "🚀 Packaging Skillyar Desktop (macOS ${ARCH})"
echo "======================================================================"

# Clean up release dir
rm -rf "$DIST_RELEASE"
mkdir -p "$DIST_RELEASE"

ELECTRON_APP="$ROOT_DIR/node_modules/electron/dist/Electron.app"
if [ ! -d "$ELECTRON_APP" ]; then
  echo "❌ Error: Electron app template not found at $ELECTRON_APP"
  exit 1
fi

STAGE_APP="$DIST_RELEASE/${APP_NAME}.app"
echo "📦 Copying Electron app template to $STAGE_APP..."
cp -R "$ELECTRON_APP" "$STAGE_APP"

# Rename executable
echo "🔧 Configuring executable..."
mv "$STAGE_APP/Contents/MacOS/Electron" "$STAGE_APP/Contents/MacOS/${APP_NAME}"

# Update Info.plist
INFO_PLIST="$STAGE_APP/Contents/Info.plist"
echo "🔧 Customizing Info.plist ($BUNDLE_ID v$VERSION)..."
plutil -replace CFBundleDisplayName -string "$APP_NAME" "$INFO_PLIST"
plutil -replace CFBundleName -string "$APP_NAME" "$INFO_PLIST"
plutil -replace CFBundleIdentifier -string "$BUNDLE_ID" "$INFO_PLIST"
plutil -replace CFBundleVersion -string "0.1.0" "$INFO_PLIST"
plutil -replace CFBundleShortVersionString -string "$VERSION" "$INFO_PLIST"
plutil -replace CFBundleExecutable -string "$APP_NAME" "$INFO_PLIST"
plutil -replace CFBundleIconFile -string "Skillyar.icns" "$INFO_PLIST"

# Copy Icon
ICNS_FILE="$ROOT_DIR/desktop/assets/Skillyar.icns"
if [ -f "$ICNS_FILE" ]; then
  echo "🎨 Installing application icns..."
  cp "$ICNS_FILE" "$STAGE_APP/Contents/Resources/Skillyar.icns"
  cp "$ICNS_FILE" "$STAGE_APP/Contents/Resources/electron.icns"
fi

# Remove default app asar
rm -f "$STAGE_APP/Contents/Resources/default_app.asar"

# Assemble app payload in Contents/Resources/app
APP_PAYLOAD="$STAGE_APP/Contents/Resources/app"
echo "📂 Assembling application payload at $APP_PAYLOAD..."
mkdir -p "$APP_PAYLOAD"

cp -R "$ROOT_DIR/desktop" "$APP_PAYLOAD/"
cp -R "$ROOT_DIR/static" "$APP_PAYLOAD/"
cp "$ROOT_DIR/app.py" "$APP_PAYLOAD/"
cp "$ROOT_DIR/skillyar_desktop_engine.py" "$APP_PAYLOAD/"
cp "$ROOT_DIR/skillyar_features.py" "$APP_PAYLOAD/"
cp "$ROOT_DIR/package.json" "$APP_PAYLOAD/"

# Create minimal launcher package.json inside app payload
cat << 'EOF' > "$APP_PAYLOAD/package.json"
{
  "name": "skillyar",
  "version": "0.1.0-beta.1",
  "description": "Skillyar AI Skills Management Control Center",
  "main": "desktop/main.cjs"
}
EOF

# Code signing
echo "🔏 Applying code signature..."
DEV_ID=$(security find-identity -v -p codesigning | grep "Apple Development" | head -n 1 | awk '{print $2}' || true)

if [ -n "$DEV_ID" ]; then
  echo "Found development signing identity: $DEV_ID"
  codesign --force --deep --sign "$DEV_ID" "$STAGE_APP" 2>/dev/null || \
  codesign --force --deep --sign - "$STAGE_APP"
else
  echo "No Apple Development identity found, using ad-hoc code signature..."
  codesign --force --deep --sign - "$STAGE_APP"
fi

echo "✅ App bundle created: $STAGE_APP"

# Create DMG
echo "💿 Building Apple Disk Image ($DMG_NAME)..."
DMG_STAGE="/tmp/skillyar_dmg_stage_$$"
rm -rf "$DMG_STAGE"
mkdir -p "$DMG_STAGE"

cp -R "$STAGE_APP" "$DMG_STAGE/"
ln -s /Applications "$DMG_STAGE/Applications"

DMG_TARGET="$DIST_RELEASE/$DMG_NAME"
hdiutil create -volname "Skillyar" -srcfolder "$DMG_STAGE" -ov -format UDZO "$DMG_TARGET"
rm -rf "$DMG_STAGE"

echo "✅ DMG artifact created: $DMG_TARGET"

# Checksum generation
echo "🔒 Computing cryptographic checksums..."
cd "$DIST_RELEASE"
shasum -a 256 "$DMG_NAME" > checksums.txt

DMG_SHA256=$(awk '{print $1}' checksums.txt)
DMG_SIZE_BYTES=$(stat -f%z "$DMG_NAME" 2>/dev/null || stat -c%s "$DMG_NAME")

cat << EOF > release_manifest.json
{
  "project": "Skillyar",
  "version": "${VERSION}",
  "channel": "closed-beta",
  "runtime": "macOS Desktop",
  "target_architecture": "${ARCH}",
  "minimum_macos": "12.0 (Monterey) or higher",
  "build_timestamp": "$(date -u +"%Y-%m-%dT%H:%M:%SZ")",
  "artifacts": [
    {
      "filename": "${DMG_NAME}",
      "type": "dmg",
      "size_bytes": ${DMG_SIZE_BYTES},
      "sha256": "${DMG_SHA256}",
      "signed": true,
      "notarized": false,
      "gatekeeper_status": "Ad-Hoc / Development signed (requires Right-click -> Open on first launch)"
    },
    {
      "filename": "${APP_NAME}.app",
      "type": "app_bundle",
      "signed": true
    }
  ]
}
EOF

echo "======================================================================"
echo "🎉 macOS Release Packaging Complete!"
echo "   Artifact: $DMG_TARGET"
echo "   Size: $(ls -lh "$DMG_NAME" | awk '{print $5}')"
echo "   SHA-256: $DMG_SHA256"
echo "======================================================================"
