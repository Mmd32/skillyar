/**
 * Skillyar Shared Quick Access Engine
 * High-performance, offline-first search, prompt dispatcher,
 * and state management shared by the Quick Launcher and Floating Widget.
 */

(function(global) {
  'use strict';

  class QuickAccessService {
    constructor() {
      this.skills = [];
      this.personal = {
        favorites: [],
        saved_for_later: [],
        notes: {},
        tags: {},
        recent: []
      };
      this.settings = {
        shortcut: 'CommandOrControl+Shift+K',
        widgetEnabled: false,
        widgetEdge: 'right',
        widgetPosition: { x: null, y: 200 },
        alwaysOnTop: true,
        autoDismissOnCopy: true,
        theme: 'system',
        compactHeight: 110,
        maxExpandedHeight: 500,
        maxResults: 8
      };
      this.initialized = false;
      this.listeners = new Set();
    }

    async init() {
      try {
        const [skillsRes, personalRes, settingsRes] = await Promise.all([
          fetch('/api/skills').catch(() => null),
          fetch('/api/personal').catch(() => null),
          fetch('/api/quick-access/settings').catch(() => null)
        ]);

        if (skillsRes && skillsRes.ok) {
          const skillsData = await skillsRes.json();
          this.skills = Array.isArray(skillsData.skills) ? skillsData.skills : [];
        }

        if (personalRes && personalRes.ok) {
          const personalData = await personalRes.json();
          if (personalData.personal) {
            this.personal = personalData.personal;
          }
        }

        if (settingsRes && settingsRes.ok) {
          const settingsData = await settingsRes.json();
          if (settingsData.settings) {
            this.settings = { ...this.settings, ...settingsData.settings };
          }
        }

        this.initialized = true;
        this.notify('init');
        return true;
      } catch (err) {
        console.error('QuickAccessService init error:', err);
        return false;
      }
    }

    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    notify(event, payload) {
      this.listeners.forEach(fn => {
        try { fn(event, payload); } catch (e) { console.error(e); }
      });
    }

    normalize(text) {
      if (!text) return '';
      return String(text)
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670]/g, '') // remove Arabic diacritics
        .replace(/ي/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/[۰-۹]/g, d => String.fromCharCode(d.charCodeAt(0) - 1728))
        .trim();
    }

    getFavorites() {
      return this.personal.favorites || [];
    }

    isFavorite(skillId) {
      return this.getFavorites().includes(skillId);
    }

    getRecents() {
      return this.personal.recent || [];
    }

    getSkillById(id) {
      return this.skills.find(s => s.id === id || s.name === id) || null;
    }

    /**
     * Fast local search across indexed skills
     */
    search(queryStr = '', options = {}) {
      const q = this.normalize(queryStr);
      const limit = options.limit || this.settings.maxResults || 8;
      const filter = options.filter || 'all'; // 'all', 'favorites', 'recent', 'installed'

      let candidatePool = [...this.skills];

      if (filter === 'favorites') {
        const favs = new Set(this.getFavorites());
        candidatePool = candidatePool.filter(s => favs.has(s.id));
      } else if (filter === 'recent') {
        const recentIds = this.getRecents().map(r => r.skill_id);
        const map = new Map(candidatePool.map(s => [s.id, s]));
        return recentIds
          .map(id => map.get(id))
          .filter(Boolean)
          .slice(0, limit);
      } else if (filter === 'installed') {
        candidatePool = candidatePool.filter(s => s.installed_agents && s.installed_agents.length > 0);
      }

      // Empty query: Return smart default stream
      if (!q) {
        const favSet = new Set(this.getFavorites());
        const recentMap = new Map();
        this.getRecents().forEach((r, idx) => {
          if (!recentMap.has(r.skill_id)) recentMap.set(r.skill_id, idx);
        });

        candidatePool.sort((a, b) => {
          const aRecent = recentMap.has(a.id) ? recentMap.get(a.id) : 999;
          const bRecent = recentMap.has(b.id) ? recentMap.get(b.id) : 999;
          if (aRecent !== bRecent) return aRecent - bRecent;

          const aFav = favSet.has(a.id) ? 1 : 0;
          const bFav = favSet.has(b.id) ? 1 : 0;
          if (aFav !== bFav) return bFav - aFav;

          return (b.installed_agents?.length || 0) - (a.installed_agents?.length || 0);
        });

        return candidatePool.slice(0, limit);
      }

      // Query-based scoring
      const tokens = q.split(/\s+/).filter(Boolean);
      const scored = [];

      for (const skill of candidatePool) {
        const nameNorm = this.normalize(skill.name || skill.id);
        const descNorm = this.normalize(skill.description || skill.desc || '');
        const farsiDescNorm = this.normalize(skill.persian_desc || skill.farsi_desc || '');
        const triggerNorm = this.normalize(skill.trigger || skill.command || '');
        const catNorm = this.normalize(skill.category || '');
        const noteNorm = this.normalize(this.personal.notes[skill.id] || '');
        const tagsNorm = this.normalize((this.personal.tags[skill.id] || []).join(' '));

        let score = 0;

        // Exact matches
        if (nameNorm === q) score += 200;
        if (triggerNorm === q || triggerNorm === `/${q}`) score += 180;
        if (nameNorm.startsWith(q)) score += 80;
        if (triggerNorm.startsWith(q) || triggerNorm.startsWith(`/${q}`)) score += 70;

        // Token matches
        let allTokensMatched = true;
        for (const t of tokens) {
          let tokenMatched = false;
          if (nameNorm.includes(t)) { score += 40; tokenMatched = true; }
          if (triggerNorm.includes(t)) { score += 35; tokenMatched = true; }
          if (catNorm.includes(t)) { score += 25; tokenMatched = true; }
          if (noteNorm.includes(t)) { score += 30; tokenMatched = true; }
          if (tagsNorm.includes(t)) { score += 25; tokenMatched = true; }
          if (farsiDescNorm.includes(t)) { score += 20; tokenMatched = true; }
          if (descNorm.includes(t)) { score += 15; tokenMatched = true; }

          if (!tokenMatched) {
            allTokensMatched = false;
          }
        }

        if (allTokensMatched && tokens.length > 1) {
          score += 30;
        }

        if (score > 0) {
          if (this.isFavorite(skill.id)) score += 15;
          if (skill.installed_agents && skill.installed_agents.length > 0) score += 10;
          scored.push({ skill, score });
        }
      }

      scored.sort((a, b) => b.score - a.score);
      return scored.slice(0, limit).map(item => item.skill);
    }

    /**
     * Resolves the best prompt text for a skill
     */
    getPromptText(skill, tier = 'quick') {
      if (!skill) return '';
      if (typeof skill.prompt === 'string' && skill.prompt.trim()) {
        return skill.prompt.trim();
      }
      if (skill.prompts && skill.prompts[tier]) {
        return skill.prompts[tier];
      }
      if (skill.prompts && skill.prompts.quick) {
        return skill.prompts.quick;
      }
      // Clean fallback prompt
      const trigger = skill.trigger || `/${skill.id}`;
      return `${trigger} — ${skill.description || skill.name}`;
    }

    /**
     * Copies prompt template to clipboard and records recent activity
     */
    async copyPrompt(skill, tier = 'quick') {
      if (!skill) return false;
      const promptText = this.getPromptText(skill, tier);
      
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(promptText);
        } else {
          // Fallback textarea
          const ta = document.createElement('textarea');
          ta.value = promptText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }

        // Record in recent history
        fetch('/api/personal/recent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: jsonString({
            skill_id: skill.id,
            name: skill.name || skill.id,
            action: 'copy_prompt'
          })
        }).catch(() => {});

        // Local state update
        const recentList = this.personal.recent || [];
        const filtered = recentList.filter(r => r.skill_id !== skill.id);
        filtered.unshift({
          skill_id: skill.id,
          name: skill.name || skill.id,
          action: 'copy_prompt',
          timestamp: new Date().toISOString()
        });
        this.personal.recent = filtered.slice(0, 25);
        this.notify('copied', { skill, promptText });

        return true;
      } catch (err) {
        console.error('Failed to copy prompt:', err);
        return false;
      }
    }

    /**
     * Toggles favorite status on a skill
     */
    async toggleFavorite(skillId) {
      if (!skillId) return false;
      try {
        const res = await fetch('/api/personal/favorite', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: jsonString({ skill_id: skillId })
        });
        if (res.ok) {
          const data = await res.json();
          this.personal.favorites = data.favorites || [];
          this.notify('favorite_changed', { skillId, isFav: this.isFavorite(skillId) });
          return true;
        }
      } catch (e) {
        console.error('Toggle favorite failed:', e);
      }
      return false;
    }

    /**
     * Deep-links and opens the skill in the main Skillyar window
     */
    async openInSkillyar(skillId, view = 'viewMySkills') {
      if (!skillId) return;

      // 1. Electron Native IPC
      if (window.skillyarQuickAccess && window.skillyarQuickAccess.openSkillInMain) {
        await window.skillyarQuickAccess.openSkillInMain(skillId, view);
      }

      // 2. HTTP Backend Signal
      fetch('/api/quick-access/open-main', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: jsonString({ skill_id: skillId, view })
      }).catch(() => {});

      // 3. Web Window Fallback (if window.opener or parent available)
      if (window.opener && !window.opener.closed) {
        try {
          window.opener.focus();
          if (window.opener.openSkillDetailModal) {
            window.opener.openSkillDetailModal(skillId);
          }
        } catch (e) {}
      }
    }

    /**
     * Saves Quick Access settings
     */
    async saveSettings(partial) {
      try {
        const res = await fetch('/api/quick-access/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: jsonString(partial)
        });
        if (res.ok) {
          const data = await res.json();
          this.settings = { ...this.settings, ...data.settings };
          this.notify('settings_changed', this.settings);
          return this.settings;
        }
      } catch (e) {
        console.error('Save settings failed:', e);
      }
      return null;
    }

    async resetPosition() {
      try {
        const res = await fetch('/api/quick-access/reset-position', {
          method: 'POST'
        });
        if (res.ok) {
          const data = await res.json();
          this.settings = { ...this.settings, ...data.settings };
          this.notify('position_reset', this.settings);
          return this.settings;
        }
      } catch (e) {
        console.error('Reset position failed:', e);
      }
      return null;
    }
  }

  function jsonString(obj) {
    return JSON.stringify(obj);
  }

  // Export singleton instance
  const instance = new QuickAccessService();
  global.QuickAccessService = instance;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = instance;
  }
})(typeof window !== 'undefined' ? window : globalThis);
