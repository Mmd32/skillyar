/**
 * Skillyar Quick Launcher Client Controller
 * Powers spotlight-style global search, arrow navigation,
 * instant prompt copying, and deep-linking into Skillyar.
 */

(function() {
  'use strict';

  let currentResults = [];
  let selectedIndex = 0;
  let activeFilter = 'all';
  let isRTL = true;

  const searchInput = document.getElementById('launcherSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  const resultsContainer = document.getElementById('launcherResults');
  const statsEl = document.getElementById('launcherStats');
  const toastEl = document.getElementById('launcherToast');
  const filterChips = document.querySelectorAll('.filter-chip');

  // Bilingual strings
  const I18N = {
    fa: {
      placeholder: 'جستجوی مهارت‌ها، پرامپت‌ها و دستورات...',
      stats: count => `${count} مهارت آماده اجرا`,
      copied: 'پرامپت با موفقیت کپی شد!',
      emptyTitle: 'مهارتی یافت نشد',
      emptySub: 'عبارت دیگری را جستجو کنید یا فیلتر را تغییر دهید',
      filterAll: 'همه',
      filterRecent: 'اخیر',
      filterFavorites: 'نشان‌شده‌ها',
      filterInstalled: 'نصب‌شده'
    },
    en: {
      placeholder: 'Search skills, prompts, or commands...',
      stats: count => `${count} skills ready to run`,
      copied: 'Prompt copied to clipboard!',
      emptyTitle: 'No skills found',
      emptySub: 'Try another search query or switch filters',
      filterAll: 'All',
      filterRecent: 'Recent',
      filterFavorites: 'Favorites',
      filterInstalled: 'Installed'
    }
  };

  function getLang() {
    return localStorage.getItem('skillyar_lang') === 'en' ? 'en' : 'fa';
  }

  function applyLanguage() {
    const lang = getLang();
    isRTL = lang === 'fa';
    document.documentElement.lang = lang;
    document.body.dir = isRTL ? 'rtl' : 'ltr';
    searchInput.placeholder = I18N[lang].placeholder;
    
    // Update filter labels
    document.querySelectorAll('.filter-chip').forEach(chip => {
      const f = chip.dataset.filter;
      if (f === 'all') chip.textContent = I18N[lang].filterAll;
      if (f === 'recent') chip.textContent = I18N[lang].filterRecent;
      if (f === 'favorites') chip.textContent = I18N[lang].filterFavorites;
      if (f === 'installed') chip.textContent = I18N[lang].filterInstalled;
    });
  }

  function applyTheme() {
    const theme = localStorage.getItem('skillyar_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 1600);
  }

  function resizeWindow() {
    const baseHeight = 65; // header
    const filterHeight = 32;
    const footerHeight = 34;
    let contentHeight = 0;

    if (currentResults.length === 0 && searchInput.value.trim()) {
      contentHeight = 140; // empty state
    } else {
      contentHeight = Math.min(360, currentResults.length * 52);
    }

    const totalHeight = Math.min(520, Math.max(95, baseHeight + filterHeight + footerHeight + contentHeight));

    if (window.skillyarQuickAccess && window.skillyarQuickAccess.resizeLauncher) {
      window.skillyarQuickAccess.resizeLauncher({ width: 620, height: totalHeight });
    }
  }

  function renderCategoryIcon(category) {
    if (window.SkillyarIcons && window.SkillyarIcons.renderCategoryIcon) {
      return window.SkillyarIcons.renderCategoryIcon(category, { size: 16 });
    }
    // Fallback clean SVG
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1"/><path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4"/></svg>`;
  }

  function renderResults() {
    resultsContainer.innerHTML = '';
    const lang = getLang();

    if (currentResults.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'empty-state';
      emptyBox.innerHTML = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
        </svg>
        <div class="empty-title">${I18N[lang].emptyTitle}</div>
        <div class="empty-sub">${I18N[lang].emptySub}</div>
      `;
      resultsContainer.appendChild(emptyBox);
      statsEl.textContent = I18N[lang].stats(0);
      resizeWindow();
      return;
    }

    statsEl.textContent = I18N[lang].stats(currentResults.length);

    currentResults.forEach((skill, idx) => {
      const isSelected = idx === selectedIndex;
      const isFav = window.QuickAccessService.isFavorite(skill.id);
      const row = document.createElement('div');
      row.className = `result-item ${isSelected ? 'selected' : ''}`;
      row.dataset.index = idx;
      row.dataset.skillId = skill.id;

      // Agents badges
      const agents = skill.installed_agents || [];
      const agentsHtml = agents.map(ag => `<span class="agent-dot">${ag}</span>`).join('');

      // Description text (bilingual fallback)
      const descText = (lang === 'fa' && skill.persian_desc) 
        ? skill.persian_desc 
        : (skill.description || skill.desc || '');

      row.innerHTML = `
        <div class="result-icon-box">
          ${renderCategoryIcon(skill.category)}
        </div>
        <div class="result-info">
          <div class="result-header">
            <span class="result-name">${skill.name || skill.id}</span>
            ${skill.trigger ? `<span class="result-trigger">${skill.trigger}</span>` : ''}
            <span class="result-category-pill">${skill.category || 'General'}</span>
            ${isFav ? '<span style="color:#f59e0b;font-size:11px;">★</span>' : ''}
            <div class="result-agents">${agentsHtml}</div>
          </div>
          <div class="result-desc">${descText}</div>
        </div>
        <div class="result-actions">
          <span class="action-hint"><kbd>↩</kbd> ${lang === 'fa' ? 'کپی' : 'Copy'}</span>
          <span class="action-hint"><kbd>⌘↩</kbd> ${lang === 'fa' ? 'باز کردن' : 'Open'}</span>
        </div>
      `;

      // Click: execute copy prompt
      row.addEventListener('click', (e) => {
        selectedIndex = idx;
        updateSelection();
        executePrimaryAction(skill);
      });

      resultsContainer.appendChild(row);
    });

    scrollToSelected();
    resizeWindow();
  }

  function updateSelection() {
    const items = resultsContainer.querySelectorAll('.result-item');
    items.forEach((item, idx) => {
      if (idx === selectedIndex) {
        item.classList.add('selected');
      } else {
        item.classList.remove('selected');
      }
    });
    scrollToSelected();
  }

  function scrollToSelected() {
    const selectedItem = resultsContainer.querySelector('.result-item.selected');
    if (selectedItem) {
      selectedItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  async function executePrimaryAction(skill) {
    if (!skill) return;
    const lang = getLang();
    const success = await window.QuickAccessService.copyPrompt(skill, 'quick');
    if (success) {
      showToast(I18N[lang].copied);
      if (window.QuickAccessService.settings.autoDismissOnCopy) {
        setTimeout(() => {
          dismissLauncher();
        }, 320);
      }
    }
  }

  async function executeSecondaryAction(skill) {
    if (!skill) return;
    await window.QuickAccessService.openInSkillyar(skill.id, 'viewMySkills');
    dismissLauncher();
  }

  function dismissLauncher() {
    if (window.skillyarQuickAccess && window.skillyarQuickAccess.hideLauncher) {
      window.skillyarQuickAccess.hideLauncher();
    } else {
      // In browser preview
      window.close();
    }
  }

  function performSearch() {
    const query = searchInput.value.trim();
    clearBtn.style.display = query ? 'flex' : 'none';
    currentResults = window.QuickAccessService.search(query, { filter: activeFilter });
    selectedIndex = 0;
    renderResults();
  }

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (searchInput.value) {
        searchInput.value = '';
        performSearch();
      } else {
        dismissLauncher();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentResults.length > 0) {
        selectedIndex = (selectedIndex + 1) % currentResults.length;
        updateSelection();
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentResults.length > 0) {
        selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
        updateSelection();
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const currentSkill = currentResults[selectedIndex];
      if (!currentSkill) return;

      if (e.metaKey || e.ctrlKey) {
        executeSecondaryAction(currentSkill);
      } else {
        executePrimaryAction(currentSkill);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      // Cycle filters
      const filters = ['all', 'recent', 'favorites', 'installed'];
      const curIdx = filters.indexOf(activeFilter);
      activeFilter = filters[(curIdx + 1) % filters.length];
      filterChips.forEach(c => {
        c.classList.toggle('active', c.dataset.filter === activeFilter);
      });
      performSearch();
      return;
    }
  });

  // Filter chips click
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      performSearch();
    });
  });

  // Clear button click
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    performSearch();
  });

  searchInput.addEventListener('input', () => {
    performSearch();
  });

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', async () => {
    applyLanguage();
    applyTheme();
    await window.QuickAccessService.init();
    performSearch();
    searchInput.focus();

    // Re-focus on window focus event
    window.addEventListener('focus', () => {
      applyTheme();
      applyLanguage();
      searchInput.focus();
      searchInput.select();
    });
  });
})();

