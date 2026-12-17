'use strict';

const $ = s => document.querySelector(s);
const nf = new Intl.NumberFormat('fa-IR');
const df = new Intl.DateTimeFormat('fa-IR', { day: 'numeric', month: 'long' });
const tf = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit' });
const fa = n => nf.format(n);
const detailOverlay = matchMedia('(max-width: 1200px)');

// Category families: the four colours on the map and the dots. Nothing else is coloured.
const TONE = {
  quality: 'design', ui: 'design', motion: 'design',
  hyperframes: 'video', remotion: 'video', stitch: 'video',
  security: 'security',
  code: 'code', writing: 'code', tools: 'code', other: 'code',
};
const toneOf = cat => TONE[cat] || 'code';
let data = null;
let query = '';
let activeCat = 'all';
let activeRoot = '';
let selected = null;
let detailTrigger = null;
let lastFocus = null;     // where focus goes back after the raw dialog
const rawCache = new Map();
let lastLoaded = Date.now();

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const foldText = s => String(s ?? '').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ');
const searchTerms = () => [...new Set(foldText(query).trim().toLowerCase().split(/\s+/).filter(Boolean))];

// Hand-drawn 24-grid icons, one stroke weight, colored by the element they sit in.
const ICONS = {
  sparkles: '<path d="M11 4l1.7 4L17 9.7l-4.3 1.7L11 15.4l-1.7-4L5 9.7l4.3-1.7L11 4Z"/><path d="M18.5 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  pulse: '<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14"/>',
  playbox: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M10.3 9.4l4.4 2.6-4.4 2.6V9.4Z"/>',
  swap: '<path d="M6.5 8.5h11l-3-3M17.5 15.5h-11l3 3"/>',
  shield: '<path d="M12 3l7 2.8v5.7c0 4.4-2.9 7.4-7 9.5-4.1-2.1-7-5.1-7-9.5V5.8L12 3Z"/>',
  code: '<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5"/>',
  lines: '<path d="M4.5 6.5h15M4.5 11.5h15M4.5 16.5h9"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7"/>',
  box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 3.5v3.6h-3.6"/>',
  install: '<path d="M12 3.5v10M8 9.5l4 4 4-4M5 19.5h14"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3.5V5M12 19v1.5M3.5 12H5M19 12h1.5M5.9 5.9l1 1M17.1 17.1l1 1M18.1 5.9l-1 1M6.9 17.1l-1 1"/>',
  moon: '<path d="M19.5 14.3A7.8 7.8 0 1 1 9.7 4.5a6.4 6.4 0 0 0 9.8 9.8Z"/>',
  doc: '<path d="M6.5 3.5H14l4 4v13h-11.5v-17Z"/><path d="M14 3.5V8h4M9.5 12.5h5M9.5 16h5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  history: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.2l3.2 1.9"/>',
  alert: '<path d="M12 4.5l8.7 15H3.3l8.7-15Z"/><path d="M12 10.5v4M12 17.3v.4"/>',
  folder: '<path d="M3.5 6a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18V6Z"/>',
};
const icon = (name, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
// The icon each category family carries; code/tools/other stay neutral gray.
const CAT_ICON = { quality: 'sparkles', ui: 'grid', motion: 'pulse', hyperframes: 'film', remotion: 'playbox', stitch: 'swap', security: 'shield', code: 'code', writing: 'lines', tools: 'gear', other: 'box' };
const shortCat = label => String(label).replace(/^کیفیت طراحی و ضد شلختگی$/, 'کیفیت طراحی')
  .replace(/^طراحی رابط و دیزاین‌سیستم$/, 'طراحی رابط')
  .replace(/^انیمیشن و جلوه‌های بصری$/, 'انیمیشن')
  .replace(/^امنیت و تست نفوذ$/, 'امنیت')
  .replace(/^کدنویسی و معماری$/, 'کدنویسی')
  .replace(/^ابزار و تنظیمات ایجنت$/, 'ابزار ایجنت')
  .replace(/^نوشتن و متن$/, 'نوشتن');

function mark(text, pattern) {
  text = String(text ?? '');
  if (!pattern) return esc(text);
  let out = '', i = 0;
  for (const match of foldText(text).matchAll(pattern)) {
    out += esc(text.slice(i, match.index));
    i = match.index + match[0].length;
    out += '<mark>' + esc(text.slice(match.index, i)) + '</mark>';
  }
  return out + esc(text.slice(i));
}

// Issue text from the scanner: backticks mark paths and names that must stay left to right.
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const dot = cat => `<span class="dot tone-${toneOf(cat)}" aria-hidden="true"></span>`;

const byId = id => data.skills.find(s => s.id === id);
const catOf = id => data.categories.find(c => c.id === id) || { id, fa: id, note: '' };
const issuesFor = s => data.issues.filter(i => i.id === s.id || i.key === s.key);
const missingRoots = s => data.roots.filter(r => !s.locations.some(l => l.root === r.id));

// ---------- Install: put a skill on the agent folders that lack it ----------
async function installSkill({ id = null, roots = null, mode = 'link' } = {}) {
  const body = { mode };
  if (id) body.id = id;
  if (roots) body.roots = roots;
  const r = await fetch('/api/install', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'نصب ممکن نشد');
  return r.json();
}

function describeInstall(summary) {
  const t = summary.tally;
  const parts = [];
  if (t.ok) parts.push(`${fa(t.ok)} نصب شد`);
  if (t.already) parts.push(`${fa(t.already)} از قبل بود`);
  if (t.exists) parts.push(`${fa(t.exists)} چون فایل هم‌نامی بود رد شد`);
  if (t.fail) parts.push(`${fa(t.fail)} خطا خورد`);
  if (t.skip) parts.push(`${fa(t.skip)} زیراسکیل`);
  return parts.join(' · ') || 'کاری برای انجام نبود';
}

let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3600);
}

