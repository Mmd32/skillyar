/**
 * Skillyar Desktop Security Preload Bridge
 * Exposes narrow, permission-checked native OS capabilities to the UI.
 * Enforces context isolation and strict argument validation.
 */

const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('skillyarDesktop', {
  isDesktop: true,
  platform: process.platform,
  
  // Native OS Dialogs
  pickFolder: (options = {}) => ipcRenderer.invoke('dialog:pick-folder', options),
  pickArchive: (options = {}) => ipcRenderer.invoke('dialog:pick-archive', options),
  
  // Native Shell Actions
  openExternal: (url) => ipcRenderer.invoke('shell:open-external', url),
  revealInFinder: (path) => ipcRenderer.invoke('shell:reveal-path', path),

  // Native AppKit Context Menu
  showSkillContextMenu: (skillData) => ipcRenderer.invoke('contextmenu:show-skill-menu', skillData),
  
  // App & Environment Metadata
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
  restartApp: () => ipcRenderer.invoke('app:restart'),
  openSettings: () => ipcRenderer.invoke('app:open-settings'),
  showMainWindow: () => ipcRenderer.invoke('app:show-main-window'),
  navigateTo: (view) => ipcRenderer.invoke('app:navigate-to', view),
  getPathForFile: (file) => { try { return webUtils.getPathForFile(file); } catch (e) { return ''; } },
  notify: (title, body) => ipcRenderer.send('app:notify', { title: String(title || '').slice(0, 120), body: String(body || '').slice(0, 300) }),
  getAccentColor: () => ipcRenderer.invoke('app:get-accent'),
  onAccentChanged: (callback) => {
    const handler = (event, hex) => callback(hex);
    ipcRenderer.on('app:accent-changed', handler);
    return () => ipcRenderer.removeListener('app:accent-changed', handler);
  },
  setLanguage: (lang) => ipcRenderer.send('app:set-language', lang === 'en' ? 'en' : 'fa'),
  onReduceTransparency: (callback) => {
    const handler = (event, reduce) => callback(!!reduce);
    ipcRenderer.on('app:reduce-transparency', handler);
    return () => ipcRenderer.removeListener('app:reduce-transparency', handler);
  },
  
  // Event Listeners (Menu shortcuts, Tray actions)
  onRescanRequested: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('action:rescan', handler);
    return () => ipcRenderer.removeListener('action:rescan', handler);
  },
  onNavigateView: (callback) => {
    const handler = (event, viewId) => callback(viewId);
    ipcRenderer.on('action:navigate', handler);
    return () => ipcRenderer.removeListener('action:navigate', handler);
  },
  onNavigateSkill: (callback) => {
    const handler = (event, data) => callback(data);
    ipcRenderer.on('quick-access:navigate-skill', handler);
    return () => ipcRenderer.removeListener('quick-access:navigate-skill', handler);
  }
});

contextBridge.exposeInMainWorld('skillyarQuickAccess', {
  toggleLauncher: () => ipcRenderer.invoke('quick-access:toggle-launcher'),
  showLauncher: () => ipcRenderer.invoke('quick-access:show-launcher'),
  hideLauncher: () => ipcRenderer.invoke('quick-access:hide-launcher'),
  resizeLauncher: (bounds) => ipcRenderer.invoke('quick-access:resize-launcher', bounds),
  toggleWidget: (enabled) => ipcRenderer.invoke('quick-access:toggle-widget', enabled),
  updateWidgetBounds: (data) => ipcRenderer.invoke('quick-access:update-widget-bounds', data),
  getScreenBounds: () => ipcRenderer.invoke('quick-access:get-screen-bounds'),
  openSkillInMain: (skillId, view) => ipcRenderer.invoke('quick-access:open-skill-in-main', { skillId, view }),
  checkShortcut: (shortcut) => ipcRenderer.invoke('quick-access:check-shortcut', shortcut),
  setShortcut: (shortcut) => ipcRenderer.invoke('quick-access:set-shortcut', shortcut),
  resetWidgetPosition: () => ipcRenderer.invoke('quick-access:reset-widget-position')
});

