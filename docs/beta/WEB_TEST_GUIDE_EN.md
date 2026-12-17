# Tester Guide: Skillyar Web Application
**Version:** `v0.1.0-beta.1` (Standalone Client-Side SPA)  
**Hosting Target:** Deployable to Cloudflare Pages, GitHub Pages, or local static server  

---

## 1. Scope & Purpose

The Skillyar Web Application provides immediate, zero-installation access to explore 99 AI skills, inspect their technical triggers and parameter manifests, generate and copy tiered prompts, and organize personal favorites directly in any modern web browser (Safari, Chrome, Arc, Firefox, Edge).

---

## 2. Browser Storage Architecture

- Personal organization state (favorites, personal notes, purpose tags, saved-for-later queue) is stored in the browser's native **`localStorage`**.
- **Privacy Guarantee:** All entries remain strictly on your local device. No user accounts, logins, telemetry, or remote tracking cookies are used.
- **Private / Incognito Mode Notice:** Closing an Incognito tab or clearing browser cache will erase local state.
- **Data Export & Portability:** You can export your organized skills to a portable `skillyar-personal-data.json` file at any time via **Settings → System Diagnostics → Export Personal Data**.

---

## 3. Honest Platform Capabilities & Fallbacks

Web browsers cannot arbitrarily write to your local filesystem directories (`~/.claude/skills`, `~/.gemini/antigravity`, etc.).

Skillyar maintains complete honesty:
- **No Simulated Filesystem Operations:** The web app will never pretend a skill was installed directly on your machine.
- **Guided Installation Mode:** The installation modal on web displays the complete `SKILL.md` content with one-click copy and standard directory paths for each agent.
- **Seamless Upgrade Path:** Users requiring 1-click physical filesystem installation can download the macOS Desktop app at any time.
