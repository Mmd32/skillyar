# Skillyar Closed Beta — Known Limitations & Non-Blocking Defects

**Release:** `v0.1.0-beta.1`  
**Classification:** No P0 or P1 blockers. Documented P2/P3 limitations.

---

## 1. macOS Gatekeeper First-Launch Prompt (P2)
- **Description:** Because the beta build is signed with an Apple Development identity (JYBN9XQQG5) rather than a commercially notarized Developer ID, macOS Gatekeeper presents a warning dialog on initial launch.
- **Remediation / Workaround:** Testers follow standard Apple procedure: Control-click (or right-click) → Open → Click "Open" once.
- **Future Resolution:** Commercial Developer ID signing and Apple Notary API integration scheduled for public v1.0.

## 2. Browser Filesystem Access Limitation (P2)
- **Description:** Web browsers cannot directly read or write to arbitrary macOS directories (`~/.claude/skills`, `~/.gemini/antigravity`).
- **Remediation / Workaround:** Web version provides honest guided mode: one-click copy of `SKILL.md` content and standard path instructions.
- **Future Resolution:** Optional File System Access API directory picker when supported by Chromium browsers.

## 3. Intel Mac (x86_64) Packaging (P2)
- **Description:** The packaged DMG is compiled natively for Apple Silicon (`arm64`). On Intel Macs, it will not run without Rosetta or an Intel-specific build.
- **Remediation / Workaround:** Intel Mac users can immediately use the Web Application runtime or compile via Rosetta.

## 4. Web Incognito Storage Volatility (P3)
- **Description:** In browser private/incognito windows, `localStorage` is wiped as soon as the session closes.
- **Remediation / Workaround:** In-app personal data export feature (`skillyar-personal-data.json`) allows saving work prior to closing tabs.
