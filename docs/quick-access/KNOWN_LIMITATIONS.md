# Skillyar Native Quick Access System — Known Limitations & OS Edge Cases

## 1. Operating System Differences

### 1.1 macOS
- **Global Shortcuts**: `CommandOrControl+Shift+K` translates to `⌘ + Shift + K`. Electron leverages macOS `NSEvent` global monitor APIs. If another application (e.g. Raycast, Alfred, or IDE hotkey overrides) has registered the identical combination at the system level, Electron's `globalShortcut.register` will return `false`, which Skillyar flags as `Shortcut Inactive / Conflict` in Settings.
- **macOS Spaces & Fullscreen Mode**: When another application enters macOS native Fullscreen Mode (allocating a dedicated Space), standard `alwaysOnTop: true` windows remain in the original desktop space by default. For users working heavily in fullscreen terminal or Xcode windows, configuring `setVisibleOnAllWorkspaces(true)` enables the widget to follow across spaces.
- **Stage Manager**: Draggable widgets dock against the physical workArea (which automatically accounts for the left Stage Manager strip when active).

### 1.2 Windows
- **Global Shortcuts**: Translates to `Ctrl + Shift + K`.
- **DWM Acrylic Transparency**: Frameless windows with `transparent: true` require the Desktop Window Manager (DWM) composition engine to remain active. On legacy Windows 7/8 or server environments with basic theme engines, transparent borders render with a solid dark fallback background.

### 1.3 Linux / X11 vs Wayland
- **X11**: Fully supports global shortcuts and transparent window composition when running a composite manager (e.g. Picom, Mutter, KWin).
- **Wayland**: Security policies in modern Wayland compositors (GNOME 40+, Sway) restrict client applications from listening to global keystrokes without explicit XWayland compatibility or user desktop portal permissions. In pure Wayland sessions, the in-app launcher trigger or Floating Widget mouse trigger should be utilized.

---

## 2. Multi-Monitor Topology Changes

### Display Disconnection & Reconnection
- When external displays (e.g. USB-C/Thunderbolt displays) are unplugged while the Floating Widget is docked on that screen:
  1. Electron receives `display-removed` or `display-metrics-changed`.
  2. `validateWidgetBounds()` validates if the widget coordinate $(x, y)$ intersects any remaining active display `workArea`.
  3. If orphaned, the widget immediately relocates to the primary display's right edge at $y = 200$.
- **Edge Case**: If displays are rearranged dynamically via macOS System Settings, snapping re-checks are debounced to avoid jitter. Users can always click **"بازنشانی موقعیت ویجت / Reset Widget Position"** in Settings.

---

## 3. High-Density Tables & Truncation

- The Quick Launcher window limits maximum height to `520px` to prevent covering the user's active editor.
- If a search query yields dozens of matches, the top 8 highest-scoring matches are surfaced in the viewport, while the rest are scrollable via keyboard arrow keys (`↓` / `↑`) or mouse scroll.
- Very long skill names (e.g. $>45$ characters) are cleanly truncated with CSS `text-overflow: ellipsis` to preserve layout geometry.

---

## 4. Web Preview Limitations (Non-Electron Browser Mode)

When previewed directly in a standard web browser at `http://localhost:4949`:
- True OS-level global shortcuts (firing when Chrome or Safari is minimized) cannot function due to web browser sandbox security boundaries.
- The Floating Widget cannot float outside the browser viewport without the native Electron shell.
- In browser mode, testing is conducted via `/quick-launcher.html`, `/floating-widget.html`, or clicking **"تست و اجرای لانچر"** inside the Settings card.