// After an install the scan may merge this skill into another entry (same folder,
// same content), so re-select it by key with the fresh data.
async function reloadAndReselect(key) {
  await load(true);
  if (!key) return;
  const again = data.skills.find(x => x.key === key);
  if (again && again.id !== selected) setSelection(again.id);
}

async function quickInstall(id, key, btn, roots = null, mode = 'link', label = null) {
  btn.disabled = true;
  try {
    const summary = await installSkill({ id, roots, mode });
    const t = summary.tally;
    toast(label && t.ok ? `روی ${label} نصب شد` : describeInstall(summary));
    await reloadAndReselect(key);
  } catch (e) {
    toast(e.message);
    btn.disabled = false;
  }
}

function visibleSkills(terms) {
  const phrase = terms.join(' ');
  const shown = data.skills.filter(s => {
    if (activeCat !== 'all' && s.category !== activeCat) return false;
    if (activeRoot && !s.locations.some(l => l.root === activeRoot)) return false;
    if (!terms.length) return true;
    const fields = [s.key, s.name, s.fa, s.description, s.how, s.usage, catOf(s.category).fa, ...s.locations.map(l => l.rootLabel)];
    const hay = foldText(fields.join(' ')).toLowerCase();
    return terms.every(term => hay.includes(term));
  });
  if (phrase) {
    const rank = s => {
      const keys = [s.key, s.name].map(key => foldText(key).toLowerCase());
      return keys.includes(phrase) ? 0 : keys.some(key => key.startsWith(phrase)) ? 1 : keys.some(key => key.includes(phrase)) ? 2 : 3;
    };
    shown.sort((a, b) => rank(a) - rank(b));
  }
  return shown;
}

function renderSummary() {
  $('#library').hidden = false;
  const at = new Date(data.scannedAt);
  $('#scan-meta').textContent = `آخرین اسکن ${df.format(at)}، ${tf.format(at)}`;
  const cat = activeCat === 'all' ? null : catOf(activeCat);
  $('#library-title').textContent = cat ? cat.fa : (query.trim() ? 'نتیجهٔ جستجو' : 'همهٔ اسکیل‌ها');
}

