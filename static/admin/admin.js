/**
 * Skillyar Control Center (Admin Studio) - Client Application Controller
 * Fully local-first administration for skills catalog, configuration, and zero-server publishing.
 */

const AdminApp = {
    state: {
        status: null,
        drafts: {
            catalog: [],
            categories: {},
            content_en: {},
            content_fa: {},
            announcements: [],
            config: {},
            releases: {}
        },
        localSkills: [],
        history: [],
        currentTab: 'dashboard',
        currentContentSubtab: 'fa',
        editingSkillId: null,
        editingAnnId: null
    },

    async init() {
        this.initTheme();
        this.initLanguage();
        try {
            await this.loadStatus();
            await this.loadAllDrafts();
            await this.loadLocalSkills();
            await this.loadHistory();
            this.renderAll();
            if (window.SkillyarIcons) {
                window.SkillyarIcons.refresh();
            }
        } catch (err) {
            console.error('Initialization error:', err);
            this.showToast('خطا در بارگذاری اطلاعات اولیه: ' + err.message, 'error');
        }
    },

    // ----------------- Theme Engine -----------------

    initTheme() {
        const saved = localStorage.getItem('skillyar-theme') || 'dark';
        this.applyTheme(saved);
        const btn = document.getElementById('adminThemeToggleBtn');
        if (btn) {
            btn.onclick = () => this.toggleTheme();
        }
    },

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('skillyar-theme', theme);
        const btn = document.getElementById('adminThemeToggleBtn');
        if (btn) {
            btn.innerHTML = window.SkillyarIcons
                ? window.SkillyarIcons.getSvg(theme === 'dark' ? 'moon' : 'sun', { size: 16 })
                : (theme === 'dark' ? '🌙' : '☀️');
        }
    },

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        this.showToast(newTheme === 'dark' ? 'تم تاریک فعال شد.' : 'تم روشن فعال شد.', 'info');
    },

    // ----------------- Language & Direction Engine -----------------

    initLanguage() {
        const saved = localStorage.getItem('skillyar_admin_lang') || localStorage.getItem('skillyar_lang') || 'fa';
        this.applyLanguage(saved);
        const btn = document.getElementById('adminLangToggleBtn');
        if (btn) {
            btn.onclick = () => this.toggleLanguage();
        }
    },

    applyLanguage(lang) {
        if (lang !== 'fa' && lang !== 'en') lang = 'fa';
        this.state.lang = lang;
        localStorage.setItem('skillyar_admin_lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'fa' ? 'rtl' : 'ltr');

        const btn = document.getElementById('adminLangToggleBtn');
        if (btn) {
            btn.title = lang === 'fa' ? 'Switch to English (LTR)' : 'تغییر به زبان فارسی (RTL)';
            btn.innerHTML = window.SkillyarIcons ? window.SkillyarIcons.getSvg('languages', { size: 16 }) : '🌐';
        }

        // Apply translations to [data-admin-i18n]
        const dict = this.I18N[lang] || this.I18N.fa;
        document.querySelectorAll('[data-admin-i18n]').forEach(el => {
            const key = el.getAttribute('data-admin-i18n');
            if (dict[key]) el.textContent = dict[key];
        });

        if (window.SkillyarIcons) {
            window.SkillyarIcons.refresh();
        }
    },

    toggleLanguage() {
        const newLang = this.state.lang === 'fa' ? 'en' : 'fa';
        this.applyLanguage(newLang);
        this.showToast(newLang === 'fa' ? 'زبان فارسی (RTL) فعال شد.' : 'English layout (LTR) activated.', 'info');
    },

    I18N: {
        fa: {
            tab_dashboard: 'داشبورد',
            tab_catalog: 'کاتالوگ مهارت‌ها',
            tab_content: 'متون و ترجمه‌ها',
            tab_announcements: 'اعلانات',
            tab_support: 'تنظیمات حمایت مالی',
            tab_config: 'پیکربندی نرم‌افزار',
            tab_releases: 'نگارش‌های ریلیز',
            tab_history: 'تاریخچه و بازیابی'
        },
        en: {
            tab_dashboard: 'Dashboard',
            tab_catalog: 'Skill Catalog',
            tab_content: 'Content & i18n',
            tab_announcements: 'Announcements',
            tab_support: 'Support & Donations',
            tab_config: 'App Configuration',
            tab_releases: 'App Releases',
            tab_history: 'History & Rollback'
        }
    },

    // ----------------- Data Loading -----------------

    async loadStatus() {
        const res = await fetch('/api/admin/status');
        if (!res.ok) {
            if (res.status === 403) {
                alert('خطای دسترسی: سرور در حالت ادمین اجرا نشده است. لطفاً برنامه را با فلگ --admin راه‌اندازی کنید.');
            }
            throw new Error(`Failed loading status: ${res.statusText}`);
        }
        this.state.status = await res.json();
        this.updateStatusUI();
    },

    async loadAllDrafts() {
        const res = await fetch('/api/admin/drafts?domain=all');
        if (res.ok) {
            const data = await res.json();
            if (data.drafts) {
                this.state.drafts = { ...this.state.drafts, ...data.drafts };
            }
        }
    },

    async loadLocalSkills() {
        try {
            const res = await fetch('/api/skills');
            if (res.ok) {
                const data = await res.json();
                this.state.localSkills = data.skills || [];
                this.populateLocalSkillsSelects();
            }
        } catch (e) {
            console.warn('Could not load local skills:', e);
        }
    },

    async loadHistory() {
        try {
            const res = await fetch('/api/admin/history');
            if (res.ok) {
                const data = await res.json();
                this.state.history = data.history || [];
            }
        } catch (e) {
            console.warn('Could not load history:', e);
        }
    },

    // ----------------- UI Rendering -----------------

    renderAll() {
        this.renderDashboard();
        this.renderCatalog();
        this.renderContent();
        this.renderAnnouncements();
        this.renderSupport();
        this.renderConfig();
        this.renderFeatures();
        this.renderReleases();
        this.renderHistory();
    },

    updateStatusUI() {
        const s = this.state.status;
        if (!s) return;

        // KPI
        const rawVer = s.published_catalog_version || '';
        let verDisplay = rawVer || 'نامشخص';
        if (rawVer.includes('.')) {
            const parts = rawVer.split('.');
            if (parts.length >= 4) {
                verDisplay = `v${parts.slice(0, 3).join('.')} (نگارش ${parts.slice(3).join('.')})`;
            } else {
                verDisplay = `v${rawVer}`;
            }
        }
        document.getElementById('kpi-pub-ver').textContent = verDisplay;
        document.getElementById('kpi-pub-date').textContent = s.latest_publication_date ? 'آخرین انتشار: ' + new Date(s.latest_publication_date).toLocaleDateString('fa-IR') : 'هنوز منتشر نشده';
        document.getElementById('kpi-skills-count').textContent = (s.published_skills_count || 0) + ' اسکیل';
        document.getElementById('kpi-skills-draft').textContent = (s.draft_skills_count || 0) + ' اسکیل در پیش‌نویس';

        const unpubCount = s.unpublished_changes_count || 0;
        const unpubVal = document.getElementById('kpi-unpub-count');
        const unpubSub = document.getElementById('kpi-unpub-domains');
        const unpubBadge = document.getElementById('unpub-badge-container');
        const unpubText = document.getElementById('unpub-count-text');

        if (unpubCount > 0) {
            unpubVal.textContent = unpubCount + ' بخش';
            unpubVal.className = 'kpi-value text-warning';
            unpubSub.textContent = 'بخش‌های تغییریافته: ' + (s.unpublished_domains || []).join(', ');
            unpubBadge.classList.remove('hidden');
            unpubText.textContent = unpubCount + ' تغییر منتشرنشده';
        } else {
            unpubVal.textContent = '۰ بخش';
            unpubVal.className = 'kpi-value highlight-emerald';
            unpubSub.textContent = 'همه بخش‌ها سینک و منتشر شده‌اند';
            unpubBadge.classList.add('hidden');
        }

        const supportPill = document.getElementById('kpi-support-state');
        if (s.support_state === 'enabled') {
            supportPill.textContent = 'حالت B (فعال)';
            supportPill.className = 'kpi-value highlight-emerald';
        } else {
            supportPill.textContent = 'حالت A (غیرفعال)';
            supportPill.className = 'kpi-value';
        }

        // Nav counters
        document.getElementById('nav-catalog-count').textContent = (this.state.drafts.catalog || []).length;
        document.getElementById('nav-ann-count').textContent = (this.state.drafts.announcements || []).length;
    },

    switchTab(tabId) {
        this.state.currentTab = tabId;
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.toggle('active', pane.id === `tab-` + tabId);
        });
        if (window.SkillyarIcons) {
            window.SkillyarIcons.refresh();
        }
    },

    // ----------------- FEATURES & PLANS -----------------

    async renderFeatures() {
        const tbody = document.getElementById('features-tbody');
        if (!tbody) return;
        try {
            const res = await fetch('/api/admin/features');
            const data = await res.json();
            this.state.featureRegistry = data.features || [];
        } catch (e) {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">بارگذاری قابلیت‌ها ممکن نشد.</td></tr>';
            return;
        }
        const tiers = (this.state.drafts.config || {}).feature_tiers || {};
        const opts = (cur) => ['free', 'pro', 'team'].map(t => `<option value="${t}" ${cur === t ? 'selected' : ''}>${t === 'free' ? 'Free (رایگان)' : t === 'pro' ? 'Pro' : 'Team'}</option>`).join('');
        tbody.innerHTML = this.state.featureRegistry.map(f => `
            <tr>
                <td><strong>${this.escapeHtml(f.title_fa)}</strong><br><span class="font-mono text-muted">${this.escapeHtml(f.id)}</span></td>
                <td class="text-muted">${this.escapeHtml(f.desc_fa)}</td>
                <td><span class="badge">${this.escapeHtml(f.published_tier)}</span></td>
                <td><select class="form-control" data-feature="${this.escapeHtml(f.id)}">${opts(tiers[f.id] || 'free')}</select></td>
            </tr>`).join('');
        const paid = Object.values(tiers).filter(t => t !== 'free').length;
        const note = document.getElementById('features-note');
        if (note) note.textContent = paid ? `${paid} قابلیت در پیش‌نویس پولی است.` : 'در حال حاضر همهٔ قابلیت‌ها برای همه رایگان است.';
    },

    collectFeatureTiers() {
        const out = {};
        document.querySelectorAll('#features-tbody select[data-feature]').forEach(sel => { out[sel.dataset.feature] = sel.value; });
        return out;
    },

    setAllFeatureTiers(tier) {
        document.querySelectorAll('#features-tbody select[data-feature]').forEach(sel => { sel.value = tier; });
    },

    suggestFeatureTiers() {
        // A starting point only: trust and growth features stay free, depth and team features become paid.
        const split = { safety_scan: 'free', share_cards: 'free', create_from_project: 'free', matrix_view: 'free',
            project_profiles: 'pro', usage_analytics: 'pro', format_convert: 'pro', config_sync: 'pro', team_sync: 'team' };
        document.querySelectorAll('#features-tbody select[data-feature]').forEach(sel => { sel.value = split[sel.dataset.feature] || 'free'; });
        this.showToast('نمونهٔ پیشنهادی اعمال شد؛ هنوز ذخیره نشده است.', 'info');
    },

    async saveFeatureTiers() {
        const cfg = this.state.drafts.config || {};
        cfg.feature_tiers = this.collectFeatureTiers();
        this.state.drafts.config = cfg;
        await this.saveDraft('config', cfg);
        this.showToast('پیش‌نویس پلن‌ها ذخیره شد. برای اعمال، انتشار را بزنید.', 'success');
        this.renderFeatures();
    },

    // ----------------- DASHBOARD -----------------

    renderDashboard() {
        const tbody = document.getElementById('dashboard-history-tbody');
        const recent = (this.state.history || []).slice(0, 4);

        if (recent.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">هنوز سابقه‌ای ثبت نشده است.</td></tr>';
            return;
        }

        tbody.innerHTML = recent.map(h => `
            <tr>
                <td class="font-mono font-bold">${this.escapeHtml(h.version)}</td>
                <td>${h.published_at ? new Date(h.published_at).toLocaleString('fa-IR') : '—'}</td>
                <td>${this.escapeHtml(h.note || 'انتشار تغییرات کاتالوگ')}</td>
                <td class="font-mono">${h.skills_count || 0}</td>
                <td class="font-mono">${(h.files_changed || []).length} فایل</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="AdminApp.handleRollback('${this.escapeHtml(h.version)}')">
                        Rollback
                    </button>
                </td>
            </tr>
        `).join('');
    },

    populateLocalSkillsSelects() {
        const quickSel = document.getElementById('quick-import-select');
        const modalSel = document.getElementById('modal-import-select');

        const optionsHtml = this.state.localSkills.length === 0
            ? '<option value="">هیچ اسکیل محلی یافت نشد</option>'
            : '<option value="">انتخاب اسکیل...</option>' + this.state.localSkills.map(s => `
                <option value="${this.escapeHtml(s.id || s.name)}">${this.escapeHtml(s.name)} (${this.escapeHtml(s.title || s.name)})</option>
            `).join('');

        if (quickSel) quickSel.innerHTML = optionsHtml;
        if (modalSel) modalSel.innerHTML = optionsHtml;
    },

    async handleQuickImport() {
        const sel = document.getElementById('quick-import-select');
        const skillId = sel.value;
        if (!skillId) {
            this.showToast('لطفاً یک اسکیل را انتخاب کنید.', 'warning');
            return;
        }
        await this.importSkillById(skillId);
    },

    async handleModalImport() {
        const sel = document.getElementById('modal-import-select');
        const skillId = sel.value;
        if (!skillId) {
            this.showToast('لطفاً یک اسکیل را انتخاب کنید.', 'warning');
            return;
        }
        await this.importSkillById(skillId);
        this.closeModal('modal-import');
    },

    async importSkillById(skillId) {
        try {
            const res = await fetch('/api/admin/import-skill', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ skill_id: skillId })
            });
            const data = await res.json();
            if (res.ok && data.status === 'ok') {
                this.showToast(`اسکیل ${skillId} با موفقیت به پیش‌نویس کاتالوگ افزوده شد.`, 'success');
                await this.loadStatus();
                await this.loadAllDrafts();
                this.renderAll();
            } else {
                this.showToast('خطا در ایمپورت: ' + (data.message || res.statusText), 'error');
            }
        } catch (e) {
            this.showToast('خطا در ارتباط با سرور: ' + e.message, 'error');
        }
    },

    // ----------------- SKILL CATALOG -----------------

    renderCatalog() {
        this.filterSkillsTable();
    },

    filterSkillsTable() {
        const q = (document.getElementById('catalog-search-input')?.value || '').toLowerCase();
        const cat = document.getElementById('catalog-category-filter')?.value || 'all';
        const tbody = document.getElementById('catalog-skills-tbody');
        if (!tbody) return;

        const skills = this.state.drafts.catalog || [];
        const filtered = skills.filter(s => {
            const matchCat = cat === 'all' || s.category === cat;
            const matchQuery = !q ||
                (s.name && s.name.toLowerCase().includes(q)) ||
                (s.title && s.title.toLowerCase().includes(q)) ||
                (s.description && s.description.toLowerCase().includes(q)) ||
                (s.id && s.id.toLowerCase().includes(q));
            return matchCat && matchQuery;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">هیچ مهارتی با این مشخصات یافت نشد.</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(s => `
            <tr>
                <td>
                    <div class="font-bold">${this.escapeHtml(s.name || s.id)}</div>
                    <div class="font-mono text-muted text-xs">${this.escapeHtml(s.id)}</div>
                </td>
                <td>${this.escapeHtml(s.title || s.name)}</td>
                <td>
                    <span class="support-state-pill disabled" style="display: inline-flex; align-items: center; gap: 4px;">
                        ${window.SkillyarIcons ? window.SkillyarIcons.renderCategoryIcon(s.category, { size: 13 }) : ''}
                        <span>${this.escapeHtml(s.category || 'engineering')}</span>
                    </span>
                </td>
                <td class="font-mono">${this.escapeHtml(s.version || '1.0.0')}</td>
                <td>
                    <div class="text-xs text-muted">
                        ${(s.supported_agents || []).join(', ')}
                    </div>
                </td>
                <td>
                    <span class="text-xs ${s.usage?.prompt_tier1 ? 'highlight-emerald' : 'text-muted'}">
                        ${s.usage?.prompt_tier1 ? '۳ سطح پرامپت آماده' : 'بدون پرامپت'}
                    </span>
                </td>
                <td>
                    <div class="quick-btn-row">
                        <button class="btn btn-secondary btn-sm" onclick="AdminApp.openSkillModal('${this.escapeHtml(s.id)}')">ویرایش</button>
                        <button class="btn btn-secondary btn-sm" onclick="AdminApp.handleDuplicateSkill('${this.escapeHtml(s.id)}')">تکثیر</button>
                        <button class="btn btn-danger btn-sm" onclick="AdminApp.handleDeleteSkill('${this.escapeHtml(s.id)}')">حذف</button>
                    </div>
                </td>
            </tr>
        `).join('');
        if (window.SkillyarIcons) {
            window.SkillyarIcons.refresh();
        }
    },

    openSkillModal(skillId) {
        this.state.editingSkillId = skillId;
        const modal = document.getElementById('modal-skill');
        const modalTitle = document.getElementById('modal-skill-title');

        if (skillId) {
            const s = (this.state.drafts.catalog || []).find(item => item.id === skillId);
            if (!s) return;
            modalTitle.textContent = `ویرایش مهارت: ${s.name || s.id}`;
            document.getElementById('sf-id').value = s.id || '';
            document.getElementById('sf-id').readOnly = true;
            document.getElementById('sf-name').value = s.name || '';
            document.getElementById('sf-title').value = s.title || '';
            document.getElementById('sf-author').value = s.author || '';
            document.getElementById('sf-category').value = s.category || 'engineering';
            document.getElementById('sf-version').value = s.version || '1.0.0';
            document.getElementById('sf-description').value = s.description || '';
            document.getElementById('sf-triggers').value = (s.triggers || []).join(', ');
            document.getElementById('sf-tags').value = (s.tags || []).join(', ');
            document.getElementById('sf-download-url').value = s.download_url || '';
            
            document.getElementById('sf-usage-guidance').value = s.usage?.guidance || '';
            document.getElementById('sf-prompt-1').value = s.usage?.prompt_tier1 || '';
            document.getElementById('sf-prompt-2').value = s.usage?.prompt_tier2 || '';
            document.getElementById('sf-prompt-3').value = s.usage?.prompt_tier3 || '';

            const agents = s.supported_agents || [];
            document.querySelectorAll('input[name="sf-agents"]').forEach(cb => {
                cb.checked = agents.includes(cb.value);
            });
        } else {
            modalTitle.textContent = 'ایجاد مهارت جدید در کاتالوگ';
            document.getElementById('skill-form').reset();
            document.getElementById('sf-id').readOnly = false;
            document.getElementById('sf-version').value = '1.0.0';
            document.querySelectorAll('input[name="sf-agents"]').forEach(cb => { cb.checked = true; });
        }

        modal.classList.remove('hidden');
        if (window.SkillyarIcons) window.SkillyarIcons.refresh();
    },

    async handleSaveSkill(event) {
        event.preventDefault();
        const id = document.getElementById('sf-id').value.trim();
        const name = document.getElementById('sf-name').value.trim();
        const title = document.getElementById('sf-title').value.trim();
        const author = document.getElementById('sf-author').value.trim() || 'Community';
        const category = document.getElementById('sf-category').value;
        const version = document.getElementById('sf-version').value.trim() || '1.0.0';
        const description = document.getElementById('sf-description').value.trim();
        const triggers = document.getElementById('sf-triggers').value.split(',').map(t => t.trim()).filter(Boolean);
        const tags = document.getElementById('sf-tags').value.split(',').map(t => t.trim()).filter(Boolean);
        const download_url = document.getElementById('sf-download-url').value.trim();

        const agents = Array.from(document.querySelectorAll('input[name="sf-agents"]:checked')).map(cb => cb.value);

        const usage = {
            guidance: document.getElementById('sf-usage-guidance').value.trim(),
            prompt_tier1: document.getElementById('sf-prompt-1').value.trim(),
            prompt_tier2: document.getElementById('sf-prompt-2').value.trim(),
            prompt_tier3: document.getElementById('sf-prompt-3').value.trim(),
        };

        const newSkill = {
            id, name, title, author, category, version, description,
            stars: "1.0k",
            supported_agents: agents,
            triggers: triggers.length > 0 ? triggers : [name],
            tags: tags.length > 0 ? tags : [category],
            download_url: download_url || `https://github.com/skillyar/skills/tree/main/${name}`,
            usage
        };

        let list = [...(this.state.drafts.catalog || [])];
        if (this.state.editingSkillId) {
            const idx = list.findIndex(s => s.id === this.state.editingSkillId);
            if (idx >= 0) list[idx] = newSkill;
            else list.push(newSkill);
        } else {
            if (list.some(s => s.id === id)) {
                this.showToast(`شناسه مهارت '${id}' تکراری است. لطفاً شناسه دیگری انتخاب کنید.`, 'error');
                return;
            }
            list.push(newSkill);
        }

        this.state.drafts.catalog = list;
        await this.saveDraft('catalog', list);
        this.closeModal('modal-skill');
        this.renderCatalog();
        this.updateStatusUI();
        this.showToast(`مهارت '${title}' در پیش‌نویس ذخیره شد.`, 'success');
    },

    async handleDuplicateSkill(skillId) {
        const list = [...(this.state.drafts.catalog || [])];
        const target = list.find(s => s.id === skillId);
        if (!target) return;

        const copy = JSON.parse(JSON.stringify(target));
        copy.id = `${target.id}-copy`;
        copy.name = `${target.name}-copy`;
        copy.title = `${target.title} (کپی)`;

        list.push(copy);
        this.state.drafts.catalog = list;
        await this.saveDraft('catalog', list);
        this.renderCatalog();
        this.updateStatusUI();
        this.showToast(`نسخه تکثیرشده '${copy.title}' ایجاد شد.`, 'success');
    },

    async handleDeleteSkill(skillId) {
        if (!confirm(`آیا از حذف مهارت '${skillId}' از کاتالوگ پیش‌نویس اطمینان دارید؟`)) return;

        let list = (this.state.drafts.catalog || []).filter(s => s.id !== skillId);
        this.state.drafts.catalog = list;
        await this.saveDraft('catalog', list);
        this.renderCatalog();
        this.updateStatusUI();
        this.showToast(`مهارت '${skillId}' با موفقیت حذف شد.`, 'success');
    },

    // ----------------- CONTENT & TRANSLATION -----------------

    switchContentSubtab(subtab) {
        this.state.currentContentSubtab = subtab;
        document.querySelectorAll('.subtab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.subtab === subtab);
        });
        this.renderContent();
    },

    renderContent() {
        const lang = this.state.currentContentSubtab;
        const data = lang === 'fa' ? this.state.drafts.content_fa : this.state.drafts.content_en;
        const editor = document.getElementById('content-json-editor');
        if (editor) {
            editor.value = JSON.stringify(data || {}, null, 2);
        }

        const container = document.getElementById('content-fields-container');
        if (!container) return;

        // Render dynamic smart fields from object keys
        if (!data || Object.keys(data).length === 0) {
            container.innerHTML = '<p class="text-muted">محتوایی یافت نشد.</p>';
            return;
        }

        container.innerHTML = Object.entries(data).map(([k, v]) => {
            const isLong = typeof v === 'string' && v.length > 50;
            return `
                <div class="form-group col-span-2">
                    <label class="form-label font-mono">${this.escapeHtml(k)}</label>
                    ${isLong ? `
                        <textarea class="form-input" rows="2" data-key="${this.escapeHtml(k)}" onchange="AdminApp.handleContentFieldChange(this)">${this.escapeHtml(typeof v === 'object' ? JSON.stringify(v) : String(v))}</textarea>
                    ` : `
                        <input type="text" class="form-input" data-key="${this.escapeHtml(k)}" value="${this.escapeHtml(typeof v === 'object' ? JSON.stringify(v) : String(v))}" onchange="AdminApp.handleContentFieldChange(this)">
                    `}
                </div>
            `;
        }).join('');
    },

    handleContentFieldChange(input) {
        const key = input.dataset.key;
        const val = input.value;
        const lang = this.state.currentContentSubtab;
        const domain = lang === 'fa' ? 'content_fa' : 'content_en';

        try {
            // Check if JSON parseable
            if (val.startsWith('{') || val.startsWith('[')) {
                this.state.drafts[domain][key] = JSON.parse(val);
            } else {
                this.state.drafts[domain][key] = val;
            }
        } catch {
            this.state.drafts[domain][key] = val;
        }

        const editor = document.getElementById('content-json-editor');
        if (editor) {
            editor.value = JSON.stringify(this.state.drafts[domain], null, 2);
        }
    },

    syncContentJsonToForm() {
        const editor = document.getElementById('content-json-editor');
        const lang = this.state.currentContentSubtab;
        const domain = lang === 'fa' ? 'content_fa' : 'content_en';
        try {
            const parsed = JSON.parse(editor.value);
            this.state.drafts[domain] = parsed;
        } catch {
            // wait for valid JSON
        }
    },

    async saveCurrentContentDraft() {
        const lang = this.state.currentContentSubtab;
        const domain = lang === 'fa' ? 'content_fa' : 'content_en';
        const editor = document.getElementById('content-json-editor');
        try {
            const parsed = JSON.parse(editor.value);
            this.state.drafts[domain] = parsed;
            await this.saveDraft(domain, parsed);
            this.showToast(`پیش‌نویس محتوای ${lang.toUpperCase()} ذخیره گردید.`, 'success');
            await this.loadStatus();
        } catch (e) {
            this.showToast('فرمت JSON معتبر نیست: ' + e.message, 'error');
        }
    },

    // ----------------- ANNOUNCEMENTS -----------------

    renderAnnouncements() {
        const tbody = document.getElementById('announcements-tbody');
        if (!tbody) return;

        const anns = this.state.drafts.announcements || [];
        if (anns.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">هیچ اعلانی ثبت نشده است.</td></tr>';
            return;
        }

        tbody.innerHTML = anns.map(a => `
            <tr>
                <td class="font-mono font-bold">${this.escapeHtml(a.id)}</td>
                <td>
                    <div class="font-bold">${this.escapeHtml(a.title || a.id)}</div>
                    <div class="text-xs text-muted">${this.escapeHtml(a.body || a.message || '')}</div>
                </td>
                <td><span class="support-state-pill disabled">${this.escapeHtml(a.type || 'info')}</span></td>
                <td>${a.priority === 'high' ? '<span class="text-warning font-bold">فوری</span>' : 'عادی'}</td>
                <td>
                    <span class="support-state-pill ${a.status === 'active' || a.active !== false ? 'enabled' : 'disabled'}">
                        ${a.status === 'active' || a.active !== false ? 'فعال' : 'غیرفعال'}
                    </span>
                </td>
                <td>${a.action_url ? `<a href="${this.escapeHtml(a.action_url)}" target="_blank" class="btn-link text-xs">${this.escapeHtml(a.action_label || 'لینک')}</a>` : '—'}</td>
                <td>
                    <div class="quick-btn-row">
                        <button class="btn btn-secondary btn-sm" onclick="AdminApp.openAnnouncementModal('${this.escapeHtml(a.id)}')">ویرایش</button>
                        <button class="btn btn-danger btn-sm" onclick="AdminApp.handleDeleteAnnouncement('${this.escapeHtml(a.id)}')">حذف</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openAnnouncementModal(annId) {
        this.state.editingAnnId = annId;
        const modal = document.getElementById('modal-announcement');
        const modalTitle = document.getElementById('modal-ann-title');

        if (annId) {
            const a = (this.state.drafts.announcements || []).find(item => item.id === annId);
            if (!a) return;
            modalTitle.textContent = `ویرایش اعلان: ${a.id}`;
            document.getElementById('af-id').value = a.id || '';
            document.getElementById('af-id').readOnly = true;
            document.getElementById('af-type').value = a.type || 'info';
            document.getElementById('af-title').value = a.title || '';
            document.getElementById('af-body').value = a.body || a.message || '';
            document.getElementById('af-min-ver').value = a.min_app_version || '1.0.0';
            document.getElementById('af-priority').value = a.priority || 'normal';
            document.getElementById('af-action-url').value = a.action_url || '';
            document.getElementById('af-action-label').value = a.action_label || '';
            document.getElementById('af-status').checked = a.status === 'active' || a.active !== false;
        } else {
            modalTitle.textContent = 'ایجاد اعلان جدید درون‌برنامه';
            document.getElementById('ann-form').reset();
            document.getElementById('af-id').readOnly = false;
            document.getElementById('af-status').checked = true;
            document.getElementById('af-min-ver').value = '1.0.0';
        }

        modal.classList.remove('hidden');
        if (window.SkillyarIcons) window.SkillyarIcons.refresh();
    },

    async handleSaveAnnouncement(event) {
        event.preventDefault();
        const id = document.getElementById('af-id').value.trim();
        const type = document.getElementById('af-type').value;
        const title = document.getElementById('af-title').value.trim();
        const body = document.getElementById('af-body').value.trim();
        const min_ver = document.getElementById('af-min-ver').value.trim() || '1.0.0';
        const priority = document.getElementById('af-priority').value;
        const action_url = document.getElementById('af-action-url').value.trim();
        const action_label = document.getElementById('af-action-label').value.trim();
        const active = document.getElementById('af-status').checked;

        const newAnn = {
            id, type, title, body, message: body,
            min_app_version: min_ver,
            priority,
            status: active ? 'active' : 'inactive',
            active,
            published_at: new Date().toISOString()
        };
        if (action_url) {
            newAnn.action_url = action_url;
            newAnn.action_label = action_label || 'مشاهده';
        }

        let list = [...(this.state.drafts.announcements || [])];
        if (this.state.editingAnnId) {
            const idx = list.findIndex(a => a.id === this.state.editingAnnId);
            if (idx >= 0) list[idx] = newAnn;
            else list.push(newAnn);
        } else {
            if (list.some(a => a.id === id)) {
                this.showToast(`شناسه اعلان '${id}' تکراری است.`, 'error');
                return;
            }
            list.push(newAnn);
        }

        this.state.drafts.announcements = list;
        await this.saveDraft('announcements', list);
        this.closeModal('modal-announcement');
        this.renderAnnouncements();
        this.updateStatusUI();
        this.showToast(`اعلان '${id}' ذخیره گردید.`, 'success');
    },

    async handleDeleteAnnouncement(annId) {
        if (!confirm(`آیا از حذف اعلان '${annId}' اطمینان دارید؟`)) return;
        let list = (this.state.drafts.announcements || []).filter(a => a.id !== annId);
        this.state.drafts.announcements = list;
        await this.saveDraft('announcements', list);
        this.renderAnnouncements();
        this.updateStatusUI();
        this.showToast(`اعلان '${annId}' حذف شد.`, 'success');
    },

    // ----------------- SUPPORT SETTINGS -----------------

    renderSupport() {
        const cfg = this.state.drafts.config || {};
        const sup = cfg.support_settings || { enabled: false };

        const toggle = document.getElementById('support-enabled-toggle');
        const fields = document.getElementById('support-fields');
        if (toggle) toggle.checked = !!sup.enabled;
        if (fields) {
            fields.classList.toggle('disabled-opacity', !sup.enabled);
        }

        document.getElementById('support-provider-name').value = sup.provider_name || '';
        document.getElementById('support-onetime-url').value = sup.one_time_url || '';
        document.getElementById('support-monthly-url').value = sup.monthly_url || '';
        document.getElementById('support-amounts').value = (sup.suggested_amounts || ['$3', '$5', '$10']).join(', ');
        document.getElementById('support-custom-message').value = sup.thank_you_message || '';

        this.updateSupportPreview();
    },

    handleSupportToggle() {
        const enabled = document.getElementById('support-enabled-toggle').checked;
        const fields = document.getElementById('support-fields');
        if (fields) fields.classList.toggle('disabled-opacity', !enabled);
        this.updateSupportPreview();
    },

    updateSupportPreview() {
        const enabled = document.getElementById('support-enabled-toggle').checked;
        const provider = document.getElementById('support-provider-name').value.trim() || 'درگاه حمایتی';
        const onetime = document.getElementById('support-onetime-url').value.trim();
        const box = document.getElementById('support-preview-box');

        if (!enabled) {
            box.innerHTML = `
                <span class="support-state-pill disabled">حالت A — حمایت مالی غیرفعال ($0 هزینه زیرساخت)</span>
                <p class="text-muted text-sm mt-2">تمامی امکانات Skillyar رایگان و محلی است. هیچ دکمه یا لینکی در کلاینت کاربران فعال نیست.</p>
                <div class="mt-4">
                    <button class="btn btn-secondary btn-sm" disabled style="opacity: 0.5;">حمایت اختیاری (غیرفعال)</button>
                </div>
            `;
        } else {
            box.innerHTML = `
                <span class="support-state-pill enabled">حالت B — حمایت مالی اختیاری فعال</span>
                <p class="font-bold text-sm mt-2">حمایت اختیاری از طریق ${this.escapeHtml(provider)}</p>
                <p class="text-muted text-xs mt-1">توسعه و نگهداری اسکیلیار ۱۰۰٪ رایگان و محلی است. در صورت تمایل می‌توانید به پایداری این پروژه کمک کنید.</p>
                <div class="quick-btn-row mt-4 justify-center">
                    <a href="${this.escapeHtml(onetime || '#')}" target="_blank" class="btn btn-primary btn-sm">
                        ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('coffee', { size: 14, className: 'mr-1' }) : ''}
                        <span>یک فنجان قهوه برای توسعه‌دهنده ($3)</span>
                    </a>
                    <a href="${this.escapeHtml(onetime || '#')}" target="_blank" class="btn btn-secondary btn-sm">
                        ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('star', { size: 14, className: 'mr-1' }) : ''}
                        <span>حمایت از پروژه ($5)</span>
                    </a>
                </div>
            `;
        }
    },

    async saveSupportSettings() {
        const enabled = document.getElementById('support-enabled-toggle').checked;
        const provider = document.getElementById('support-provider-name').value.trim();
        const onetime = document.getElementById('support-onetime-url').value.trim();
        const monthly = document.getElementById('support-monthly-url').value.trim();
        const amounts = document.getElementById('support-amounts').value.split(',').map(a => a.trim()).filter(Boolean);
        const msg = document.getElementById('support-custom-message').value.trim();

        if (enabled) {
            if (!provider) {
                this.showToast('در حالت فعال، نام ارائه‌دهنده الزامی است.', 'error');
                return;
            }
            if (!onetime && !monthly) {
                this.showToast('حداقل یکی از لینک‌های تک‌باره یا ماهانه باید تکمیل شود.', 'error');
                return;
            }
            if (onetime && !onetime.startsWith('https://')) {
                this.showToast('لینک تک‌باره حتماً باید با https:// آغاز گردد.', 'error');
                return;
            }
            if (monthly && !monthly.startsWith('https://')) {
                this.showToast('لینک ماهانه حتماً باید با https:// آغاز گردد.', 'error');
                return;
            }
        }

        const sup = {
            enabled,
            provider_name: provider,
            one_time_url: onetime,
            monthly_url: monthly,
            suggested_amounts: amounts.length > 0 ? amounts : ['$3', '$5'],
            thank_you_message: msg
        };

        this.state.drafts.config.support_settings = sup;
        await this.saveDraft('config', this.state.drafts.config);
        this.showToast('تنظیمات حمایت مالی با موفقیت ذخیره شد.', 'success');
        await this.loadStatus();
    },

    // ----------------- CONFIGURATION -----------------

    renderConfig() {
        const cfg = this.state.drafts.config || {};
        document.getElementById('cfg-featured-skills').value = (cfg.featured_skills || []).join(', ');
        document.getElementById('cfg-announcements-enabled').value = cfg.announcements_enabled !== false ? 'true' : 'false';
        document.getElementById('cfg-docs-url').value = cfg.docs_url || '';
        document.getElementById('cfg-notes-url').value = cfg.release_notes_url || '';
    },

    async saveAppConfig() {
        const featured = document.getElementById('cfg-featured-skills').value.split(',').map(s => s.trim()).filter(Boolean);
        const ann_en = document.getElementById('cfg-announcements-enabled').value === 'true';
        const docs = document.getElementById('cfg-docs-url').value.trim();
        const notes = document.getElementById('cfg-notes-url').value.trim();

        this.state.drafts.config.featured_skills = featured;
        this.state.drafts.config.announcements_enabled = ann_en;
        this.state.drafts.config.docs_url = docs;
        this.state.drafts.config.release_notes_url = notes;

        await this.saveDraft('config', this.state.drafts.config);
        this.showToast('تنظیمات ریموت نرم‌افزار ذخیره گردید.', 'success');
        await this.loadStatus();
    },

    // ----------------- RELEASES -----------------

    renderReleases() {
        const rel = this.state.drafts.releases || {};
        document.getElementById('rel-version').value = rel.version || '1.0.0';
        document.getElementById('rel-date').value = rel.release_date || new Date().toISOString().split('T')[0];
        document.getElementById('rel-notes').value = rel.release_notes || '';
        document.getElementById('rel-downloads-json').value = JSON.stringify(rel.downloads || {}, null, 2);
    },

    async saveReleasesDraft() {
        const ver = document.getElementById('rel-version').value.trim();
        const date = document.getElementById('rel-date').value.trim();
        const notes = document.getElementById('rel-notes').value.trim();
        let downloads = {};
        try {
            downloads = JSON.parse(document.getElementById('rel-downloads-json').value);
        } catch {
            this.showToast('فرمت JSON بخش downloads معتبر نیست.', 'error');
            return;
        }

        const rel = { version: ver, release_date: date, release_notes: notes, downloads };
        this.state.drafts.releases = rel;
        await this.saveDraft('releases', rel);
        this.showToast('اطلاعات نسخه جدید با موفقیت ذخیره شد.', 'success');
        await this.loadStatus();
    },

    // ----------------- HISTORY & ROLLBACK -----------------

    renderHistory() {
        const tbody = document.getElementById('full-history-tbody');
        if (!tbody) return;

        const hist = this.state.history || [];
        if (hist.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">هیچ رخداد انتشاری ثبت نشده است.</td></tr>';
            return;
        }

        tbody.innerHTML = hist.map(h => `
            <tr>
                <td class="font-mono font-bold">${this.escapeHtml(h.version)}</td>
                <td>${h.published_at ? new Date(h.published_at).toLocaleString('fa-IR') : '—'}</td>
                <td>${this.escapeHtml(h.note || 'انتشار تغییرات')}</td>
                <td class="font-mono">${h.skills_count || 0}</td>
                <td>
                    <div class="text-xs text-muted font-mono">
                        ${(h.files_changed || []).join(', ')}
                    </div>
                </td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="AdminApp.handleRollback('${this.escapeHtml(h.version)}')">
                        بازگشت به این نسخه
                    </button>
                </td>
            </tr>
        `).join('');
    },

    async handleRollback(version) {
        if (!confirm(`آیا مطمئن هستید که می‌خواهید کاتالوگ و کانفیگ را به وضعیت نسخه '${version}' بازگردانید؟ یک نگارش جدید به جلو ایجاد خواهد شد.`)) {
            return;
        }

        try {
            const res = await fetch('/api/admin/rollback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ target_version: version })
            });
            const data = await res.json();
            if (res.ok && data.status === 'ok') {
                this.showToast(`کاتالوگ با موفقیت به نسخه جدید ${data.new_version} (بازیابی از ${version}) بازگردانده شد.`, 'success');
                await this.init();
            } else {
                this.showToast('خطا در Rollback: ' + (data.message || res.statusText), 'error');
            }
        } catch (e) {
            this.showToast('خطا در ارتباط با سرور: ' + e.message, 'error');
        }
    },

    // ----------------- PUBLISH & VALIDATION -----------------

    async handleValidateClick() {
        try {
            const res = await fetch('/api/admin/validate', { method: 'POST' });
            const data = await res.json();
            if (data.valid) {
                this.showToast('تمام پیش‌نویس‌ها کاملاً سالم، معتبر و منطبق بر استاندارد هستند.', 'success');
            } else {
                alert('خطاهای اعتبارسنجی:\n\n' + (data.errors || []).join('\n'));
            }
        } catch (e) {
            this.showToast('خطا در اعتبارسنجی: ' + e.message, 'error');
        }
    },

    async handlePreviewClick() {
        try {
            const res = await fetch('/api/admin/preview');
            const data = await res.json();
            const container = document.getElementById('diff-output-container');
            const diff = data.diff || {};

            let html = '';
            let changesFound = false;

            for (const [domain, report] of Object.entries(diff)) {
                if (report.has_changes) {
                    changesFound = true;
                    html += `
                        <div class="diff-item">
                            <div class="diff-domain-title">بخش: ${this.escapeHtml(domain)}</div>
                            ${report.type === 'list' ? `
                                <div class="text-xs mb-2">افزوده‌شده: <span class="diff-added">${report.added_count}</span> | تغییریافته: <span class="diff-modified">${report.modified_count}</span> | حذف‌شده: <span class="diff-removed">${report.removed_count}</span></div>
                                ${report.added.map(a => `<div class="diff-added">+ [افزودن] ${this.escapeHtml(a.title || a.name || a.id)}</div>`).join('')}
                                ${report.modified.map(m => `<div class="diff-modified">~ [تغییر] ${this.escapeHtml(m.title || m.id)}</div>`).join('')}
                                ${report.removed.map(r => `<div class="diff-removed">- [حذف] ${this.escapeHtml(r.title || r.name || r.id)}</div>`).join('')}
                            ` : `
                                <div class="text-xs text-muted">تغییر در مقادیر آبجکت داده‌ها شناسایی شد.</div>
                            `}
                        </div>
                    `;
                }
            }

            if (!changesFound) {
                html = '<div class="text-center text-muted py-4">هیچ اختلافی بین پیش‌نویس‌ها و نسخه منتشرشده فعلی وجود ندارد.</div>';
            }

            container.innerHTML = html;
            document.getElementById('modal-diff').classList.remove('hidden');
            if (window.SkillyarIcons) window.SkillyarIcons.refresh();
        } catch (e) {
            this.showToast('خطا در دریافت پیش‌نمایش: ' + e.message, 'error');
        }
    },

    async openPublishModal() {
        const badge = document.getElementById('publish-validation-badge');
        badge.innerHTML = '<span class="text-muted">در حال بررسی سلامت پیش‌نویس‌ها...</span>';
        document.getElementById('modal-publish').classList.remove('hidden');
        if (window.SkillyarIcons) window.SkillyarIcons.refresh();

        try {
            const res = await fetch('/api/admin/validate', { method: 'POST' });
            const data = await res.json();
            const btn = document.getElementById('btn-confirm-publish');

            if (data.valid) {
                badge.innerHTML = '<span class="support-state-pill enabled">آماده انتشار — بدون خطای اعتبارسنجی</span>';
                btn.disabled = false;
            } else {
                badge.innerHTML = `<span class="support-state-pill disabled">دارای خطای اعتبارسنجی</span><div class="text-warning text-xs mt-2">${(data.errors || []).join('<br>')}</div>`;
                btn.disabled = true;
            }
        } catch {
            badge.innerHTML = '<span class="text-warning text-xs">عدم دسترسی به اعتبارسنجی</span>';
        }
    },

    async executePublish() {
        const note = document.getElementById('publish-note-input').value.trim();
        const btn = document.getElementById('btn-confirm-publish');
        btn.disabled = true;
        btn.textContent = 'در حال کامپایل و انتشار...';

        try {
            const res = await fetch('/api/admin/publish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ note })
            });
            const data = await res.json();
            if (res.ok && data.status === 'ok') {
                this.closeModal('modal-publish');
                this.showToast(`نسخه جدید ${data.version} با موفقیت کامپایل و منتشر گردید!`, 'success');
                await this.init();
            } else {
                alert('خطا در انتشار:\n\n' + (data.message || res.statusText) + '\n' + (data.errors || []).join('\n'));
            }
        } catch (e) {
            this.showToast('خطا در برقراری ارتباط با سرور: ' + e.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = 'تأیید و انتشار عمومی';
        }
    },

    // ----------------- DRAFT PERSISTENCE HELPER -----------------

    async saveDraft(domain, data) {
        try {
            const res = await fetch('/api/admin/drafts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ domain, data })
            });
            if (!res.ok) {
                throw new Error(await res.text());
            }
            await this.loadStatus();
        } catch (e) {
            this.showToast(`خطا در ذخیره پیش‌نویس ${domain}: ` + e.message, 'error');
            throw e;
        }
    },

    // ----------------- MODAL HELPERS -----------------

    openImportModal() {
        this.populateLocalSkillsSelects();
        document.getElementById('modal-import').classList.remove('hidden');
        if (window.SkillyarIcons) window.SkillyarIcons.refresh();
    },

    closeModal(modalId) {
        const el = document.getElementById(modalId);
        if (el) el.classList.add('hidden');
    },

    // ----------------- TOASTS & UTILS -----------------

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.2s ease-out';
            setTimeout(() => toast.remove(), 200);
        }, 4000);
    },

    escapeHtml(str) {
        if (typeof str !== 'string') return String(str || '');
        return str.replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;')
                  .replace(/'/g, '&#039;');
    }
};

// Auto-initialize on load
document.addEventListener('DOMContentLoaded', () => {
    AdminApp.init();
});

