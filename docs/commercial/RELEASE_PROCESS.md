# Distribution, Packaging & Release Pipeline: SkillYar
**Document Version:** 1.0.0  
**Author:** DevOps & Release Engineer

---

## 1. Versioning Strategy

SkillYar follows strict **Semantic Versioning 2.0.0** (`MAJOR.MINOR.PATCH`):
- `MAJOR`: Breaking changes to skill storage manifests, unsupported agent migrations, or architectural rewrites.
- `MINOR`: New AI agent integrations (e.g. Windsurf, OpenCode), new translator targets, or major features.
- `PATCH`: Bug fixes, security scanner improvements, performance optimizations.

---

## 2. Release Channels

- **Stable Channel (`latest`):** Production-tested binaries delivered to all general users.
- **Beta Channel (`beta`):** Early developer preview builds for testing bleeding-edge agent CLI updates.

---

## 3. macOS Distribution & Gatekeeper Compliance

1. **Architecture Targets:**
   - Apple Silicon (`arm64`): Native for M1/M2/M3/M4 Macs.
   - Intel (`x86_64`): Universal fallback for older Mac machines.
2. **Apple Developer ID Code Signing:**
   - Binaries signed using `codesign` with Developer ID Application certificate.
   - Hardened Runtime enabled (`--options runtime`).
3. **Apple Notarization:**
   - Automated submission to Apple Notary Service via `xcrun notarytool`.
   - Stapling the ticket to DMG: `xcrun stapler staple SkillYar-1.0.0-arm64.dmg`.

---

## 4. Release Manifest Specification (`release_manifest.json`)

The public updater queries this JSON manifest on launch to check for updates:

```json
{
  "version": "1.0.0",
  "release_date": "2026-10-28T08:00:00Z",
  "channel": "stable",
  "min_os_version": {
    "macos": "11.0",
    "windows": "10.0.19041"
  },
  "downloads": {
    "macos_arm64": {
      "url": "https://releases.skillyar.dev/v1.0.0/SkillYar-1.0.0-arm64.dmg",
      "sha256": "c8491f038be204a9e3381fa0e219ba921ef45da3907c11f49610f438a9e22384",
      "size_bytes": 40265318
    },
    "macos_x64": {
      "url": "https://releases.skillyar.dev/v1.0.0/SkillYar-1.0.0-x64.dmg",
      "sha256": "9b841e2a0f8219fa821cb904ef289a941198fba03219aa28410cba0382914021",
      "size_bytes": 43201382
    },
    "windows_x64": {
      "url": "https://releases.skillyar.dev/v1.0.0/SkillYar-Setup-1.0.0.exe",
      "sha256": "41a9bc284910cfba921048a9eb3901ba32910fa8201948ba20194019284ba019",
      "size_bytes": 46976204
    }
  },
  "release_notes_url": "https://skillyar.dev/changelog.html"
}
```

---

## 5. Automated CI/CD Workflows

- `.github/workflows/ci.yml`: Compiles TypeScript, runs 20 unit tests, and validates code style on all pushes and pull requests.
- `.github/workflows/release.yml`: Triggers on git tags (`v*`), packages artifacts, computes SHA256 hashes, generates `release_manifest.json`, and drafts GitHub Releases.