// ---------- Scan reports ----------
function renderBands() {
  const c = data.changes;
  const y = $('#yesterday');
  const changeCount = c.added.length + c.changed.length + c.removed.length;
  y.querySelector('summary').innerHTML = `${icon('history')}تغییرات${c.since && !c.error ? `<span class="report-count">${fa(changeCount)}</span>` : ''}`;
  const changes = y.querySelector('.report-body');
  if (c.error) {
    changes.innerHTML = `<p class="band-empty">تاریخچه خوانده نشد: ${esc(c.error)}</p>`;
  } else if (!c.since) {
    changes.innerHTML = '<p class="band-empty">هنوز اسکن روز دیگری برای مقایسه ثبت نشده است.</p>';
  } else {
    const since = df.format(new Date(`${c.since}T12:00:00`));
    const delta = (label, items, chip) => items.length
      ? `<div class="delta"><div class="delta-head"><span class="delta-label">${label}</span><span class="n">${fa(items.length)}</span></div>
          <div class="chips">${items.map(chip).join('')}</div></div>`
      : '';
    changes.innerHTML = changeCount
      ? `<p class="band-empty">در مقایسه با اسکن ${esc(since)}</p>`
        + delta('تازه', c.added, x => `<button class="chip" type="button" data-id="${esc(x.id)}">${esc(x.key)}</button>`)
        + delta('تغییر کرده', c.changed, x => `<button class="chip" type="button" data-id="${esc(x.id)}">${esc(x.key)}</button>`)
        + delta('حذف شده', c.removed, x => `<span class="chip gone">${esc(x.key)}</span>`)
      : `<p class="band-empty">از اسکن ${esc(since)} تغییری ثبت نشده است.</p>`;
  }

  const flagged = data.issues.filter(i => i.level !== 'info' || i.type === 'duplicate');
  const a = $('#alerts');
  a.querySelector('summary').innerHTML = `${icon('alert')}نیاز به بررسی<span class="report-count${flagged.length ? ' has-issues' : ''}">${fa(flagged.length)}</span>`;
  a.querySelector('.report-body').innerHTML = flagged.length
    ? `<ul class="issues">${flagged.map(i => `<li class="issue ${esc(i.level)}">
        ${i.type !== 'duplicate' ? `<bdi class="issue-key">${esc(i.key)}</bdi>` : ''}${rich(i.text)}
        ${i.id ? ` <button class="more-link" type="button" data-id="${esc(i.id)}">جزئیات اسکیل</button>` : ''}</li>`).join('')}</ul>`
    : '<p class="band-empty">موردی برای بررسی پیدا نشد.</p>';
}

// ---------- Filters ----------
function renderSide() {
  const cats = data.categories.filter(c => data.stats.byCategory[c.id]);
  if (activeCat !== 'all' && !cats.some(c => c.id === activeCat)) activeCat = 'all';
  if (activeRoot && !data.roots.some(r => r.id === activeRoot && r.exists)) activeRoot = '';
  const items = [{ id: 'all', fa: 'همهٔ دسته‌ها' }, ...cats];
  $('#cats').innerHTML = items.map(({ id, fa: label }) => {
    const count = id === 'all' ? data.skills.length : data.stats.byCategory[id];
    const glyph = id === 'all' ? icon('grid', 'cat-icon') : icon(CAT_ICON[id] || 'box', `cat-icon ic-${toneOf(id)}`);
    return `<li><button class="cat" type="button" data-cat="${esc(id)}" aria-pressed="${activeCat === id}" title="${esc(label)}">${glyph}<span class="cat-name">${esc(shortCat(label))}</span><span class="n">${fa(count)}</span></button></li>`;
  }).join('');
  $('#root-filter').innerHTML = '<option value="">همهٔ محل‌ها</option>' + data.roots.map(r =>
    `<option value="${esc(r.id)}"${r.exists ? '' : ' disabled'}>${esc(r.label)} (${r.exists ? fa(r.count) : 'پیدا نشد'})</option>`).join('');
  // On the phone the select becomes a chip scroller, like the categories.
  const chips = [{ id: '', fa: 'همهٔ محل‌ها', n: null }, ...data.roots.map(r => ({ id: r.id, fa: shortRoot(r.label), n: r.exists ? fa(r.count) : null, dead: !r.exists }))];
  $('#root-chips').innerHTML = chips.map(({ id, fa: label, n, dead }) =>
    `<li><button class="cat" type="button" data-root="${esc(id)}" aria-pressed="${activeRoot === id}"${dead ? ' disabled' : ''}>${label}${n ? `<span class="n">${n}</span>` : ''}</button></li>`).join('');
  $('.roots-chips').hidden = !data.roots.length;
}

function applyFilters() {
  if (!data) return;
  $('#root-filter').value = activeRoot;
  $('#root-chips').querySelectorAll('[data-root]').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.root === activeRoot));
    if (b.dataset.root === activeRoot) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  $('#cats').querySelectorAll('[data-cat]').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.cat === activeCat));
    if (b.dataset.cat === activeCat) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  $('#clear-filters').hidden = !(activeCat !== 'all' || activeRoot || query.trim());
  renderSummary();
  renderList();
}

