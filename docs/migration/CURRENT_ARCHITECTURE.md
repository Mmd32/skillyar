# Skillyar — Current Architecture Audit

> **Document Version:** 1.0.0  
> **Date:** October 2026  
> **Authors:** Principal Software Architect, Senior Full-Stack Engineer, Desktop Architect  

---

## 1. Executive Summary

Skillyar is a local-first, zero-cloud desktop companion designed to help non-technical builders and AI developers discover, understand, install, use, and remember AI agent skills. The application is built on a desktop-first productivity model with strong bilingual (Persian RTL / English LTR) typography and high-density information architecture.

This document establishes the verified baseline of Skillyar's existing codebase prior to desktop transformation and feature parity convergence with the reference `skills-manager` project.

---

## 2. Technology Stack & Runtimes

| Component | Current Technology | Description / Location |
| :--- | :--- | :--- |
| **Frontend UI** | HTML5, CSS Variables, Vanilla ES6+ | `static/index.html`, `static/style.css`, `static/app.js` |
| **Icon System** | Lucide Icons (SVG Engine) | `static/icons.js`, `static/lucide.min.js` (Zero UI chrome emojis) |
| **Typography** | Vazirmatn, Geist, JetBrains Mono | Custom design tokens, typography sandbox with scale sliders |
| **Core Engine** | TypeScript 5.8 / Node.js 22 | `src/*.ts`, compiled to `dist/*.js` |
| **Local Daemon / API** | Python 3.12 (HTTP Server) | `app.py` (~3,250 LOC) with REST API on port `4949` |
| **Storage Layer** | Local JSON Store | `skillyar_personal.json`, `admin-data/`, `public-data/` |
| **Admin Studio** | Vanilla JS / CSS | Isolated CMS at `/admin/` for zero-server catalog publishing |
| **Test Suites** | Node `--test`, Python QA, Playwright | `scratch/test_qa_suite.py`, `test_control_center_qa.py`, `run_visual_qa.py` |

---

## 3. Detailed Component Audit

### 3.1 Frontend Architecture
- **App Shell:** Persistent 230px left navigation sidebar, 56px top header bar with quick search (`⌘K`), language toggle, theme toggle, typography studio modal trigger, and contextual 380px slide-in inspector ("شناسنامه فنی").
- **Screens / Views:**
  1. `viewOverview`: KPI cards (Total skills, Connected agents, Active skills, System health), quick rescan, connected agent status cards, and recent activity ledger.
  2. `viewMySkills`: High-density data table with sorting, search, category/agent/scope dropdown filters, bulk selection bar, inline favorite and bookmark toggles, and inspector trigger.
  3. `viewAgents`: Workbench split-view with vertical agent rail, global installed skills, configuration paths, and detected status indicator.
  4. `viewDiscover`: Catalog grid with category pills, offline-cached community skills, and Git import trigger.
  5. `viewActivity`: Full historical audit log of all scans, installations, updates, and activations.
  6. `viewSettings`: System path configurations, detected agent directories, and voluntary donation ("Support Skillyar") state.
- **Bi-Directional Support (BiDi):**
  - Automatic `dir="rtl"` for Persian (`fa`) with generous `line-height: 1.85`.
  - Automatic `dir="ltr"` for English (`en`).
  - Strict isolation (`unicode-bidi: isolate !important; direction: ltr !important`) for code snippets, filesystem paths, shell commands, and hashtags (`#Tag`).

### 3.2 Backend & API Architecture (`app.py`)
- Standard library `http.server.BaseHTTPRequestHandler` implementation serving static files and REST endpoints.
- Endpoints summary:
  - System: `/api/overview`, `/api/skills`, `/api/agents`, `/api/diagnostics`, `/api/activity`, `/api/paths`
  - Search: `/api/search?q=...` (Purpose-based keyword search with Persian normalization)
  - Lifecycle: `/api/install` (with conflict checking), `/api/remove`, `/api/toggle-skill`, `/api/rescan`, `/api/create-skill`
  - Personal: `/api/personal` (GET/POST for notes, tags, favorites, save-for-later, recent)
  - Catalog & Admin: `/api/content/*`, `/api/admin/*` (Strictly blocked unless launched with `--admin`)

