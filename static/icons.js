/**
 * Skillyar Master Icon System (Powered by Lucide Icons)
 * Centralized, typed category-to-icon mapping and SVG generation
 * for both the desktop client and Admin Control Center.
 */

(function(global) {
  'use strict';

  // Centralized Category-to-Icon Mapping (as strictly required)
  const CATEGORY_MAP = {
    'development': 'Code2',
    'engineering': 'Code2',
    'ui & design': 'PanelsTopLeft',
    'design': 'PanelsTopLeft',
    'writing': 'PenLine',
    'content': 'PenLine',
    'security': 'ShieldCheck',
    'automation': 'Workflow',
    'research': 'SearchCheck',
    'documentation': 'FileText',
    'office': 'FileText',
    'system & agents': 'Bot',
    'system': 'Bot',
    'motion': 'Clapperboard',
    'skills': 'Blocks'
  };

  // Canonical name aliases to Lucide PascalCase names
  const ICON_ALIASES = {
    'dashboard': 'LayoutDashboard',
    'home': 'Home',
    'skills': 'Blocks',
    'agents': 'Bot',
    'discover': 'Compass',
    'activity': 'History',
    'settings': 'Settings',
    'support': 'Heart',
    'donate': 'Heart',
    'search': 'Search',
    'rescan': 'RefreshCw',
    'refresh': 'RefreshCw',
    'typography': 'Type',
    'theme': 'Moon',
    'moon': 'Moon',
    'sun': 'Sun',
    'language': 'Languages',
    'plus': 'Plus',
    'add': 'Plus',
    'close': 'X',
    'x': 'X',
    'check': 'Check',
    'check-circle': 'CheckCircle2',
    'alert': 'AlertTriangle',
    'alert-circle': 'AlertCircle',
    'info': 'Info',
    'star': 'Star',
    'bookmark': 'Bookmark',
    'note': 'StickyNote',
    'folder': 'Folder',
    'folder-open': 'FolderOpen',
    'copy': 'Copy',
    'play': 'Play',
    'pencil': 'Pencil',
    'edit': 'Pencil',
    'trash': 'Trash2',
    'delete': 'Trash2',
    'download': 'Download',
    'import': 'Download',
    'upload': 'Upload',
    'export': 'Upload',
    'save': 'Save',
    'publish': 'Send',
    'diff': 'GitCompare',
    'compare': 'GitCompare',
    'validate': 'ShieldCheck',
    'shield': 'Shield',
    'announcement': 'Megaphone',
    'bell': 'Bell',
    'tag': 'Tag',
    'tags': 'Tag',
    'sparkles': 'Sparkles',
    'code': 'Code2',
    'external': 'ExternalLink',
    'external-link': 'ExternalLink',
    'package': 'Package',
    'sliders': 'Sliders',
    'workflow': 'Workflow'
  };

  let lucideLowerMap = null;

  function toPascalCase(str) {
    if (!str) return '';
    return str
      .replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase())
      .replace(/^[a-z]/, ch => ch.toUpperCase());
  }

  function resolveIconName(name) {
    if (!name) return 'Blocks';
    if (global.lucide && global.lucide.icons && global.lucide.icons[name]) {
      return name;
    }
    const clean = String(name).toLowerCase().trim();
    if (ICON_ALIASES[clean]) {
      return ICON_ALIASES[clean];
    }
    if (global.lucide && global.lucide.icons) {
      if (!lucideLowerMap) {
        lucideLowerMap = {};
        Object.keys(global.lucide.icons).forEach(k => {
          lucideLowerMap[k.toLowerCase()] = k;
        });
      }
      const stripped = clean.replace(/[-_\s]/g, '');
      if (lucideLowerMap[stripped]) return lucideLowerMap[stripped];
      if (lucideLowerMap[clean]) return lucideLowerMap[clean];
    }
    const pascal = toPascalCase(clean);
    if (global.lucide && global.lucide.icons && global.lucide.icons[pascal]) {
      return pascal;
    }
    return pascal;
  }

  function getCategoryIconName(category) {
    if (!category) return 'Blocks';
    const clean = String(category).toLowerCase().trim();
    return CATEGORY_MAP[clean] || 'Blocks';
  }

  /**
   * Generates a semantic SVG string from Lucide
   * @param {string} name - Icon name (e.g. 'Code2', 'code-2', 'search')
   * @param {Object} options - { size, strokeWidth, className, color, style, filled }
   */
  function getSvg(name, options = {}) {
    const iconName = resolveIconName(name);
    const size = options.size || 16;
    const strokeWidth = options.strokeWidth || 1.85;
    const className = options.className ? `skillyar-icon ${options.className}` : 'skillyar-icon';
    const color = options.color || 'currentColor';
    const fill = options.filled ? (options.fillColor || color) : 'none';
    const style = options.style ? ` style="${options.style}"` : '';
    const ariaHidden = options.ariaLabel ? ` aria-label="${options.ariaLabel}" role="img"` : ' aria-hidden="true"';

    const lucideIcons = (global.lucide && global.lucide.icons) ? global.lucide.icons : null;
    const iconNode = lucideIcons ? lucideIcons[iconName] : null;

    if (!iconNode || !Array.isArray(iconNode)) {
      // Fallback empty SVG keeping layout geometry
      return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${style}${ariaHidden}></svg>`;
    }

    const children = iconNode.map(([tag, attrs]) => {
      const mergedAttrs = { ...attrs };
      if (options.filled && tag === 'polygon' || tag === 'path') {
        mergedAttrs.fill = fill;
      }
      const attrStr = Object.entries(mergedAttrs).map(([k, v]) => `${k}="${v}"`).join(' ');
      return `<${tag} ${attrStr}></${tag}>`;
    }).join('');

    return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${style}${ariaHidden}>${children}</svg>`;
  }

  function renderCategoryIcon(category, options = {}) {
    const iconName = getCategoryIconName(category);
    return getSvg(iconName, { size: 15, strokeWidth: 1.85, ...options });
  }

  function refresh(root) {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      try {
        global.lucide.createIcons({
          root: root || document,
          attrs: {
            'stroke-width': 1.85,
            class: 'skillyar-icon'
          }
        });
      } catch (e) {
        console.warn('Lucide createIcons warning:', e);
      }
    }
  }

  // Auto-init on DOMContentLoaded
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      refresh();
    });
  }

  global.SkillyarIcons = {
    CATEGORY_MAP,
    ICON_ALIASES,
    getCategoryIconName,
    resolveIconName,
    getSvg,
    renderCategoryIcon,
    refresh
  };

})(typeof window !== 'undefined' ? window : globalThis);

