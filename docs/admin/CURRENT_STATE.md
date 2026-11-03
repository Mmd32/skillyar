# Skillyar Control Center — Current State Architecture & Migration Plan
**Document Version:** 1.0.0  
**Date:** 2026-10-28  
**Scope:** Local Admin Studio, Content Management, Remote Configuration & Zero-Server Publishing

---

## 1. Executive Summary

Skillyar is a local-first desktop AI Skills companion designed for non-technical users and vibe coders to manage AI agent skills across Google Antigravity, Claude Code, Cursor, Codex, and Gemini CLI. The user journey follows **FIND → UNDERSTAND → INSTALL → USE → REMEMBER**.

Currently, the Discover catalog, category definitions, app announcements, website copywriting, and app configurations are hardcoded into Python source code (`app.py`), static HTML pages (`website/*.html`), or embedded within frontend JavaScript (`static/app.js`). Routine changes currently require editing source code or running developer scripts.

**Skillyar Control Center (Admin Studio)** decouples content and configuration from application source code:
1. **Local Admin Studio:** A private, owner-only graphical administration interface launched via `python3 app.py --admin` for creating, editing, validating, previewing, and publishing updates.
2. **Remote Content & Configuration Distribution (`public-data/`):** A versioned, static, read-only content repository published to static hosting (GitHub Pages, Cloudflare Pages, or static CDN at $0 recurring cost) consumed safely by client applications with strict schema validation, offline caching, and zero remote code execution.

---

## 2. Current Architecture & Component Inventory

### 2.1 Backend Runtime
- **Engine:** Python 3 standard library (`http.server`, `urllib`, `json`, `pathlib`, `hashlib`, `subprocess`).
- **File:** `app.py` (~2,400 lines).
- **Core Endpoints:**
  - `/api/skills`, `/api/agents`, `/api/overview`, `/api/activity`
  - `/api/personal/*` (favorites, saved for later, notes, tags, recent)
  - `/api/support/config` (support donation settings)
  - `/api/search` (purpose-based search engine)
  - `/api/install`, `/api/remove`, `/api/open-folder`

### 2.2 Client Desktop UI
- **Stack:** Vanilla HTML5, CSS3, JavaScript (ES2022).
- **Files:** `static/index.html`, `static/style.css`, `static/app.js`.
- **Design System:** Strict 60-30-10 color law, Vazirmatn Persian typography (RTL) & Geist/Inter (LTR), JetBrains Mono for code paths, modal dialogs, contextual inspector, responsive workbench.

### 2.3 Marketing Website
- **Stack:** Static HTML/CSS/JS.
- **Directory:** `website/` (`index.html`, `pricing.html`, `support.html`, `features.html`, `docs.html`, `changelog.html`, `site.js`, `style.css`).
- **Deployment:** Pure static files suitable for GitHub Pages / Cloudflare Pages.

### 2.4 Release Management
- **Script:** `scripts/generate_release_manifest.py`.
- **Output:** `release_manifest.json` (SHA-256 hashes, file sizes, download URLs for macOS arm64/x64 and Windows x64).

---

## 3. Audit of Configurable Data & Hardcoded Sources

| Content / Config Domain | Current Location | Nature of Data | Target Configurable Destination |
| :--- | :--- | :--- | :--- |
| **Discover Catalog** | `app.py` (`get_discover_catalog()`) | Hardcoded Python list of ~10 skills | `public-data/catalog/skills.json` |
| **Catalog Categories** | `app.py` (`CATEGORIES_META`) | Hardcoded Python dictionary (design, engineering, security, motion) | `public-data/catalog/categories.json` |
| **Announcements** | None / Mock activity entries | Dynamic notices, maintenance alerts, feature releases | `public-data/announcements/announcements.json` |
| **Support / Donation** | `~/.gemini/config/skillyar_support.json` | Provider name, donation URLs, suggested amounts | `admin-data/drafts/support.json` → `public-data/config/public-config.json` |
| **App Remote Configuration** | Hardcoded logic in `app.py` / `static/app.js` | Featured skills, default categories, docs URLs, banner messages | `public-data/config/public-config.json` |
| **Website Content** | Hardcoded in `website/*.html` | Headlines, hero descriptions, feature descriptions, FAQs | `public-data/content/en.json`, `fa.json` & automated website sync |
| **App Releases** | `release_manifest.json` | Download links, release notes, checksums | `public-data/releases/latest.json` |

---

## 4. Architectural Separation & Security Boundaries

```
[ OWNER ENVIRONMENT ]
python3 app.py --admin
       │
       ▼
┌──────────────────────────────────────────────┐
│        Skillyar Control Center (Admin)       │
│  - Dashboard & Quick Actions                 │
│  - Skill Catalog Editor                      │
│  - Content Editor (Web & Desktop)            │
│  - Announcements Manager                     │
│  - Support Settings (HTTPS external URLs)    │
│  - App Configuration Manager                 │
│  - Release Metadata Manager                  │
│  - Diff Review & Validation Engine           │
│  - Static Compiler & Git Publishing          │
└──────────────────────┬───────────────────────┘
                       │
             Saves Local Drafts
                       │
                       ▼
         admin-data/drafts/*.json
                       │
             Owner Approves & Publishes
                       │
                       ▼
┌──────────────────────────────────────────────┐
│           public-data/ (Static Repo)         │
│  - manifest.json (SHA-256 + Schema Version)  │
│  - catalog/skills.json & categories.json     │
│  - content/en.json & fa.json                 │
│  - announcements/announcements.json          │
│  - config/public-config.json                 │
│  - releases/latest.json                      │
└──────────────────────┬───────────────────────┘
                       │
       Distributed via $0 Static Hosting
       (GitHub Pages / Cloudflare Pages)
                       │
                       ▼
[ CLIENT DESKTOP APPLICATION ]
       │
       ▼
┌──────────────────────────────────────────────┐
│  Client Content & Updates Service            │
│  - Validates manifest schema & SHA-256       │
│  - Whitelist-only config key ingestion       │
│  - Offline local cache fallback              │
│  - ZERO remote code execution                │
│  - ZERO silent local skill modifications     │
└──────────────────────────────────────────────┘
```

