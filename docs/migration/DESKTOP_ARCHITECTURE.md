# Skillyar — Desktop Architecture & Framework Decision

> **Document Version:** 1.0.0  
> **Date:** October 2026  
> **Authors:** Principal Software Architect, Senior Desktop Engineer  

---

## 1. Context & Objectives

The goal is to transform Skillyar from a local web-server interface (`http://localhost:4949`) into a genuine, installable desktop application on macOS (with cross-platform readiness for Windows and Linux).

The core technical tenets:
1. **True Desktop Identity:** Native window, native menu, system tray, native file/folder selection dialogs, window state persistence, dock icon.
2. **Local-First & Offline:** Zero external server dependency, zero cloud account requirement, zero telemetry by default.
3. **Safe Filesystem Controls:** Controlled native commands, permission boundaries, path traversal guards (`path_guard`), safe symlink handling.
4. **Preservation of Existing Strengths:** 100% reuse of the polished bilingual UI (Lucide SVGs, Vazirmatn typography, understanding engine, Admin Studio).

---

## 2. In-Depth Framework Evaluation: Tauri 2 vs. Electron

### 2.1 Environmental Audit
A physical inspection of the build and development environment revealed:
- `rustc` / `cargo`: **Not installed** (`which rustc cargo` exited with code 1).
- `node` / `npm`: **Node.js v22.21.0** and **npm v10.9.2** are fully installed.
- `python3`: **Python 3.12.7** (Anaconda) is installed and available.
- Existing core code: Extensively written in **TypeScript 5.8** (`src/*.ts`), tested via Node's native test runner (`node --test`), plus an existing Python REST engine (`app.py`).

### 2.2 Comparative Matrix

| Evaluation Dimension | Tauri 2 (Rust Core) | Electron (Node.js + Chromium) | Skillyar Decision / Rationale |
| :--- | :--- | :--- | :--- |
| **System Prerequisites** | Requires Rust 1.77+, Cargo, Xcode SDK | Runs immediately on Node.js 22 | **Electron:** Can be developed, tested, and packaged immediately without external toolchain installation. |
| **Code Reuse** | Requires rewriting `src/*.ts` and `app.py` logic into Rust (~6,000 LOC rewrite) | 100% direct reuse of existing TypeScript core modules (`agentFileSync`, `workspaceManager`, `licenseSystem`, etc.) | **Electron:** Maximizes code reuse; zero risk of introducing translation bugs in core algorithms. |
| **Filesystem Safety & APIs** | Native Rust filesystem APIs | Node.js `fs/promises`, `path`, `os`, `child_process` | **Tie:** Both provide full local filesystem access; Electron allows leveraging existing Node path guards. |
| **Security Model** | Narrow IPC commands via `invoke` | Secure IPC via `contextBridge.exposeInMainWorld`, `contextIsolation: true`, `nodeIntegration: false`, strict CSP | **Electron (Secured):** Hardened preload bridge exposes only explicit, validated operations. |
| **Native Desktop Capabilities** | Native WebKit webview, tray, dialogs | Native Chromium window, native Cocoa dialogs, tray, dock menu | **Tie:** Both support native file pickers, window state, menus, and system tray. |
| **Binary Size** | ~10–15 MB | ~85–95 MB | **Tauri advantage**, but secondary to delivery reliability and existing code reuse. |
| **Memory Footprint** | ~35–50 MB RAM | ~90–130 MB RAM | Acceptable for modern macOS development workstations. |
| **Packaging & Distribution** | `cargo tauri build` (`.dmg`, `.app`) | `electron-builder` (`.dmg`, `.app`, `.zip`) | **Electron:** Mature macOS code-signing and `.dmg` packaging ecosystem. |

---

## 3. Selected Desktop Architecture: Hardened Electron Desktop + Unified TypeScript Core

