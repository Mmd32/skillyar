# Skillyar System Architecture Audit — Closed Beta Readiness
**Audit Date:** 2026-11-04  
**Target Release:** `0.1.0-beta.1`  
**Authors:** Senior Product & Engineering Architecture Team  

---

## 1. Executive Summary

This architecture audit evaluates the state of the existing **Skillyar** repository to prepare a dual-runtime closed beta release:
1. **Runtime A (macOS Desktop):** Local-first native management app with authorized filesystem operations, menubar tray popover, and quick launcher.
2. **Runtime B (Web Application):** Browser-accessible discovery, inspection, personal organization, prompt copying, and guided installation without requiring desktop installation or a persistent backend.

Both runtimes must share the same design language, UI components, data structures, and bilingual Persian/English engine without code duplication or misleading capability claims.

---

## 2. Core Repository Inspection Findings

### 2.1 Framework & Runtime Analysis
| Area | Current State | Audit Evaluation |
| :--- | :--- | :--- |
| **Desktop Shell** | Electron `^45.1.0` (`desktop/main.cjs`, `desktop/preload.cjs`) | Fully working on macOS arm64. Custom titlebar, vibrancy effects (`under-window`, `popover`), native menus, single-instance lock, and AppKit tray. |
| **Tauri Integration** | Not integrated | No Rust toolchain or `src-tauri` directory exists. The current codebase is heavily invested in Node/Electron + Python engine. Introducing Tauri 2 at this immediate beta stage would require rewriting the native integration without functional gain for this beta. **Recommendation:** Retain Electron for Desktop Beta, harden packaging. |
| **Frontend UI Stack** | Vanilla HTML5 + CSS3 + Modular ES6 JavaScript (`static/`) | Highly optimized, zero-bundle-overhead architecture. Uses Lucide Icons subset, CSS variables, native responsive design, and CSS Grid/Flexbox. No heavy React/Vue/Next.js build overhead required for basic runtime. |
| **SSR Requirement** | None | Pure client-side single-page app (SPA). Ideal for static hosting (GitHub Pages, Cloudflare Pages, S3). |
| **Backend & Local API** | Python 3 HTTP Server (`app.py`, `skillyar_desktop_engine.py`) | Provides REST API on port `4949` (`/api/overview`, `/api/skills`, `/api/install`, `/api/presets`, `/api/workspaces`, `/api/skills/health`, etc.). |
| **Dependency on Local Server** | Currently high on Desktop; broken on standalone Web | `static/app.js` directly calls `/api/...`. On static web hosting without `app.py`, page crashes on initial fetch. **Action Required:** Introduce `PlatformAdapter` with bundled static catalog fallback. |

---

### 2.2 Skill Scanning & Management Implementation
- **Discovery Engine:** `app.py::scan_all_skills()` scans `~/.gemini/config/skills`, `~/.claude/skills`, `~/.cursor/skills`, and `~/.agents/skills`. Correctly parses `SKILL.md` YAML frontmatter and markdown body.
- **Central Library & Git Engine:** `skillyar_desktop_engine.py` maintains `~/.skillyar/library/`, provides git snapshots (`skillyar-snap-*`), unified git diffs (`get_skill_source_diff`), and upstream sync.
- **Symlink & Copy Modes:** Fully tested with path traversal guards (`test_desktop_parity_qa.py` Test 18).
- **Safety Boundary:** Read-only scanning; modifications require explicit API actions with pre-action safety snapshots.

---

### 2.3 UI & Design System
- **Design Tokens:** Defined in `static/style.css` via HSL CSS custom properties (`--background`, `--foreground`, `--primary`, `--border`, `--radius`, `--font-sans`, `--font-mono`).
- **Aesthetic Direction:** Adheres to Antigravity Design standards: dark obsidian canvas, monochromatic lighting, 60-30-10 color rule, zero generic AI gradients, and high-density typography.
- **Iconography:** Official vector icons for 5 target agents (`static/icons/antigravity.svg`, `cursor.svg`, `gemini.svg`, `claude.svg`, `codex.svg`) and Lucide icon set.
- **Responsive Layout:** Media queries for 1920px, 1440px, 1280px, 1024px, 768px, and 480px touch devices.

---

### 2.4 Localization (Bilingual RTL / LTR)
- **Architecture:** `I18N` dictionary in `static/app.js` with comprehensive `fa` (Persian RTL) and `en` (English LTR) translations.
- **DOM Integration:** Data attributes `data-i18n` and `data-i18n-placeholder`.
- **Direction Handling:** Switches document `dir="rtl"` / `dir="ltr"` and `lang="fa"` / `lang="en"` on `<html id="skillyarHtml">`.
- **Direction Isolation:** Code snippets, terminal inputs, file paths, and English skill names use `<bdi>` or `dir="ltr"` to prevent bidi bleed.

