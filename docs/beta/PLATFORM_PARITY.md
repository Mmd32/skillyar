# Skillyar — Dual-Platform Parity & Capability Matrix

**Release:** `v0.1.0-beta.1`  
**Architectural Model:** Single Core Engine / Unified UI / Platform Capability Adapter  

---

## 1. Overview

Skillyar is engineered as a unified product supporting two distinct runtimes:
1. **Runtime A — macOS Desktop Application:** Full-featured native management shell backed by local system access, native menus, AppKit tray, single-instance coordination, and real filesystem modification across 5 coding AI agents.
2. **Runtime B — Static Web Application:** Client-side zero-install browser app designed for instant discovery, prompt copying, personal organization, and guided skill deployment without fake filesystem emulation.

Both platforms share identical visual design, bilingual typography (Vazirmatn / Inter), CSS design tokens, Lucide icon systems, and local-first data privacy guarantees.

---

## 2. Feature & Capability Matrix

| Feature / Capability | Runtime A (macOS Desktop) | Runtime B (Static Web) | Web Fallback / Graceful Degradation Strategy |
| :--- | :---: | :---: | :--- |
| **Skill Discovery & Search** | ✅ Supported | ✅ Supported | Full 99-skill static catalog bundled locally (`catalog.json`). |
| **Purpose-Based Search** | ✅ Supported | ✅ Supported | In-memory token scoring & Iranian Persian stopwords filtering. |
| **Category & Agent Filters** | ✅ Supported | ✅ Supported | Instant multi-faceted filtering in memory. |
| **Technical Inspector (What/When/How)** | ✅ Supported | ✅ Supported | Rich metadata parsing from bundled manifests. |
| **Prompt Tiers (Quick / Pro / Audit)** | ✅ Supported | ✅ Supported | One-click clipboard copy (`navigator.clipboard`). |
| **Custom Prompt Generator** | ✅ Supported | ✅ Supported | Client-side prompt builder incorporating skill directives. |
| **Personal Favorites (نشان‌شده‌ها)** | ✅ Disk Storage | ✅ `localStorage` | Persists in browser storage; exportable to JSON. |
| **Personal Notes & Tags** | ✅ Disk Storage | ✅ `localStorage` | Persists in browser storage; exportable to JSON. |
| **Saved for Later** | ✅ Disk Storage | ✅ `localStorage` | Persists in browser storage; exportable to JSON. |
| **Data Export / Import** | ✅ Supported | ✅ Supported | Portable JSON backup file for personal organization data. |
| **Native Filesystem Scanning** | ✅ Real FS Scan | ❌ Unsupported | Transparently communicates lack of arbitrary FS access. |
| **1-Click Multi-Agent Deployment** | ✅ Native Copy/Symlink | ❌ Guided Mode | Provides standard path copying & instructions for agents. |
| **Agent Detection** | ✅ Real FS Paths | ⚠️ Presets Only | Displays standard agent installation target locations. |
| **Global Quick Launcher (⌘⇧K)** | ✅ Native Electron Window | ❌ In-App Only | Quick command bar accessible via `⌘K` within browser tab. |
| **Floating Edge Widget** | ✅ Native Always-on-top | ❌ In-App Only | Replaced by desktop launcher recommendation. |
| **macOS Menu Bar Tray** | ✅ AppKit Template Tray | ❌ Unsupported | Native OS menubar is platform-exclusive to macOS. |
| **Central Git Library Snapshots** | ✅ Real Git Engine | ❌ Unsupported | Version control features disabled gracefully on web. |
| **Smart Stack Detector** | ✅ Local Manifests Scan | ❌ Unsupported | Requires project directory access. |
| **Tester Feedback System** | ✅ Native + API | ✅ In-App Modal | Copies structured markdown draft or submits via API. |
| **System Diagnostics Viewer** | ✅ Native Diagnostics | ✅ Browser Diagnostics | Redacts sensitive information; captures screen/UA metrics. |

---

## 3. Honest Platform Boundaries

Skillyar adheres to strict platform transparency:
- **No Simulated Filesystem Operations:** The web app will never simulate an agent installation or claim files were written to disk.
- **Explicit Mode Badging:** The UI highlights the active runtime badge in the diagnostics and feedback modal (`macOS Desktop` vs `Web Application`).
- **Zero-Cost Deployment:** Both runtimes operate with zero required backend server subscriptions or paid cloud database dependencies.