// ---------- List ----------
function renderList() {
  const el = $('#list');
  const terms = searchTerms();
  const shown = visibleSkills(terms);
  const total = data.skills.length;
  $('#result-count').textContent = shown.length === total && !terms.length && activeCat === 'all' && !activeRoot
    ? `${fa(total)} اسکیل در ${fa(data.roots.filter(r => r.exists && r.count).length)} محل`
    : `${fa(shown.length)} از ${fa(total)} اسکیل`;

  if (!total) {
    el.innerHTML = `<div class="state-card">
      <h3 class="state-title">هنوز اسکیلی پیدا نشد</h3>
      <p>پوشه‌های <code>~/.claude/skills</code>، <code>~/.agents/skills</code> و <code>~/.codex/skills</code> را ببین، یا پوشهٔ دیگری را در فایل <code>config.json</code> اضافه کن.</p>
      <button class="primary" type="button" data-action="reload">دوباره بخوان</button>
    </div>`;
    return;
  }

  if (!shown.length) {
    el.innerHTML = `<div class="state-card">
      <h3 class="state-title">اسکیلی پیدا نشد</h3>
      <p>${terms.length ? 'واژهٔ دیگری را امتحان کن یا فیلترها را پاک کن.' : 'دسته یا محیط دیگری را انتخاب کن، یا فیلترها را پاک کن.'}</p>
    </div>`;
    return;
  }

  const pattern = terms.length ? new RegExp(terms.slice().sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi') : null;
  // Searching, or a category picked in the rail, gives one flat table; "all" keeps the bands.
  const flat = Boolean(terms.length) || activeCat !== 'all';
  if (flat) {
    el.innerHTML = `<ul class="rows">${shown.map(s => rowHtml(s, terms, pattern)).join('')}</ul>`;
    return;
  }
  el.innerHTML = `<ul class="rows">${data.categories.map(c => {
    const items = shown.filter(s => s.category === c.id);
    if (!items.length) return '';
    return `<li class="band-row">
        <div class="group-head"><h3>${dot(c.id)}${esc(c.fa)}</h3><span class="n">${fa(items.length)}</span></div>
        ${c.note ? `<p class="group-note">${esc(c.note)}</p>` : ''}
      </li>${items.map(s => rowHtml(s, terms, pattern)).join('')}`;
  }).join('')}</ul>`;
}

// Short names for the install column; the full label lives in the detail and the tooltips.
const shortRoot = label => label.replace('Claude Code', 'Claude');

function rowHtml(s, terms, pattern) {
  const flags = issuesFor(s);
  const err = flags.some(i => i.level === 'error');
  const warn = !err && flags.some(i => i.level === 'warn');
  const description = s.description.trim().replace(/\s+/g, ' ');
  const summary = s.fa || description || 'توضیحی در فایل ثبت نشده است.';
  const roots = [...new Set(s.locations.map(l => l.rootLabel))];
  const flag = err ? '<span class="flag flag-err">خراب</span>'
    : warn ? '<span class="flag flag-warn">بررسی</span>'
      : '';
  return `<li><div class="row" role="button" tabindex="0" data-id="${esc(s.id)}" aria-current="${selected === s.id}" aria-controls="detail">
    <span class="row-key">${mark(s.key, pattern)}${flag}</span>
    <span class="row-text">
      <span class="row-fa" dir="auto">${mark(summary, pattern)}</span>
      <span class="row-meta"><bdi>${esc(roots.map(shortRoot).join(' · '))}</bdi></span>
    </span>
  </div></li>`;
}

// ---------- Detail ----------
function renderDetail() {
  const s = selected && byId(selected);
  if (!s) {
    $('#detail').hidden = true;
    $('.shell').classList.remove('with-detail');
    return;
  }
  $('#detail').hidden = false;
  $('.shell').classList.add('with-detail');

  const cat = catOf(s.category);
  const issues = issuesFor(s);
  const toc = (s.headings || []).filter(h => h.level >= 2).slice(0, 40);
  const tilde = x => x.replace(/^\/Users\/[^/]+/, '~');
  const first = s.locations.find(l => l.root === activeRoot) || s.locations[0];
  const stat = (label, value) => value ? `<div><dt>${label}</dt><dd>${value}</dd></div>` : '';
  // The string to paste into an agent: the top-level skill's slash command; a
  // sub-skill is called through its parent, Codex's own skills by their name.
  const useCmd = s.parent === '.system' ? `/${s.folder}` : s.parent ? `/${s.parent}` : `/${s.folder}`;
  const useArg = s.argumentHint ? String(s.argumentHint) : null;
  const missing = missingRoots(s);
  const src = tilde(s.real);
  const cmd = missing
    .map(r => `ln -sfn '${src}' '${tilde(r.dir.replace(/\/+$/, '') + '/' + s.folder)}'`)
    .join('\n');

  $('#detail-head').innerHTML = `
    <div class="detail-heading">
      <p class="detail-cat">${dot(s.category)}${esc(cat.fa)}${s.parent ? ` · زیراسکیل ${esc(s.parent)}` : ''}</p>
      <h2 class="detail-title">${esc(s.key)}</h2>
    </div>
    <button class="close" id="d-close" type="button">بستن</button>`;

  $('#detail-inner').innerHTML = `
    ${s.fa ? `<p class="lead" dir="auto">${esc(s.fa)}</p>` : ''}
    ${s.how ? `<h3>کِی و چطور استفاده کنم؟</h3><p class="how">${esc(s.how)}</p>`
      : (s.description && !s.fa ? `<h3>توضیح نویسنده</h3><p class="en" dir="auto">${esc(s.description.replace(/\s+/g, ' '))}</p>` : '')}

    <h3>دستور استفاده</h3>
    <div class="usecmd">
      <code>${esc(useCmd)}</code>
      ${useArg ? `<span class="usecmd-arg" dir="ltr">${esc(useArg)}</span>` : ''}
      <button class="link-btn" type="button" id="d-usecopy">${icon('copy')}کپی دستور</button>
    </div>
    ${s.parent ? `<p class="install-note">زیراسکیل است؛ با پدرش <code>${esc(s.parent)}</code> روی محل‌ها نصب می‌شود.</p>`
      : data.roots.length ? `<h3>روی کدام محل‌ها</h3>
    <ul class="installs">${data.roots.map(r => {
        const loc = s.locations.find(l => l.root === r.id);
        return `<li class="install${loc ? ' has' : ''}">
          <span class="install-root"><bdi>${esc(r.label)}</bdi></span>
          ${loc ? `<span class="install-state">${icon('check')}نصب است</span>`
          : `<span class="install-actions">
              <button class="mini" type="button" data-inst="${esc(r.id)}" data-mode="link" title="لینک به پوشهٔ اصلی؛ همیشه هم‌روند با منبع می‌ماند">لینک</button>
              <button class="mini" type="button" data-inst="${esc(r.id)}" data-mode="copy" title="کاپی مستقل؛ بعداً خودش به‌روز نمی‌شود">کپی</button>
            </span>`}
        </li>`;
      }).join('')}</ul>
    ${missing.length ? '<p class="install-hint">پیش‌فرض لینک است: یک نسخه روی دیسک، همهٔ ایجنت‌ها همان را می‌خوانند. «کپی» نسخهٔ مستقل می‌سازد که با منبع هم‌روند نمی‌ماند.</p>'
      + `<div class="cmdbox">
      <div class="cmdbox-head"><span>همین کار در ترمینال (لینک)</span><button class="link-btn" type="button" id="d-cmdcopy">کپی دستورها</button></div>
      <pre dir="ltr" id="d-cmd">${esc(cmd)}</pre>
    </div>` : ''}` : ''}

    <h3>محل نصب</h3>
    <ul class="locs">${s.locations.map((l, i) => `
      <li>
        <div>
          <div class="loc-root"><bdi>${esc(l.rootLabel)}</bdi>${s.copiesDiffer ? ' · نسخهٔ جداگانه' : ''}</div>
          <div class="loc-path">${esc(tilde(l.path))}</div>
          ${l.link ? `<div class="loc-path"><span class="path-label">لینک به</span> ${esc(tilde(l.link))}</div>` : ''}
        </div>
        <button class="link-btn" type="button" data-reveal="${i}">${icon('folder')}در فایندر</button>
      </li>`).join('')}</ul>

    ${issues.length ? `<h3>نیاز به بررسی</h3><ul class="issues">${issues.map(i => `<li class="issue ${esc(i.level)}">${rich(i.text)}</li>`).join('')}</ul>` : ''}

    <details class="fold"><summary>مشخصات فایل</summary>
      <dl class="stats">
        ${stat('پوشه', `<code>${esc(s.folder)}</code>`)}
        ${stat('نسخه', s.version ? esc(s.version) : '')}
        ${stat('مجوز', s.license ? esc(s.license) : '')}
        ${stat('حجم', `${fa(s.lines)} خط، ${fa(Math.max(1, Math.round(s.bytes / 1024)))} کیلوبایت`)}
        ${stat('آخرین تغییر', esc(df.format(new Date(s.modified))))}
        ${stat('ورودی', s.argumentHint ? `<code>${esc(String(s.argumentHint))}</code>` : '')}
        ${stat('ابزار مجاز', s.allowedTools ? `<code>${esc(Array.isArray(s.allowedTools) ? s.allowedTools.join(', ') : s.allowedTools)}</code>` : '')}
      </dl>
    </details>
    ${toc.length ? `<details class="fold"><summary>فهرست <span class="n">${fa(toc.length)} بخش</span></summary><ul class="toc">${toc.map(h => `<li class="l${h.level}">${esc(h.text)}</li>`).join('')}</ul></details>` : ''}
    ${(s.contents || []).length ? `<details class="fold"><summary>فایل‌های همراه <span class="n">${fa(s.contents.length)}</span></summary><ul class="files">${s.contents.map(c => `<li>${esc(c.name)}${c.dir ? '/' : ''}${c.count > 1 ? `<span class="n">${fa(c.count)} فایل</span>` : ''}</li>`).join('')}</ul></details>` : ''}
    ${s.description && s.description.trim() !== (s.fa || '').trim()
      ? `<details class="fold"><summary>توضیح کامل فایل <span class="n">انگلیسی</span></summary><p class="en">${esc(s.description)}</p></details>` : ''}`;

  $('#detail-foot').innerHTML = `
    ${!s.parent && missing.length ? `<button class="primary" type="button" id="d-installall" title="همهٔ محل‌های جاافتاده، با لینک">${icon('install')}نصب روی ${fa(missing.length)} محل</button>` : ''}
    <button class="ghost" type="button" id="d-raw">${icon('doc')}دیدن SKILL.md</button>
    <button class="ghost" type="button" id="d-copy">${icon('copy')}کپی مسیر</button>`;

  $('#detail-inner').scrollTo(0, 0);
  $('#d-close').addEventListener('click', closeDetail);
  $('#d-raw').addEventListener('click', () => openRaw(s));
  const installAll = $('#d-installall');
  if (installAll) installAll.addEventListener('click', () => quickInstall(s.id, s.key, installAll));
  $('#d-copy').addEventListener('click', async e => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(first.path);
      button.innerHTML = `${icon('check')}کپی شد`;
    } catch {
      button.innerHTML = `${icon('copy')}کپی نشد`;
    }
    setTimeout(() => { button.innerHTML = `${icon('copy')}کپی مسیر`; }, 1500);
  });
  $('#detail-inner').querySelectorAll('[data-reveal]').forEach(b => b.addEventListener('click', async () => {
    b.disabled = true;
    try {
      const response = await fetch(`/api/reveal?id=${encodeURIComponent(s.id)}&loc=${b.dataset.reveal}`, { method: 'POST' });
      if (!response.ok) throw new Error();
      b.innerHTML = `${icon('check')}باز شد`;
    } catch {
      b.innerHTML = `${icon('folder')}باز نشد`;
    } finally {
      b.disabled = false;
      setTimeout(() => { b.innerHTML = `${icon('folder')}در فایندر`; }, 1500);
    }
  }));
  $('#detail-inner').querySelectorAll('[data-inst]').forEach(b => b.addEventListener('click', () =>
    quickInstall(s.id, s.key, b, [b.dataset.inst], b.dataset.mode)));
  const cmdCopy = $('#d-cmdcopy');
  if (cmdCopy) cmdCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#d-cmd').textContent);
      cmdCopy.innerHTML = `${icon('check')}کپی شد`;
    } catch {
      cmdCopy.innerHTML = `${icon('copy')}کپی نشد`;
    }
    setTimeout(() => { cmdCopy.innerHTML = `${icon('copy')}کپی دستورها`; }, 1500);
  });
  const useCopy = $('#d-usecopy');
  if (useCopy) useCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(useCmd);
      useCopy.innerHTML = `${icon('check')}کپی شد`;
    } catch {
      useCopy.innerHTML = `${icon('copy')}کپی نشد`;
    }
    setTimeout(() => { useCopy.innerHTML = `${icon('copy')}کپی دستور`; }, 1500);
  });
}

