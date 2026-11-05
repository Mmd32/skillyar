# Skillyar Closed Beta — Zero-Cost Distribution Guide

**Platforms:** macOS Desktop + Web Application  
**Operational Cost:** $0 (Free Hosting & Free Distribution)  

---

## 1. Distribution Strategy Overview

| Runtime | Distribution Channel | Hosting Cost | Link Provided to Testers |
| :--- | :--- | :---: | :--- |
| **macOS Desktop** | GitHub Releases (or Cloudflare R2 / Google Drive) | $0 | Direct download link for `Skillyar-0.1.0-beta.1-arm64.dmg` |
| **Web Application** | Cloudflare Pages / GitHub Pages | $0 | Live URL (e.g., `https://skillyar.pages.dev`) |

---

## 2. Deploying the Web Application (Free Static Hosting)

The `dist-web/` directory is 100% self-contained and pre-configured with relative asset paths.

### Option A: Cloudflare Pages (Recommended - Instant CDN, Free SSL)
1. Install Wrangler (or use Cloudflare Web Dashboard):
   ```bash
   npx wrangler pages deploy dist-web --project-name=skillyar
   ```
2. Your web app is immediately live at `https://skillyar.pages.dev`.

### Option B: GitHub Pages
1. Push `dist-web` to a `gh-pages` branch:
   ```bash
   git subtree push --prefix dist-web origin gh-pages
   ```
2. In your GitHub repository settings, enable GitHub Pages from `gh-pages` root.

---

## 3. Distributing the macOS Desktop Application

1. Locate the generated release artifacts in `dist/release/`:
   - `Skillyar-0.1.0-beta.1-arm64.dmg` (130 MB)
   - `checksums.txt` (SHA-256)
   - `release_manifest.json`
2. Create a new Tag & Release on GitHub:
   - Tag: `v0.1.0-beta.1`
   - Title: `Skillyar v0.1.0-beta.1 (macOS Closed Beta)`
   - Attach `Skillyar-0.1.0-beta.1-arm64.dmg` and `checksums.txt`
3. Provide testers with the release link alongside `docs/beta/INSTALL_MAC_FA.md` or `INSTALL_MAC_EN.md`.

---

## 4. Distributing to Testers

Send an email or message to your beta testers containing:
1. **Web App Link:** (e.g. `https://skillyar.pages.dev`) for immediate, zero-install testing.
2. **Desktop Download Link:** (e.g. GitHub Release `.dmg` link) for full native local management.
3. **Tester Task List:** Share `docs/beta/TESTER_TASKS.md` (10 guided scenarios).
4. **Feedback Mechanism:** In-app **Beta Feedback (بازخورد بتا)** button or survey questions from `docs/beta/FEEDBACK_QUESTIONS.md`.