---

## 5. Required Migrations & Implementation Strategy

### Step 1: Draft Storage & Working Directories
- Establish `admin-data/drafts/` for owner-in-progress edits:
  - `catalog.json`
  - `categories.json`
  - `content_en.json`, `content_fa.json`
  - `announcements.json`
  - `support.json`
  - `config.json`
  - `releases.json`
- Establish `admin-data/history/` for publication logs and rollback snapshots.

### Step 2: Static Distribution Directory (`public-data/`)
- Seed valid, production-ready static files in `public-data/`:
  - `manifest.json`: Root manifest with publication version, SHA-256 hash map, publication timestamp, and schema version `1.0.0`.
  - `catalog/skills.json`: Curated skills catalog.
  - `catalog/categories.json`: Standard category metadata.
  - `content/en.json` & `content/fa.json`: Localized copy.
  - `announcements/announcements.json`: Product announcements.
  - `config/public-config.json`: Constrained public app configuration.
  - `releases/latest.json`: Standard release metadata.

### Step 3: Admin Studio Backend (`app.py`)
- Implement CLI flag `--admin` (and `--admin-port`).
- When `--admin` is active, mount `/admin` routes and `/api/admin/*` APIs.
- When `--admin` is NOT active (public client mode), `/api/admin/*` returns `403 Forbidden` and `/admin` returns `404 Not Found`.
- Endpoints:
  - `GET /api/admin/status` (dashboard overview & unpublished draft diff counts)
  - `GET/POST /api/admin/drafts/<domain>` (read & save drafts)
  - `POST /api/admin/validate` (pre-publish validation)
  - `POST /api/admin/preview` (render live preview payloads)
  - `POST /api/admin/publish` (compile static `public-data/`, generate SHA-256 hashes, write manifest, log history)
  - `GET /api/admin/history` (view past publication records)
  - `POST /api/admin/rollback` (restore prior snapshot as a new publication)

### Step 4: Admin Studio Frontend (`static/admin/`)
- Pure, clean, desktop-grade interface adhering to the 60-30-10 color law.
- Navigation:
  1. **Dashboard:** Status, publication version, draft counter, quick action cards.
  2. **Skill Catalog:** Table/grid with filter, form editor (Basic Info, Source, Usage, Compatibility, Publishing state), import local skill.
  3. **Content Editor:** Tabbed view for Website & Desktop (English/Persian) with live preview.
  4. **Announcements:** List, editor (type, priority, min/max app version, expiration date), preview.
  5. **Support Settings:** HTTPS validation, provider name, suggested amounts ($3, $5, Custom), State A/B preview.
  6. **App Configuration:** Preapproved keys only (featured skills, categories order, docs links).
  7. **Releases:** Version tag, release date, download URLs, SHA-256 verification.
  8. **Publishing History & Rollback:** Audit ledger with one-click restore.

### Step 5: Public Desktop Client Integration
- Add `Settings → Content & Updates` panel in public desktop app (`static/index.html` & `static/app.js`):
  - Catalog version & last check timestamp.
  - "Check for Updates" manual trigger.
  - "Automatic refresh on startup" toggle (stored in localStorage).
  - Offline status indicator and cached catalog fallback.
- Announcement banner or notification bar with local dismiss persistence (`skillyar_dismissed_announcements`).

---

## 6. Risks & Mitigation Matrix

| Risk | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **Remote Code Execution (RCE)** | Critical | Treat all remote content as inert data. Markdown rendered via sanitized DOM text/escaped HTML. No `eval()`, no dynamic script loading, no shell invocation. |
| **Silent Skill Mutation** | High | Remote catalog changes NEVER modify local files or installed skills. User must explicitly trigger an installation. |
| **Credential Leakage** | High | Admin credentials and Git publishing tokens are NEVER embedded in client bundles or public JSON files. Admin routes are guarded behind `--admin` execution. |
| **Offline Broken State** | Medium | The desktop client caches the last verified snapshot locally. If the network is unreachable or manifest corrupt, the app seamlessly continues using local cache with zero interruption. |
| **Corrupted Remote Data** | Medium | Client verifies JSON parsing, schema version, required fields, and SHA-256 hashes. Mismatched or malformed files are rejected immediately. |

---

## 7. Verification & QA Scope

A 26-scenario automated test suite will be implemented to verify:
1. Catalog entry creation and editing.
2. Required field validation & duplicate ID rejection.
3. Draft persistence and recovery across restarts.
4. Preview generation (Persian & English).
5. Static manifest generation with exact SHA-256 hashes.
6. Desktop client catalog refresh, cache fallback, and corrupt data rejection.
7. Announcement publishing and local dismissal.
8. Support URL HTTPS validation and State A/B toggles.
9. Security isolation: confirming remote data cannot run code or modify local skills.
10. Publication history logging and rollback restoration.