function syncDetailOverlay() {
  const modal = Boolean(selected && detailOverlay.matches);
  for (const selector of ['#side', '#main']) $(selector).inert = modal;
  document.body.classList.toggle('detail-open', modal);
  const detail = $('#detail');
  if (modal) {
    detail.setAttribute('role', 'dialog');
    detail.setAttribute('aria-modal', 'true');
  } else {
    detail.removeAttribute('role');
    detail.removeAttribute('aria-modal');
  }
}

function setSelection(id) {
  selected = id;
  $('#list').querySelectorAll('.row').forEach(r => r.setAttribute('aria-current', String(r.dataset.id === id)));
  renderDetail();
  syncDetailOverlay();
}

function select(id, trigger = null, keyboard = false) {
  const skill = byId(id);
  if (!skill) return;
  detailTrigger = trigger;
  setSelection(id);
  history.replaceState(null, '', '#' + encodeURIComponent(skill.key));
  if (detailOverlay.matches || keyboard) $('#d-close').focus({ preventScroll: true });
}

function closeDetail() {
  const last = selected;
  const restoreFocus = $('#detail').contains(document.activeElement) || detailOverlay.matches;
  setSelection(null);
  history.replaceState(null, '', location.pathname + location.search);
  if (restoreFocus) {
    const target = detailTrigger?.isConnected ? detailTrigger : $(`.row[data-id="${CSS.escape(last)}"]`) || $('#q');
    target.focus({ preventScroll: true });
  }
  detailTrigger = null;
}

