/**
 * Skillyar Floating Desktop Widget Controller
 * Edge docking, dragging, screen bounds snapping,
 * quick panel expansion, prompt copying, and deep linking.
 */

(function() {
  'use strict';

  let isExpanded = false;
  let activeTab = 'recent';
  let currentEdge = 'right'; // 'right' or 'left'
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let currentY = 200;
  let hasMoved = false;

  const rootEl = document.getElementById('widgetRoot');
  const triggerBtn = document.getElementById('floatingTriggerBtn');
  const panelEl = document.getElementById('expandedPanel');
  const searchInput = document.getElementById('panelSearchInput');
  const listEl = document.getElementById('panelList');
  const tabs = document.querySelectorAll('.tab-btn');
  const collapseBtn = document.getElementById('panelCollapseBtn');
  const openMainBtn = document.getElementById('panelOpenMainBtn');

  const I18N = {
    fa: {
      title: 'دسترسی سریع اسکیل‌یار',
      searchPlaceholder: 'جستجوی سریع مهارت...',
      tabRecent: 'اخیر',
      tabFav: 'نشان‌شده',
      tabAll: 'همه',
      copy: 'کپی',
      copied: '✓ کپی شد',
      emptyRecent: 'هنوز مهارتی استفاده نشده است.',
      emptyFav: 'هیچ مهارتی نشان نشده است.',
      emptySearch: 'مهارتی یافت نشد.',
      openApp: 'باز کردن اسکیل‌یار'
    },
    en: {
      title: 'Skillyar Quick Access',
      searchPlaceholder: 'Quick search skills...',
      tabRecent: 'Recent',
      tabFav: 'Favorites',
      tabAll: 'All',
      copy: 'Copy',
      copied: '✓ Copied',
      emptyRecent: 'No recent skills yet.',
      emptyFav: 'No favorite skills yet.',
      emptySearch: 'No skills found.',
      openApp: 'Open Skillyar'
    }
  };

  function getLang() {
    return localStorage.getItem('skillyar_lang') === 'en' ? 'en' : 'fa';
  }

  function applyLanguage() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.body.dir = lang === 'fa' ? 'rtl' : 'ltr';
    searchInput.placeholder = I18N[lang].searchPlaceholder;
    openMainBtn.title = I18N[lang].openApp;

    tabs.forEach(tab => {
      const t = tab.dataset.tab;
      if (t === 'recent') tab.textContent = I18N[lang].tabRecent;
      if (t === 'favorites') tab.textContent = I18N[lang].tabFav;
      if (t === 'all') tab.textContent = I18N[lang].tabAll;
    });
  }

  function applyTheme() {
    const theme = localStorage.getItem('skillyar_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  function setDockEdge(edge) {
    currentEdge = edge;
    rootEl.classList.toggle('dock-right', edge === 'right');
    rootEl.classList.toggle('dock-left', edge === 'left');
  }

  function renderCategoryIcon(category) {
    if (window.SkillyarIcons && window.SkillyarIcons.renderCategoryIcon) {
      return window.SkillyarIcons.renderCategoryIcon(category, { size: 14 });
    }
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1"/><path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4"/></svg>`;
  }

  function renderList() {
    listEl.innerHTML = '';
    const lang = getLang();
    const query = searchInput.value.trim();
    let results = window.QuickAccessService.search(query, { filter: activeTab, limit: 12 });

    // If recent is active but empty, provide seamless onboarding to top skills
    if (activeTab === 'recent' && !query && results.length === 0) {
      results = window.QuickAccessService.search('', { filter: 'all', limit: 8 });
    }

    if (results.length === 0) {
      let emptyMsg = I18N[lang].emptySearch;
      if (!query) {
        if (activeTab === 'favorites') emptyMsg = I18N[lang].emptyFav;
        else emptyMsg = I18N[lang].emptyRecent;
      }
      listEl.innerHTML = `<div class="panel-empty">${emptyMsg}</div>`;
      return;
    }

    results.forEach(skill => {
      const item = document.createElement('div');
      item.className = 'panel-item';
      item.dataset.skillId = skill.id;

      item.innerHTML = `
        <div class="panel-item-icon">
          ${renderCategoryIcon(skill.category)}
        </div>
        <div class="panel-item-body">
          <span class="panel-item-name">${skill.name || skill.id}</span>
          <span class="panel-item-trigger">${skill.trigger || skill.category || 'Skill'}</span>
        </div>
        <button type="button" class="panel-item-action" data-action="copy">
          ${I18N[lang].copy}
        </button>
      `;

      // Copy prompt button handler
      const copyBtn = item.querySelector('[data-action="copy"]');
      copyBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const ok = await window.QuickAccessService.copyPrompt(skill, 'quick');
        if (ok) {
          copyBtn.textContent = I18N[lang].copied;
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = I18N[lang].copy;
            copyBtn.classList.remove('copied');
          }, 1200);

          if (window.QuickAccessService.settings.autoDismissOnCopy) {
            setTimeout(() => collapsePanel(), 350);
          }
        }
      });

      // Clicking row opens skill in Skillyar
      item.addEventListener('click', () => {
        window.QuickAccessService.openInSkillyar(skill.id, 'viewMySkills');
        collapsePanel();
      });

      listEl.appendChild(item);
    });
  }

  function expandPanel() {
    isExpanded = true;
    panelEl.classList.add('visible');
    renderList();

    if (window.skillyarQuickAccess && window.skillyarQuickAccess.updateWidgetBounds) {
      window.skillyarQuickAccess.updateWidgetBounds({
        expanded: true,
        edge: currentEdge,
        y: currentY
      });
    }

    setTimeout(() => {
      searchInput.focus();
    }, 100);
  }

  function collapsePanel() {
    isExpanded = false;
    panelEl.classList.remove('visible');
    searchInput.value = '';

    if (window.skillyarQuickAccess && window.skillyarQuickAccess.updateWidgetBounds) {
      window.skillyarQuickAccess.updateWidgetBounds({
        expanded: false,
        edge: currentEdge,
        y: currentY
      });
    }
  }

  function togglePanel() {
    if (isExpanded) {
      collapsePanel();
    } else {
      expandPanel();
    }
  }

  // Dragging and Edge Snapping Logic
  triggerBtn.addEventListener('mousedown', (e) => {
    isDragging = true;
    hasMoved = false;
    dragStartX = e.screenX || e.clientX;
    dragStartY = e.screenY || e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const clientX = e.screenX || e.clientX;
    const clientY = e.screenY || e.clientY;

    if (Math.abs(clientX - dragStartX) > 4 || Math.abs(clientY - dragStartY) > 4) {
      hasMoved = true;
    }
  });

  window.addEventListener('mouseup', async (e) => {
    if (!isDragging) return;
    isDragging = false;

    if (hasMoved) {
      const clientX = e.screenX || e.clientX;
      const clientY = e.screenY || e.clientY;
      const screenWidth = window.screen.availWidth || 1440;
      const screenHeight = window.screen.availHeight || 900;

      // Determine closest edge (Left vs Right)
      const newEdge = clientX < (screenWidth / 2) ? 'left' : 'right';
      // Clamp vertical bounds (keep at least 50px away from top/bottom screen edges)
      const clampedY = Math.max(40, Math.min(screenHeight - 120, clientY));

      currentY = clampedY;
      setDockEdge(newEdge);

      // Persist new edge & coordinates
      await window.QuickAccessService.saveSettings({
        widgetEdge: newEdge,
        widgetPosition: { x: null, y: clampedY }
      });

      if (window.skillyarQuickAccess && window.skillyarQuickAccess.updateWidgetBounds) {
        window.skillyarQuickAccess.updateWidgetBounds({
          expanded: isExpanded,
          edge: newEdge,
          y: clampedY
        });
      }
    } else {
      // Clean click: toggle panel
      togglePanel();
    }
  });

  // Search input event
  searchInput.addEventListener('input', () => {
    renderList();
  });

  // Tab buttons click
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTab = tab.dataset.tab;
      renderList();
    });
  });

  // Collapse button
  collapseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    collapsePanel();
  });

  // Open Main App button
  openMainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.QuickAccessService.openInSkillyar(null, 'viewMySkills');
    collapsePanel();
  });

  // Escape key collapses panel
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isExpanded) {
      collapsePanel();
    }
  });

  // Initialize
  document.addEventListener('DOMContentLoaded', async () => {
    applyLanguage();
    applyTheme();
    await window.QuickAccessService.init();

    const settings = window.QuickAccessService.settings || {};
    currentEdge = settings.widgetEdge || 'right';
    if (settings.widgetPosition && typeof settings.widgetPosition.y === 'number') {
      currentY = settings.widgetPosition.y;
    }
    setDockEdge(currentEdge);

    // Listen for settings changes
    window.QuickAccessService.onChange((event, data) => {
      if (event === 'settings_changed' && data) {
        if (data.widgetEdge) setDockEdge(data.widgetEdge);
        if (data.widgetPosition?.y) currentY = data.widgetPosition.y;
      }
      if (isExpanded) {
        renderList();
      }
    });
  });
})();
