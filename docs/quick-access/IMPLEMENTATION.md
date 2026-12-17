# Skillyar Native Quick Access System — Implementation Guide

## 1. File Structure & Deliverables

The implementation spans the backend server, shared client engines, dedicated window layouts, and the Electron desktop layer:

```
├── app.py                             # Quick Access settings API & open-main handlers
├── desktop/
│   ├── main.cjs                       # Multi-window controller, globalShortcut, bounds validation
│   └── preload.cjs                    # ContextBridge security bridge (window.skillyarQuickAccess)
├── static/
│   ├── quick-access-service.js        # Shared indexing, scoring, prompt copying, state engine
│   ├── quick-launcher.html            # Standalone Mode B Spotlight palette window
│   ├── quick-launcher.css             # Acrylic vibrancy, frosted glass, 60-30-10 styling
│   ├── quick-launcher.js              # Keyboard navigation, dynamic sizing, search streaming
│   ├── floating-widget.html           # Standalone Mode C edge widget & inward panel
│   ├── floating-widget.css            # 48px squircle, inward expansion, tab styling
│   ├── floating-widget.js             # Dragging, edge-snapping, click toggle, prompt copy
│   ├── index.html                     # Settings -> Quick Access System configuration card
│   └── app.js                         # Settings card event bindings & deep-link listener
└── docs/quick-access/
    ├── ARCHITECTURE.md                # System topology and multi-window specifications
    ├── IMPLEMENTATION.md              # Detailed implementation notes & configuration guide
    ├── TEST_RESULTS.md                # Full test results and QA scenario coverage
    └── KNOWN_LIMITATIONS.md           # Operating system and window manager constraints
```

---

## 2. API Endpoints Implementation (`app.py`)

All quick access endpoints are local-first and persist settings to `~/.skillyar/data/quick-access-settings.json`:

### `GET /api/quick-access/settings`
Returns current quick access settings:
```json
{
  "status": "ok",
  "settings": {
    "shortcut": "CommandOrControl+Shift+K",
    "widgetEnabled": false,
    "widgetEdge": "right",
    "widgetPosition": { "x": null, "y": 200 },
    "alwaysOnTop": true,
    "autoDismissOnCopy": true,
    "theme": "system",
    "compactHeight": 110,
    "maxExpandedHeight": 500,
    "maxResults": 8
  }
}
```

### `POST /api/quick-access/settings`
Updates quick access preferences atomically, safely filtering keys against an allowed set (`shortcut`, `widgetEnabled`, `widgetEdge`, `widgetPosition`, `alwaysOnTop`, `autoDismissOnCopy`, `theme`).

### `POST /api/quick-access/reset-position`
Resets the floating desktop widget position back to default right edge coordinates:
```json
{
  "status": "ok",
  "settings": {
    "widgetEdge": "right",
    "widgetPosition": { "x": null, "y": 200 }
  }
}
```

### `POST /api/quick-access/open-main`
Accepts `{ "skill_id": "anti-ui-slop", "view": "viewMySkills" }` and writes a transient signal to `~/.skillyar/data/pending-open.json`. If running inside the desktop Electron shell, IPC directly focuses the window and navigates to the skill.

---

## 3. Mode B: Global Keyboard Launcher

### Layout & Sizing
- **Width**: `620px` (optimized for readability and high-density metadata).
- **Initial Height**: `110px` (when search query is empty).
- **Expanded Height**: Calculated dynamically based on results count ($\min(520\text{px}, 110\text{px} + N \times 52\text{px})$).
- **Window Centering**: Positioned at horizontal center of active monitor and vertical 22% mark (matching macOS Spotlight / Raycast ergonomic standards).

### Keyboard Interaction Map
| Key / Combination | Action | Behavior |
| :--- | :--- | :--- |
| `↑` (Arrow Up) | Move selection up | Decrements `selectedIndex` with circular wrap-around |
| `↓` (Arrow Down) | Move selection down | Increments `selectedIndex` with circular wrap-around |
| `Enter` (`↵`) | Primary Action | Copies prompt template to clipboard; shows toast notification |
| `Cmd + Enter` / `Ctrl + Enter` | Secondary Action | Brings Skillyar main window to front and opens detail modal |
| `Tab` | Cycle Filters | Cycles through `All` → `Recent` → `Favorites` → `Installed` |
| `Esc` | Dismiss / Clear | Clears active query; if query already empty, dismisses window |
| Window Blur | Auto-dismiss | Automatically hides launcher when clicking outside |

---

## 4. Mode C: Floating Desktop Widget

### States
1. **Collapsed State**:
   - `48×48px` circular squircle with subtle frosted acrylic glass (`rgba(11, 15, 23, 0.92)`).
   - Skillyar Flame logo with micro-hover scaling ($1.04\times$).
   - Draggable along screen edge; snaps automatically to nearest edge (`left` or `right`) upon mouse release.
2. **Expanded State**:
   - Inward-expanding panel (`350px` wide × up to `480px` high).
   - If docked on Right: panel opens towards Left.
   - If docked on Left: panel opens towards Right.
   - Header with Skillyar title, "Open in Skillyar" deep-link button, and collapse button.
   - Quick search input, category tabs (`Recent`, `Favorites`, `All`), and skill list.
   - Single-click prompt copy with instant checkmark feedback ("✓ کپی شد").

---

## 5. Settings Integration (`viewSettings`)

A dedicated card has been integrated into the system settings view:
- **Card ID**: `#settingsQuickAccessCard`
- **Shortcut Display**: Current global shortcut displayed with `<kbd>` tags.
- **Shortcut Status Badge**: Indicates if the hotkey was successfully registered in the OS or if a conflict occurred.
- **Test Launcher Button**: `testQuickLauncher()` allows immediate testing from within the settings interface.
- **Floating Widget Toggle**: Enabled/Disabled switch (**strictly default OFF**).
- **Preferred Edge Selector**: Dropdown to toggle between Right Edge and Left Edge.
- **Reset Position Button**: Restores factory coordinates immediately.

---

## 6. How to Run & Preview

### Native Desktop Mode
```bash
npm run desktop
```
Summon the launcher with `⌘ + Shift + K` from anywhere in macOS.

### Browser Development Preview
```bash
python3 app.py --admin
```
Navigate to:
- Main app settings: `http://localhost:4949/#viewSettings`
- Quick launcher standalone: `http://localhost:4949/quick-launcher.html`
- Floating widget standalone: `http://localhost:4949/floating-widget.html`