detailOverlay.addEventListener('change', () => {
  syncDetailOverlay();
  if (selected && detailOverlay.matches && !$('#raw').open) $('#d-close').focus({ preventScroll: true });
});

// ---------- Raw file dialog ----------
async function openRaw(s) {
  lastFocus = document.activeElement;
  $('#raw-title').textContent = s.key + ' / SKILL.md';
  $('#raw-body').textContent = 'در حال خواندن…';
  $('#raw').showModal();
  try {
    if (!rawCache.has(s.id)) {
      const r = await fetch(`/api/raw?id=${encodeURIComponent(s.id)}`);
      if (!r.ok) throw new Error(r.status === 404 ? 'فایل پیدا نشد' : 'error');
      rawCache.set(s.id, await r.text());
    }
    $('#raw-body').textContent = rawCache.get(s.id);
  } catch (e) {
    $('#raw-body').textContent = e.message === 'فایل پیدا نشد'
      ? 'فایل پیدا نشد. شاید جابه‌جا یا حذف شده؛ دوباره بخوان.'
      : 'فایل خوانده نشد.';
  }
}
$('#raw-close').addEventListener('click', () => $('#raw').close());
$('#raw').addEventListener('close', () => { if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); });

// ---------- Theme ----------
const media = matchMedia('(prefers-color-scheme: dark)');
function isDark() {
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : media.matches;
}
function syncTheme() {
  const b = $('#theme');
  const dark = isDark();
  b.innerHTML = dark ? `${icon('sun')}روشن` : `${icon('moon')}تاریک`;
  b.setAttribute('aria-label', dark ? 'تم را روشن کن' : 'تم را تاریک کن');
  b.title = dark ? 'تم را روشن کن' : 'تم را تاریک کن';
}
$('#theme').addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  syncTheme();
});
media.addEventListener('change', syncTheme);

