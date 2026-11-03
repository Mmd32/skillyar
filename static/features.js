/* Skillyar feature layer (UI).
 * Entitlements, upgrade dialog, plan card, and the feature screens: safety, convert, usage, profiles,
 * share card, team sync, welcome. Loaded after app.js and shares its globals (state, showToast, ...).
 * Every feature is free today; the server decides what is locked (see skillyar_features.py). */
const Features = (() => {
  const t = (fa, en) => (state.lang === 'en' ? en : fa);
  const esc = (s) => escapeHtml(String(s ?? ''));
  const ico = (name, size = 16) => (window.SkillyarIcons ? window.SkillyarIcons.getSvg(name, { size }) : '');
  const TIER_LABEL = { free: 'Free', pro: 'Pro', team: 'Team' };
  let safetyMap = {};
  let safetyTotals = null;
  let usage = null;
  let welcomeChecked = false;

  /* ---------------- entitlements ---------------- */
  async function load() {
    try {
      const r = await fetch('/api/entitlements');
      state.entitlements = await r.json();
    } catch (e) { state.entitlements = state.entitlements || null; }
  }
  const find = (id) => (state.entitlements?.features || []).find(f => f.id === id);
  const has = (id) => { const f = find(id); return f ? !!f.unlocked : true; };
  const lockChip = (id) => {
    const f = find(id);
    return f && !f.unlocked ? `<span class="lock-chip" title="${esc(t('نیازمند پلن', 'Needs plan'))} ${esc(TIER_LABEL[f.required_tier])}">${ico('lock', 11)}${esc(TIER_LABEL[f.required_tier])}</span>` : '';
  };
  /* Returns true when the feature is available; otherwise shows the upgrade dialog. */
  function require(id) {
    if (has(id)) return true;
    openUpgrade(id);
    return false;
  }
  /* Server-side answers 402 when a feature is locked: surface the same dialog. */
  async function api(path, opts) {
    const r = await fetch(path, opts);
    const data = await r.json().catch(() => ({}));
    if (r.status === 402) { await load(); openUpgrade(data.feature); throw new Error('locked'); }
    if (!r.ok) throw new Error(data.message || `HTTP ${r.status}`);
    return data;
  }

  /* ---------------- shared modal ---------------- */
  function modal({ title, icon, body, footer = '', wide = false }) {
    const bd = document.getElementById('featureModalBackdrop');
    if (!bd) return null;
    const dlg = bd.querySelector('.modal-dialog');
    dlg.classList.toggle('modal-dialog-wide', wide);
    document.getElementById('featureModalTitle').setAttribute('data-ico', icon || '');
    document.getElementById('featureModalTitle').textContent = title;
    document.getElementById('featureModalBody').innerHTML = body;
    const foot = document.getElementById('featureModalFooter');
    foot.innerHTML = footer;
    foot.style.display = footer ? '' : 'none';
    bd.style.display = 'flex';
    window.SkillyarIcons?.refresh(bd);
    return bd;
  }
  function closeModal() {
    const bd = document.getElementById('featureModalBackdrop');
    if (bd) bd.style.display = 'none';
  }
  const bindClose = () => document.querySelectorAll('#featureModalBackdrop [data-fclose]').forEach(b => { b.onclick = closeModal; });

  function openUpgrade(id) {
    const f = find(id) || { title_fa: id, title_en: id, desc_fa: '', desc_en: '', icon: 'sparkles', required_tier: 'pro' };
    const plan = (state.entitlements?.plans || []).find(p => p.tier === f.required_tier);
    modal({
      title: t('این قابلیت در پلن بالاتر است', 'This feature needs a higher plan'), icon: 'lock',
      body: `<div class="upgrade-box">
        <div class="upgrade-feature"><span class="cat-tile" style="--cat:#f59e0b">${ico(f.icon || 'sparkles', 22)}</span>
          <div><strong>${esc(t(f.title_fa, f.title_en))}</strong><p>${esc(t(f.desc_fa, f.desc_en))}</p></div></div>
        <div class="upgrade-plan"><span class="lock-chip">${ico('lock', 11)}${esc(TIER_LABEL[f.required_tier] || f.required_tier)}</span>
          <span>${esc(plan?.displayName || '')}</span></div>
        <p class="upgrade-hint">${esc(t('لایسنس را در تنظیمات فعال کنید یا پلن را تهیه کنید.', 'Activate a license in Settings or get the plan.'))}</p></div>`,
      footer: `<button class="secondary-btn" data-fclose>${esc(t('بعداً', 'Not now'))}</button>
        <button class="btn btn-primary" id="upgradeGoBtn">${esc(t('فعال‌سازی لایسنس', 'Activate license'))}</button>`
    });
    bindClose();
    document.getElementById('upgradeGoBtn').onclick = () => { closeModal(); switchView('viewSettings'); };
  }

  /* ---------------- plan card + team sync (settings) ---------------- */
  function planCardHtml() {
    const e = state.entitlements;
    if (!e) return '';
    const rows = e.features.map(f => `
      <li class="plan-row"><span class="cat-tile cat-tile-sm" style="--cat:#64748b">${ico(f.icon, 16)}</span>
        <div><strong>${esc(t(f.title_fa, f.title_en))}</strong><span>${esc(t(f.desc_fa, f.desc_en))}</span></div>
        <span class="plan-state ${f.unlocked ? 'on' : 'off'}">${f.unlocked ? esc(f.required_tier === 'free' ? t('رایگان', 'Free') : t('فعال', 'Unlocked')) : `${ico('lock', 12)}${esc(TIER_LABEL[f.required_tier])}`}</span></li>`).join('');
    return `<div class="settings-card" id="settingsPlanCard">
      <div class="settings-card-head"><div class="settings-card-title-wrap">
        <h3 class="settings-card-title" data-ico="sparkles">${esc(t('پلن و قابلیت‌ها', 'Plan and features'))}</h3>
        <p class="settings-card-desc">${esc(t('پلن فعلی', 'Current plan'))}: <b>${esc(TIER_LABEL[e.tier] || e.tier)}</b>
          ${e.all_free ? ' · ' + esc(t('همهٔ قابلیت‌ها فعلاً رایگان‌اند.', 'Every feature is free for now.')) : ''}</p></div></div>
      <ul class="plan-list">${rows}</ul></div>`;
  }

  async function renderTeamCard() {
    const host = document.getElementById('teamSyncHost');
    if (!host) return;
    let st = { ready: false };
    if (has('team_sync')) { try { st = await fetch('/api/team/status').then(r => r.json()); } catch (e) { /* offline */ } }
    host.innerHTML = `<div class="settings-card" id="settingsTeamCard">
      <div class="settings-card-head"><div class="settings-card-title-wrap">
        <h3 class="settings-card-title" data-ico="git-branch">${esc(t('همگام‌سازی تیمی با Git', 'Team sync with Git'))} ${lockChip('team_sync')}</h3>
        <p class="settings-card-desc">${esc(t('کتابخانهٔ مرکزی را با یک مخزن Git خصوصی همگام کنید تا همهٔ اعضای تیم اسکیل‌های یکسان داشته باشند.', 'Sync the central library with a private Git repository so everyone on the team has the same skills.'))}</p></div></div>
      <div class="team-form">
        <input id="teamRemoteInput" class="terminal-input" dir="ltr" placeholder="git@github.com:team/skills.git" value="${esc(st.remote || '')}" aria-label="Git remote URL">
        <button class="btn btn-secondary btn-sm" id="teamSaveBtn">${esc(t('ذخیره مخزن', 'Save remote'))}</button>
        <button class="btn btn-secondary btn-sm" id="teamPullBtn">${ico('download', 14)}<span>${esc(t('دریافت', 'Pull'))}</span></button>
        <button class="btn btn-primary btn-sm" id="teamPushBtn">${ico('upload', 14)}<span>${esc(t('ارسال', 'Push'))}</span></button>
      </div>
      <p class="team-status" id="teamStatus">${st.ready ? esc(t('شاخه', 'Branch')) + ': ' + esc(st.branch || '-') + ' · ' + esc(t('تغییرات ذخیره‌نشده', 'Uncommitted')) + ': ' + (st.dirty_files || 0) : esc(t('هنوز مخزنی تنظیم نشده است.', 'No repository configured yet.'))}</p></div>`;
    const status = (m) => { const el = document.getElementById('teamStatus'); if (el) el.textContent = m; };
    const run = async (fn, okMsg) => {
      if (!require('team_sync')) return;
      status(t('در حال انجام...', 'Working...'));
      try { const r = await fn(); status(r.status === 'error' ? (r.output || 'error') : okMsg); if (r.status !== 'error') { showToast(okMsg); refreshAllData(); } }
      catch (e) { if (e.message !== 'locked') status(e.message); }
    };
    document.getElementById('teamSaveBtn').onclick = () => run(() => api('/api/team/remote', post({ url: document.getElementById('teamRemoteInput').value })), t('مخزن ذخیره شد.', 'Remote saved.'));
    document.getElementById('teamPushBtn').onclick = () => run(() => api('/api/team/push', post({})), t('کتابخانه ارسال شد.', 'Library pushed.'));
    document.getElementById('teamPullBtn').onclick = () => run(() => api('/api/team/pull', post({})), t('کتابخانه دریافت شد.', 'Library pulled.'));
    document.querySelectorAll('#teamSyncHost [data-ico]').forEach(() => {});
  }
  const post = (body) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  function renderSettings() {
    const host = document.getElementById('settingsFeaturesHost');
    if (host) host.innerHTML = planCardHtml() + '<div id="teamSyncHost"></div>';
    renderTeamCard();
  }

  /* ---------------- safety ---------------- */
  const LEVEL = {
    safe: { fa: 'ایمن', en: 'Safe', icon: 'shield-check' },
    caution: { fa: 'احتیاط', en: 'Caution', icon: 'triangle-alert' },
    danger: { fa: 'خطر', en: 'Danger', icon: 'shield-alert' }
  };
  async function loadSafety(runIfEmpty = true) {
    if (!has('safety_scan')) return;
    try {
      let r = await fetch('/api/safety/summary').then(x => x.json());
      if (runIfEmpty && r.count < (state.skills || []).length) {
        r = await api('/api/safety/scan-all', post({}));
      }
      safetyMap = r.summary || {}; safetyTotals = r.totals || null;
    } catch (e) { /* locked or offline */ }
  }
  function safetyChip(skill) {
    const s = safetyMap[skill.id];
    if (!s) return '';
    const L = LEVEL[s.level];
    return `<button type="button" class="safety-chip ${s.level}" onclick="event.stopPropagation(); Features.openSafety('${esc(skill.id)}')" title="${esc(t(L.fa, L.en))} · ${s.score}/100" aria-label="${esc(t('نتیجهٔ اسکن ایمنی', 'Safety scan result'))}: ${esc(t(L.fa, L.en))}">${ico(L.icon, 13)}${s.level === 'safe' ? '' : `<span>${esc(t(L.fa, L.en))}</span>`}</button>`;
  }
  const safetyLevel = (id) => safetyMap[id]?.level || null;

  async function openSafety(skillId) {
    if (!require('safety_scan')) return;
    const skill = state.skills.find(s => s.id === skillId);
    modal({ title: t('اسکن ایمنی', 'Safety scan') + (skill ? ` · ${skill.name}` : ''), icon: 'shield-check', wide: true,
      body: `<p class="muted">${esc(t('در حال اسکن...', 'Scanning...'))}</p>` });
    try {
      const r = await api(`/api/safety/scan?skill_id=${encodeURIComponent(skillId)}`);
      safetyMap[skillId] = { level: r.result.level, score: r.result.score, counts: r.result.counts };
      const L = LEVEL[r.result.level];
      const items = r.result.findings.filter(f => f.severity !== 'low').concat(r.result.findings.filter(f => f.severity === 'low').slice(0, 2));
      const body = `
        <div class="safety-head ${r.result.level}"><span class="safety-score">${r.result.score}</span>
          <div><strong>${esc(t(L.fa, L.en))}</strong><span>${esc(t('از', 'from'))} ${r.result.files_scanned} ${esc(t('فایل بررسی شد؛ هیچ کدی اجرا نشد.', 'files checked; no code was executed.'))}</span></div></div>
        ${items.length ? `<ul class="finding-list">${items.map(f => `<li class="finding ${f.severity}">
          <span class="finding-sev">${esc(f.severity === 'high' ? t('زیاد', 'High') : f.severity === 'medium' ? t('متوسط', 'Medium') : t('کم', 'Low'))}</span>
          <div><strong>${esc(t(f.title_fa, f.title_en))}</strong>${f.in_docs ? `<em> · ${esc(t('در متن راهنما', 'in documentation'))}</em>` : ''}
          <code dir="ltr">${esc(f.file)}:${f.line}</code><code dir="ltr" class="finding-snippet">${esc(f.snippet)}</code></div></li>`).join('')}</ul>`
          : `<p class="muted">${esc(t('مورد مشکوکی پیدا نشد.', 'Nothing suspicious found.'))}</p>`}
        <p class="muted small">${esc(t('این اسکن ایستاست و جای بررسی انسانی را نمی‌گیرد؛ اسکیل‌های ناشناس را قبل از نصب بخوانید.', 'This is a static scan and does not replace a human review; read unfamiliar skills before installing.'))}</p>`;
      document.getElementById('featureModalBody').innerHTML = body;
      document.getElementById('featureModalFooter').innerHTML = `<button class="secondary-btn" data-fclose>${esc(t('بستن', 'Close'))}</button>`;
      document.getElementById('featureModalFooter').style.display = '';
      bindClose();
      if (typeof filterAndRenderSkillsTable === 'function') filterAndRenderSkillsTable();
    } catch (e) { if (e.message !== 'locked') document.getElementById('featureModalBody').innerHTML = `<p class="muted">${esc(e.message)}</p>`; }
  }

  async function scanAll() {
    if (!require('safety_scan')) return;
    showToast(t('در حال اسکن همهٔ اسکیل‌ها...', 'Scanning every skill...'));
    try {
      const r = await api('/api/safety/scan-all', post({}));
      safetyMap = r.summary; safetyTotals = r.totals;
      showToast(t(`اسکن تمام شد: ${r.totals.danger} خطر، ${r.totals.caution} احتیاط`, `Scan done: ${r.totals.danger} danger, ${r.totals.caution} caution`));
      renderOverview(); if (typeof filterAndRenderSkillsTable === 'function') filterAndRenderSkillsTable();
    } catch (e) { /* handled */ }
  }

  /* Shown in the install dialog when the skill's files can be scanned. */
  async function installWarning(skill) {
    const box = document.getElementById('installSafetyBox');
    if (!box) return;
    box.innerHTML = ''; box.style.display = 'none';
    if (!has('safety_scan') || !skill?.id || !state.skills.find(s => s.id === skill.id)) return;
    try {
      const r = await fetch(`/api/safety/scan?skill_id=${encodeURIComponent(skill.id)}`).then(x => x.json());
      if (!r.result) return;
      const L = LEVEL[r.result.level];
      box.style.display = 'flex';
      box.className = `install-safety ${r.result.level}`;
      box.innerHTML = `${ico(L.icon, 18)}<div><strong>${esc(t('اسکن ایمنی', 'Safety scan'))}: ${esc(t(L.fa, L.en))} (${r.result.score}/100)</strong>
        ${r.result.level === 'safe' ? '' : `<span>${esc(t('پیش از نصب موارد را ببینید.', 'Review the findings before installing.'))}</span>`}</div>
        <button type="button" class="btn btn-ghost btn-xs" id="installSafetyDetails">${esc(t('جزئیات', 'Details'))}</button>`;
      document.getElementById('installSafetyDetails').onclick = () => openSafety(skill.id);
    } catch (e) { /* ignore */ }
  }

  /* ---------------- overview section: safety + usage ---------------- */
  async function loadUsage() {
    if (!has('usage_analytics')) { usage = null; return; }
    try { usage = await api('/api/usage?days=90'); } catch (e) { usage = null; }
  }

  function renderOverview() {
    const host = document.getElementById('featuresOverviewHost');
    if (!host) return;
    const tt = safetyTotals;
    const total = tt ? tt.safe + tt.caution + tt.danger : 0;
    const safetyCard = has('safety_scan') ? `
      <div class="insight-card" id="safetyCard">
        <div class="insight-head"><span class="insight-ico">${ico('shield-check', 18)}</span><div><strong>${esc(t('ایمنی اسکیل‌ها', 'Skill safety'))}</strong><span>${esc(t('اسکن ایستا، کاملاً محلی', 'Static scan, fully local'))}</span></div>
          <button class="btn btn-secondary btn-xs" id="safetyScanBtn">${ico('refresh-cw', 14)}<span>${esc(t('اسکن مجدد', 'Rescan'))}</span></button></div>
        ${tt ? `<div class="seg-bar" role="img" aria-label="${tt.safe} safe, ${tt.caution} caution, ${tt.danger} danger">
            <i class="seg safe" style="flex:${tt.safe}"></i><i class="seg caution" style="flex:${tt.caution}"></i><i class="seg danger" style="flex:${tt.danger}"></i></div>
          <div class="seg-legend"><span><i class="dot safe"></i>${tt.safe} ${esc(t('ایمن', 'safe'))}</span><span><i class="dot caution"></i>${tt.caution} ${esc(t('احتیاط', 'caution'))}</span><span><i class="dot danger"></i>${tt.danger} ${esc(t('خطر', 'danger'))}</span></div>
          ${tt.caution + tt.danger ? `<button class="btn btn-ghost btn-xs" id="safetyReviewBtn">${esc(t('مشاهدهٔ موارد نیازمند بررسی', 'Review flagged skills'))} ›</button>` : `<p class="muted small">${esc(t('همهٔ اسکیل‌ها ایمن‌اند.', 'All skills look safe.'))}</p>`}`
          : `<p class="muted small">${esc(t('هنوز اسکن نشده است.', 'Not scanned yet.'))}</p>`}
      </div>` : `<div class="insight-card locked">${lockChip('safety_scan')} ${esc(t('اسکن ایمنی', 'Safety scan'))}</div>`;

    let usageCard;
    if (!has('usage_analytics')) usageCard = `<div class="insight-card locked">${lockChip('usage_analytics')} ${esc(t('آنالیز مصرف', 'Usage analytics'))}</div>`;
    else if (!usage || !usage.available) usageCard = `<div class="insight-card"><div class="insight-head"><span class="insight-ico">${ico('activity', 18)}</span><div><strong>${esc(t('مصرف اسکیل‌ها', 'Skill usage'))}</strong><span>Claude Code</span></div></div><p class="muted small">${esc(t('لاگ Claude Code روی این دستگاه پیدا نشد.', 'No Claude Code logs found on this device.'))}</p></div>`;
    else {
      const top = usage.used.slice(0, 5); const max = Math.max(1, ...top.map(u => u.count));
      usageCard = `<div class="insight-card" id="usageCard">
        <div class="insight-head"><span class="insight-ico">${ico('activity', 18)}</span><div><strong>${esc(t('مصرف اسکیل‌ها', 'Skill usage'))}</strong><span>${esc(t(`${usage.days} روز اخیر · ${usage.total_invocations} فراخوانی`, `Last ${usage.days} days · ${usage.total_invocations} calls`))}</span></div></div>
        ${top.length ? `<ul class="usage-bars">${top.map(u => `<li><span class="usage-name" dir="ltr">${esc(u.name)}</span><span class="usage-track"><i style="width:${Math.round(100 * u.count / max)}%"></i></span><b>${u.count}</b></li>`).join('')}</ul>` : `<p class="muted small">${esc(t('در این بازه اسکیلی فراخوانی نشده است.', 'No skill calls in this period.'))}</p>`}
        <button class="btn btn-ghost btn-xs" id="usageUnusedBtn">${esc(t(`${usage.unused.length} اسکیل بلااستفاده را ببینید`, `See ${usage.unused.length} unused skills`))} ›</button></div>`;
    }
    host.innerHTML = `<div class="insight-grid">${safetyCard}${usageCard}</div>`;
    const sb = document.getElementById('safetyScanBtn'); if (sb) sb.onclick = scanAll;
    const rv = document.getElementById('safetyReviewBtn'); if (rv) rv.onclick = () => { switchView('viewMySkills'); applyQuickView('risky'); };
    const ub = document.getElementById('usageUnusedBtn'); if (ub) ub.onclick = () => { switchView('viewMySkills'); applyQuickView('unused'); };
  }
  const unusedIds = () => new Set((usage?.unused || []).map(u => u.skill_id));

  /* ---------------- convert ---------------- */
  async function openConvert(skillId) {
    if (!require('format_convert')) return;
    const skill = state.skills.find(s => s.id === skillId);
    if (!skill) return;
    const targets = (await api('/api/convert/targets')).targets;
    let current = 'cursor-mdc';
    const draw = async () => {
      const r = await api('/api/convert', post({ skill_id: skillId, target: current }));
      document.getElementById('convPreview').textContent = r.content;
      document.getElementById('convFile').textContent = r.filename;
      document.getElementById('convNotes').innerHTML = r.notes.map(n => `<li>${esc(n)}</li>`).join('');
    };
    modal({ title: t('تبدیل برای ابزار دیگر', 'Convert for another tool') + ` · ${skill.name}`, icon: 'route', wide: true,
      body: `<div class="conv-targets" role="tablist">${targets.map(x => `<button type="button" class="conv-target${x.id === current ? ' active' : ''}" data-target="${x.id}" role="tab">${esc(x.label)}</button>`).join('')}</div>
        <div class="conv-file"><span>${esc(t('نام فایل', 'File'))}:</span> <code id="convFile" dir="ltr"></code></div>
        <pre class="conv-preview" id="convPreview" dir="ltr"></pre>
        <ul class="conv-notes" id="convNotes"></ul>
        <div class="conv-project"><input id="convProject" class="terminal-input" dir="ltr" placeholder="${esc(t('مسیر پوشهٔ پروژه (برای افزودن مستقیم)', 'Project folder (to write directly)'))}" aria-label="Project folder">
          <button class="btn btn-secondary btn-sm" id="convPick">${ico('folder', 14)}<span>${esc(t('انتخاب', 'Browse'))}</span></button></div>`,
      footer: `<button class="secondary-btn" data-fclose>${esc(t('بستن', 'Close'))}</button>
        <button class="btn btn-secondary" id="convCopy">${ico('file-text', 14)}<span>${esc(t('کپی', 'Copy'))}</span></button>
        <button class="btn btn-primary" id="convWrite">${ico('download', 14)}<span>${esc(t('افزودن به پروژه', 'Add to project'))}</span></button>` });
    bindClose();
    document.querySelectorAll('.conv-target').forEach(b => b.onclick = async () => {
      current = b.dataset.target; document.querySelectorAll('.conv-target').forEach(x => x.classList.toggle('active', x === b)); await draw();
    });
    document.getElementById('convCopy').onclick = () => { copyToClipboard?.(document.getElementById('convPreview').textContent); showToast(t('کپی شد.', 'Copied.')); };
    document.getElementById('convPick').onclick = async () => {
      const p = await window.skillyarDesktop?.pickFolder?.(); if (p) document.getElementById('convProject').value = p;
    };
    document.getElementById('convWrite').onclick = async () => {
      const proj = document.getElementById('convProject').value.trim();
      if (!proj) { showToast(t('مسیر پروژه را وارد کنید.', 'Enter a project folder.')); return; }
      try {
        const r = await api('/api/convert', post({ skill_id: skillId, target: current, project_path: proj }));
        showToast(t('نوشته شد: ', 'Written: ') + r.filename, { actionLabel: t('واگرد', 'Undo'), onAction: () => undoOperations([r.undo_token]) });
        closeModal();
      } catch (e) { if (e.message !== 'locked') showToast(e.message); }
    };
    await draw();
  }

  /* ---------------- profiles ---------------- */
  async function openProfiles() {
    if (!require('project_profiles')) return;
    let profiles = [];
    try { profiles = (await api('/api/profiles')).profiles; } catch (e) { return; }
    const agents = Object.entries(SUPPORTED_AGENTS_FRONTEND);
    const draw = () => {
      document.getElementById('profList').innerHTML = profiles.length ? profiles.map(p => `
        <li class="prof-item"><span class="cat-tile cat-tile-sm" style="--cat:#38bdf8">${ico('folder-kanban', 16)}</span>
          <div><strong>${esc(p.name)}</strong><span dir="ltr">${esc(p.project_path)}</span><em>${p.skills.length} ${esc(t('اسکیل', 'skills'))} · ${p.agents.map(a => esc(SUPPORTED_AGENTS_FRONTEND[a]?.name || a)).join(', ')}</em></div>
          <button class="btn btn-secondary btn-xs" data-apply="${esc(p.id)}">${esc(t('اعمال', 'Apply'))}</button>
          <button class="icon-act" data-del="${esc(p.id)}" aria-label="${esc(t('حذف پروفایل', 'Delete profile'))}">${ico('trash-2', 15)}</button></li>`).join('')
        : `<li class="muted small">${esc(t('هنوز پروفایلی نساخته‌اید.', 'No profiles yet.'))}</li>`;
      document.querySelectorAll('[data-apply]').forEach(b => b.onclick = async () => {
        try { const r = await api('/api/profiles/apply', post({ id: b.dataset.apply })); showToast(t(`${r.installed} مورد در پروژه نصب شد.`, `${r.installed} installed in the project.`), { actionLabel: t('واگرد', 'Undo'), onAction: () => undoOperations([r.undo_token]) }); } catch (e) { if (e.message !== 'locked') showToast(e.message); }
      });
      document.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { await api('/api/profiles/delete', post({ id: b.dataset.del })); profiles = profiles.filter(p => p.id !== b.dataset.del); draw(); });
    };
    modal({ title: t('پروفایل‌های پروژه', 'Project profiles'), icon: 'folder-kanban', wide: true,
      body: `<p class="muted small">${esc(t('اسکیل‌ها داخل خود پروژه نصب می‌شوند، نه سراسری؛ پس کانتکست پروژه‌های دیگر سبک می‌ماند.', 'Skills are installed inside the project, not globally, so other projects keep a light context.'))}</p>
        <ul class="prof-list" id="profList"></ul>
        <h4 class="prof-new-title">${esc(t('پروفایل جدید', 'New profile'))}</h4>
        <div class="prof-form">
          <input id="profName" class="terminal-input" placeholder="${esc(t('نام پروفایل', 'Profile name'))}" aria-label="${esc(t('نام پروفایل', 'Profile name'))}">
          <div class="conv-project"><input id="profPath" class="terminal-input" dir="ltr" placeholder="${esc(t('مسیر پوشهٔ پروژه', 'Project folder'))}" aria-label="Project folder"><button class="btn btn-secondary btn-sm" id="profPick">${ico('folder', 14)}<span>${esc(t('انتخاب', 'Browse'))}</span></button>
            <button class="btn btn-secondary btn-sm" id="profSuggest">${ico('sparkles', 14)}<span>${esc(t('پیشنهاد از روی استک', 'Suggest from stack'))}</span></button></div>
          <div class="prof-agents">${agents.map(([id, c]) => `<label><input type="checkbox" name="profAgent" value="${id}" ${id === 'claude-code' ? 'checked' : ''}> <img src="${c.icon}" width="16" height="16" alt=""> ${esc(c.name)}</label>`).join('')}</div>
          <input id="profFilter" class="terminal-input" placeholder="${esc(t('جستجو در اسکیل‌ها...', 'Filter skills...'))}" aria-label="Filter skills">
          <div class="prof-skills" id="profSkills">${state.skills.map(s => `<label data-name="${esc(s.name.toLowerCase())}"><input type="checkbox" name="profSkill" value="${esc(s.id)}"> <span dir="ltr">${esc(s.name)}</span></label>`).join('')}</div>
          <p class="prof-estimate" id="profEstimate"></p>
        </div>`,
      footer: `<button class="secondary-btn" data-fclose>${esc(t('بستن', 'Close'))}</button>
        <button class="btn btn-primary" id="profSave">${ico('circle-check', 14)}<span>${esc(t('ذخیره و اعمال', 'Save and apply'))}</span></button>` });
    bindClose(); draw();
    const checked = () => [...document.querySelectorAll('input[name="profSkill"]:checked')].map(x => x.value);
    const estimate = async () => {
      const ids = checked();
      document.getElementById('profEstimate').textContent = ids.length ? t(`${ids.length} اسکیل انتخاب شده`, `${ids.length} skills selected`) : '';
    };
    document.querySelectorAll('input[name="profSkill"]').forEach(c => c.onchange = estimate);
    document.getElementById('profFilter').oninput = (e) => { const q = e.target.value.toLowerCase(); document.querySelectorAll('#profSkills label').forEach(l => { l.style.display = !q || l.dataset.name.includes(q) ? '' : 'none'; }); };
    document.getElementById('profPick').onclick = async () => { const p = await window.skillyarDesktop?.pickFolder?.(); if (p) document.getElementById('profPath').value = p; };
    document.getElementById('profSuggest').onclick = async () => {
      const path = document.getElementById('profPath').value.trim();
      if (!path) { showToast(t('اول مسیر پروژه را وارد کنید.', 'Enter the project folder first.')); return; }
      try {
        const r = await api('/api/profiles/suggest', post({ project_path: path }));
        document.querySelectorAll('input[name="profSkill"]').forEach(c => { c.checked = r.skill_ids.includes(c.value); });
        if (!document.getElementById('profName').value) document.getElementById('profName').value = r.project_name || '';
        document.getElementById('profEstimate').textContent = t(`${r.skill_ids.length} اسکیل پیشنهاد شد · حدود ${r.estimate.saved_percent}٪ سبک‌تر از نصب همه`, `${r.skill_ids.length} skills suggested · about ${r.estimate.saved_percent}% lighter than installing everything`);
      } catch (e) { if (e.message !== 'locked') showToast(e.message); }
    };
    document.getElementById('profSave').onclick = async () => {
      const body = { name: document.getElementById('profName').value || 'Profile', project_path: document.getElementById('profPath').value.trim(),
        agents: [...document.querySelectorAll('input[name="profAgent"]:checked')].map(x => x.value), skills: checked() };
      if (!body.project_path || !body.skills.length || !body.agents.length) { showToast(t('پروژه، ایجنت و حداقل یک اسکیل لازم است.', 'A project, an agent and at least one skill are required.')); return; }
      try {
        const s = await api('/api/profiles/save', post(body));
        const r = await api('/api/profiles/apply', post({ id: s.profile.id }));
        showToast(t(`${r.installed} مورد در پروژه نصب شد.`, `${r.installed} installed in the project.`), { actionLabel: t('واگرد', 'Undo'), onAction: () => undoOperations([r.undo_token]) });
        closeModal(); refreshAllData();
      } catch (e) { if (e.message !== 'locked') showToast(e.message); }
    };
  }

  /* ---------------- share card ---------------- */
  async function openShare() {
    if (!require('share_cards')) return;
    let d; try { d = await api('/api/share/stack'); } catch (e) { return; }
    modal({ title: t('کارت اشتراک استک', 'Share your stack'), icon: 'upload', wide: true,
      body: `<canvas id="shareCanvas" width="1200" height="630" class="share-canvas" aria-label="${esc(t('پیش‌نمایش کارت', 'Card preview'))}"></canvas>`,
      footer: `<button class="secondary-btn" data-fclose>${esc(t('بستن', 'Close'))}</button>
        <button class="btn btn-secondary" id="shareCopy">${esc(t('کپی تصویر', 'Copy image'))}</button>
        <button class="btn btn-primary" id="shareSave">${ico('download', 14)}<span>${esc(t('ذخیره PNG', 'Save PNG'))}</span></button>` });
    bindClose();
    await drawShareCard(document.getElementById('shareCanvas'), d);
    const blob = () => new Promise(r => document.getElementById('shareCanvas').toBlob(r, 'image/png'));
    document.getElementById('shareSave').onclick = async () => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = 'my-skillyar-stack.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };
    document.getElementById('shareCopy').onclick = async () => {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': await blob() })]); showToast(t('تصویر کپی شد.', 'Image copied.')); } catch (e) { showToast(t('کپی تصویر پشتیبانی نمی‌شود؛ ذخیره کنید.', 'Copy is not supported here; save instead.')); }
    };
  }

  const loadImg = (src) => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  async function drawShareCard(cv, d) {
    const c = cv.getContext('2d'); const W = 1200, H = 630;
    try { await Promise.all(['700 64px Geist', '600 28px Geist', '500 24px Geist'].map(f => document.fonts.load(f))); } catch (e) { /* fonts optional */ }
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b1020'); g.addColorStop(1, '#16213f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const bar = c.createLinearGradient(0, 0, W, 0); bar.addColorStop(0, '#f97316'); bar.addColorStop(1, '#22d3ee'); c.fillStyle = bar; c.fillRect(0, 0, W, 8);
    const logo = await loadImg('/icons/skillyar-logo.png');
    if (logo) c.drawImage(logo, 64, 52, 56, 56);
    c.fillStyle = '#e5e7eb'; c.font = '600 28px Geist, Vazirmatn, sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'left';
    c.fillText('Skillyar', 136, 80);
    c.fillStyle = '#94a3b8'; c.font = '500 24px Geist, sans-serif'; c.fillText('MY AI SKILL STACK', 64, 168);
    c.fillStyle = '#ffffff'; c.font = '700 120px Geist, sans-serif'; c.fillText(String(d.total), 64, 262);
    c.fillStyle = '#cbd5e1'; c.font = '500 30px Geist, sans-serif'; c.fillText('skills across ' + d.agents.length + ' agents', 64, 348);
    // category bar
    const total = d.categories.reduce((a, x) => a + x.count, 0) || 1; let x0 = 64; const bw = W - 128;
    d.categories.slice(0, 6).forEach((cat) => { const w = Math.max(6, Math.round(bw * cat.count / total)); c.fillStyle = cat.color; c.beginPath(); c.roundRect(x0, 400, w - 4, 16, 8); c.fill(); x0 += w; });
    let lx = 64, ly = 452; c.font = '500 22px Geist, sans-serif';
    d.categories.slice(0, 5).forEach(cat => { c.fillStyle = cat.color; c.beginPath(); c.arc(lx + 8, ly, 7, 0, 7); c.fill(); c.fillStyle = '#e5e7eb'; const label = `${cat.badge} ${cat.count}`; c.fillText(label, lx + 24, ly); lx += 24 + c.measureText(label).width + 28; });
    // agents
    let ax = 64; for (const a of d.agents.slice(0, 6)) { const im = await loadImg(a.icon); c.fillStyle = '#ffffff22'; c.beginPath(); c.roundRect(ax, 500, 64, 64, 18); c.fill(); if (im) c.drawImage(im, ax + 14, 514, 36, 36); ax += 80; }
    // top skills
    c.textAlign = 'right'; c.fillStyle = '#94a3b8'; c.font = '500 22px Geist, sans-serif'; c.fillText('TOP SKILLS', W - 64, 168);
    c.font = '600 28px Geist, sans-serif'; d.top_skills.slice(0, 4).forEach((s, i) => { c.fillStyle = '#f1f5f9'; c.fillText(s.name.length > 24 ? s.name.slice(0, 23) + '…' : s.name, W - 64, 224 + i * 48); });
    if (d.safe_percent != null) { c.fillStyle = '#10b98133'; c.beginPath(); c.roundRect(W - 64 - 250, 500, 250, 64, 18); c.fill(); c.fillStyle = '#34d399'; c.font = '600 26px Geist, sans-serif'; c.fillText(`${d.safe_percent}% scanned safe`, W - 64 - 20, 532); }
    c.fillStyle = '#64748b'; c.font = '500 20px Geist, sans-serif'; c.textAlign = 'right'; c.fillText('skillyar.dev', W - 64, H - 24);
  }

  /* ---------------- create from project ---------------- */
  async function fromProject() {
    if (!require('create_from_project')) return;
    const p = await window.skillyarDesktop?.pickFolder?.() || prompt?.(t('مسیر پروژه', 'Project folder'));
    if (!p) return;
    try {
      const r = await api('/api/create-from-project', post({ project_path: p }));
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      set('newSkillName', r.name); set('newSkillDesc', r.description); set('newSkillTriggers', r.triggers); set('newSkillBody', r.body);
      showToast(t('پیش‌نویس از روی ' + r.sources.join('، ') + ' ساخته شد؛ قبل از ذخیره بخوانید.', 'Draft built from ' + r.sources.join(', ') + '; review it before saving.'));
    } catch (e) { if (e.message !== 'locked') showToast(e.message); }
  }

  /* ---------------- welcome (first run) ---------------- */
  function maybeWelcome() {
    if (welcomeChecked) return; welcomeChecked = true;
    let seen = false; try { seen = localStorage.getItem('skillyar_welcome_v1') === '1'; } catch (e) { /* ignore */ }
    if (seen || !(state.skills || []).length) return;
    const tokens = state.overview?.health?.total_estimated_tokens;
    const tt = safetyTotals;
    modal({ title: t('خوش آمدید به اسکیلیار', 'Welcome to Skillyar'), icon: 'sparkles',
      body: `<p>${esc(t('این‌ها را روی دستگاه شما پیدا کردم:', 'Here is what I found on this device:'))}</p>
        <div class="welcome-stats"><div><b>${state.agents.filter(a => a.detected !== false).length}</b><span>${esc(t('ایجنت', 'agents'))}</span></div>
          <div><b>${state.skills.length}</b><span>${esc(t('اسکیل', 'skills'))}</span></div>
          ${tt ? `<div><b>${tt.safe}</b><span>${esc(t('ایمن', 'safe'))}</span></div><div class="${tt.caution + tt.danger ? 'warn' : ''}"><b>${tt.caution + tt.danger}</b><span>${esc(t('نیازمند بررسی', 'to review'))}</span></div>` : ''}</div>
        <ul class="welcome-next">
          <li>${ico('shield-check', 16)}<span>${esc(t('هر اسکیل قبل از نصب اسکن ایمنی می‌شود.', 'Every skill gets a safety scan before install.'))}</span></li>
          <li>${ico('grid-3x3', 16)}<span>${esc(t('در «ماتریس» با یک کلیک اسکیل را روی هر ایجنت نصب یا حذف کنید.', 'Use the Matrix to install or remove a skill on any agent in one click.'))}</span></li>
          <li>${ico('folder-kanban', 16)}<span>${esc(t('با «پروفایل پروژه» کانتکست ایجنت را سبک نگه دارید.', 'Use project profiles to keep your agent context light.'))}</span></li></ul>`,
      footer: `<button class="secondary-btn" id="welcomeShare">${esc(t('کارت استک من', 'My stack card'))}</button>
        <button class="btn btn-primary" id="welcomeOk">${esc(t('شروع', 'Get started'))}</button>` });
    const done = () => { try { localStorage.setItem('skillyar_welcome_v1', '1'); } catch (e) { /* ignore */ } closeModal(); };
    document.getElementById('welcomeOk').onclick = done;
    document.getElementById('welcomeShare').onclick = () => { done(); openShare(); };
  }

  /* ---------------- inspector + buttons ---------------- */
  function renderInspector(skill) {
    const box = document.getElementById('inspSafetyBox');
    const conv = document.getElementById('inspConvertBtn');
    if (conv) { conv.onclick = () => openConvert(skill.id); conv.innerHTML = `${ico('route', 14)}<span>${esc(t('تبدیل / پروژه', 'Convert / project'))}</span> ${lockChip('format_convert')}`; }
    if (!box) return;
    const s = safetyMap[skill.id];
    if (!has('safety_scan')) { box.innerHTML = `<div class="insp-safety locked">${lockChip('safety_scan')} ${esc(t('اسکن ایمنی', 'Safety scan'))}</div>`; return; }
    const L = s ? LEVEL[s.level] : null;
    box.innerHTML = `<div class="insp-safety ${s ? s.level : ''}">${ico(L ? L.icon : 'shield-check', 18)}
      <div><strong>${esc(t('اسکن ایمنی', 'Safety scan'))}${s ? `: ${esc(t(L.fa, L.en))} · ${s.score}/100` : ''}</strong>
      <span>${s ? esc(t(`${s.counts.high} زیاد، ${s.counts.medium} متوسط`, `${s.counts.high} high, ${s.counts.medium} medium`)) : esc(t('هنوز اسکن نشده', 'Not scanned yet'))}</span></div>
      <button type="button" class="btn btn-secondary btn-xs" id="inspSafetyBtn">${esc(t('مشاهده', 'View'))}</button></div>`;
    document.getElementById('inspSafetyBtn').onclick = () => openSafety(skill.id);
  }

  function bind() {
    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
    on('ovShareBtn', openShare); on('ovProfilesBtn', openProfiles); on('newSkillFromProjectBtn', fromProject);
    document.querySelectorAll('#featureModalBackdrop [data-fclose]').forEach(b => { b.onclick = closeModal; });
  }
  document.addEventListener('DOMContentLoaded', bind);
  if (document.readyState !== 'loading') bind();

  /* ---------------- lifecycle ---------------- */
  async function afterRefresh() {
    await load();
    await loadSafety();
    await loadUsage();
    renderOverview();
    if (typeof filterAndRenderSkillsTable === 'function' && document.getElementById('skillsTableBody')?.children.length) filterAndRenderSkillsTable();
    if (state.activeView === 'viewSettings' || document.documentElement.classList.contains('settings-window')) renderSettings();
    maybeWelcome();
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const b = document.getElementById('featureModalBackdrop'); if (b && b.style.display !== 'none') { e.stopPropagation(); closeModal(); } } }, true);

  return { renderOverview, onLanguage() { renderOverview(); if (document.getElementById('settingsFeaturesHost')?.children.length) renderSettings(); }, renderInspector, load, has, require, lockChip, afterRefresh, renderSettings, safetyChip, safetyLevel, openSafety, scanAll, installWarning,
    openConvert, openProfiles, openShare, fromProject, unusedIds, closeModal, find };
})();
window.Features = Features;