---

### 2.5 Persistence Mechanisms
- **Desktop:** `~/.skillyar/data/skillyar_personal.json` stores favorites, custom tags, personal notes, and recent history.
- **Window & Settings:** `window-state.json` and `quick-access-settings.json`.
- **Web Gap:** Web currently has no local storage abstraction. **Action Required:** Implement browser `localStorage` / `IndexedDB` adapter with JSON export/import for Web Beta testers.

---

### 2.6 Testing & Automation Status
- `npm test`: 20/20 passing (Entitlements, Compiler, Workspaces, Gist, Cryptographic Licensing, MemoryFS).
- `test_qa_suite.py`: 25/25 passing (Search, Favorites, Notes, Prompt Tiers, Scope, Resolution).
- `test_desktop_parity_qa.py`: 20/20 passing (Central Library, Symlinks, Safety, Snapshots, Diffs).
- `test_quick_access_qa.py`: 29/29 passing (Launcher, Widget, Menubar bounds, IPC).
- `test_new_features_qa.py`: 17/17 passing (Stack Detector, Health & Token Budget, Tray Popover, Git Diff).
- **Total Automated Coverage:** 111 passing tests across 5 test suites.

---

## 3. Gap Analysis: Desktop vs. Web Requirements

| Capability | Desktop (Runtime A) | Web (Runtime B) | Architectural Fix |
| :--- | :---: | :---: | :--- |
| **Skill Catalog Browsing** | ✅ Working via local API | ❌ Blocked by missing backend | Provide pre-bundled static `catalog.json` (99 skills) |
| **Skill Search & Filters** | ✅ In-memory + API | ❌ Blocked | Shared client-side search engine (`app.js`) |
| **Understand (Inspection)** | ✅ Working | ❌ Blocked | Reads from static catalog |
| **Copy Prompts** | ✅ Working (`navigator.clipboard`) | ✅ Supported | Shared clipboard handler |
| **Favorites & Notes** | ✅ File storage | ❌ Missing | Browser `localStorage` + Export/Import |
| **Agent Scanning** | ✅ Native filesystem | ⚠️ Impossible in browser | Return explicit `{ supported: false, reason: "..." }` |
| **Install Skills** | ✅ 1-click symlink/copy | ⚠️ No arbitrary disk write | Guided Manual Installation + Copy `SKILL.md` |
| **Quick Launcher (`⌘⇧K`)** | ✅ OS-wide global shortcut | ⚠️ In-page shortcut only | Document platform boundary clearly |
| **Menubar Tray Popover** | ✅ AppKit status bar | ⚠️ Not applicable to web | Hidden on Web |
| **Feedback System** | ❌ Missing UI | ❌ Missing UI | Build unified "Send Feedback" modal |
| **Diagnostics View** | ❌ Missing UI | ❌ Missing UI | Build Settings → About → Diagnostics view |

---

## 4. Architectural Decision: The Unified Platform Adapter Pattern

To achieve a single codebase supporting both runtimes without branching or code duplication:
```
           ┌────────────────────────────────────────┐
           │   Unified UI & Presentation Layer      │
           │ (index.html, app.js, style.css, i18n)  │
           └───────────────────┬────────────────────┘
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
┌─────────────────────────┐             ┌─────────────────────────┐
│ DesktopPlatformAdapter  │             │   WebPlatformAdapter    │
├─────────────────────────┤             ├─────────────────────────┤
│ • Electron IPC Bridge   │             │ • Static catalog.json   │
│ • Local Python backend  │             │ • localStorage/IndexedDB│
│ • Native Disk Scanning  │             │ • Browser Clipboard     │
│ • 1-Click Deploy Engine │             │ • Guided Install Guide  │
│ • OS Global Shortcuts   │             │ • Transparent Limits    │
└─────────────────────────┘             └─────────────────────────┘
```

A global `window.PlatformAdapter` is initialized at startup. `static/app.js` interacts exclusively with `PlatformAdapter`.

---

## 5. Beta Packaging & Release Strategy
1. **macOS Desktop Package:**
   - Package version `0.1.0-beta.1` for Apple Silicon (`arm64`).
   - Create self-contained `dist/release/Skillyar-0.1.0-beta.1-arm64.dmg` using native macOS `hdiutil`.
   - Calculate SHA-256 checksum in `release_manifest.json`.
   - Document Gatekeeper right-click bypass instructions for unsigned development beta artifacts.
2. **Static Web Package:**
   - Compile clean static production bundle to `dist-web/`.
   - Ready for instant free deployment to GitHub Pages or Cloudflare Pages with zero server cost.
3. **Tester Documentation:**
   - Complete 15 bilingual guides in `docs/beta/`.