// ---------- All together ----------
function renderAll() {
  renderSummary();
  renderBands();
  renderSide();
  applyFilters();
  renderDetail();
}

function setLoading(on) {
  const btn = $('#rescan');
  btn.disabled = on;
  const label = btn.querySelector('.label');
  if (label) label.textContent = on ? 'در حال خواندن…' : 'خواندن دوباره';
  $('#loadbar').hidden = !on;
}

async function load(fresh = false) {
  setLoading(true);
  try {
    const r = await fetch('/api/scan' + (fresh ? '?fresh=1' : ''));
    if (!r.ok) throw new Error(r.status === 500 ? 'سرور موقع خواندن به خطا خورد' : 'سرور جواب نداد');
    const next = await r.json();
    data = next;
    rawCache.clear();
    lastLoaded = Date.now();
    if (selected && !byId(selected)) setSelection(null);
    $('#notice').hidden = true;
    renderAll();
  } catch (e) {
    if (!data) {
      $('#library').hidden = true;
      $('#list').innerHTML = `<div class="state-card">
        <h3 class="state-title">خواندن اسکیل‌ها ممکن نشد</h3>
        <p>${esc(e.message)}</p>
        <button class="primary" type="button" data-action="reload">دوباره امتحان کن</button>
      </div>`;
    } else {
      const n = $('#notice');
      n.textContent = 'خواندن دوباره ممکن نشد؛ نسخه‌ی قبلی را نشان می‌دهم.';
      n.hidden = false;
    }
  } finally {
    setLoading(false);
  }
}

