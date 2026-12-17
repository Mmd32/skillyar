# Skillyar Native Quick Access System — Architectural Specification

## 1. Executive Summary & Design Philosophy

Skillyar is a local-first desktop application engineered for AI-assisted builders and vibe coders. While the primary application interface governs heavy management workflows (discovery, deep inspection, multi-agent deployment, workspace scanning, and git version rollback), developers spend the majority of their working hours inside external coding environments such as Claude Code, Cursor, Antigravity, and terminal sessions.

Forcing developers to switch workspaces, navigate complex management tables, and visually locate prompt templates breaks developer flow.

The **Skillyar Native Quick Access System** resolves this friction via two distinct, lightweight entry points connected to a single local engine:
1. **Mode B — Global Keyboard Launcher**: A Spotlight/Raycast-style floating palette summoned instantly via a global OS shortcut (`Command + Shift + K` on macOS, `Ctrl + Shift + K` on Windows/Linux).
2. **Mode C — Floating Desktop Widget**: An edge-docked, always-on-top draggable 48×48px control that expands inward into a high-density quick access panel. (Strictly **disabled by default**).

### Core Principle
> **"The main application manages Skills. Quick Access makes Skills instantly accessible."**

```
┌────────────────────────────────────────────────────────────────────────┐
│                          EXTERNAL CODING WORKSPACE                     │
│               (Claude Code / Cursor / Terminal / IDE)                 │
└───────────────────────────┬────────────────────────────────────────────┘
                            │
               Summon via   │   Interact via
               ⌘+Shift+K    │   Edge Widget
                            ▼
        ┌──────────────────────────────────────────────┐
        │       SKILLYAR NATIVE QUICK ACCESS           │
        ├──────────────────────┬───────────────────────┤
        │  Mode B: Launcher    │  Mode C: Widget       │
        │  (Spotlight Palette) │  (Edge Squircle Panel)│
        └──────────────┬───────┴───────────────┬───────┘
                       │                       │
                       └───────────┬───────────┘
                                   │
                                   ▼
        ┌──────────────────────────────────────────────┐
        │        Shared QuickAccessService             │
        │   (In-Memory Index, Fuzzy Scoring, Clipboard)│
        └──────────────────────┬───────────────────────┘
                               │
                               ▼
        ┌──────────────────────────────────────────────┐
        │        Local Backend Engine & Storage        │
        │   (~/.skillyar/data/quick-access-settings)   │
        │   (app.py / Zero Cloud / Zero Telemetry)     │
        └──────────────────────────────────────────────┘
```

---

## 2. Multi-Window Architecture (Electron Main Process)

The application manages three independent `BrowserWindow` instances with distinct lifecycles, geometry constraints, and window behaviors:

| Window | Dimensions | Display Mode | Flags | Lifecycle |
| :--- | :--- | :--- | :--- | :--- |
| **Main Window** | 1360×880 (min 1024×700) | Standard macOS Window | `titleBarStyle: hiddenInset` | Primary application surface |
| **Launcher Window** | 620px wide × (110–520px) | Frameless, Transparent Acrylic | `alwaysOnTop: true`, `skipTaskbar: true` | Pre-created, hidden, summoned via hotkey, hides on blur |
| **Widget Window** | 56×56 collapsed, 415×490 expanded | Frameless, Transparent Acrylic | `alwaysOnTop: true`, `skipTaskbar: true` | Created when enabled, docked to screen edge, bounds protected |

### Dynamic Height Clamping in Launcher
The launcher window does not reserve a giant static overlay. When summoned with an empty query or single line input, it occupies a compact footprint of 110px. As the user streams keystrokes, the window calculates result row height ($52\text{px} \times N + 130\text{px}$) and calls `resizeLauncher` to dynamically expand up to a safe maximum ceiling of 520px without layout jitter.

---

## 3. Shared QuickAccessService Architecture

Both interfaces instantiate a unified client-side singleton: `window.QuickAccessService` (`static/quick-access-service.js`).

### Zero Duplicate Databases
- **Single Source of Truth**: The service hydrates directly from `/api/skills`, `/api/personal`, and `/api/quick-access/settings`.
- **In-Memory Search Index**: Pre-indexes skill names, IDs, command triggers, purpose descriptions, Persian summaries, user notes, and purpose tags.
- **Sub-Millisecond Execution**: Searches execute synchronously in memory without network trip overhead.

### Scoring Heuristics
When a user types a query string $Q$ consisting of tokens $\{t_1, t_2, \dots, t_k\}$:
1. Exact Name/ID match: $+200$
2. Exact Command Trigger match (`/name`): $+180$
3. Prefix Name match: $+80$
4. Token match in Name: $+40$
5. Token match in Command Trigger: $+35$
6. Token match in Category: $+25$
7. Token match in User Notes: $+30$
8. Token match in Purpose Tags: $+25$
9. Token match in Persian Summary: $+20$
10. Bonus if in User Favorites: $+15$
11. Bonus if Installed on active coding agent: $+10$

---

## 4. Mode C: Mathematical Docking & Bounds Model

The floating widget maintains position stability across multi-monitor topologies and screen resolution transitions.

### Edge Snapping Logic
When the user finishes dragging the widget button at coordinate $(x, y)$:
$$\text{dockEdge} = \begin{cases} \text{'left'}, & \text{if } x < \frac{W_{\text{display}}}{2} \\ \text{'right'}, & \text{if } x \ge \frac{W_{\text{display}}}{2} \end{cases}$$
$$\text{clampedY} = \max\left(Y_{\text{workArea}} + 40,\; \min\left(Y_{\text{workArea}} + H_{\text{workArea}} - 120,\; y\right)\right)$$

### Multi-Monitor Bounds Protection
When external displays are connected, disconnected, or display resolution changes occur, Electron's `screen.on('display-metrics-changed')` and `screen.on('display-removed')` handlers run `validateWidgetBounds()`. If the recorded bounds $(x, y)$ do not intersect the `workArea` of any registered display, the widget automatically re-docks against the primary display's right edge at $y = 200$, guaranteeing that the control never becomes orphaned off-screen.

---

## 5. Security Architecture & Boundary Isolation

1. **Context Isolation**: `contextIsolation: true` is strictly enforced across all three windows.
2. **Node Integration Banned**: `nodeIntegration: false` and `sandbox: true` prevent arbitrary Node.js execution from web contents.
3. **Preload IPC Channel Whitelist**: Communication passes strictly through predefined, typed invocations in `desktop/preload.cjs` (`window.skillyarQuickAccess`).
4. **Zero Cloud Telemetry**: All quick access endpoints and prompt copying logs operate strictly against local storage (`~/.skillyar/data/quick-access-settings.json` and `skillyar_personal.json`). Zero remote requests or external analytics are transmitted.