### Architecture Overview
```
┌─────────────────────────────────────────────────────────────┐
│                 Native Desktop Window (macOS)               │
│  (Frameless or standard Cocoa chrome, App Menu, Dock Icon)  │
├─────────────────────────────────────────────────────────────┤
│  Frontend Presentation Layer (BrowserWindow)                │
│  - static/index.html (Desktop Shell)                        │
│  - static/style.css (Design System & BiDi RTL/LTR tokens)   │
│  - static/app.js (UI Controller & Event Orchestrator)       │
│  - static/icons.js (Lucide SVG Icon Engine)                 │
├─────────────────────────────────────────────────────────────┤
│  Security Preload Bridge (desktop/preload.cjs)              │
│  - contextBridge.exposeInMainWorld('skillyarDesktop', {...})│
│  - contextIsolation: true, nodeIntegration: false           │
│  - Narrow APIs: pickFolder, pickFile, openExternal, etc.    │
├─────────────────────────────────────────────────────────────┤
│  Desktop Main Process (desktop/main.cjs)                    │
│  - Window lifecycle & geometry persistence                  │
│  - Native System Tray & Dock menus                          │
│  - OS Dialogs: native folder / ZIP file picker              │
│  - Embedded local service coordinator                       │
├─────────────────────────────────────────────────────────────┤
│  Central Skill Engine & Local Persistence                   │
│  - Central Library: ~/.skillyar/library                     │
│  - Safe Deployment Engine (Symlink & Copy modes)            │
│  - Project Workspaces Scanner (.claude, .cursor, .gemini)   │
│  - Named Preset Manager                                     │
│  - Git Snapshot Engine (Versioned local backups)            │
│  - Personal Annotations (skillyar_personal.json)            │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Storage Architecture Decision

The reference application uses SQLite (`rusqlite`) via Tauri. We evaluated whether to introduce SQLite or use atomic JSON files with filesystem versioning:

1. **Simplicity & Inspectability:** Skillyar's data model consists of:
   - Central Skill Library (`~/.skillyar/library/<skill-name>/SKILL.md`)
   - Personal Metadata (`~/.skillyar/data/personal.json`: notes, tags, favorites)
   - Presets (`~/.skillyar/data/presets.json`)
   - Workspaces (`~/.skillyar/data/workspaces.json`)
   - Deployments Registry (`~/.skillyar/data/deployments.json`)
   - System Settings (`~/.skillyar/data/settings.json`)
2. **Reliability & Corruption Safety:** Atomic writes (write to temp file, flush to disk, atomic rename) prevent file corruption on unexpected crashes.
3. **Git Compatibility:** Storing skill definitions as plain folders in `~/.skillyar/library` enables native Git snapshots (`git init ~/.skillyar/library`) and zero-overhead Git sync without database locking issues.

**Conclusion:** Use atomic structured JSON storage for metadata and plain markdown/files for skills in `~/.skillyar/library`. This completely avoids external C-dependency compilation while ensuring 100% human-inspectable, Git-versionable backups.

---

## 5. Security & Isolation Controls

1. **Context Isolation:** Web pages running in `BrowserWindow` cannot directly access Node.js globals (`require`, `process`, `fs`).
2. **Preload Whitelist:** All desktop calls must pass through `window.skillyarDesktop` IPC channels defined in `desktop/preload.cjs`.
3. **Path Traversal Shield:** Every incoming path is validated through `pathGuard.sanitizeName` and verified to remain strictly within target boundaries.
4. **Symlink Safety:** When removing or inspecting deployed skills, `fs.lstat` / `symlink_metadata` is checked first. Unlinking a symlink only removes the pointer, never the target source files!
5. **No Script Auto-Execution:** Importing a skill from Git or ZIP extracts content strictly as static files. No lifecycle scripts (`postinstall`, shell scripts) are ever run automatically.
6. **Admin Isolation:** The Admin Control Center is accessible strictly when launched with `--admin`, maintaining complete separation from standard end-user desktop operations.

