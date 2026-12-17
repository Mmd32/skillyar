/**
 * Skillyar Desktop Main Process (macOS Native Integration)
 * Governs BrowserWindow lifecycle, native system tray, native menus,
 * file pickers, and security isolation.
 */

const { app, BrowserWindow, dialog, shell, ipcMain, Menu, Tray, nativeImage, globalShortcut, screen, nativeTheme, Notification, systemPreferences } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const http = require('http');
const { spawn } = require('child_process');

// Enforce single instance: prevents multiple Electron processes and duplicate tray icons
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
  process.exit(0);
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

let mainWindow = null;
let settingsWindow = null;
let menuLang = 'fa';
let launcherWindow = null;
let widgetWindow = null;
let popoverWindow = null;
let tray = null;
let backendProcess = null;
let currentShortcut = 'CommandOrControl+Shift+K';

const SKILLYAR_DIR = path.join(os.homedir(), '.skillyar');
const DATA_DIR = path.join(SKILLYAR_DIR, 'data');
const WINDOW_STATE_FILE = path.join(DATA_DIR, 'window-state.json');
const QUICK_ACCESS_SETTINGS_FILE = path.join(DATA_DIR, 'quick-access-settings.json');
const BACKEND_URL = 'http://127.0.0.1:4949';

function ensureDirectories() {
  if (!fs.existsSync(SKILLYAR_DIR)) fs.mkdirSync(SKILLYAR_DIR, { recursive: true });
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadQuickAccessSettings() {
  try {
    if (fs.existsSync(QUICK_ACCESS_SETTINGS_FILE)) {
      return JSON.parse(fs.readFileSync(QUICK_ACCESS_SETTINGS_FILE, 'utf8'));
    }
  } catch (e) {
    console.warn('Could not read quick access settings:', e);
  }
  return {
    shortcut: 'CommandOrControl+Shift+K',
    widgetEnabled: false,
    widgetEdge: 'right',
    widgetPosition: { x: null, y: 200 },
    alwaysOnTop: true,
    autoDismissOnCopy: true
  };
}

function saveQuickAccessSettings(settings) {
  try {
    ensureDirectories();
    fs.writeFileSync(QUICK_ACCESS_SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf8');
  } catch (e) {
    console.warn('Could not save quick access settings:', e);
  }
}

function loadWindowState() {
  try {
    if (fs.existsSync(WINDOW_STATE_FILE)) {
      return JSON.parse(fs.readFileSync(WINDOW_STATE_FILE, 'utf8'));
    }
  } catch (e) {
    console.warn('Could not read window state:', e);
  }
  return { width: 1360, height: 880, x: undefined, y: undefined };
}

function saveWindowState() {
  if (!mainWindow) return;
  try {
    const bounds = mainWindow.getBounds();
    fs.writeFileSync(WINDOW_STATE_FILE, JSON.stringify(bounds, null, 2), 'utf8');
  } catch (e) {
    console.warn('Could not save window state:', e);
  }
}

function checkBackendAlive() {
  return new Promise((resolve) => {
    const req = http.get(`${BACKEND_URL}/api/overview`, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensureBackendRunning() {
  const isAlive = await checkBackendAlive();
  if (isAlive) {
    console.log('Skillyar backend is already active on port 4949.');
    return;
  }

  console.log('Spawning Skillyar backend process...');
  const appPyPath = path.join(__dirname, '..', 'app.py');
  
  backendProcess = spawn('python3', [appPyPath, '--admin'], {
    cwd: path.join(__dirname, '..'),
    stdio: 'ignore',
    detached: false
  });

  // Wait for server to become responsive
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 250));
    if (await checkBackendAlive()) {
      console.log('Backend successfully initialized.');
      break;
    }
  }
}

function createMainWindow() {
  const windowState = loadWindowState();
  const iconPath = path.join(__dirname, 'assets', 'icon.png');

  mainWindow = new BrowserWindow({
    width: windowState.width || 1360,
    height: windowState.height || 880,
    x: windowState.x,
    y: windowState.y,
    minWidth: 1024,
    minHeight: 700,
    title: 'Skillyar — AI Skills Companion',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    backgroundColor: '#00000000',
    vibrancy: 'under-window',
    visualEffectState: 'active',
    show: false,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 18, y: 18 },
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  mainWindow.loadURL(BACKEND_URL);

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    applyTransparencyPreference();
  });

  mainWindow.on('close', () => {
    saveWindowState();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Open external links securely in user's default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
}

// ----------------- Quick Launcher Window Manager -----------------

function createLauncherWindow() {
  if (launcherWindow) return launcherWindow;

  launcherWindow = new BrowserWindow({
    width: 620,
    height: 110,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  launcherWindow.loadURL(`${BACKEND_URL}/quick-launcher.html`);

  launcherWindow.on('blur', () => {
    if (!launcherWindow.webContents.isDevToolsOpened()) {
      launcherWindow.hide();
    }
  });

  launcherWindow.on('closed', () => {
    launcherWindow = null;
  });

  return launcherWindow;
}

function centerLauncher() {
  if (!launcherWindow) return;
  try {
    const cursor = screen.getCursorScreenPoint();
    const currentDisplay = screen.getDisplayNearestPoint(cursor);
    const bounds = currentDisplay.workArea;
    const windowBounds = launcherWindow.getBounds();
    const x = Math.round(bounds.x + (bounds.width - windowBounds.width) / 2);
    const y = Math.round(bounds.y + (bounds.height * 0.22));
    launcherWindow.setPosition(x, y);
  } catch (e) {
    console.warn('Error centering launcher:', e);
  }
}

function toggleLauncher() {
  if (!launcherWindow) {
    createLauncherWindow();
  }
  if (launcherWindow.isVisible()) {
    launcherWindow.hide();
  } else {
    centerLauncher();
    launcherWindow.show();
    launcherWindow.focus();
  }
}

function showLauncher() {
  if (!launcherWindow) createLauncherWindow();
  centerLauncher();
  launcherWindow.show();
  launcherWindow.focus();
}

function hideLauncher() {
  if (launcherWindow && launcherWindow.isVisible()) {
    launcherWindow.hide();
  }
}

function resizeLauncher({ width, height }) {
  if (!launcherWindow) return;
  const currentBounds = launcherWindow.getBounds();
  const newWidth = width || currentBounds.width;
  const newHeight = height || currentBounds.height;
  launcherWindow.setSize(newWidth, Math.min(540, Math.max(90, newHeight)));
}

// ----------------- Floating Desktop Widget Manager -----------------

function createWidgetWindow() {
  if (widgetWindow) return widgetWindow;

  const settings = loadQuickAccessSettings();
  const primaryDisplay = screen.getPrimaryDisplay();
  const workArea = primaryDisplay.workArea;

  const edge = settings.widgetEdge || 'right';
  const initialY = (settings.widgetPosition && typeof settings.widgetPosition.y === 'number')
    ? Math.max(workArea.y + 40, Math.min(workArea.y + workArea.height - 100, settings.widgetPosition.y))
    : workArea.y + 200;

  const initialX = edge === 'left' ? workArea.x : (workArea.x + workArea.width - 56);

  widgetWindow = new BrowserWindow({
    width: 56,
    height: 56,
    x: initialX,
    y: initialY,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    alwaysOnTop: settings.alwaysOnTop !== false,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  widgetWindow.loadURL(`${BACKEND_URL}/floating-widget.html`);

  widgetWindow.once('ready-to-show', () => {
    if (settings.widgetEnabled) {
      widgetWindow.showInactive();
    }
  });

  widgetWindow.on('closed', () => {
    widgetWindow = null;
  });

  return widgetWindow;
}

function toggleWidget(enabled) {
  const settings = loadQuickAccessSettings();
  settings.widgetEnabled = !!enabled;
  saveQuickAccessSettings(settings);

  if (enabled) {
    if (!widgetWindow) {
      createWidgetWindow();
    }
    widgetWindow.showInactive();
  } else {
    if (widgetWindow) {
      widgetWindow.hide();
    }
  }
}

function updateWidgetBounds({ expanded, edge, y }) {
  if (!widgetWindow) return;
  const currentBounds = widgetWindow.getBounds();
  const currentDisplay = screen.getDisplayNearestPoint({ x: currentBounds.x, y: currentBounds.y });
  const workArea = currentDisplay.workArea;

  const newEdge = edge || (currentBounds.x < (workArea.x + workArea.width / 2) ? 'left' : 'right');
  const targetY = typeof y === 'number' 
    ? Math.max(workArea.y + 40, Math.min(workArea.y + workArea.height - 120, y))
    : currentBounds.y;

  if (expanded) {
    const expandedWidth = 415;
    const expandedHeight = 490;
    let targetX = workArea.x;

    if (newEdge === 'right') {
      targetX = workArea.x + workArea.width - expandedWidth;
    } else {
      targetX = workArea.x;
    }

    widgetWindow.setBounds({
      x: targetX,
      y: Math.min(targetY, workArea.y + workArea.height - expandedHeight - 10),
      width: expandedWidth,
      height: expandedHeight
    });
  } else {
    const collapsedX = newEdge === 'right' 
      ? (workArea.x + workArea.width - 56) 
      : workArea.x;

    widgetWindow.setBounds({
      x: collapsedX,
      y: targetY,
      width: 56,
      height: 56
    });
  }
}

function validateWidgetBounds() {
  if (!widgetWindow) return;
  try {
    const displays = screen.getAllDisplays();
    const bounds = widgetWindow.getBounds();
    const isVisibleOnAny = displays.some(d => {
      const w = d.workArea;
      return (
        bounds.x >= w.x - 20 &&
        bounds.x <= (w.x + w.width) &&
        bounds.y >= w.y - 20 &&
        bounds.y <= (w.y + w.height)
      );
    });

    if (!isVisibleOnAny) {
      const primary = screen.getPrimaryDisplay().workArea;
      widgetWindow.setBounds({
        x: primary.x + primary.width - 56,
        y: primary.y + 200,
        width: 56,
        height: 56
      });
    }
  } catch (e) {
    console.warn('Error validating widget bounds:', e);
  }
}

// ----------------- Global Shortcut Registration -----------------

function registerGlobalShortcut(shortcutKey) {
  try {
    if (currentShortcut) {
      try { globalShortcut.unregister(currentShortcut); } catch (e) {}
    }
    const cleanKey = shortcutKey || 'CommandOrControl+Shift+K';
    const isRegistered = globalShortcut.register(cleanKey, () => {
      toggleLauncher();
    });

    if (isRegistered) {
      currentShortcut = cleanKey;
      console.log(`Global shortcut registered: ${cleanKey}`);
      return { success: true, shortcut: cleanKey };
    } else {
      console.warn(`Shortcut conflict detected for "${cleanKey}".`);
      return { success: false, error: 'conflict', shortcut: cleanKey };
    }
  } catch (err) {
    console.error('Error during shortcut registration:', err);
    return { success: false, error: err.message, shortcut: shortcutKey };
  }
}

// Menu labels are written as "فارسی (English)"; show one language at a time.
function localizeMenuLabel(label) {
  const m = /^(.*?)\s*\(([A-Za-z][^)]*)\)\s*$/.exec(label);
  if (!m) return label;
  const ellipsis = /\.\.\.$/.test(m[1]) ? '\u2026' : '';
  const fa = m[1].replace(/\.\.\.$/, '') + ellipsis;
  return menuLang === 'en' ? m[2] + ellipsis : fa;
}

function localizeMenuTemplate(items) {
  return items.map((item) => {
    const out = { ...item };
    if (typeof out.label === 'string') out.label = localizeMenuLabel(out.label);
    if (Array.isArray(out.submenu)) out.submenu = localizeMenuTemplate(out.submenu);
    return out;
  });
}

// Settings live in their own window (App menu > Settings, Cmd+,)
function openSettingsWindow() {
  if (settingsWindow) {
    settingsWindow.show();
    settingsWindow.focus();
    return;
  }

  settingsWindow = new BrowserWindow({
    width: 780,
    height: 660,
    minWidth: 640,
    minHeight: 480,
    title: menuLang === 'en' ? 'Skillyar Settings' : 'تنظیمات اسکیلیار',
    backgroundColor: '#0b0f17',
    show: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 18, y: 18 },
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  settingsWindow.loadURL(`${BACKEND_URL}/?window=settings`);
  settingsWindow.once('ready-to-show', () => settingsWindow.show());
  settingsWindow.on('closed', () => { settingsWindow = null; });
}

// Honor the macOS "Reduce transparency" accessibility setting.
function applyTransparencyPreference() {
  const reduce = !!nativeTheme.prefersReducedTransparency;
  for (const win of [mainWindow, settingsWindow]) {
    if (!win || win.isDestroyed()) continue;
    try { win.setVibrancy(reduce ? null : 'under-window'); } catch (e) { /* unsupported */ }
    win.webContents.send('app:reduce-transparency', reduce);
  }
}

// ----------------- macOS Menu Bar Tray Popover -----------------

function createTrayPopoverWindow() {
  if (popoverWindow && !popoverWindow.isDestroyed()) return popoverWindow;

  popoverWindow = new BrowserWindow({
    width: 360,
    height: 480,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: true,
    vibrancy: 'popover',
    visualEffectState: 'active',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  popoverWindow.loadURL(`${BACKEND_URL}/tray-popover.html`);

  popoverWindow.on('blur', () => {
    if (popoverWindow && !popoverWindow.isDestroyed() && !popoverWindow.webContents.isDevToolsOpened()) {
      popoverWindow.hide();
    }
  });

  popoverWindow.on('closed', () => {
    popoverWindow = null;
  });

  return popoverWindow;
}

function toggleTrayPopover() {
  if (!tray) return;
  if (!popoverWindow || popoverWindow.isDestroyed()) {
    createTrayPopoverWindow();
  }

  if (popoverWindow.isVisible()) {
    popoverWindow.hide();
    return;
  }

  try {
    const trayBounds = tray.getBounds();
    const popoverBounds = popoverWindow.getBounds();
    const currentDisplay = screen.getDisplayNearestPoint({ x: trayBounds.x, y: trayBounds.y });
    const workArea = currentDisplay.workArea;

    let x = Math.round(trayBounds.x + (trayBounds.width / 2) - (popoverBounds.width / 2));
    x = Math.max(workArea.x + 8, Math.min(x, workArea.x + workArea.width - popoverBounds.width - 8));
    const y = Math.round(trayBounds.y + trayBounds.height + 4);

    popoverWindow.setPosition(x, y);
    popoverWindow.show();
    popoverWindow.focus();
  } catch (err) {
    console.warn('Error positioning tray popover:', err);
    popoverWindow.show();
  }
}

function createApplicationMenu() {
  const isMac = process.platform === 'darwin';

  const template = [
    ...(isMac
      ? [{
          label: 'Skillyar',
          submenu: [
            { role: 'about', label: 'درباره اسکیل‌یار (About Skillyar)' },
            { type: 'separator' },
            {
              label: 'تنظیمات... (Settings)',
              accelerator: 'CmdOrCtrl+,',
              click: () => openSettingsWindow()
            },
            { type: 'separator' },
            { role: 'services', label: 'سرویس‌ها (Services)' },
            { type: 'separator' },
            { role: 'hide', label: 'مخفی کردن اسکیل‌یار (Hide Skillyar)' },
            { role: 'hideOthers', label: 'مخفی کردن سایر پنجره‌ها (Hide Others)' },
            { role: 'unhide', label: 'نمایش همه (Show All)' },
            { type: 'separator' },
            { role: 'quit', label: 'خروج از اسکیل‌یار (Quit Skillyar)' }
          ]
        }]
      : []),
    {
      label: 'پرونده (File)',
      submenu: [
        {
          label: 'مهارت جدید... (New Skill)',
          accelerator: 'CmdOrCtrl+N',
          click: () => mainWindow?.webContents.send('action:navigate', 'newSkill')
        },
        {
          label: 'اسکن مجدد مهارت‌ها (Rescan)',
          accelerator: 'CmdOrCtrl+R',
          click: () => mainWindow?.webContents.send('action:rescan')
        },
        {
          label: 'پالت فرمان سریع (Command Palette)',
          accelerator: 'CmdOrCtrl+K',
          click: () => mainWindow?.webContents.send('action:navigate', 'search')
        },
        { type: 'separator' },
        { role: 'close', label: 'بستن پنجره (Close Window)' }
      ]
    },
    {
      label: 'ویرایش (Edit)',
      submenu: [
        { role: 'undo', label: 'خنثی‌سازی (Undo)' },
        { role: 'redo', label: 'انجام دوباره (Redo)' },
        { type: 'separator' },
        { role: 'cut', label: 'برش (Cut)' },
        { role: 'copy', label: 'کپی (Copy)' },
        { role: 'paste', label: 'چسباندن (Paste)' },
        { role: 'selectAll', label: 'انتخاب همه (Select All)' }
      ]
    },
    {
      label: 'نمایش (View)',
      submenu: [
        {
          label: 'نمای کلی (Overview)',
          accelerator: 'CmdOrCtrl+1',
          click: () => mainWindow?.webContents.send('action:navigate', 'viewOverview')
        },
        {
          label: 'مهارت‌های من (My Skills)',
          accelerator: 'CmdOrCtrl+2',
          click: () => mainWindow?.webContents.send('action:navigate', 'viewMySkills')
        },
        {
          label: 'ورک‌اسپیس ایجنت‌ها (Agents)',
          accelerator: 'CmdOrCtrl+3',
          click: () => mainWindow?.webContents.send('action:navigate', 'viewAgents')
        },
        {
          label: 'کاوش مهارت‌ها (Discover)',
          accelerator: 'CmdOrCtrl+4',
          click: () => mainWindow?.webContents.send('action:navigate', 'viewDiscover')
        },
        { type: 'separator' },
        {
          label: 'نمایش/پنهان کردن نوار کناری (Toggle Sidebar)',
          accelerator: 'CmdOrCtrl+Alt+S',
          click: () => mainWindow?.webContents.send('action:navigate', 'toggleSidebar')
        },
        { type: 'separator' },
        {
          label: 'لانچر سریع دسکتاپ (Quick Launcher)',
          accelerator: 'CmdOrCtrl+Shift+K',
          click: () => toggleLauncher()
        },
        {
          label: 'ویجت شناور کنار صفحه (Floating Widget)',
          click: () => {
            const isVisible = widgetWindow && widgetWindow.isVisible();
            toggleWidget(!isVisible);
          }
        },
        { type: 'separator' },
        { role: 'resetZoom', label: 'اندازه واقعی (Actual Size)' },
        { role: 'zoomIn', label: 'بزرگ‌نمایی (Zoom In)' },
        { role: 'zoomOut', label: 'کوچک‌نمایی (Zoom Out)' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'حالت تمام‌صفحه (Toggle Full Screen)' },
        { role: 'toggleDevTools', label: 'ابزارهای توسعه (Developer Tools)' }
      ]
    },
    {
      label: 'پنجره (Window)',
      submenu: [
        { role: 'minimize', label: 'کوچک کردن (Minimize)' },
        { role: 'zoom', label: 'بزرگ‌نمایی (Zoom)' },
        { type: 'separator' },
        { role: 'front', label: 'آوردن همه به جلو (Bring All to Front)' }
      ]
    },
    {
      label: 'راهنما (Help)',
      submenu: [
        {
          label: 'مستندات کامل اسکیل‌یار (Documentation)',
          click: () => shell.openExternal('https://github.com/xingkongliang/skills-manager')
        },
        {
          label: 'پوشه مخزن محلی اسکیل‌یار (~/.skillyar)',
          click: () => shell.openPath(SKILLYAR_DIR)
        },
        {
          label: 'پوشه مرکزی مهارت‌ها (Central Library)',
          click: () => shell.openPath(path.join(SKILLYAR_DIR, 'library'))
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(localizeMenuTemplate(template));
  Menu.setApplicationMenu(menu);
}

function createTray() {
  if (tray) return; // Prevent duplicate tray icons in macOS menu bar

  try {
    // Prefer clean macOS template image: automatic light/dark adaptation, 100% transparent background
    const templatePath = path.join(__dirname, 'assets', 'trayTemplate.png');
    const colorPath = path.join(__dirname, 'assets', 'tray@2x.png');

    let trayIcon = nativeImage.createEmpty();
    if (fs.existsSync(templatePath)) {
      trayIcon = nativeImage.createFromPath(templatePath);
      // Explicitly mark as template image for macOS:
      // In dark mode: renders white. In light mode: renders black.
      // Zero background box, zero white border artifacts!
      trayIcon.setTemplateImage(true);
    } else if (fs.existsSync(colorPath)) {
      trayIcon = nativeImage.createFromPath(colorPath).resize({ width: 18, height: 18, quality: 'best' });
    }

    tray = new Tray(trayIcon);
    tray.setToolTip('Skillyar — AI Skills Companion');

    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'نمایش اسکیل‌یار (Show Skillyar)',
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          } else {
            createMainWindow();
          }
        }
      },
      {
        label: 'پاپ‌اور منوبار (Menu Bar Popover)',
        click: () => toggleTrayPopover()
      },
      {
        label: 'اسکن مجدد مهارت‌ها (Rescan)',
        click: () => mainWindow?.webContents.send('action:rescan')
      },
      {
        label: 'باز کردن پوشه کتابخانه (~/.skillyar)',
        click: () => shell.openPath(path.join(SKILLYAR_DIR, 'library'))
      },
      { type: 'separator' },
      {
        label: 'خروج (Quit)',
        click: () => app.quit()
      }
    ]);

    tray.on('click', () => {
      toggleTrayPopover();
    });
    tray.on('right-click', () => {
      tray.popUpContextMenu(contextMenu);
    });
  } catch (e) {
    console.warn('Could not initialize tray icon:', e);
  }
}

// ----------------- IPC Handlers -----------------

function registerIpcHandlers() {
  ipcMain.handle('app:open-settings', () => { openSettingsWindow(); });
  ipcMain.handle('app:show-main-window', () => {
    if (!mainWindow) {
      createMainWindow();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
    return true;
  });
  ipcMain.handle('app:navigate-to', (event, viewId) => {
    if (!mainWindow) {
      createMainWindow();
    }
    mainWindow.show();
    mainWindow.focus();
    mainWindow.webContents.send('action:navigate', viewId);
    return true;
  });
  ipcMain.on('app:set-language', (event, lang) => {
    const next = lang === 'en' ? 'en' : 'fa';
    if (next === menuLang) return;
    menuLang = next;
    createApplicationMenu();
    if (settingsWindow) settingsWindow.setTitle(next === 'en' ? 'Skillyar Settings' : 'تنظیمات اسکیلیار');
  });

  ipcMain.on('app:notify', (event, payload) => {
    if (!Notification.isSupported()) return;
    const anyFocused = BrowserWindow.getAllWindows().some((w) => w.isFocused());
    if (anyFocused) return;
    const n = new Notification({ title: String(payload?.title || 'Skillyar'), body: String(payload?.body || ''), silent: true });
    n.on('click', () => { if (mainWindow) { mainWindow.show(); mainWindow.focus(); } });
    n.show();
  });

  ipcMain.handle('app:get-accent', () => {
    try {
      if (process.platform !== 'darwin') return null;
      const rgba = systemPreferences.getAccentColor();
      return rgba ? `#${rgba.slice(0, 6)}` : null;
    } catch (e) { return null; }
  });
  if (process.platform === 'darwin') {
    systemPreferences.on('accent-color-changed', (event, color) => {
      const hex = color ? `#${String(color).slice(0, 6)}` : null;
      BrowserWindow.getAllWindows().forEach((w) => { if (!w.isDestroyed()) w.webContents.send('app:accent-changed', hex); });
    });
  }

  // 1. Pick Directory Dialog
  ipcMain.handle('dialog:pick-folder', async (event, options = {}) => {
    if (!mainWindow) return null;
    const res = await dialog.showOpenDialog(mainWindow, {
      title: options.title || 'انتخاب پوشه مهارت یا پروژه',
      properties: ['openDirectory', 'createDirectory'],
      defaultPath: options.defaultPath || os.homedir()
    });
    if (res.canceled || res.filePaths.length === 0) return null;
    return res.filePaths[0];
  });

  // 2. Pick Archive Dialog (.zip, .skill)
  ipcMain.handle('dialog:pick-archive', async (event, options = {}) => {
    if (!mainWindow) return null;
    const res = await dialog.showOpenDialog(mainWindow, {
      title: options.title || 'انتخاب فایل آرشیو مهارت (.zip / .skill)',
      properties: ['openFile'],
      filters: [{ name: 'Skill Archives', extensions: ['zip', 'skill', 'tar.gz'] }],
      defaultPath: options.defaultPath || os.homedir()
    });
    if (res.canceled || res.filePaths.length === 0) return null;
    return res.filePaths[0];
  });

  // 3. Open External URL Safely
  ipcMain.handle('shell:open-external', async (event, url) => {
    if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
      await shell.openExternal(url);
      return true;
    }
    return false;
  });

  // 4. Reveal in macOS Finder
  ipcMain.handle('shell:reveal-path', async (event, targetPath) => {
    if (typeof targetPath === 'string' && fs.existsSync(targetPath)) {
      shell.showItemInFolder(targetPath);
      return true;
    }
    return false;
  });

  // 5. App & Platform Info
  ipcMain.handle('app:get-info', () => {
    return {
      version: app.getVersion(),
      platform: process.platform,
      arch: process.arch,
      skillyarDir: SKILLYAR_DIR,
      isDesktop: true
    };
  });

  // 6. Restart App
  ipcMain.handle('app:restart', () => {
    app.relaunch();
    app.exit(0);
  });

  // 6.1 Native AppKit Context Menu for Skills
  ipcMain.handle('contextmenu:show-skill-menu', async (event, skillData = {}) => {
    return new Promise((resolve) => {
      const isFav = !!skillData.isFavorite;
      const hasPrompt = !!skillData.hasPrompt;
      const isMac = process.platform === 'darwin';

      const menu = Menu.buildFromTemplate([
        {
          label: '📋  رونوشت پرامپت اجرای سریع (Copy Prompt)',
          enabled: hasPrompt !== false,
          click: () => resolve({ action: 'copy-prompt', skillId: skillData.id })
        },
        {
          label: isFav ? '⭐️  حذف از نشان‌شده‌ها (Unfavorite)' : '⭐️  افزودن به نشان‌شده‌ها (Favorite)',
          click: () => resolve({ action: 'toggle-favorite', skillId: skillData.id })
        },
        { type: 'separator' },
        {
          label: 'ℹ️  مشاهده شناسنامه فنی مهارت (View Details)',
          click: () => resolve({ action: 'view-details', skillId: skillData.id })
        },
        {
          label: '🚀  استقرار روی ایجنت‌ها (Deploy)',
          click: () => resolve({ action: 'deploy', skillId: skillData.id })
        },
        ...(skillData.path && fs.existsSync(skillData.path) ? [
          { type: 'separator' },
          {
            label: '📂  نمایش در فایندر مک (Reveal in Finder)',
            click: () => {
              shell.showItemInFolder(skillData.path);
              resolve({ action: 'reveal-finder', skillId: skillData.id, path: skillData.path });
            }
          }
        ] : []),
        { type: 'separator' },
        {
          label: '🗑  حذف مهارت (Delete Skill)',
          click: () => resolve({ action: 'delete', skillId: skillData.id })
        }
      ]);

      const win = BrowserWindow.fromWebContents(event.sender);
      menu.popup({
        window: win,
        callback: () => resolve({ action: 'closed' })
      });
    });
  });

  // 7. Quick Access & Global Launcher IPC
  ipcMain.handle('quick-access:toggle-launcher', () => {
    toggleLauncher();
    return true;
  });

  ipcMain.handle('quick-access:show-launcher', () => {
    showLauncher();
    return true;
  });

  ipcMain.handle('quick-access:hide-launcher', () => {
    hideLauncher();
    return true;
  });

  ipcMain.handle('quick-access:resize-launcher', (event, bounds) => {
    resizeLauncher(bounds || {});
    return true;
  });

  ipcMain.handle('quick-access:toggle-widget', (event, enabled) => {
    toggleWidget(enabled);
    return true;
  });

  ipcMain.handle('quick-access:update-widget-bounds', (event, data) => {
    updateWidgetBounds(data || {});
    return true;
  });

  ipcMain.handle('quick-access:get-screen-bounds', () => {
    const primary = screen.getPrimaryDisplay();
    return {
      workArea: primary.workArea,
      bounds: primary.bounds
    };
  });

  ipcMain.handle('quick-access:check-shortcut', (event, shortcut) => {
    const isReg = globalShortcut.isRegistered(shortcut || currentShortcut);
    return { registered: isReg, current: currentShortcut };
  });

  ipcMain.handle('quick-access:set-shortcut', (event, shortcut) => {
    const res = registerGlobalShortcut(shortcut);
    if (res.success) {
      const settings = loadQuickAccessSettings();
      settings.shortcut = shortcut;
      saveQuickAccessSettings(settings);
    }
    return res;
  });

  ipcMain.handle('quick-access:reset-widget-position', () => {
    const primary = screen.getPrimaryDisplay().workArea;
    const settings = loadQuickAccessSettings();
    settings.widgetPosition = { x: null, y: 200 };
    settings.widgetEdge = 'right';
    saveQuickAccessSettings(settings);
    if (widgetWindow) {
      widgetWindow.setBounds({
        x: primary.x + primary.width - 56,
        y: primary.y + 200,
        width: 56,
        height: 56
      });
    }
    return { ok: true, settings };
  });

  ipcMain.handle('quick-access:open-skill-in-main', (event, { skillId, view }) => {
    if (!mainWindow) {
      createMainWindow();
    }
    mainWindow.show();
    mainWindow.focus();
    if (skillId || view) {
      mainWindow.webContents.send('quick-access:navigate-skill', { skillId, view: view || 'viewMySkills' });
    }
    hideLauncher();
    return true;
  });
}

// ----------------- App Lifecycle -----------------

app.whenReady().then(async () => {
  ensureDirectories();

  // Set macOS Dock Icon
  const dockIconPath = path.join(__dirname, 'assets', 'icon.png');
  if (process.platform === 'darwin' && app.dock && fs.existsSync(dockIconPath)) {
    try {
      app.dock.setIcon(dockIconPath);
    } catch (e) {
      console.warn('Could not set macOS dock icon:', e);
    }
  }

  await ensureBackendRunning();
  registerIpcHandlers();
  createApplicationMenu();
  createTray();
  createMainWindow();

  // Initialize Quick Access Launcher & Widget
  createLauncherWindow();
  const qaSettings = loadQuickAccessSettings();
  registerGlobalShortcut(qaSettings.shortcut || 'CommandOrControl+Shift+K');
  if (qaSettings.widgetEnabled) {
    createWidgetWindow();
  }

  nativeTheme.on('updated', applyTransparencyPreference);
  screen.on('display-metrics-changed', validateWidgetBounds);
  screen.on('display-removed', validateWidgetBounds);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    } else if (mainWindow) {
      mainWindow.show();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  try {
    globalShortcut.unregisterAll();
  } catch (e) {}

  if (tray) {
    try { tray.destroy(); } catch (e) {}
    tray = null;
  }

  if (backendProcess) {
    try {
      backendProcess.kill();
    } catch (e) {
      // ignore
    }
  }
});