### 3.3 TypeScript Core Library (`src/`)
- `src/agentFileSync.ts`: Local agent filesystem scanner and file manipulator.
- `src/skillStoreAndBundles.ts`: In-memory skill catalog, portable `.skillyar` archive packager/unpacker.
- `src/workspaceManager.ts`: Workspace snapshotting and profile switching.
- `src/skillTranslator.ts`: Bidirectional format translator (Claude Code markdown, Antigravity format, Cursor `.mdc`, Codex JSON).
- `src/licenseSystem.ts` & `src/entitlements.ts`: Offline Ed25519 signature verification and feature gating.
- `src/gistSync.ts`: Optional GitHub Gist PAT cloud backup module.

### 3.4 Skill Scanning & Agent Detection
- Current scanner directly reads directories for 5 primary agents:
  - Google Antigravity: `~/.gemini/config/skills` and `~/.gemini/antigravity/builtin/skills`
  - Claude Code: `~/.claude/skills`
  - Cursor: `~/.cursor/skills`
  - OpenAI Codex: `~/.codex/skills`
  - Gemini CLI & Global: `~/.gemini/config/skills`
- Parses `SKILL.md` frontmatter using regex / YAML parser for `name`, `description`, `author`, `triggers`.

### 3.5 Personal Metadata & Discovery (Skillyar Differentiators)
- **Understanding Engine:** Synthesizes structured usage guidance ("What this skill does", "When to use it", "How to use it", example prompts, prompt tiers: Quick, Pro, Audit) from unstructured `SKILL.md` content.
- **Personal Annotations:** Allows users to attach custom notes (`personal_note`), purpose tags (`user_tags`), favorites (`is_favorite`), and "Save for Later" flags (`is_saved_for_later`) to any skill regardless of upstream changes.
- **Purpose-Based Search:** Translates natural language queries (e.g., "I want to improve my website UI" or "طراحی رابط کاربری") to relevant skills without requiring a live cloud LLM API.

### 3.6 Admin Control Center
- Completely decoupled, zero-server static site publishing pipeline located in `static/admin/`.
- Features draft editing for public catalog skills, bilingual announcement banners, voluntary donation settings, static JSON manifest compilation with SHA-256 integrity hashes, and instant single-click rollback.

---

## 4. Strengths & Architectural Opportunities

### Strengths
1. **Zero External Server Dependency:** Fully functional offline on the local machine.
2. **Beginner-Friendly UX:** Rich understanding tabs and prompt synthesis make skills accessible to vibe-coders and non-technical builders.
3. **Persian & English Excellence:** Flawless RTL/LTR layout, modern Vazirmatn typography, and zero isolated/disconnected cursive glyphs.
4. **Professional UI System:** Lucide SVG icons, dark/light theme persistence, and unified border-radius tokens.
5. **Robust Test Coverage:** 20/20 unit tests in Node, 26/26 Admin scenarios, 25/25 Master QA scenarios, and Playwright visual test passing across 6 viewports.

### Architectural Opportunities for Desktop Parity
1. **Central Managed Library:** Skills currently exist directly in agent directories. Implementing a central library (`~/.skillyar/library`) decouples source management from deployment.
2. **Workspace Management:** Needs native support for Global Workspaces, Project Workspaces (`.claude/skills`, `.cursor/skills`), and Linked Workspaces.
3. **Named Presets:** Needs named skill collections that can be batch-deployed or deactivated per agent or per project.
4. **Symlink vs. Copy Deployments:** Needs optional symlink deployments with safe traversal guards.
5. **Git Backup & Versioned Snapshots:** Needs local Git-backed snapshot creation and restore.
6. **Agent-Facing CLI:** Needs a unified CLI (`skillyar-cli`) that allows coding agents to manage skills safely via `--json`.
7. **Native Desktop Windowing:** Currently runs in a web browser against a local daemon. Needs a dedicated native desktop window (Electron or native wrapper).

