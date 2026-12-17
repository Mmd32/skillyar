# Skillyar macOS Desktop Installation Guide
**Version:** `v0.1.0-beta.1` (Closed Beta Release)  
**Target Architecture:** Apple Silicon (M1 / M2 / M3 / M4 - arm64)  
**Minimum OS:** macOS Monterey (12.0) or later  

---

## 1. Package Specifications

- File Name: `Skillyar-0.1.0-beta.1-arm64.dmg`
- File Size: ~130 MB
- SHA-256 Checksum:
  ```
  7ee55f29cccbe32a0b3b37758a54351a90c0fc536c50ad3a6d9e4c5ba1f2cfeb
  ```
- **Privacy & Security:** 100% Local-first. Zero forced telemetry, zero remote tracking, no root/sudo privileges required.

---

## 2. Step-by-Step Installation

1. Download `Skillyar-0.1.0-beta.1-arm64.dmg`.
2. Double-click the `.dmg` file to mount the volume.
3. Drag the **Skillyar** application icon into your **Applications** folder.
4. Eject the mounted disk image.

---

## 3. First-Launch Gatekeeper Instructions

Because this build is signed using an Apple Development team certificate during closed beta testing (and has not yet gone through Apple Commercial Public Notarization), macOS Gatekeeper will display a standard warning on first launch.

### Apple Recommended Standard Procedure:

1. Open your **Applications** folder in Finder.
2. **Right-click** (or hold `Control` and click) on the **Skillyar** app icon.
3. Select **Open** from the context menu.
4. Click **Open** in the confirmation dialog.
5. You only need to perform this step once; future launches open normally.

> [!IMPORTANT]
> Never disable macOS security protections (such as SIP or `spctl --master-disable`) to run beta software. Always use the standard Control-click → Open mechanism.

---

## 4. Key Desktop Features

- **Global Quick Launcher:** Press `⌘ + ⇧ + K` from anywhere in macOS to search 99 skills and copy prompts instantly.
- **AppKit Native Menu Bar Tray:** Monitor and inspect connected agents and health status.
- **1-Click Native Deployment:** Real filesystem skill deployment into Claude Code, Antigravity, Cursor, and Codex paths.
- **Single Instance Lock:** Prevents accidental duplicate instances or duplicate menu bar icons.