// ---------- Events ----------
let qTimer;
$('#q').addEventListener('input', e => {
  query = e.target.value;
  clearTimeout(qTimer);
  qTimer = setTimeout(applyFilters, 90);
});
$('#q').addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.target.value = ''; query = ''; applyFilters(); }
});
$('#rescan').addEventListener('click', () => load(true));

$('#cats').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]');
  if (b) { activeCat = b.dataset.cat; applyFilters(); renderSide(); }
});
$('#root-filter').addEventListener('change', e => { activeRoot = e.target.value; applyFilters(); });
$('#root-chips').addEventListener('click', e => {
  const b = e.target.closest('[data-root]');
  if (b && !b.disabled) { activeRoot = b.dataset.root; applyFilters(); }
});
$('#clear-filters').addEventListener('click', () => {
  activeCat = 'all'; activeRoot = ''; query = ''; $('#q').value = '';
  applyFilters();
});

for (const id of ['#yesterday', '#alerts']) {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (b) select(b.dataset.id, b);
  });
}

$('#list').addEventListener('click', e => {
  if (e.target.closest('[data-action="reload"]')) return load(true);
  const b = e.target.closest('.row');
  if (b) { select(b.dataset.id, b); if (e.detail) b.blur(); /* the mouse needs no focus ring; keyboard keeps it */ }
});
$('#list').addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const b = e.target.closest('.row');
  if (b && e.target === b) { e.preventDefault(); select(b.dataset.id, b); }
});

// One click for the whole library: every skill that is missing from an agent
// folder gets a symlink there. Sub-skills and drifted copies stay out.
$('#sync-all').addEventListener('click', async () => {
  const b = $('#sync-all');
  const pending = data.skills.filter(s => !s.parent && !s.copiesDiffer && missingRoots(s).length).length;
  if (!pending) return toast('همهٔ اسکیل‌ها روی همهٔ محل‌ها نصب‌اند.');
  b.disabled = true;
  try {
    const summary = await installSkill({ mode: 'link' });
    toast(describeInstall(summary));
    await reloadAndReselect(null);
  } catch (e) {
    toast(e.message);
  } finally {
    b.disabled = false;
  }
});

document.addEventListener('keydown', e => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if (e.key === '/' && !typing && !$('#raw').open) {
    e.preventDefault();
    $('#q').focus();
  }
  if (e.key === 'Escape' && selected && !typing && !$('#raw').open) {
    closeDetail();
  }
});

// First load: open the skill named in the address, if any.
syncTheme();
load().then(() => {
  const key = decodeURIComponent(location.hash.slice(1));
  if (key && data) {
    const s = data.skills.find(x => x.key === key);
    if (s) setSelection(s.id);
  }
});

// Back, forward or a typed address: open the skill named after #.
window.addEventListener('hashchange', () => {
  if (!data) return;
  const key = decodeURIComponent(location.hash.slice(1));
  const s = key ? data.skills.find(x => x.key === key) : null;
  if (!s && !key) setSelection(null);
  else if (s && s.id !== selected) setSelection(s.id);
});

// Refresh quietly when the window gets focus again, at most every 5 minutes.
window.addEventListener('focus', () => {
  if (Date.now() - lastLoaded > 5 * 60 * 1000) { lastLoaded = Date.now(); load(true); }
});
