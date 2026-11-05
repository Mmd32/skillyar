/**
 * Skillyar Centralized Platform Capability Adapter
 * Bridges Desktop (Electron + local Python backend) and Web (Static SPA + localStorage + bundled catalog).
 * Exposes a uniform, typed API for UI components with transparent capability reporting.
 */

(function (window) {
  'use strict';

  const APP_VERSION = '0.1.0-beta.1';
  const CATALOG_URL = './data/catalog.json';
  const STORAGE_KEYS = {
    FAVORITES: 'skillyar_web_favorites',
    SAVED_LATER: 'skillyar_web_saved_later',
    NOTES: 'skillyar_web_notes',
    TAGS: 'skillyar_web_tags',
    RECENTS: 'skillyar_web_recents',
    FEEDBACK: 'skillyar_web_feedback_drafts',
    FIRST_RUN_COMPLETED: 'skillyar_first_run_done',
    THEME: 'skillyar_theme',
    LANG: 'skillyar_language'
  };

  class PlatformAdapter {
    constructor() {
      this.version = APP_VERSION;
      this._isDesktop = !!(window.skillyarDesktop && window.skillyarDesktop.isDesktop);
      this._backendAvailable = null;
      this._cachedCatalog = null;
      this._memoryStore = {};
    }

    isDesktop() {
      return this._isDesktop;
    }

    isWeb() {
      return !this._isDesktop;
    }

    async checkBackend() {
      if (this._backendAvailable !== null) return this._backendAvailable;
      try {
        const res = await fetch('/api/overview');
        this._backendAvailable = res.ok;
      } catch (e) {
        this._backendAvailable = false;
      }
      return this._backendAvailable;
    }

    getRuntimeName() {
      if (this._isDesktop) return 'macOS Desktop (Native Engine)';
      if (this._backendAvailable) return 'Web Application (Local Engine Connected)';
      return 'Web Application (Client-Side Preview Mode)';
    }

    getCapabilities() {
      const hasLocal = this._isDesktop || this._backendAvailable;
      return {
        runtime: this._isDesktop ? 'desktop' : 'web',
        version: this.version,
        backendConnected: !!this._backendAvailable,
        nativeFilesystemScan: !!hasLocal,
        oneClickAgentDeploy: !!hasLocal,
        globalQuickLauncher: this._isDesktop,
        nativeMenubarTray: this._isDesktop,
        centralLibraryGit: !!hasLocal,
        localCatalogBrowsing: true,
        skillSearchAndFilter: true,
        promptTierCopying: true,
        personalFavorites: true,
        personalNotesAndTags: true,
        clientDataExportImport: true,
        feedbackReporting: true,
        diagnosticsView: true
      };
    }

    // ---------------- Browser Local Storage Layer (Web Runtime) ----------------

    _getWebStorage(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (err) {
        console.warn(`[PlatformAdapter] Storage read error for ${key}:`, err);
        return this._memoryStore[key] || defaultValue;
      }
    }

    _setWebStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (err) {
        console.warn(`[PlatformAdapter] Storage write error for ${key}:`, err);
        this._memoryStore[key] = value;
      }
    }

    getWebPersonalData() {
      return {
        favorites: this._getWebStorage(STORAGE_KEYS.FAVORITES, []),
        saved_for_later: this._getWebStorage(STORAGE_KEYS.SAVED_LATER, []),
        notes: this._getWebStorage(STORAGE_KEYS.NOTES, {}),
        tags: this._getWebStorage(STORAGE_KEYS.TAGS, {}),
        recents: this._getWebStorage(STORAGE_KEYS.RECENTS, [])
      };
    }

    exportWebPersonalData() {
      const data = this.getWebPersonalData();
      return JSON.stringify({
        schema: 'skillyar_personal_export',
        version: this.version,
        exported_at: new Date().toISOString(),
        ...data
      }, null, 2);
    }

    importWebPersonalData(jsonString) {
      try {
        const data = JSON.parse(jsonString);
        if (Array.isArray(data.favorites)) this._setWebStorage(STORAGE_KEYS.FAVORITES, data.favorites);
        if (Array.isArray(data.saved_for_later)) this._setWebStorage(STORAGE_KEYS.SAVED_LATER, data.saved_for_later);
        if (data.notes && typeof data.notes === 'object') this._setWebStorage(STORAGE_KEYS.NOTES, data.notes);
        if (data.tags && typeof data.tags === 'object') this._setWebStorage(STORAGE_KEYS.TAGS, data.tags);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    // ---------------- Data Layer: Overview ----------------

    async getOverview() {
      try {
        const res = await fetch('/api/overview');
        if (res.ok) {
          this._backendAvailable = true;
          return await res.json();
        }
      } catch (e) {
        // Local engine not running
      }
      this._backendAvailable = false;

      const personal = this.getWebPersonalData();
      return {
        status: 'ok',
        runtime: 'web',
        summary: {
          unique_skills: 0,
          connected_agents: 0,
          total_agents: 5,
          available_updates: 0,
          issues_count: 0
        },
        action_required: [],
        connected_agents: [],
        personal_summary: {
          favorites_count: personal.favorites.length,
          saved_count: personal.saved_for_later.length,
          notes_count: Object.keys(personal.notes).length
        }
      };
    }

    // ---------------- Data Layer: Skills ----------------

    async getSkills() {
      try {
        const res = await fetch('/api/skills');
        if (res.ok) {
          this._backendAvailable = true;
          return await res.json();
        }
      } catch (e) {
        // Local engine not running
      }
      this._backendAvailable = false;

      // If local engine is not running, user has 0 installed skills on this machine
      return {
        status: 'ok',
        runtime: 'web',
        total: 0,
        skills: [],
        message: 'سرور محلی اسکیل‌یار متصل نیست. لطفاً با start-web.command یا npm run web برنامه را اجرا کنید.'
      };
    }

    async _loadStaticCatalog() {
      if (this._cachedCatalog) return this._cachedCatalog;
      if (typeof window !== 'undefined' && window.SKILLYAR_CATALOG) {
        this._cachedCatalog = window.SKILLYAR_CATALOG;
        return this._cachedCatalog;
      }
      try {
        const res = await fetch(CATALOG_URL);
        if (res.ok) {
          this._cachedCatalog = await res.json();
          return this._cachedCatalog;
        }
      } catch (err) {
        console.warn('[PlatformAdapter] Error loading catalog.json:', err);
      }
      if (typeof window !== 'undefined' && window.SKILLYAR_CATALOG) {
        this._cachedCatalog = window.SKILLYAR_CATALOG;
        return this._cachedCatalog;
      }
      return { skills: [], supported_agents: {} };
    }

    // ---------------- Data Layer: Agents ----------------

    async getAgents() {
      try {
        const res = await fetch('/api/agents');
        if (res.ok) {
          this._backendAvailable = true;
          return await res.json();
        }
      } catch (e) {}

      const catalog = await this._loadStaticCatalog();
      const agentsMap = catalog.supported_agents || {};
      const agentsList = Object.values(agentsMap).map(a => ({
        ...a,
        connected: false,
        installed_skills_count: 0,
        web_mode_notice: 'Local engine not running. Connect local Skillyar to detect agents.'
      }));

      return {
        status: 'ok',
        runtime: 'web',
        total_supported: agentsList.length,
        connected_count: 0,
        agents: agentsList
      };
    }

    // ---------------- Data Layer: Personal Actions ----------------

    async toggleFavorite(skillId) {
      if (this._isDesktop) {
        try {
          const res = await fetch('/api/personal/favorite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ skill_id: skillId })
          });
          if (res.ok) return await res.json();
        } catch (e) {}
      }

      // Web LocalStorage Toggle
      const favs = this._getWebStorage(STORAGE_KEYS.FAVORITES, []);
      const idx = favs.indexOf(skillId);
      const isFav = idx === -1;
      if (isFav) favs.push(skillId);
      else favs.splice(idx, 1);
      this._setWebStorage(STORAGE_KEYS.FAVORITES, favs);
      return { status: 'ok', is_favorite: isFav, skill_id: skillId };
    }

    async toggleSavedForLater(skillId) {
      if (this._isDesktop) {
        try {
          const res = await fetch('/api/personal/save-later', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ skill_id: skillId })
          });
          if (res.ok) return await res.json();
        } catch (e) {}
      }

      const saved = this._getWebStorage(STORAGE_KEYS.SAVED_LATER, []);
      const idx = saved.indexOf(skillId);
      const isSaved = idx === -1;
      if (isSaved) saved.push(skillId);
      else saved.splice(idx, 1);
      this._setWebStorage(STORAGE_KEYS.SAVED_LATER, saved);
      return { status: 'ok', is_saved_for_later: isSaved, skill_id: skillId };
    }

    async saveNote(skillId, note) {
      if (this._isDesktop) {
        try {
          const res = await fetch('/api/personal/note', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ skill_id: skillId, note })
          });
          if (res.ok) return await res.json();
        } catch (e) {}
      }

      const notes = this._getWebStorage(STORAGE_KEYS.NOTES, {});
      if (note) notes[skillId] = note;
      else delete notes[skillId];
      this._setWebStorage(STORAGE_KEYS.NOTES, notes);
      return { status: 'ok', skill_id: skillId, note };
    }

    async saveTags(skillId, tags) {
      if (this._isDesktop) {
        try {
          const res = await fetch('/api/personal/tags', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ skill_id: skillId, tags })
          });
          if (res.ok) return await res.json();
        } catch (e) {}
      }

      const allTags = this._getWebStorage(STORAGE_KEYS.TAGS, {});
      allTags[skillId] = Array.isArray(tags) ? tags : [];
      this._setWebStorage(STORAGE_KEYS.TAGS, allTags);
      return { status: 'ok', skill_id: skillId, tags: allTags[skillId] };
    }

    // ---------------- Installation Capability (Honest Web Boundaries) ----------------

    async installSkill(skillId, targetAgents, scope = 'global') {
      try {
        const res = await fetch('/api/install', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ skill_id: skillId, agents: targetAgents, scope })
        });
        if (res.ok) {
          this._backendAvailable = true;
          return await res.json();
        }
      } catch (e) {}

      // Web Honest Response: Only when local backend is unreachable
      return {
        status: 'guided_instruction',
        supported: false,
        runtime: 'web',
        message: 'سرور محلی اسکیل‌یار متصل نیست. برای استقرار مستقیم فایل‌ها روی ایجنت‌های سیستم خود، برنامه را به صورت محلی (npm run web یا Skillyar.app) اجرا کنید.',
        skill_id: skillId
      };
    }

    // ---------------- Feedback System ----------------

    async submitFeedback(data) {
      const entry = {
        id: 'fb_' + Date.now(),
        submitted_at: new Date().toISOString(),
        runtime: this._isDesktop ? 'desktop' : 'web',
        app_version: this.version,
        userAgent: navigator.userAgent,
        category: data.category || 'general',
        message: data.message || '',
        expected: data.expected || '',
        contact: data.contact || ''
      };

      // Store in web drafts
      const existing = this._getWebStorage(STORAGE_KEYS.FEEDBACK, []);
      existing.unshift(entry);
      this._setWebStorage(STORAGE_KEYS.FEEDBACK, existing.slice(0, 50));

      // Attempt to send to local backend if running
      if (this._isDesktop) {
        try {
          await fetch('/api/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry)
          });
        } catch (e) {}
      }

      return { status: 'ok', entry };
    }

    // ---------------- Diagnostics ----------------

    getDiagnosticsSummary() {
      const caps = this.getCapabilities();
      return {
        app_name: 'Skillyar',
        app_version: this.version,
        runtime: caps.runtime,
        runtime_label: this.getRuntimeName(),
        user_agent: navigator.userAgent,
        screen_resolution: `${window.screen.width}x${window.screen.height}`,
        device_pixel_ratio: window.devicePixelRatio || 1,
        language: document.documentElement.lang || 'fa',
        direction: document.documentElement.dir || 'rtl',
        capabilities: caps,
        timestamp: new Date().toISOString()
      };
    }
  }

  // Export singleton
  window.SkillyarPlatform = new PlatformAdapter();

})(window);
