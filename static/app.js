// Localization Dictionary
const I18N = {
  fa: {
    sidebar_brand_sub: 'مرکز مدیریت مهارت‌های AI',
    sidebar_sec_library: 'کتابخانه',
    sidebar_sec_workspaces: 'محیط‌های کاری',
    sidebar_sec_system: 'سیستم',
    nav_overview: 'نمای کلی',
    nav_my_skills: 'مهارت‌های من',
    nav_agents: 'ایجنت‌ها',
    nav_discover: 'کاوش',
    nav_activity: 'تاریخچه',
    nav_settings: 'تنظیمات',
    nav_support: 'حمایت از اسکیلیار',
    tab_favorites: 'نشان‌شده‌ها',
    tab_saved: 'ذخیره برای بعد',
    tab_library: 'کتابخانه مرکزی',
    overview_title: 'نمای کلی',
    overview_subtitle: 'پایش متمرکز محیط، سلامت و وضعیت مهارت‌های هوش مصنوعی در یک نگاه.',
    rescan: 'اسکن مجدد',
    new_skill: 'افزودن مهارت',
    kpi_unique: 'کل مهارت‌ها',
    kpi_unique_hint: 'مهارت‌های یکتا روی دیسک مک',
    kpi_agents: 'ایجنت‌های فعال',
    kpi_agents_hint: 'پلتفرم‌های کدنویسی متصل',
    kpi_updates: 'بروزرسانی‌های موجود',
    kpi_updates_hint: 'نسخه‌های جدید در مخزن',
    kpi_issues: 'نیازمند بررسی',
    kpi_issues_hint: 'تداخل نام یا فایل ناقص',
    action_required_title: 'نیازمند بررسی فوری',
    action_required_sub: 'مسائل و ناهماهنگی‌های شناسایی‌شده در دایرکتوری‌های مهارت‌ها:',
    connected_agents_title: 'وضعیت پلتفرم‌های کدنویسی متصل',
    connected_agents_sub: 'شناسایی خودکار مسیرهای فیزیکی ایجنت‌ها روی macOS:',
    view_agents_link: 'مشاهده جزئیات ایجنت‌ها ›',
    presets_title: 'سناریوها و بسته‌های آماده مهارت (Presets)',
    presets_subtitle: 'بسته‌های آماده استاندارد برای فعال‌سازی آنی گروهی مهارت‌ها روی ایجنت‌ها:',
    presets_manage_btn: 'اعمال یا مدیریت بسته‌ها',
    workspaces_title: 'ورک‌اسپیس‌ها و پروژه‌های محلی (Workspaces)',
    workspaces_subtitle: 'مدیریت مهارت‌های محلی پروژه‌ها (.claude/skills, .cursor/skills, .gemini/skills, .agents/skills):',
    workspaces_scan_btn: 'اسکن یا ثبت پروژه محلی',
    recent_activity_title: 'تاریخچه عملیات اخیر',
    recent_activity_sub: 'رویدادهای نصب، حذف، اسکن و به‌روزرسانی مهارت‌ها:',
    view_activity_link: 'مشاهده کل تاریخچه ›',
    col_time: 'زمان',
    col_action_type: 'نوع عملیات',
    col_skill: 'مهارت',
    col_installed_on: 'نصب‌شده روی',
    col_target_agent: 'ایجنت مقصد',
    col_scope: 'محدوده',
    col_status: 'وضعیت',
    col_actions: 'عملیات',
    col_details: 'جزئیات',
    my_skills_title: 'مهارت‌های من',
    my_skills_subtitle: 'مدیریت جامع، بازرسی فایل‌ها و تخصیص مهارت‌ها به ایجنت‌های کدنویسی.',
    tab_all: 'همه',
    tab_installed: 'نصب‌شده',
    tab_updates: 'به‌روزرسانی‌ها',
    tab_issues: 'نیازمند بررسی',
    my_skills_search_placeholder: 'جستجو در نام مهارت، تریگر یا توضیحات...',
    clear_filters_btn: 'پاک کردن فیلترها',
    agents_title: 'ایجنت‌ها و ورک‌اسپیس‌ها',
    agents_subtitle: 'پیکربندی، پایش مسیرهای فیزیکی و مدیریت مهارت‌های نصب‌شده در هر ایجنت.',
    agent_global: 'مهارت‌های سراسری',
    agent_project: 'مهارت‌های پروژه',
    agent_paths: 'مسیرها و تنظیمات',
    agent_project_picker_label: 'پروژه محلی جهت پایش اسکیل‌ها:',
    discover_title: 'کاوش مهارت‌ها',
    discover_subtitle: 'دریافت و ایمپورت مستقیم مهارت‌های استاندارد توسعه‌دهندگان و گیت‌هاب روی سیستم شما.',
    import_git_btn: 'ایمپورت از Git URL',
    cat_all: 'همه دسته‌ها',
    cat_design: 'طراحی و UI',
    cat_engineering: 'مهندسی',
    cat_security: 'امنیت',
    cat_motion: 'موشن و ۳D',
    activity_title: 'تاریخچه عملیات',
    activity_subtitle: 'لاگ شفاف تمام فعالیت‌های نصب، حذف، اسکن و به‌روزرسانی مهارت‌ها.',
    settings_title: 'تنظیمات سیستم',
    settings_subtitle: 'مدیریت زبان، دایرکتوری‌های فیزیکی ایجنت‌ها و پیکربندی برنامه',
    settings_lang_title: 'زبان و جهت رابط کاربری',
    settings_lang_sub: 'انتخاب زبان برنامه به صورت یکپارچه (فارسی راست‌چین یا انگلیسی چپ‌چین)',
    settings_paths_title: 'دایرکتوری‌های فیزیکی ایجنت‌های محلی',
    settings_paths_sub: 'محل استقرار و پویش مانیفست‌های SKILL.md در سیستم‌عامل مک',
    settings_backup_title: 'کتابخانه مرکزی و نسخه‌های پشتیبان گیت (Git Snapshots)',
    settings_backup_sub: 'مخزن مرکزی ~/.skillyar/library، ایجاد اسنپ‌شات‌های محلی و امکان بازگردانی یک‌کلیکه (1-Click Rollback)',
    settings_backup_btn: 'ایجاد نسخه پشتیبان فوری',
    settings_qa_title: 'سیستم دسترسی سریع و لانچر سراسری (Quick Access System)',
    settings_qa_badge: 'بومی و آفلاین',
    settings_qa_desc: 'دسترسی بدون وقفه به مهارت‌ها، جستجوی بلادرنگ، کپی یک‌کلیکه پرامپت‌ها از طریق کلید میانبر سراسری و ویجت شناور لبه تصویر بدون نیاز به خروج از ویرایشگر کد یا ایجنت.',
    settings_qa_test_btn: 'تست و اجرای لانچر',
    settings_qa_shortcut_title: 'کلید میانبر سراسری کیبورد (Global Shortcut)',
    settings_qa_shortcut_sub: 'احضار آنی پنجره پالت جستجوی سریع در هر کجای سیستم‌عامل',
    settings_qa_active_badge: 'ثبت‌شده در سیستم‌عامل',
    settings_qa_conflict_badge: 'تداخل در میانبر',
    settings_qa_autodismiss_title: 'بستن خودکار لانچر پس از کپی پرامپت',
    settings_qa_autodismiss_sub: 'پس از کپی شدن پرامپت مورد نظر در کلیپ‌بورد، پنجره لانچر بدون اتلاف وقت بسته شود',
    settings_qa_widget_title: 'ویجت شناور لبه تصویر (Floating Desktop Widget)',
    settings_qa_widget_opt: 'اختیاری',
    settings_qa_widget_sub: 'کنترل کوچک ۴۸ پیکسلی شناور روی صفحه که با کلیک روی آن، پنل کشویی دسترسی سریع باز می‌شود (در حالت پیش‌فرض غیرفعال است)',
    settings_qa_edge_label: 'لبه پیش‌فرض مانیتور:',
    settings_qa_edge_right: 'لبه راست (Right Edge)',
    settings_qa_edge_left: 'لبه چپ (Left Edge)',
    settings_qa_reset_pos: 'بازنشانی موقعیت ویجت',
    sc_launcher: 'احضار لانچر شناور سراسری و کپی پرامپت',
    settings_shortcuts_title: 'کلیدهای میانبر کیبورد',
    settings_shortcuts_sub: 'میانبرهای سریع برای پیمایش، جستجو و عملکرد با سرعت بالا',
    sc_cmd: 'باز کردن جستجوی سریع و پالت دستورات',
    sc_settings: 'باز کردن تنظیمات سیستم',
    sc_type: 'استودیو تنظیمات قلم‌ها و ابعاد',
    sc_theme: 'تغییر تم تاریک / روشن',
    sc_lang: 'تغییر سریع زبان برنامه',
    sc_esc: 'بستن پنجره بازرس و شیت‌های فعال',
    sc_nav: 'پیمایش در ردیف‌های جدول مهارت‌ها',
    support_title: 'حمایت از اسکیلیار (Support Skillyar)',
    support_free_badge: '۱۰۰٪ رایگان و آزاد',
    support_desc: 'استفاده از اسکیلیار کاملاً رایگان است. اگر این ابزار به مدیریت آسان‌تر مهارت‌های شما کمک کرده است، می‌توانید در ادامه توسعه آن مشارکت داوطلبانه داشته باشید.',
    support_tier_onetime: 'حمایت یک‌باره (One-Time)',
    support_tier_onetime_desc: 'کمک داوطلبانه به توسعه امکانات جدید و نگهداری اکوسیستم.',
    support_custom_amount: 'مبلغ دلخواه',
    support_tier_monthly: 'حمایت ماهانه داوطلبانه (Monthly)',
    support_tier_monthly_desc: 'حمایت ماهانه کاملاً داوطلبانه است و هیچ ویژگی یا قفل اضافه‌ای باز نمی‌کند.',
    support_3_month: '$3 / ماه',
    support_5_month: '$5 / ماه',
    support_soon_title: 'گزینه‌های حمایت مالی به زودی فعال خواهند شد.',
    support_soon_sub: 'تمام قابلیت‌های برنامه بدون نیاز به هیچ پرداختی ۱۰۰٪ رایگان و آزاد در دسترس شما هستند.',
    support_cta_title: 'حمایت از توسعه اسکیلیار',
    support_cta_desc: 'کلیک روی دکمه، صفحه مشارکت خارجی را در مرورگر شما باز خواهد کرد.',
    support_btn_donate: 'حمایت از اسکیلیار',
    privacy_title: 'حریم خصوصی و گزارش عیب‌یابی',
    privacy_sub: 'تعهد حفظ داده‌ها، ارسال اختیاری خطاها و دریافت بسته تشخیصی استاندارد',
    privacy_btn: 'دریافت گزارش تشخیصی',
    privacy_desc: 'تمامی فایل‌های سورس‌کد، متن پرامپت‌ها و ساختار دایرکتوری‌های محلی شما منحصراً در رایانه خودتان باقی مانده و هرگز به سرور ارسال نمی‌شوند. بسته تشخیصی قابل بررسی کامل پیش از ارسال است.',
    catalog_sync_title: 'مدیریت محتوا و کاتالوگ از راه دور (Discover Catalog)',
    catalog_sync_sub: 'دریافت آخرین کاتالوگ مهارت‌ها، نسخه‌ها و اعلانات از راه دور با اعتبارسنجی یکپارچگی SHA-256 و عملکرد کامل بدون اینترنت.',
    catalog_curr_ver: 'نسخه کاتالوگ جاری:',
    catalog_verify_status: 'وضعیت راستی‌آزمایی:',
    catalog_sha_verified: 'تأییدشده با هش SHA-256',
    catalog_last_sync: 'آخرین همگام‌سازی:',
    catalog_sync_today: 'امروز',
    catalog_btn_check: 'بررسی به‌روزرسانی کاتالوگ و اعلانات',
    catalog_auto_check: 'بررسی خودکار کاتالوگ هنگام باز شدن برنامه',
    settings_diag_title: 'اطلاعات محیط اجرا و دیسک',
    settings_diag_sub: 'وضعیت اتصال به سیستم فایل و معماری ایجنت‌ها',
    toolbar_search_placeholder: 'جستجو در مهارت‌ها بر اساس هدف، تریگر یا یادداشت...',
    breadcrumb_root: 'اسکیلیار',
    top_new_skill: 'مهارت جدید',
    details_modal_title: 'شناسنامه کامل فنی مهارت',
    details_modal_sub: 'بررسی مانیفست، فایل‌ها و وضعیت نصب در تمام ایجنت‌ها',
    details_tab_overview: '۱. مشخصات کلی',
    details_tab_installations: '۲. رکوردهای نصب',
    details_tab_files: '۳. مرورگر فایل‌ها',
    details_tab_security: '۴. بررسی امنیتی',
    details_tab_desktop: '۵. کتابخانه مرکزی و همگام‌سازی',
    details_sec_manifest: 'شرح مانیفست اصلی',
    details_sec_triggers: 'کلیدواژه‌های فعال‌سازی خودکار',
    details_col_agent: 'ایجنت',
    details_col_path: 'مسیر فیزیکی روی دیسک',
    details_btn_copy: 'کپی متن',
    modal_close_btn: 'بستن',
    preset_modal_title: 'اعمال سناریو روی ایجنت',
    preset_modal_sub: 'فعال‌سازی هم‌زمان بسته مهارت‌ها روی ایجنت هدف',
    preset_lbl_scenario: 'انتخاب سناریو:',
    preset_lbl_agent: 'ایجنت مقصد:',
    preset_lbl_mode: 'حالت استقرار (Deployment Mode):',
    preset_mode_copy_title: 'کپی مستقل (Copy)',
    preset_mode_copy_desc: 'فایل‌ها مستقلاً در پوشه ایجنت کپی می‌شوند. تغییرات روی ایجنت‌های دیگر اثر ندارد.',
    preset_mode_symlink_title: 'پیوند سیم‌لینک (Symlink)',
    preset_mode_symlink_desc: 'پیوند مستقیم به مخزن مرکزی. صرفه‌جویی در دیسک و همگام‌سازی آنی تمام ایجنت‌ها.',
    preset_lbl_skills: 'مهارت‌های شامل این سناریو:',
    preset_btn_remove: 'حذف این بسته از ایجنت',
    preset_btn_cancel: 'انصراف',
    preset_btn_apply: 'اعمال بسته روی ایجنت',
    ws_modal_title: 'اسکن و ثبت ورک‌اسپیس پروژه محلی',
    ws_modal_sub: 'شناسایی خودکار مهارت‌های پروژه‌ای در دایرکتوری‌های پروژه',
    ws_lbl_name: 'نام پروژه:',
    ws_placeholder_name: 'e.g. My SaaS Product',
    ws_lbl_path: 'مسیر دایرکتوری پروژه روی سیستم مک:',
    ws_btn_browse: 'انتخاب فولدر...',
    ws_btn_scan: 'اسکن مهارت‌های موجود در این پروژه',
    ws_lbl_results: 'نتایج اسکن دایرکتوری‌های ایجنت در پروژه:',
    ws_btn_cancel: 'انصراف',
    ws_btn_save: 'ثبت پروژه در لیست ورک‌اسپیس‌ها',
    install_modal_title: 'نصب مهارت روی ایجنت‌ها',
    install_modal_sub_prefix: 'مهارت انتخابی:',
    install_step1_label: '۱. انتخاب ایجنت‌های مقصد:',
    install_step2_label: '۲. محدوده نصب:',
    install_scope_global: 'سراسری کاربر',
    install_scope_project: 'مخصوص پروژه جاری',
    install_step3_label: '۳. پیش‌نمایش فایل‌ها و مسیرهای ایجادشونده:',
    install_preview_hint: 'پس از انتخاب ایجنت‌ها، مسیرهای دیسک محاسبه می‌شوند...',
    install_conflict_title: 'هشدار تداخل و نصب پیشین:',
    install_conflict_msg: 'این مهارت از قبل در یکی از مقصدهای انتخابی وجود دارد.',
    install_overwrite_label: 'اجازه بازنویسی و همگام‌سازی امن فایل‌ها در مقصد انتخابی',
    install_btn_cancel: 'انصراف',
    install_btn_confirm: 'تایید و اجرای نصب در دیسک',
    remove_dialog_title: 'تایید حذف مهارت',
    remove_dialog_msg: 'آیا از حذف این مهارت از مسیر دیسک اطمینان دارید؟',
    remove_btn_cancel: 'انصراف',
    remove_btn_confirm: 'بله، حذف کن',
    new_skill_modal_title: 'ساخت و ثبت مهارت جدید در سیستم مک',
    new_skill_modal_sub: 'ایجاد مانیفست استاندارد SKILL.md و اتصال به ایجنت‌های محلی',
    new_skill_label_name: 'نام فنی مهارت',
    new_skill_ph_name: 'مثال: tailwind-v4-mastery',
    new_skill_label_category: 'دسته‌بندی مهارت:',
    new_skill_label_desc: 'توضیحات کوتاه',
    new_skill_ph_desc: 'توضیح کوتاه درباره هدف و کارکرد مهارت...',
    new_skill_label_triggers: 'کلیدواژه‌های تریگر خودکار:',
    new_skill_ph_triggers: 'مثال: tailwind, setup tailwind',
    new_skill_label_body: 'محتوای مانیفست فنی SKILL.md:',
    new_skill_ph_body: 'دستورالعمل‌ها و استانداردهای ایجنت...',
    new_skill_btn_cancel: 'انصراف',
    new_skill_btn_save: 'ثبت و ذخیره در سیستم مک',
    cat_opt_engineering: 'توسعه، کد و معماری (Engineering)',
    cat_opt_design: 'طراحی رابط کاربری و دیزاین (UI & Design)',
    cat_opt_security: 'تست امنیت و ارزیابی (Security)',
    cat_opt_motion: 'انیمیشن، موشن و سه‌بعدی (Motion & 3D)',
    cat_opt_office: 'اسناد اداری و آفیس (Office & Docs)',
    cat_opt_content: 'تولید محتوا و نگارش (Writing & Copy)',
    cat_opt_system: 'سیستم، ایجنت و فرایندها (Agents & System)',
    filter_agent_lbl: 'فیلتر ایجنت',
    filter_scope_lbl: 'فیلتر محدوده',
    filter_category_lbl: 'دسته‌بندی',
    filter_preset_lbl: 'فیلتر سناریو',
    sort_skills_lbl: 'مرتب‌سازی',
    empty_skills_title: 'هیچ مهارتی با این مشخصات یافت نشد',
    empty_skills_desc: 'لطفاً عبارت جستجو یا فیلترهای انتخابی را تغییر دهید.',
    empty_skills_reset: 'بازنشانی تمام فیلترها',
    bulk_skills_selected: 'مهارت انتخاب شده است',
    bulk_deploy_btn: 'نصب چندگانه روی ایجنت...',
    bulk_export_btn: 'خروجی باندل (.skillyar)',
    bulk_remove_btn: 'حذف از ایجنت‌ها...',
    bulk_deselect_btn: 'لغو انتخاب',
    sys_os_lbl: 'سیستم‌عامل میزبان',
    sys_store_lbl: 'نوع ذخیره‌سازی',
    sys_agents_lbl: 'پلتفرم‌های پشتیبانی‌شده',
    sys_agents_val: '۵ ایجنت هوش مصنوعی',
    sys_srv_lbl: 'سرور بک‌اند محلی',
    theme_toggle_title: 'تغییر تم تاریک / روشن (Shift+D)',
    theme_toggle_aria: 'تغییر تم برنامه',
    typography_title: 'تنظیم فونت‌ها و مقیاس‌ها (Shift+T)',
    typography_aria: 'تنظیمات تایپوگرافی و مقیاس قلم',
    rescan_title: 'اسکن مجدد از روی دیسک مک',
    rescan_aria: 'اسکن مجدد مسیرهای دیسک مک',
    mobile_menu_aria: 'منوی اصلی برنامه',
    banner_dismiss_title: 'بستن اعلان',
    banner_dismiss_aria: 'بستن اعلان سیستم',
    search_clear_title: 'پاک کردن جستجو',
    search_clear_aria: 'پاک کردن عبارت جستجو',
    health_budget_title: 'پایش سلامت مهارت‌ها و بودجه توکن (Context Budget & Health)',
    health_budget_sub: 'تحلیل بار حافظه فعال، بودجه کانتکست ایجنت‌ها و پیشگیری از تداخل قوانین:',
    health_score_lbl: 'شاخص سلامت',
    budget_card_tokens: 'بودجه کانتکست ایجنت‌ها (Active Context Load)',
    budget_card_collisions: 'تداخل‌ها و هم‌پوشانی‌های دستورات (Collisions)',
    stack_detector_title: 'تشخیص هوشمند استک و مهارت‌های پیشنهادی',
    stack_detector_sub: 'اسکن مانیفست‌های پروژه (package.json, pyproject.toml و...) و ارائه بسته مهارت بهینه',
    btn_detect_stack: 'تشخیص استک و پیشنهاد مهارت',
    lbl_detected_stack: 'استک شناسایی‌شده:',
    lbl_rec_skills: 'مهارت‌های پیشنهادی برای این استک:',
    diff_modal_title: 'مشاهده تغییرات و دیف گیت (Visual Git Diff)',
    diff_modal_sub: 'بررسی خط‌به‌خط تغییرات نسخه با مخزن بالادستی و تاریخچه محلی',
    btn_sync_upstream: 'همگام‌سازی و اعمال تغییرات (Sync & Update)',
    nav_feedback: 'بازخورد بتا',
    feedback_modal_title: 'ارسال بازخورد و گزارش نسخه آزمایشی',
    feedback_modal_sub: 'به ما در ارتقای کیفیت و کاربردپذیری اسکیل‌یار کمک کنید',
    feedback_lbl_category: 'نوع بازخورد:',
    feedback_lbl_message: 'شرح بازخورد یا مشکل مشاهده‌شده:',
    feedback_lbl_expected: 'رفتار مورد انتظار (اختیاری):',
    feedback_lbl_contact: 'اطلاعات تماس جهت پیگیری (اختیاری):',
    feedback_ph_message: 'دقیقاً چه عملیاتی انجام دادید و چه نتیجه‌ای مشاهده شد؟',
    feedback_ph_expected: 'انتظار داشتید برنامه چه واکنشی نشان دهد؟',
    feedback_ph_contact: 'ایمیل، نام کاربری گیت‌هاب یا تلگرام',
    btn_open_diag: 'مشاهده شناسنامه عیب‌یابی',
    btn_open_feedback: 'ارسال بازخورد نسخه آزمایشی',
    import_git_modal_title: 'ایمپورت مستقیم مهارت از GitHub',
    import_git_modal_tag: 'مخازن گیت و مهارت‌های آزاد',
    import_git_modal_sub: 'بارگیری، تجزیه مانیفست و کامپایل مهارت از گیت‌هاب روی ایجنت‌های محلی سیستم',
    import_git_lbl_url: 'آدرس مخزن، شاخه یا ساب‌پوشه گیت‌هاب:',
    import_git_btn_inspect: 'بررسی و تایید',
    import_git_lbl_agents: 'انتخاب ایجنت‌های مقصد جهت نصب فیزیکی:',
    discover_search_ph: 'جستجو در ۹۹ مهارت آماده کاتالوگ (مثلاً: tailwind, animation, seo, nextjs)...',
    cat_recommended: '✦ پیشنهادات ویژه',
    tab_new_skill_manual: 'نوشتن دستی مانیفست',
    tab_new_skill_git: 'ایمپورت مستقیم از GitHub'
  },
  en: {
    sidebar_brand_sub: 'AI Skills Control Center',
    sidebar_sec_library: 'LIBRARY',
    sidebar_sec_workspaces: 'WORKSPACES',
    sidebar_sec_system: 'SYSTEM',
    nav_overview: 'Overview',
    nav_my_skills: 'My Skills',
    nav_agents: 'Agents',
    nav_discover: 'Discover',
    nav_activity: 'Activity',
    nav_settings: 'Settings',
    nav_support: 'Support Skillyar',
    tab_favorites: 'Favorites',
    tab_saved: 'Saved for Later',
    tab_library: 'Central Library',
    overview_title: 'Overview',
    overview_subtitle: 'Unified health monitor, platform status, and AI skills directory at a glance.',
    rescan: 'Rescan',
    new_skill: 'Add Skill',
    kpi_unique: 'Total Skills',
    kpi_unique_hint: 'Unique skills on local macOS disk',
    kpi_agents: 'Connected Agents',
    kpi_agents_hint: 'Active coding platforms',
    kpi_updates: 'Available Updates',
    kpi_updates_hint: 'New versions in registry',
    kpi_issues: 'Action Required',
    kpi_issues_hint: 'Name conflicts or malformed files',
    action_required_title: 'Action Required',
    action_required_sub: 'Identified configuration issues across skills directories:',
    connected_agents_title: 'Connected Coding Agents',
    connected_agents_sub: 'Auto-detected physical paths on macOS:',
    view_agents_link: 'View Agent Details ›',
    presets_title: 'Preset Bundles & Scenarios',
    presets_subtitle: 'Preconfigured skill bundles for one-click multi-agent enablement:',
    presets_manage_btn: 'Manage & Apply Presets',
    workspaces_title: 'Project Workspaces',
    workspaces_subtitle: 'Manage project-scoped skills (.claude/skills, .cursor/skills, etc.):',
    workspaces_scan_btn: 'Scan or Register Workspace',
    recent_activity_title: 'Recent Activity',
    recent_activity_sub: 'Log of skill installations, updates, deletions, and scans:',
    view_activity_link: 'View Full Audit Trail ›',
    col_skill: 'Skill',
    col_installed_on: 'Installed On',
    col_target_agent: 'Target Agent',
    col_time: 'Time',
    col_action_type: 'Action Type',
    col_scope: 'Scope',
    col_status: 'Status',
    col_actions: 'Actions',
    col_details: 'Details',
    my_skills_title: 'My Skills',
    my_skills_subtitle: 'Comprehensive inventory, file inspector, and multi-agent skill allocation.',
    tab_all: 'All',
    tab_installed: 'Installed',
    tab_updates: 'Updates',
    tab_issues: 'Issues',
    my_skills_search_placeholder: 'Search skills by name, triggers, or description...',
    clear_filters_btn: 'Clear Filters',
    agents_title: 'Agents & Workspaces',
    agents_subtitle: 'Inspect physical directories, global scopes, and skills assigned to each agent.',
    agent_global: 'Global Skills',
    agent_project: 'Project Skills',
    agent_paths: 'Paths & Config',
    agent_project_picker_label: 'Local Project for Skills Monitoring:',
    discover_title: 'Discover Skills',
    discover_subtitle: 'Explore and import developer-curated AI agent skills directly into your environment.',
    import_git_btn: 'Import from Git URL',
    cat_all: 'All Categories',
    cat_design: 'Design & UI',
    cat_engineering: 'Engineering',
    cat_security: 'Security',
    cat_motion: 'Motion & 3D',
    activity_title: 'Activity History',
    activity_subtitle: 'Transparent audit trail of all skill actions, file writes, and scans.',
    settings_title: 'System Settings',
    settings_subtitle: 'Manage interface language, local agent directories, and system configuration.',
    settings_lang_title: 'Language & Interface Direction',
    settings_lang_sub: 'Switch between pure Persian (RTL) or pure English (LTR) with instant persistence.',
    settings_paths_title: 'Physical Agent Directories',
    settings_paths_sub: 'SKILL.md discovery and manifest storage locations on macOS.',
    settings_backup_title: 'Central Library & Git Snapshots',
    settings_backup_sub: 'Central store ~/.skillyar/library, automated local git snapshots, and 1-click rollback.',
    settings_backup_btn: 'Create Immediate Snapshot',
    settings_qa_title: 'Quick Access System & Global Launcher',
    settings_qa_badge: 'Native & Offline',
    settings_qa_desc: 'Instant access to skills, zero-latency local search, and 1-click prompt copying via global shortcut and edge-docked floating widget without leaving your coding environment.',
    settings_qa_test_btn: 'Test & Launch',
    settings_qa_shortcut_title: 'Global Keyboard Shortcut',
    settings_qa_shortcut_sub: 'Summon the floating search palette from any active application on your OS.',
    settings_qa_active_badge: 'Registered in OS',
    settings_qa_conflict_badge: 'Shortcut Conflict',
    settings_qa_autodismiss_title: 'Auto-Dismiss Launcher on Prompt Copy',
    settings_qa_autodismiss_sub: 'Automatically dismiss the launcher window immediately after copying a prompt to clipboard.',
    settings_qa_widget_title: 'Floating Desktop Widget',
    settings_qa_widget_opt: 'Optional',
    settings_qa_widget_sub: 'Compact 48px draggable widget docked to screen edge expanding into a quick-access panel (disabled by default).',
    settings_qa_edge_label: 'Default screen edge:',
    settings_qa_edge_right: 'Right Edge',
    settings_qa_edge_left: 'Left Edge',
    settings_qa_reset_pos: 'Reset Widget Position',
    sc_launcher: 'Summon global quick launcher & copy prompt',
    settings_shortcuts_title: 'Keyboard Shortcuts',
    settings_shortcuts_sub: 'Fast hotkeys for fluid navigation, search, and typography management.',
    sc_cmd: 'Open Command Palette & Fast Search',
    sc_settings: 'Open System Settings',
    sc_type: 'Typography & Layout Scaling Studio',
    sc_theme: 'Toggle Dark / Light Theme',
    sc_lang: 'Quick Toggle Language (FA / EN)',
    sc_esc: 'Close Active Inspector & Sheets',
    sc_nav: 'Navigate Skills Table Rows',
    support_title: 'Support Skillyar',
    support_free_badge: '100% Free & Open',
    support_desc: 'SkillYar is completely free to use. If it saves you time managing AI agent skills, you can optionally support ongoing development.',
    support_tier_onetime: 'One-Time Support',
    support_tier_onetime_desc: 'Voluntary contribution towards new features and ecosystem maintenance.',
    support_custom_amount: 'Custom Amount',
    support_tier_monthly: 'Monthly Supporter',
    support_tier_monthly_desc: 'Voluntary recurring support. Does not gate or restrict any features.',
    support_3_month: '$3 / mo',
    support_5_month: '$5 / mo',
    support_soon_title: 'Support gateways will be activated soon.',
    support_soon_sub: 'All features are 100% free and locally available on your device without payment.',
    support_cta_title: 'Support SkillYar Development',
    support_cta_desc: 'Clicking opens external contributor page in your default browser.',
    support_btn_donate: 'Support SkillYar',
    privacy_title: 'Privacy & Diagnostics Export',
    privacy_sub: 'Zero telemetry policy, optional issue exports, and transparent diagnostic bundles.',
    privacy_btn: 'Export Diagnostic Bundle',
    privacy_desc: 'All source code, prompt bodies, and local directory structures stay strictly on your local machine. Nothing is transmitted to external servers.',
    catalog_sync_title: 'Remote Content & Catalog Sync',
    catalog_sync_sub: 'Fetch latest community skills catalog, release manifests, and remote notices with SHA-256 integrity verification.',
    catalog_curr_ver: 'Current Catalog Version:',
    catalog_verify_status: 'Integrity Verification:',
    catalog_sha_verified: 'Verified with SHA-256',
    catalog_last_sync: 'Last Synchronized:',
    catalog_sync_today: 'Today',
    catalog_btn_check: 'Check Catalog & Announcements',
    catalog_auto_check: 'Auto-check updates on application launch',
    settings_diag_title: 'System Diagnostics & Environment',
    settings_diag_sub: 'Local filesystem status and multi-agent runtime environment.',
    toolbar_search_placeholder: 'Search skills by purpose, triggers, or notes...',
    breadcrumb_root: 'SkillYar',
    top_new_skill: 'New Skill',
    details_modal_title: 'Technical Skill Specification',
    details_modal_sub: 'Inspect manifest, file hierarchy, and agent deployment status.',
    details_tab_overview: '1. Overview',
    details_tab_installations: '2. Installations',
    details_tab_files: '3. File Explorer',
    details_tab_security: '4. Security Audit',
    details_tab_desktop: '5. Central Library',
    details_sec_manifest: 'Manifest Summary',
    details_sec_triggers: 'Auto-activation Keywords & Triggers',
    details_col_agent: 'Agent',
    details_col_path: 'Physical Path on Disk',
    details_btn_copy: 'Copy Content',
    modal_close_btn: 'Close',
    preset_modal_title: 'Apply Preset Scenario to Agent',
    preset_modal_sub: 'Deploy a curated bundle of skills to the destination agent.',
    preset_lbl_scenario: 'Select Scenario Preset:',
    preset_lbl_agent: 'Destination Agent:',
    preset_lbl_mode: 'Deployment Mode:',
    preset_mode_copy_title: 'Standalone Copy (Copy)',
    preset_mode_copy_desc: 'Files are copied independently into agent folder. Edits stay isolated.',
    preset_mode_symlink_title: 'Direct Symlink (Symlink)',
    preset_mode_symlink_desc: 'Direct link to central library (~/.skillyar/library). Saves disk space and syncs instantly.',
    preset_lbl_skills: 'Skills Included in this Preset:',
    preset_btn_remove: 'Remove Bundle from Agent',
    preset_btn_cancel: 'Cancel',
    preset_btn_apply: 'Apply Bundle to Agent',
    ws_modal_title: 'Scan & Register Project Workspace',
    ws_modal_sub: 'Detect agent-specific skills inside project directories (.claude/skills, .cursor/skills, etc.)',
    ws_lbl_name: 'Project Name:',
    ws_placeholder_name: 'e.g. My SaaS Product',
    ws_lbl_path: 'Project Directory Path on macOS:',
    ws_btn_browse: 'Browse Folder...',
    ws_btn_scan: 'Scan Skills in this Project',
    ws_lbl_results: 'Scan Results across Agent Directories:',
    ws_btn_cancel: 'Cancel',
    ws_btn_save: 'Save Project to Workspaces',
    install_modal_title: 'Deploy Skill to AI Agents',
    install_modal_sub_prefix: 'Selected Skill:',
    install_step1_label: '1. Select Destination Agents:',
    install_step2_label: '2. Deployment Scope:',
    install_scope_global: 'Global (User Scope)',
    install_scope_project: 'Project Specific',
    install_step3_label: '3. File & Path Preview:',
    install_preview_hint: 'Select agents above to calculate disk target paths...',
    install_conflict_title: 'Conflict Warning:',
    install_conflict_msg: 'This skill already exists in one or more selected destinations.',
    install_overwrite_label: 'Allow safe overwrite & synchronization in destination',
    install_btn_cancel: 'Cancel',
    install_btn_confirm: 'Confirm & Install to Disk',
    remove_dialog_title: 'Confirm Skill Removal',
    remove_dialog_msg: 'Are you sure you want to remove this skill from local disk?',
    remove_btn_cancel: 'Cancel',
    remove_btn_confirm: 'Yes, Remove Skill',
    new_skill_modal_title: 'Create & Register New Skill',
    new_skill_modal_sub: 'Create standard SKILL.md manifest and deploy to local agents',
    new_skill_label_name: 'Technical Skill Name',
    new_skill_ph_name: 'e.g. tailwind-v4-mastery',
    new_skill_label_category: 'Skill Category:',
    new_skill_label_desc: 'Short Description',
    new_skill_ph_desc: 'Brief summary of skill purpose and role...',
    new_skill_label_triggers: 'Automatic Trigger Keywords:',
    new_skill_ph_triggers: 'e.g. tailwind, setup tailwind',
    new_skill_label_body: 'SKILL.md Technical Manifest Body:',
    new_skill_ph_body: 'Directives, instructions, and examples for AI agents...',
    new_skill_btn_cancel: 'Cancel',
    new_skill_btn_save: 'Save & Register Skill',
    cat_opt_engineering: 'Engineering & Architecture (Engineering)',
    cat_opt_design: 'UI & Design System (UI & Design)',
    cat_opt_security: 'Security & Vulnerability Testing (Security)',
    cat_opt_motion: 'Animation, Motion & 3D (Motion & 3D)',
    cat_opt_office: 'Office & Document Processing (Office & Docs)',
    cat_opt_content: 'Content Writing & Copywriting (Writing & Copy)',
    cat_opt_system: 'System, Agents & Automation (Agents & System)',
    filter_agent_lbl: 'Filter Agent',
    filter_scope_lbl: 'Filter Scope',
    filter_category_lbl: 'Category',
    filter_preset_lbl: 'Filter Scenario',
    sort_skills_lbl: 'Sort By',
    empty_skills_title: 'No Matching Skills Found',
    empty_skills_desc: 'Try adjusting your search query or active filter selections.',
    empty_skills_reset: 'Reset All Filters',
    bulk_skills_selected: 'skills selected',
    bulk_deploy_btn: 'Bulk Deploy to Agents...',
    bulk_export_btn: 'Export Bundle (.skillyar)',
    bulk_remove_btn: 'Uninstall from Agents...',
    bulk_deselect_btn: 'Deselect',
    sys_os_lbl: 'Host OS',
    sys_store_lbl: 'Storage Type',
    sys_agents_lbl: 'Supported Platforms',
    sys_agents_val: '5 AI Agents',
    sys_srv_lbl: 'Local Backend Server',
    theme_toggle_title: 'Toggle Dark / Light Theme (Shift+D)',
    theme_toggle_aria: 'Toggle appearance theme',
    typography_title: 'Typography & Scale Settings (Shift+T)',
    typography_aria: 'Typography and scale settings',
    rescan_title: 'Rescan macOS Disk Directories',
    rescan_aria: 'Rescan macOS disk directories',
    mobile_menu_aria: 'Toggle main navigation menu',
    banner_dismiss_title: 'Dismiss Announcement',
    banner_dismiss_aria: 'Dismiss system announcement',
    search_clear_title: 'Clear Search',
    search_clear_aria: 'Clear search query',
    health_budget_title: 'Skills Health & Context Budget',
    health_budget_sub: 'Monitor active memory load, agent context windows, and prevent directive collisions:',
    health_score_lbl: 'Health Score',
    budget_card_tokens: 'Agent Context Windows Budget',
    budget_card_collisions: 'Directive Collisions & Conflicts',
    stack_detector_title: 'Smart Stack Detector & Recommendations',
    stack_detector_sub: 'Analyze project manifests (package.json, pyproject.toml, etc.) and recommend optimal skills',
    btn_detect_stack: 'Detect Stack & Recommend',
    lbl_detected_stack: 'Detected Stack:',
    lbl_rec_skills: 'Recommended Skills for this Stack:',
    diff_modal_title: 'Visual Git Diff & Upstream Sync',
    diff_modal_sub: 'Inspect line-by-line code diffs and sync changes with upstream safety backups',
    btn_sync_upstream: 'Sync & Update (with Backup)',
    nav_feedback: 'Beta Feedback',
    feedback_modal_title: 'Submit Beta Feedback & Bug Report',
    feedback_modal_sub: 'Help us improve Skillyar usability and stability',
    feedback_lbl_category: 'Feedback Type:',
    feedback_lbl_message: 'Description or Issue Observed:',
    feedback_lbl_expected: 'Expected Behavior (optional):',
    feedback_lbl_contact: 'Contact Info (optional):',
    feedback_ph_message: 'What did you do and what happened?',
    feedback_ph_expected: 'What did you expect the app to do?',
    feedback_ph_contact: 'Email, GitHub username or Telegram handle',
    btn_open_diag: 'View System Diagnostics',
    btn_open_feedback: 'Send Beta Feedback',
    import_git_modal_title: 'Import Skill directly from GitHub',
    import_git_modal_tag: 'GIT REPOSITORY ENGINE',
    import_git_modal_sub: 'Download, parse manifest, and compile skills from GitHub onto local AI agents',
    import_git_lbl_url: 'GitHub Repository, Branch, or Subdirectory URL:',
    import_git_btn_inspect: 'Inspect & Verify',
    import_git_lbl_agents: 'Select Destination Agents for Physical Installation:',
    discover_search_ph: 'Search 99 catalog skills (e.g. tailwind, animation, seo, nextjs)...',
    cat_recommended: '✦ Recommended',
    tab_new_skill_manual: 'Manual Authoring',
    tab_new_skill_git: 'Direct Git Import'
  }
};

// Purpose-based search constants & algorithms
const CLIENT_STOP_WORDS = new Set([
  'i', 'want', 'to', 'for', 'a', 'an', 'the', 'is', 'in', 'on', 'at', 'by', 'with', 'from',
  'which', 'can', 'help', 'need', 'find', 'get', 'how', 'do', 'what', 'where', 'my', 'your',
  'it', 'and', 'or', 'skill', 'skills', 'use', 'using', 'tool', 'tools',
  'من', 'میخواهم', 'میخوام', 'یک', 'برای', 'در', 'به', 'با', 'از', 'که', 'این', 'آن', 'چیست', 'چگونه', 'کمک', 'مهارت', 'اسکیل'
]);

const CLIENT_SYNONYM_MAP = {
  'ui': ['design', 'interface', 'frontend', 'slop', 'css', 'style', 'layout', 'tailwind', 'component', 'web', 'styling'],
  'ux': ['design', 'user-research', 'copy', 'heuristic', 'accessibility', 'a11y'],
  'design': ['ui', 'layout', 'color', 'typography', 'css', 'frontend', 'anti-ui-slop', 'antislop', 'taste-skill'],
  'website': ['web', 'frontend', 'html', 'css', 'landing', 'ui'],
  'animation': ['motion', 'gsap', 'threejs', '3d', 'transition', 'interactive'],
  'animations': ['motion', 'gsap', 'threejs', '3d', 'transition', 'interactive', 'animation'],
  'motion': ['animation', 'gsap', 'threejs', 'scroll', 'timeline'],
  'seo': ['content', 'search', 'marketing', 'metadata', 'copywriting', 'ranking'],
  'security': ['pentest', 'strix', 'owasp', 'vulnerability', 'audit', 'injection', 'idor', 'safety'],
  'pentest': ['security', 'strix', 'owasp', 'exploit', 'vulnerability'],
  'responsive': ['mobile', 'layout', 'breakpoint', 'screen', 'media-query', 'adaptive'],
  'document': ['office', 'docx', 'xlsx', 'pptx', 'pdf', 'word', 'excel', 'powerpoint', 'slide'],
  'documents': ['office', 'docx', 'xlsx', 'pptx', 'pdf', 'word', 'excel', 'powerpoint', 'slide'],
  'backend': ['fullstack', 'api', 'fastapi', 'database', 'sqlite', 'server'],
  'database': ['sqlite', 'db', 'backend', 'data'],
  'طراحی': ['ui', 'design', 'layout', 'antislop', 'frontend'],
  'رابط': ['ui', 'design', 'interface'],
  'کاربری': ['ui', 'design', 'interface', 'ux'],
  'انیمیشن': ['animation', 'motion', 'gsap', 'threejs'],
  'موشن': ['motion', 'animation', 'gsap'],
  'امنیت': ['security', 'pentest', 'strix', 'owasp', 'vulnerability'],
  'نفوذ': ['security', 'pentest', 'strix', 'owasp'],
  'سئو': ['seo', 'content', 'marketing'],
  'اسناد': ['office', 'docx', 'xlsx', 'pptx', 'pdf'],
  'ریسپانسیو': ['responsive', 'mobile', 'layout']
};

function normalizeSearchString(text) {
  return (text || '').toLowerCase().replace(/['"«».,!?()[\]{}:;/\\_-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreSkillPurpose(query, skill) {
  if (!query) return { matched: true, score: 1.0 };
  const qNorm = normalizeSearchString(query);
  const allWords = qNorm.split(' ').filter(Boolean);
  const keywords = allWords.filter(w => !CLIENT_STOP_WORDS.has(w) && w.length > 1);
  const searchKeywords = keywords.length > 0 ? keywords : allWords;

  const expanded = new Set(searchKeywords);
  searchKeywords.forEach(kw => {
    if (CLIENT_SYNONYM_MAP[kw]) {
      CLIENT_SYNONYM_MAP[kw].forEach(syn => expanded.add(syn));
    }
  });
  for (const [phrase, syns] of Object.entries(CLIENT_SYNONYM_MAP)) {
    if (phrase.includes(' ') && qNorm.includes(phrase)) {
      syns.forEach(syn => expanded.add(syn));
    }
  }

  let score = 0;
  const name = normalizeSearchString(skill.name);
  const desc = normalizeSearchString(skill.description);
  const cat = normalizeSearchString(skill.category);
  const catBadge = normalizeSearchString(skill.category_meta?.badge);
  const catFa = normalizeSearchString(skill.category_meta?.fa);
  const trigs = normalizeSearchString((skill.triggers || []).join(' '));
  const note = normalizeSearchString(skill.personal_note);
  const userTags = normalizeSearchString((skill.user_tags || []).join(' '));

  const corpus = `${name} ${desc} ${cat} ${catBadge} ${catFa} ${trigs} ${note} ${userTags}`;

  if (name.includes(qNorm)) score += 60;
  if (corpus.includes(qNorm)) score += 35;

  searchKeywords.forEach(kw => {
    if (name.includes(kw)) score += 25;
    if (note.includes(kw) || userTags.includes(kw)) score += 22;
    if (trigs.includes(kw)) score += 18;
    if (cat.includes(kw) || catBadge.includes(kw) || catFa.includes(kw)) score += 15;
    if (desc.includes(kw)) score += 10;
  });

  expanded.forEach(term => {
    if (!searchKeywords.includes(term)) {
      if (name.includes(term)) score += 12;
      else if (trigs.includes(term) || cat.includes(term) || catBadge.includes(term)) score += 10;
      else if (desc.includes(term)) score += 5;
    }
  });

  return { matched: score >= 15, score };
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Application State
// Persian copy reads cleaner without trailing English glosses like "(Active Context Load)".
Object.keys(I18N.fa).forEach((k) => {
  const v = I18N.fa[k];
  if (typeof v !== 'string') return;
  const m = v.match(/^(.*[\u0600-\u06FF].*?)\s*\([A-Za-z][A-Za-z0-9 &\/.+\-]*\)\s*$/);
  if (m) I18N.fa[k] = m[1];
});

const state = {
  lang: localStorage.getItem('skillyar_lang') || 'fa',
  activeView: 'viewOverview',
  skills: [],
  filteredSkills: [],
  overview: null,
  agents: [],
  activities: [],
  discoverCatalog: [],
  personal: {
    favorites: [],
    saved_for_later: [],
    notes: {},
    tags: {},
    recent: []
  },
  supportConfig: null,
  selectedSkill: null,
  selectedAgentId: 'antigravity',
  selectedSkillIds: new Set(),
  activeStatusTab: 'all',
  filters: {
    search: '',
    agent: 'all',
    scope: 'all',
    category: 'all',
    sort: 'name_asc'
  },
  focusedRowIndex: -1
};

// DOM Initializer
document.addEventListener('DOMContentLoaded', async () => {
  if (window.skillyarDesktop || (navigator.userAgent && navigator.userAgent.includes('Electron'))) {
    document.documentElement.classList.add('is-desktop', 'is-mac');
  }

  const isSettingsWindow = new URLSearchParams(location.search).get('window') === 'settings';
  if (isSettingsWindow) document.documentElement.classList.add('settings-window');

  setupAccessibilityLayer();
  setupToolbarMenu();
  setupSidebarToggle();
  setupDesktopBridge();
  initTheme();
  initTypography();
  initLanguage();
  setupNavigation();
  setupCommandPalette();
  setupModals();
  setupShortcuts();
  initMacOSContextMenu();
  initLicenseEventListeners();

  // Initial Data Load
  await refreshAllData();
  await initRemoteContent();

  if (isSettingsWindow) switchView('viewSettings');

  // Check first-run onboarding
  checkFirstRunOnboarding();

  if (window.SkillyarIcons) {
    window.SkillyarIcons.refresh();
  }
});

/* ---------------- 1. API Service & Data Layer ---------------- */

function showTableSkeleton() {
  const tbody = document.getElementById('skillsTableBody');
  const table = document.getElementById('skillsDataTable');
  if (!tbody || state.skills.length) return;
  const cols = table?.querySelectorAll('thead th').length || 6;
  const row = `<tr class="skeleton-row" aria-hidden="true">${'<td><span class="skeleton-bar"></span></td>'.repeat(cols)}</tr>`;
  tbody.innerHTML = row.repeat(7);
  tbody.setAttribute('aria-busy', 'true');
  if (table) table.style.display = 'table';
  const emptyState = document.getElementById('tableEmptyState');
  if (emptyState) emptyState.style.display = 'none';
}

async function refreshAllData() {
  showTableSkeleton();
  try {
    let overviewRes, skillsRes, agentsRes, activityRes, personalRes, supportRes;

    if (window.SkillyarPlatform) {
      [overviewRes, skillsRes, agentsRes, activityRes, personalRes, supportRes] = await Promise.all([
        window.SkillyarPlatform.getOverview().catch(() => ({ status: 'error' })),
        window.SkillyarPlatform.getSkills().catch(() => ({ status: 'error' })),
        window.SkillyarPlatform.getAgents().catch(() => ({ status: 'error' })),
        fetch('/api/activity').then(r => r.json()).catch(() => ({ status: 'ok', activities: [] })),
        fetch('/api/personal').then(r => r.json()).catch(() => ({
          status: 'ok',
          personal: window.SkillyarPlatform.getWebPersonalData ? window.SkillyarPlatform.getWebPersonalData() : {}
        })),
        fetch('/api/support/config').then(r => r.json()).catch(() => ({ status: 'ok', config: {} }))
      ]);
    } else {
      [overviewRes, skillsRes, agentsRes, activityRes, personalRes, supportRes] = await Promise.all([
        fetch('/api/overview').then(r => r.json()),
        fetch('/api/skills').then(r => r.json()),
        fetch('/api/agents').then(r => r.json()),
        fetch('/api/activity').then(r => r.json()),
        fetch('/api/personal').then(r => r.json()).catch(() => ({ status: 'ok', personal: {} })),
        fetch('/api/support/config').then(r => r.json()).catch(() => ({ status: 'ok', config: {} }))
      ]);
    }

    if (overviewRes && overviewRes.status === 'ok') state.overview = overviewRes;
    if (skillsRes && skillsRes.status === 'ok') state.skills = skillsRes.skills || [];
    if (agentsRes && agentsRes.status === 'ok') state.agents = agentsRes.agents || [];
    if (activityRes && activityRes.status === 'ok') state.activities = activityRes.activities || [];
    if (personalRes && personalRes.status === 'ok') state.personal = personalRes.personal || {};
    if (supportRes && supportRes.status === 'ok') state.supportConfig = supportRes.config || {};

    // Update global counter badges
    updateGlobalCounters();

    document.getElementById('skillsTableBody')?.removeAttribute('aria-busy');
    // Render current active view
    renderActiveView();
    window.Features?.afterRefresh();

  } catch (err) {
    console.error('Failed to load initial data:', err);
    showToast('خطا در برقراری ارتباط با سرور محلی!');
  }
}

function updateGlobalCounters() {
  const total = state.skills.length;
  const issuesCount = state.overview?.summary?.issues_count || 0;
  const connectedAgents = state.overview?.summary?.connected_agents || 5;
  const isEn = state.lang === 'en';

  const mySkillsCountEl = document.getElementById('navMySkillsCount');
  if (mySkillsCountEl) mySkillsCountEl.innerText = total;

  const agentsCountEl = document.getElementById('navAgentsCount');
  if (agentsCountEl) agentsCountEl.innerText = connectedAgents;

  const overviewBadgeEl = document.getElementById('navOverviewBadge');
  if (overviewBadgeEl) {
    if (issuesCount > 0) {
      overviewBadgeEl.innerText = issuesCount;
      overviewBadgeEl.style.display = 'inline-block';
    } else {
      overviewBadgeEl.style.display = 'none';
    }
  }

  const sidebarStatusEl = document.getElementById('sidebarStatusText');
  if (sidebarStatusEl) {
    sidebarStatusEl.innerText = isEn ? `macOS (${total} skills)` : `macOS (${total} مهارت)`;
  }

  const sidebarStatusSub = document.getElementById('sidebarStatusSub');
  if (sidebarStatusSub) {
    sidebarStatusSub.innerText = isEn ? `${connectedAgents} agents active` : `${connectedAgents} ایجنت آماده به کار`;
  }
}

function updateToolbarBreadcrumb() {
  const titles = {
    fa: {
      viewOverview: 'نمای کلی',
      viewMySkills: 'مهارت‌های من',
      viewAgents: 'ایجنت‌ها',
      viewDiscover: 'کاوش مهارت‌ها',
      viewActivity: 'تاریخچه عملیات',
      viewSettings: 'تنظیمات سیستم'
    },
    en: {
      viewOverview: 'Overview',
      viewMySkills: 'My Skills',
      viewAgents: 'Agents',
      viewDiscover: 'Discover',
      viewActivity: 'Activity History',
      viewSettings: 'System Settings'
    }
  };

  const currentLang = state.lang || 'fa';
  const toolbarContextEl = document.getElementById('toolbarContext');
  if (toolbarContextEl) {
    toolbarContextEl.innerText = (titles[currentLang] && titles[currentLang][state.activeView]) 
      || (currentLang === 'en' ? 'SkillYar' : 'اسکیلیار');
  }
}

/* ---------------- 2. Navigation Engine ---------------- */

function setupNavigation() {
  const navButtons = document.querySelectorAll('.sidebar-nav-group .nav-item-btn');
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');
      if (targetView) switchView(targetView);
    });
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('appSidebar');
  if (mobileBtn && sidebar) {
    mobileBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
    });
  }

  // Rescan button
  const rescanBtn = document.getElementById('rescanBtn');
  if (rescanBtn) {
    rescanBtn.addEventListener('click', async () => {
      rescanBtn.classList.add('rotating');
      try {
        const res = await fetch('/api/rescan', { method: 'POST' });
        const data = await res.json();
        showToast(data.message || (state.lang === 'en' ? 'Disk scan completed' : 'اسکن دیسک با موفقیت انجام شد.'));
        await refreshAllData();
      } catch (e) {
        showToast(state.lang === 'en' ? 'Failed to scan disk!' : 'خطا در اسکن دیسک!');
      } finally {
        rescanBtn.classList.remove('rotating');
      }
    });
  }
}

function switchView(viewId) {
  // Desktop: settings open in their own window, like System Settings panes.
  if (viewId === 'viewSettings' && window.skillyarDesktop?.openSettings &&
      !document.documentElement.classList.contains('settings-window')) {
    window.skillyarDesktop.openSettings();
    return;
  }
  state.activeView = viewId;

  // Update sidebar active button
  document.querySelectorAll('.sidebar-nav-group .nav-item-btn').forEach(btn => {
    if (btn.getAttribute('data-view') === viewId) {
      btn.classList.add('active');
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.classList.remove('active');
      btn.removeAttribute('aria-current');
    }
  });

  // Update views visibility
  document.querySelectorAll('.screen-view').forEach(screen => {
    if (screen.id === viewId) {
      screen.classList.add('active');
      screen.style.display = 'flex';
    } else {
      screen.classList.remove('active');
      screen.style.display = 'none';
    }
  });

  // Update toolbar breadcrumbs
  updateToolbarBreadcrumb();

  // Close mobile sidebar
  const sidebar = document.getElementById('appSidebar');
  if (sidebar) sidebar.classList.remove('mobile-open');

  renderActiveView();
}

function renderActiveView() {
  switch (state.activeView) {
    case 'viewOverview':
      renderOverviewView();
      break;
    case 'viewMySkills':
      renderMySkillsView();
      break;
    case 'viewAgents':
      renderAgentsView();
      break;
    case 'viewDiscover':
      renderDiscoverView();
      break;
    case 'viewActivity':
      renderActivityView();
      break;
    case 'viewSettings':
      renderSettingsView();
      break;
  }
}

/* ---------------- 3. View 1: Overview Rendering ---------------- */

function renderOverviewView() {
  if (!state.overview) return;

  const summary = state.overview.summary || {};
  
  // KPI Cards
  const kpiUnique = document.getElementById('kpiUniqueSkillsVal');
  if (kpiUnique) kpiUnique.innerText = summary.unique_skills || state.skills.length;

  const kpiAgents = document.getElementById('kpiConnectedAgentsVal');
  if (kpiAgents) kpiAgents.innerText = `${summary.connected_agents || 5} / ${summary.total_agents || 5}`;

  const kpiUpdates = document.getElementById('kpiUpdatesVal');
  if (kpiUpdates) kpiUpdates.innerText = summary.available_updates || 0;

  const kpiIssues = document.getElementById('kpiIssuesVal');
  if (kpiIssues) {
    kpiIssues.innerText = summary.issues_count || 0;
    kpiIssues.classList.toggle('highlight-warning', (summary.issues_count || 0) > 0);
  }

  // KPI Click interactions to navigate & filter
  document.getElementById('kpiUniqueSkills').onclick = () => {
    switchView('viewMySkills');
    setMySkillsStatusTab('all');
  };
  document.getElementById('kpiConnectedAgents').onclick = () => {
    switchView('viewAgents');
  };
  document.getElementById('kpiUpdates').onclick = () => {
    switchView('viewMySkills');
    setMySkillsStatusTab('updates');
  };
  document.getElementById('kpiIssues').onclick = () => {
    switchView('viewMySkills');
    setMySkillsStatusTab('issues');
  };

  // Action Required Issues Stream
  const issuesContainer = document.getElementById('overviewIssuesList');
  const actionRequiredCount = document.getElementById('actionRequiredCount');
  const issues = state.overview.action_required || [];
  const isEn = state.lang === 'en';

  if (actionRequiredCount) {
    actionRequiredCount.hidden = issues.length === 0;
    actionRequiredCount.innerText = isEn ? `${issues.length} item${issues.length === 1 ? '' : 's'}` : `${issues.length} مورد`;
  }

  if (issuesContainer) {
    if (issues.length === 0) {
      issuesContainer.innerHTML = `
        <div class="healthy-state-box">
          <span class="kpi-glyph" style="color: hsl(var(--emerald)); display: inline-flex; align-items: center;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('check-circle', { size: 24 }) : ''}</span>
          <div style="display: flex; flex-direction: column;">
            <strong style="color: hsl(var(--foreground)); font-size: 0.95rem;">${isEn ? 'System environment is healthy and stable' : 'وضعیت سیستم کاملاً سالم و پایدار است'}</strong>
            <span style="font-size: 0.82rem; color: hsl(var(--muted-foreground));">${isEn ? 'No malformed directories, duplicate files, or permission errors across local agents.' : 'هیچ پوشه ناقص، تداخل فایل یا خطای دسترسی در ایجنت‌های محلی وجود ندارد.'}</span>
          </div>
        </div>
      `;
    } else {
      issuesContainer.innerHTML = issues.map(iss => {
        let localizedTitle = iss.title;
        let localizedMsg = iss.message;
        let affectedAgentStr = iss.affected_agent;

        if (isEn) {
          if (iss.title === 'فایل اصلی SKILL.md در پوشه یافت نشد') localizedTitle = 'Main SKILL.md file missing in directory';
          else if (iss.title === 'عدم تطابق نسخه بین ایجنت‌ها') localizedTitle = 'Version mismatch between agents';
          else if (iss.title === 'تداخل نام یا فایل تکراری شناسایی شد') localizedTitle = 'Name conflict or duplicate skill file detected';

          if (affectedAgentStr === 'چندین ایجنت') affectedAgentStr = 'Multiple Agents';

          localizedMsg = iss.message
            .replace(/دایرکتوری اسکیل '(.+?)' روی (.+?) فاقد مانیفست استاندارد SKILL\.md است.*/, "Skill directory '$1' on $2 is missing standard SKILL.md manifest and cannot be loaded by agent.")
            .replace(/نسخه‌های متفاوتی از '(.+?)' روی پلتفرم‌های شما نصب شده است \((.+?)\)\. برای همگام‌سازی اقدام کنید\./, "Different versions of '$1' are installed across your platforms ($2). Action required to synchronize.")
            .replace(/اسکیل '(.+?)' در چندین مسیر با تداخل هم‌نام شناسایی شده است\./, "Skill '$1' detected across multiple directories with name conflicts.");
        }

        const badgeTxt = iss.severity === 'error' ? (isEn ? 'Critical' : 'بحرانی') : (iss.severity === 'warning' ? (isEn ? 'Warning' : 'هشدار') : (isEn ? 'Review' : 'بررسی'));
        const actionBtnTxt = iss.action === 'Fix' ? (isEn ? 'Review & Fix' : 'بررسی و رفع') : (iss.action === 'Update' ? (isEn ? 'Sync' : 'همگام‌سازی') : (isEn ? 'Inspect' : 'بازرسی'));

        return `
          <div class="issue-card ${iss.severity}">
            <div class="issue-content-col">
              <div class="issue-title-line">
                <span class="issue-badge-tag ${iss.severity}">${badgeTxt}</span>
                <span class="issue-name">${escapeHtml(localizedTitle)}</span>
                <span class="issue-target-chip">${isEn ? 'Agent: ' : 'ایجنت: '}${escapeHtml(affectedAgentStr)}</span>
              </div>
              <p class="issue-msg">${escapeHtml(localizedMsg)}</p>
            </div>
            <button class="issue-action-btn" onclick="handleIssueAction('${iss.id}', '${iss.action}', '${iss.affected_skill}')">
              ${actionBtnTxt}
            </button>
          </div>
        `;
      }).join('');
    }
  }

  // Connected Agents Grid
  const agentsGrid = document.getElementById('overviewAgentsGrid');
  if (agentsGrid) {
    agentsGrid.innerHTML = (state.overview.connected_agents || []).map(agent => `
      <div class="agent-summary-card" onclick="openAgentDetail('${agent.id}')">
        <div class="agent-card-head">
          <img src="${agent.icon}" class="agent-card-icon" alt="">
          <div class="agent-card-info">
            <span class="agent-card-name">${agent.name}</span>
            <span class="agent-card-status">${agent.detected ? (isEn ? '● Connected & Detected' : '● متصل و شناسایی‌شده') : (isEn ? '○ Inactive' : '○ غیرفعال')}</span>
          </div>
        </div>
        <div class="agent-card-stats">
          <span>${isEn ? 'Installed Skills:' : 'مهارت‌های نصب‌شده:'}</span>
          <span class="agent-skills-num">${agent.installed_skills_count}</span>
        </div>
      </div>
    `).join('');
  }

  // Recent Activity Feed
  const activityBody = document.getElementById('overviewActivityBody');
  if (activityBody) {
    const recent = (state.overview.recent_activity || []).slice(0, 6);
    activityBody.innerHTML = recent.map(act => {
      if (isEn && (act.skill_name === 'تمام اسکیل‌ها' || act.skill_name === 'تمام مهارت‌ها')) act = { ...act, skill_name: 'All Skills' };
      const isPersianSkill = /[\u0600-\u06FF]/.test(act.skill_name || '');
      const skillNameHtml = isPersianSkill
        ? `<span class="activity-skill-name" style="font-weight: 600;">${escapeHtml(act.skill_name)}</span>`
        : `<code style="font-family: var(--font-mono);">${escapeHtml(act.skill_name)}</code>`;
      
      let titleTxt = act.title;
      let agentTxt = act.agent_name;
      let scopeTxt = act.scope;
      if (isEn) {
        titleTxt = enActivityTitle(titleTxt);
        if (agentTxt === 'تمام ایجنت‌ها') agentTxt = 'All Agents';
        if (scopeTxt === 'سراسری' || scopeTxt === 'Global') scopeTxt = 'Global';
        else if (scopeTxt === 'پروژه' || scopeTxt === 'Project') scopeTxt = 'Project';
      }

      return `
      <tr>
        <td style="font-family: var(--font-mono); color: hsl(var(--muted-foreground));">${act.timestamp}</td>
        <td><strong>${escapeHtml(titleTxt)}</strong></td>
        <td>${skillNameHtml}</td>
        <td>${escapeHtml(agentTxt)}</td>
        <td><span class="scope-badge">${escapeHtml(scopeTxt)}</span></td>
        <td><span class="status-badge-chip installed">${isEn ? 'Success' : 'موفق'}</span></td>
      </tr>
    `;
    }).join('');
  }

  // Render Presets & Workspaces Desktop Parity Sections
  renderOverviewDesktopSections();
}

async function repairSkill(skillName, actionType = 'auto_fix', btnEl = null) {
  if (!skillName) return;
  const isEn = state.lang === 'en';
  let origText = '';
  if (btnEl) {
    origText = btnEl.innerHTML;
    btnEl.disabled = true;
    btnEl.innerHTML = `<span class="spinner-sm"></span> ${isEn ? 'Repairing...' : 'در حال تعمیر...'}`;
  }

  try {
    const res = await fetch('/api/skills/repair', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skill_name: skillName,
        action: actionType === 'Fix' ? 'repair_manifest' : (actionType === 'Update' ? 'sync_versions' : 'auto_fix')
      })
    });
    const data = await res.json();
    if (res.ok && data.status === 'ok') {
      showToast(isEn ? `Successfully repaired ${skillName}!` : `مهارت ${skillName} با موفقیت تعمیر و همگام‌سازی شد!`);
      await loadSkillsData();
      await loadOverviewData();
      if (state.selectedSkill && (state.selectedSkill.id === skillName || state.selectedSkill.name === skillName)) {
        const updated = state.skills.find(s => s.id === skillName || s.name === skillName);
        if (updated) openSkillInspector(updated);
      }
    } else {
      showToast(data.message || (isEn ? 'Failed to repair skill' : 'خطا در تعمیر مهارت'));
    }
  } catch (err) {
    console.error('Repair error:', err);
    showToast(isEn ? 'Network error during repair' : 'خطا در شبکه هنگام تعمیر مهارت');
  } finally {
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.innerHTML = origText;
    }
  }
}

function handleIssueAction(issueId, actionType, skillName) {
  if (actionType === 'Fix' || actionType === 'Update') {
    const eventTarget = window.event?.target;
    repairSkill(skillName, actionType, eventTarget);
    return;
  }
  if (skillName && skillName !== 'All') {
    const target = state.skills.find(s => s.name === skillName || s.id === skillName);
    if (target) {
      openSkillInspector(target);
      return;
    }
  }
  switchView('viewMySkills');
  setMySkillsStatusTab('issues');
}

/* ---------------- 4. View 2: My Skills Workspace ---------------- */

function renderMySkillsView() {
  setupMySkillsControls();
  filterAndRenderSkillsTable();
}

function setupMySkillsControls() {
  // Status Tabs
  const statusTabs = document.querySelectorAll('.status-tabs-strip .status-tab-btn');
  statusTabs.forEach(tab => {
    tab.onclick = () => {
      const st = tab.getAttribute('data-status');
      setMySkillsStatusTab(st);
    };
  });

  // Local Search Input
  const searchInput = document.getElementById('mySkillsSearchInput');
  const clearSearchBtn = document.getElementById('clearMySkillsSearch');
  if (searchInput && !searchInput.dataset.wired) {
    searchInput.dataset.wired = 'true';
    searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value.trim().toLowerCase();
      if (clearSearchBtn) clearSearchBtn.style.display = state.filters.search ? 'block' : 'none';
      filterAndRenderSkillsTable();
    });
  }
  if (clearSearchBtn && !clearSearchBtn.dataset.wired) {
    clearSearchBtn.dataset.wired = 'true';
    clearSearchBtn.onclick = () => {
      searchInput.value = '';
      state.filters.search = '';
      clearSearchBtn.style.display = 'none';
      filterAndRenderSkillsTable();
    };
  }

  // Filter Dropdowns
  const filterAgent = document.getElementById('filterAgentSelect');
  if (filterAgent && !filterAgent.dataset.wired) {
    filterAgent.dataset.wired = 'true';
    filterAgent.onchange = (e) => {
      state.filters.agent = e.target.value;
      filterAndRenderSkillsTable();
    };
  }

  const filterScope = document.getElementById('filterScopeSelect');
  if (filterScope && !filterScope.dataset.wired) {
    filterScope.dataset.wired = 'true';
    filterScope.onchange = (e) => {
      state.filters.scope = e.target.value;
      filterAndRenderSkillsTable();
    };
  }

  const filterCategory = document.getElementById('filterCategorySelect');
  if (filterCategory && !filterCategory.dataset.wired) {
    filterCategory.dataset.wired = 'true';
    filterCategory.onchange = (e) => {
      state.filters.category = e.target.value;
      filterAndRenderSkillsTable();
    };
  }

  const filterPreset = document.getElementById('filterPresetSelect');
  if (filterPreset && !filterPreset.dataset.wired) {
    filterPreset.dataset.wired = 'true';
    filterPreset.onchange = () => {
      filterAndRenderSkillsTable();
    };
  }

  const filterSort = document.getElementById('sortSkillsSelect');
  if (filterSort && !filterSort.dataset.wired) {
    filterSort.dataset.wired = 'true';
    filterSort.onchange = (e) => {
      state.filters.sort = e.target.value;
      filterAndRenderSkillsTable();
    };
  }

  // Select All Checkbox
  const selectAll = document.getElementById('selectAllCheckbox');
  if (selectAll && !selectAll.dataset.wired) {
    selectAll.dataset.wired = 'true';
    selectAll.onchange = (e) => {
      if (e.target.checked) {
        state.filteredSkills.forEach(s => state.selectedSkillIds.add(s.id));
      } else {
        state.selectedSkillIds.clear();
      }
      updateBulkActionBar();
      renderSkillsTableRows();
    };
  }

  // Bulk Action Buttons
  const bulkDeselectBtn = document.getElementById('bulkDeselectBtn');
  if (bulkDeselectBtn) {
    bulkDeselectBtn.onclick = () => {
      state.selectedSkillIds.clear();
      if (selectAll) selectAll.checked = false;
      updateBulkActionBar();
      renderSkillsTableRows();
    };
  }

  const bulkInstallBtn = document.getElementById('bulkInstallBtn');
  if (bulkInstallBtn) {
    bulkInstallBtn.onclick = () => {
      if (state.selectedSkillIds.size === 0) return;
      const firstId = Array.from(state.selectedSkillIds)[0];
      const target = state.skills.find(s => s.id === firstId);
      if (target) openInstallDialog(target);
    };
  }

  const bulkRemoveBtn = document.getElementById('bulkRemoveBtn');
  if (bulkRemoveBtn) {
    bulkRemoveBtn.onclick = () => {
      if (state.selectedSkillIds.size === 0) return;
      openBulkRemoveDialog();
    };
  }
}


/* ---------------- Saved views & quick views ---------------- */
const SAVED_VIEWS_KEY = 'skillyar_saved_views';

function loadSavedViews() {
  try { return JSON.parse(localStorage.getItem(SAVED_VIEWS_KEY) || '[]'); } catch (e) { return []; }
}
function storeSavedViews(list) {
  try { localStorage.setItem(SAVED_VIEWS_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
}

function currentViewSnapshot() {
  const f = state.filters;
  return { tab: state.activeStatusTab, agent: f.agent, scope: f.scope, category: f.category, search: f.search, orphan: !!f.orphan, risky: !!f.risky, unused: !!f.unused, sort: f.sort };
}

function applyViewSnapshot(v) {
  state.filters = { search: v.search || '', agent: v.agent || 'all', scope: v.scope || 'all', category: v.category || 'all', sort: v.sort || 'name_asc', orphan: !!v.orphan, risky: !!v.risky, unused: !!v.unused };
  const sInp = document.getElementById('mySkillsSearchInput');
  if (sInp) sInp.value = state.filters.search;
  [['filterAgentSelect', state.filters.agent], ['filterScopeSelect', state.filters.scope], ['filterCategorySelect', state.filters.category]].forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });
  setMySkillsStatusTab(v.tab || 'all');
}

function applyQuickView(kind) {
  if (kind === 'orphan') applyViewSnapshot({ orphan: true });
  else if (kind === 'risky') applyViewSnapshot({ risky: true });
  else if (kind === 'unused') applyViewSnapshot({ unused: true });
  else if (kind === 'issues') applyViewSnapshot({ tab: 'issues' });
  else applyViewSnapshot({});
}

function describeView(v) {
  const isEn = state.lang === 'en';
  const parts = [];
  if (v.orphan) parts.push(isEn ? 'No agent' : 'بدون ایجنت');
  if (v.risky) parts.push(isEn ? 'Safety review' : 'بررسی ایمنی');
  if (v.unused) parts.push(isEn ? 'Unused' : 'بلااستفاده');
  if (v.tab && v.tab !== 'all') parts.push(({ installed: isEn ? 'Installed' : 'نصب‌شده', updates: isEn ? 'Updates' : 'به‌روزرسانی', issues: isEn ? 'Needs review' : 'نیازمند بررسی', favorites: isEn ? 'Starred' : 'نشان‌شده', saved: isEn ? 'Saved' : 'ذخیره', library: isEn ? 'Library' : 'کتابخانه' })[v.tab] || v.tab);
  if (v.agent && v.agent !== 'all') parts.push(SUPPORTED_AGENTS_FRONTEND[v.agent]?.name || v.agent);
  if (v.category && v.category !== 'all') parts.push(v.category);
  if (v.scope && v.scope !== 'all') parts.push(v.scope);
  if (v.search) parts.push(`«${v.search}»`);
  return parts.join(' · ') || (isEn ? 'All skills' : 'همه مهارت‌ها');
}

function renderSavedViews() {
  const row = document.getElementById('savedViewsRow');
  if (!row) return;
  const isEn = state.lang === 'en';
  const views = loadSavedViews();
  const snap = currentViewSnapshot();
  const isDefault = !snap.orphan && !snap.risky && !snap.unused && snap.tab === 'all' && snap.agent === 'all' && snap.scope === 'all' && snap.category === 'all' && !snap.search;
  const isSaved = views.some(v => JSON.stringify({ ...v.snap, sort: undefined }) === JSON.stringify({ ...snap, sort: undefined }));

  const quick = [
    { id: 'orphan', label: isEn ? 'No agent' : 'بدون ایجنت', active: snap.orphan },
    { id: 'issues', label: isEn ? 'Needs review' : 'نیازمند بررسی', active: snap.tab === 'issues' && !snap.orphan }
  ];
  if (window.Features?.has('safety_scan')) quick.push({ id: 'risky', label: isEn ? 'Safety review' : 'بررسی ایمنی', active: snap.risky });
  if (window.Features?.has('usage_analytics')) quick.push({ id: 'unused', label: isEn ? 'Unused (90d)' : 'بلااستفاده (۹۰ روز)', active: snap.unused });

  row.innerHTML = `
    <span class="saved-views-label">${isEn ? 'Views' : 'نمایش‌ها'}</span>
    ${quick.map(q => `<button type="button" class="view-chip${q.active ? ' active' : ''}" data-quick="${q.id}" aria-pressed="${q.active}">${q.label}</button>`).join('')}
    ${views.map(v => `
      <span class="view-chip custom">
        <button type="button" class="view-chip-main" data-view="${v.id}" title="${escapeHtml(describeView(v.snap))}">${escapeHtml(v.name)}</button>
        <button type="button" class="view-chip-del" data-del="${v.id}" aria-label="${isEn ? 'Delete view' : 'حذف نما'} ${escapeHtml(v.name)}">×</button>
      </span>`).join('')}
    ${(!isDefault && !isSaved) ? `<button type="button" class="view-chip add" id="saveViewBtn">+ ${isEn ? 'Save this view' : 'ذخیره این نما'}</button>` : ''}
  `;

  row.querySelectorAll('[data-quick]').forEach(b => b.onclick = () => applyQuickView(b.getAttribute('data-quick')));
  row.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
    const v = loadSavedViews().find(x => x.id === b.getAttribute('data-view'));
    if (v) applyViewSnapshot(v.snap);
  });
  row.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    storeSavedViews(loadSavedViews().filter(x => x.id !== b.getAttribute('data-del')));
    renderSavedViews();
  });
  const saveBtn = document.getElementById('saveViewBtn');
  if (saveBtn) saveBtn.onclick = () => {
    saveBtn.outerHTML = `<form class="view-chip-form" id="saveViewForm"><input id="saveViewName" class="view-name-input" maxlength="28" value="${escapeHtml(describeView(snap)).slice(0, 28)}" aria-label="${isEn ? 'View name' : 'نام نما'}"><button class="btn btn-primary btn-xs" type="submit">${isEn ? 'Save' : 'ذخیره'}</button></form>`;
    const input = document.getElementById('saveViewName');
    input.focus(); input.select();
    document.getElementById('saveViewForm').onsubmit = (e) => {
      e.preventDefault();
      const name = input.value.trim() || describeView(snap);
      const list = loadSavedViews();
      list.push({ id: String(Date.now()), name, snap });
      storeSavedViews(list);
      renderSavedViews();
    };
  };
}

function setMySkillsStatusTab(status) {
  state.activeStatusTab = status;

  document.querySelectorAll('.status-tabs-strip .status-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-status') === status) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  filterAndRenderSkillsTable();
}

function filterAndRenderSkillsTable() {
  let list = [...state.skills];

  // 1. Status Tab filter
  if (state.activeStatusTab === 'installed') {
    list = list.filter(s => s.status === 'installed' || (s.installations && s.installations.length > 0));
  } else if (state.activeStatusTab === 'updates') {
    list = list.filter(s => s.status === 'update_available');
  } else if (state.activeStatusTab === 'issues') {
    list = list.filter(s => s.status === 'issue' || (s.installations && s.installations.some(i => !i.has_skill_md)));
  } else if (state.activeStatusTab === 'favorites') {
    list = list.filter(s => s.is_favorite);
  } else if (state.activeStatusTab === 'saved') {
    list = list.filter(s => s.is_saved_for_later);
  } else if (state.activeStatusTab === 'library') {
    const libIds = new Set((state.librarySkills || []).map(l => l.id || l.name));
    list = list.filter(s => libIds.has(s.id) || libIds.has(s.name) || s.in_library);
  }

  // 2. Purpose-based Search query filter
  const q = state.filters.search;
  if (q) {
    list = list
      .map(s => ({ skill: s, res: scoreSkillPurpose(q, s) }))
      .filter(x => x.res.matched)
      .sort((a, b) => b.res.score - a.res.score)
      .map(x => x.skill);
  }

  // 2.5 Skills that are not installed on any agent
  if (state.filters.orphan) {
    list = list.filter(s => !(s.installations && s.installations.length));
  }

  if (state.filters.risky) list = list.filter(s => ['caution', 'danger'].includes(window.Features?.safetyLevel(s.id)));
  if (state.filters.unused) { const u = window.Features?.unusedIds(); list = list.filter(s => u && u.has(s.id)); }

  // 3. Agent filter
  if (state.filters.agent !== 'all') {
    list = list.filter(s => s.installed_agents && s.installed_agents.includes(state.filters.agent));
  }

  // 4. Scope filter
  if (state.filters.scope !== 'all') {
    list = list.filter(s => s.scope === state.filters.scope);
  }

  // 5. Category filter
  if (state.filters.category !== 'all') {
    list = list.filter(s => s.category === state.filters.category);
  }

  // 5.5 Preset Scenario filter
  const filterPreset = document.getElementById('filterPresetSelect');
  if (filterPreset && filterPreset.value !== 'all') {
    const selectedPreset = (state.presets || []).find(p => p.id === filterPreset.value);
    if (selectedPreset && selectedPreset.skills) {
      const pSkills = new Set(selectedPreset.skills);
      list = list.filter(s => pSkills.has(s.id) || pSkills.has(s.name));
    }
  }

  // 6. Sort (only apply when not searching with relevance score)
  if (!q) {
    if (state.filters.sort === 'name_asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.filters.sort === 'name_desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (state.filters.sort === 'installs_desc') {
      list.sort((a, b) => (b.installations?.length || 0) - (a.installations?.length || 0));
    }
  }

  state.filteredSkills = list;

  // Update Status Tab Chips
  updateStatusTabChips();

  // Show/Hide Clear All Filters Button
  const isFiltered = state.filters.risky || state.filters.unused || state.filters.orphan || state.filters.search || state.filters.agent !== 'all' || state.filters.scope !== 'all' || state.filters.category !== 'all' || state.activeStatusTab !== 'all';
  const clearAllBtn = document.getElementById('clearAllFiltersBtn');
  if (clearAllBtn) clearAllBtn.style.display = isFiltered ? 'inline-flex' : 'none';

  renderSkillsTableRows();
  renderSavedViews();
  syncSkillsViewMode();
  syncMoreFilters();
}

function updateStatusTabChips() {
  const chipAll = document.getElementById('chipCountAll');
  if (chipAll) chipAll.innerText = state.skills.length;

  const chipInst = document.getElementById('chipCountInstalled');
  if (chipInst) chipInst.innerText = state.skills.filter(s => s.status === 'installed').length;

  const chipUpd = document.getElementById('chipCountUpdates');
  if (chipUpd) chipUpd.innerText = state.skills.filter(s => s.status === 'update_available').length;

  const chipIss = document.getElementById('chipCountIssues');
  if (chipIss) chipIss.innerText = state.skills.filter(s => s.status === 'issue').length;

  const chipFav = document.getElementById('chipCountFavorites');
  if (chipFav) chipFav.innerText = state.skills.filter(s => s.is_favorite).length;

  const chipSaved = document.getElementById('chipCountSaved');
  if (chipSaved) chipSaved.innerText = state.skills.filter(s => s.is_saved_for_later).length;

  const chipLib = document.getElementById('chipCountLibrary');
  if (chipLib) {
    const libCount = state.desktopLibrary?.length || state.overview?.summary?.library_count || 0;
    chipLib.innerText = libCount;
  }
}

const EN_DESC_BY_NAME = {
  'tailwind-v4-mastery': 'Design system guidelines with native CSS Custom Properties and zero postcss.config in Tailwind v4.',
  'fastapi-clean-architecture': 'Multi-layer Domain-Driven Design architecture, isolated dependencies, Pydantic v2 and async patterns.',
  'nextjs-app-router-expert': 'Advanced caching patterns, streaming optimizations, secure Server Actions and Core Web Vitals.',
  'strix-agentic-security': 'Autonomous penetration testing agents for OWASP API 2024, BOLA, IDOR and injection exploits.',
  'web-security-strix-pro': 'Autonomous penetration testing agents for OWASP API 2024, BOLA, IDOR and injection exploits.',
  'gsap-master-interactions': 'Fluid 60fps micro-interactions, scroll-driven choreographies, and GPU-accelerated motion.',
  'sqlite-performance-architect': 'WAL mode configuration, optimal indexing, and concurrent query performance for local databases.'
};

/* Pick a distinctive icon per skill from its name; falls back to the category icon. First matching rule wins. */
const SKILL_ICON_RULES = [
  [/pptx|slides|presentation/, 'presentation'], [/xlsx|spreadsheet/, 'file-spreadsheet'], [/^pdf$|docx|\bdoc\b/, 'file-text'],
  [/accessib/, 'accessibility'], [/pentest|penetration/, 'scan-search'], [/owasp|security|vulnerab|strix/, 'shield-check'],
  [/threejs-shaders|threejs-postprocessing/, 'wand-sparkles'], [/threejs-lighting/, 'lightbulb'], [/threejs-materials/, 'swatch-book'],
  [/threejs-textures/, 'image'], [/threejs-geometry/, 'shapes'], [/threejs-animation/, 'clapperboard'], [/threejs-loaders/, 'download'],
  [/threejs-interaction/, 'mouse-pointer-click'], [/threejs/, 'box'],
  [/gsap-master/, 'sparkles'], [/gsap-core/, 'zap'], [/gsap-frameworks/, 'component'], [/gsap-performance/, 'gauge'], [/gsap-plugins/, 'puzzle'],
  [/gsap-react/, 'atom'], [/gsap-scrolltrigger/, 'mouse-pointer-click'], [/gsap-timeline/, 'chart-gantt'], [/gsap-utils/, 'wrench'],
  [/motion|animation/, 'clapperboard'],
  [/design-system/, 'layout-template'], [/design-dna/, 'dna'], [/design-critique/, 'message-square-text'], [/design-handoff/, 'package-check'],
  [/design-taste|impeccable|premium/, 'gem'], [/apple-design/, 'apple'], [/banner/, 'image'], [/^brand$/, 'badge-check'], [/hallmark/, 'stamp'],
  [/better-ui/, 'wand-sparkles'], [/antislop-copy/, 'pen-line'], [/antislop-code/, 'file-code'], [/antislop-human/, 'heart-handshake'],
  [/antislop-layoutmobile/, 'smartphone'], [/antislop-ui|anti-ui-slop/, 'eraser'], [/antislop/, 'ban'], [/^paint$/, 'paintbrush'],
  [/web-design-reviewer|improve-ui/, 'scan-search'], [/generative/, 'sparkles'], [/ux-copy|content|copywriting|humanizer|tweet/, 'pen-line'],
  [/research/, 'microscope'], [/tailwind/, 'wind'], [/shadcn/, 'component'], [/ui-ux|ui-styling|frontend|^design$/, 'layout-template'],
  [/fastapi|server/, 'server'], [/nextjs/, 'globe'], [/fullstack/, 'layers'], [/api/, 'plug'],
  [/ponytail-audit/, 'scan-search'], [/ponytail-debt/, 'list-checks'], [/ponytail-gain/, 'trending-up'], [/ponytail-help/, 'circle-help'],
  [/ponytail-review/, 'git-pull-request'], [/ponytail/, 'feather'],
  [/plugin/, 'puzzle'], [/skill-creator/, 'hammer'], [/workflow|automation/, 'workflow'], [/morning/, 'sun'], [/memory/, 'brain'],
  [/github/, 'git-branch'], [/^cast$/, 'wand-sparkles'], [/antigravity|agy-/, 'bot'], [/ui-skills/, 'blocks']
];

function skillIconName(skill) {
  const n = String(skill?.name || '').toLowerCase();
  for (const [re, ico] of SKILL_ICON_RULES) if (re.test(n)) return ico;
  return null;
}

function skillIconSvg(skill, size = 18) {
  const I = window.SkillyarIcons;
  if (!I) return '';
  const name = skillIconName(skill);
  return name ? I.getSvg(name, { size, strokeWidth: 1.75 }) : I.renderCategoryIcon(skill.category, { size, strokeWidth: 1.75 });
}

const CATEGORY_FA = {
  'UI & Design': 'رابط و طراحی', 'Motion & 3D': 'موشن و ۳D', 'Engineering': 'مهندسی', 'Security': 'امنیت',
  'Office & Docs': 'آفیس و اسناد', 'Writing & Copy': 'نویسندگی و محتوا', 'Content': 'محتوا', 'Agents & System': 'ایجنت و سیستم', 'Other': 'سایر'
};
function categoryBadge(item) {
  const badge = item?.category_meta?.badge || item?.category || '';
  return state.lang === 'en' ? badge : (CATEGORY_FA[badge] || badge);
}

function getLocalizedSkillDescription(desc, skill) {
  if (state.lang === 'en' && skill && EN_DESC_BY_NAME[skill.name] && /[\u0600-\u06FF]/.test(desc || '')) return EN_DESC_BY_NAME[skill.name];
  if (!desc) return state.lang === 'en' ? 'Local AI skill.' : 'مهارت محلی ایجنت هوش مصنوعی.';
  if (state.lang === 'en') {
    if (desc === 'بدون شرح مانیفست اولیه.') return 'No initial manifest description.';
    const m = desc.match(/^مهارت محلی شناسایی‌شده در\s*(.+?)\.?$/);
    if (m) return `Local skill detected in ${m[1]}.`;
  }
  return desc;
}

function resetMySkillsFilters() {
  state.filters = { search: '', agent: 'all', scope: 'all', category: 'all', sort: 'name_asc' };
  state.activeStatusTab = 'all';

  const sInp = document.getElementById('mySkillsSearchInput');
  if (sInp) sInp.value = '';
  const fAg = document.getElementById('filterAgentSelect');
  if (fAg) fAg.value = 'all';
  const fSc = document.getElementById('filterScopeSelect');
  if (fSc) fSc.value = 'all';
  const fCat = document.getElementById('filterCategorySelect');
  if (fCat) fCat.value = 'all';

  document.querySelectorAll('.status-tabs-strip .status-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-status') === 'all');
  });

  filterAndRenderSkillsTable();
}

function renderSkillsTableRows() {
  const tbody = document.getElementById('skillsTableBody');
  const emptyState = document.getElementById('tableEmptyState');
  const table = document.getElementById('skillsDataTable');
  const isEn = state.lang === 'en';

  if (!tbody) return;

  if (state.filteredSkills.length === 0) {
    tbody.innerHTML = '';
    if (emptyState) {
      emptyState.style.display = 'flex';
      const firstRun = state.skills.length === 0;
      const emptyTitleText = document.getElementById('emptyTitleText');
      if (emptyTitleText) emptyTitleText.innerText = firstRun
        ? (isEn ? 'No skills installed yet' : 'هنوز مهارتی نصب نشده است')
        : (isEn ? 'No skills found matching this criteria' : 'هیچ مهارتی با این مشخصات یافت نشد');
      const emptyDesc = document.getElementById('emptyDescText');
      if (emptyDesc) emptyDesc.innerText = firstRun
        ? (isEn ? 'Start with one of these three steps.' : 'با یکی از این سه کار شروع کنید.')
        : (isEn ? 'Change the search or filters.' : 'عبارت جستجو یا فیلترهای انتخابی را تغییر دهید.');
      let steps = document.getElementById('firstRunActions');
      if (!steps) {
        steps = document.createElement('div');
        steps.id = 'firstRunActions';
        steps.className = 'first-run-actions';
        emptyState.appendChild(steps);
      }
      steps.style.display = firstRun ? 'flex' : 'none';
      if (firstRun) {
        steps.innerHTML = `
          <button class="btn btn-primary btn-sm" data-act="scan">${isEn ? 'Find my agents' : 'ایجنت‌هایم را پیدا کن'}</button>
          <button class="btn btn-secondary btn-sm" data-act="discover">${isEn ? 'Install a suggested skill' : 'اسکیل پیشنهادی نصب کن'}</button>
          <button class="btn btn-secondary btn-sm" data-act="new">${isEn ? 'Create my own skill' : 'اسکیل خودم را بساز'}</button>`;
        steps.querySelector('[data-act="scan"]').onclick = () => document.getElementById('rescanBtn')?.click();
        steps.querySelector('[data-act="discover"]').onclick = () => switchView('viewDiscover');
        steps.querySelector('[data-act="new"]').onclick = () => openNewSkillModal();
      }
      const resetBtn = emptyState.querySelector('[onclick="resetMySkillsFilters()"]');
      if (resetBtn) resetBtn.style.display = firstRun ? 'none' : '';
    }
    if (table) table.style.display = 'none';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (table) table.style.display = 'table';

  tbody.innerHTML = state.filteredSkills.map(skill => {
    const isChecked = state.selectedSkillIds.has(skill.id);
    const isSelected = state.selectedSkill?.id === skill.id;

    // Agent logos as an overlapping avatar stack (up to 4, then +N)
    const instList = skill.installations || [];
    const agentAvatars = instList.slice(0, 4).map(inst => {
      const cfg = SUPPORTED_AGENTS_FRONTEND[inst.agent];
      const label = `${inst.agent_name || inst.agent} (${scopeLabel(inst.scope === 'global' ? 'Global' : inst.scope === 'project' ? 'Project' : inst.scope, isEn)})`;
      return `<span class="agent-avatar" title="${escapeHtml(label)}">${cfg ? `<img src="${cfg.icon}" width="18" height="18" alt="${escapeHtml(inst.agent_name || inst.agent)}">` : `<b>${escapeHtml((inst.agent_short || inst.agent || '?').slice(0, 1))}</b>`}</span>`;
    }).join('') + (instList.length > 4 ? `<span class="agent-avatar more" title="${escapeHtml(instList.slice(4).map(i => i.agent_short || i.agent).join(isEn ? ', ' : '، '))}">+${instList.length - 4}</span>` : '');

    const statusLabel = skill.status === 'installed' ? (isEn ? 'Installed' : 'نصب‌شده') : (skill.status === 'update_available' ? (isEn ? 'Update' : 'به‌روزرسانی') : (isEn ? 'Issue' : 'اشکال فنی'));

    // Tags & Note preview
    const noteBadge = skill.personal_note 
      ? `<span class="issue-badge-tag" style="background-color: hsl(var(--muted)); color: hsl(var(--muted-foreground)); font-size: 0.75rem; display: inline-flex; align-items: center; gap: 3px;" title="${escapeHtml(skill.personal_note)}">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('file-text', { size: 11 }) : ''} <span>${isEn ? 'Note' : 'یادداشت'}</span></span>` 
      : '';
    const tagsBadges = (skill.user_tags || []).slice(0, 2).map(t => `
      <span class="issue-badge-tag" dir="ltr" style="background: hsl(var(--muted)); color: hsl(var(--foreground)); font-size: 0.7rem; unicode-bidi: isolate;">#${escapeHtml(t)}</span>
    `).join('');

    const favIconSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('star', { filled: !!skill.is_favorite, size: 14 }) : (skill.is_favorite ? '★' : '☆');
    const saveIconSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('bookmark', { filled: !!skill.is_saved_for_later, size: 14 }) : '';
    const catIconSvg = window.SkillyarIcons ? window.SkillyarIcons.renderCategoryIcon(skill.category, { size: 12 }) : '';

    const scopeIcon = { Global: 'globe', Project: 'folder', Multiple: 'layers', 'Built-in': 'lock' }[skill.scope] || 'globe';
    const catColor = skill.category_meta?.color || '#64748b';
    const statusKey = skill.status === 'installed' ? 'installed' : (skill.status === 'update_available' ? 'update_available' : 'issue');
    const icon = (name, size = 15) => (window.SkillyarIcons ? window.SkillyarIcons.getSvg(name, { size }) : '');
    const mainLabel = instList.length ? (isEn ? 'Add to agent' : 'افزودن به ایجنت') : (isEn ? 'Install' : 'نصب');

    return `
      <tr class="${isSelected ? 'selected' : ''}${state.justAddedId === skill.id ? ' just-added' : ''}" data-skill-id="${skill.id}" tabindex="0" aria-selected="${isSelected}">
        <td class="cell-select" style="text-align: center;" onclick="event.stopPropagation(); if (event.target === this) this.querySelector('input')?.click()">
          <input type="checkbox" class="row-checkbox" aria-label="${isEn ? 'Select' : 'انتخاب'} ${escapeHtml(skill.name)}" ${isChecked ? 'checked' : ''} onchange="toggleRowSelection('${skill.id}', this.checked)">
        </td>
        <td>
          <div class="skill-cell-box">
            <span class="cat-tile" style="--cat:${escapeHtml(catColor)}" title="${escapeHtml(categoryBadge(skill))}">${skillIconSvg(skill, 19)}</span>
            <div class="skill-cell-meta">
              <span class="skill-row-title">
                <span class="skill-name-text">${highlightMatch(skill.name, state.filters.search)}</span>
                ${window.Features?.safetyChip(skill) || ''}
                ${noteBadge}
              </span>
              <span class="skill-row-desc">${highlightMatch(getLocalizedSkillDescription(skill.description, skill), state.filters.search)}</span>
            </div>
          </div>
        </td>
        <td>
          <div class="agent-stack">${agentAvatars || `<span class="agent-none">${isEn ? 'Not installed' : 'بدون نصب'}</span>`}</div>
        </td>
        <td>
          <span class="scope-inline">${icon(scopeIcon, 14)}<span>${scopeLabel(skill.scope, isEn)}</span></span>
        </td>
        <td>
          <span class="status-inline ${statusKey}">${icon(statusKey === 'installed' ? 'circle-check' : statusKey === 'update_available' ? 'refresh-cw' : 'triangle-alert', 15)}${statusLabel}</span>
        </td>
        <td style="text-align: end;" onclick="event.stopPropagation()">
          <div class="skill-row-actions">
            <button class="icon-act ${skill.is_favorite ? 'active' : ''}" onclick="toggleFavorite('${skill.id}')" title="${isEn ? 'Star' : 'نشان کردن'}" aria-label="${isEn ? 'Star' : 'نشان کردن'}" aria-pressed="${!!skill.is_favorite}">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('star', { filled: !!skill.is_favorite, size: 16 }) : ''}</button>
            <button class="icon-act ${skill.is_saved_for_later ? 'active' : ''}" onclick="toggleSavedForLater('${skill.id}')" title="${isEn ? 'Save for later' : 'ذخیره برای بعد'}" aria-label="${isEn ? 'Save for later' : 'ذخیره برای بعد'}" aria-pressed="${!!skill.is_saved_for_later}">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('bookmark', { filled: !!skill.is_saved_for_later, size: 16 }) : ''}</button>
            <button class="icon-act hover-only" onclick="openDiffModal('${skill.id}')" title="${isEn ? 'View Git diff' : 'مشاهده دیف گیت'}" aria-label="${isEn ? 'View Git diff' : 'مشاهده دیف گیت'}">${icon('git-compare', 16)}</button>
            <button class="icon-act hover-only" onclick="openSkillInspectorById('${skill.id}')" title="${isEn ? 'Details' : 'جزئیات'}" aria-label="${isEn ? 'Details' : 'جزئیات'}">${icon('panel-right-open', 16)}</button>
            <button class="btn ${instList.length ? 'btn-secondary' : 'btn-primary'} btn-xs row-main-btn" onclick="openInstallDialogById('${skill.id}')" title="${isEn ? 'Deploy to agents' : 'نصب روی ایجنت‌ها'}">${icon(instList.length ? 'plus' : 'download', 14)}<span>${mainLabel}</span></button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  // Row Click Listeners for Contextual Right Inspector
  tbody.querySelectorAll('tr').forEach(row => {
    row.addEventListener('click', () => {
      const skillId = row.getAttribute('data-skill-id');
      const target = state.skills.find(s => s.id === skillId);
      if (target) openSkillInspector(target);
    });
  });

  if (window.SkillyarIcons) {
    window.SkillyarIcons.refresh(tbody);
  }
}

function toggleRowSelection(skillId, isChecked) {
  if (isChecked) {
    state.selectedSkillIds.add(skillId);
  } else {
    state.selectedSkillIds.delete(skillId);
  }
  updateBulkActionBar();
}

function updateBulkActionBar() {
  const bar = document.getElementById('bulkActionBar');
  const countChip = document.getElementById('bulkSelectedCount');
  const count = state.selectedSkillIds.size;

  if (countChip) countChip.innerText = count;
  if (bar) bar.style.display = count > 0 ? 'flex' : 'none';

  // Sync Select All checkbox
  const selectAll = document.getElementById('selectAllCheckbox');
  if (selectAll) {
    selectAll.checked = count > 0 && count === state.filteredSkills.length;
  }
}

async function toggleFavorite(skillId) {
  playHapticFeedback('favorite');
  const target = state.skills.find(s => s.id === skillId);
  if (!target) return;
  const newFav = !target.is_favorite;
  target.is_favorite = newFav;

  try {
    if (window.SkillyarPlatform) {
      await window.SkillyarPlatform.toggleFavorite(skillId);
    } else {
      await fetch('/api/personal/favorite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill_id: skillId, is_favorite: newFav })
      });
    }
    showToast(newFav 
      ? (state.lang === 'en' ? `Added '${target.name}' to favorites` : `مهارت '${target.name}' نشان شد.`) 
      : (state.lang === 'en' ? `Removed '${target.name}' from favorites` : `نشان مهارت '${target.name}' برداشته شد.`));
    filterAndRenderSkillsTable();
    if (state.selectedSkill?.id === skillId) {
      updateInspectorContent(target);
    }
  } catch (e) {
    showToast('خطا در ذخیره وضعیت ستاره!');
  }
}

async function toggleSavedForLater(skillId) {
  const target = state.skills.find(s => s.id === skillId);
  if (!target) return;
  const newSaved = !target.is_saved_for_later;
  target.is_saved_for_later = newSaved;

  try {
    if (window.SkillyarPlatform) {
      await window.SkillyarPlatform.toggleSavedForLater(skillId);
    } else {
      await fetch('/api/personal/save-later', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill_id: skillId, is_saved: newSaved })
      });
    }
    showToast(newSaved 
      ? (state.lang === 'en' ? `Saved '${target.name}' for later` : `مهارت '${target.name}' برای بعد ذخیره شد.`) 
      : (state.lang === 'en' ? `Removed '${target.name}' from saved for later` : `ذخیره مهارت '${target.name}' لغو شد.`));
    filterAndRenderSkillsTable();
    if (state.selectedSkill?.id === skillId) {
      updateInspectorContent(target);
    }
  } catch (e) {
    showToast('خطا در ذخیره برای بعد!');
  }
}

/* ---------------- 5. Contextual Right Inspector (380px) ---------------- */

function openSkillInspectorById(skillId) {
  const target = state.skills.find(s => s.id === skillId);
  if (target) openSkillInspector(target);
}

function openSkillInspector(skill) {
  state.selectedSkill = skill;
  const inspector = document.getElementById('skillInspector');
  if (!inspector) return;

  // Track recent selection history
  fetch('/api/personal/recent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ skill_id: skill.id })
  }).catch(() => {});

  updateInspectorContent(skill);
  inspector.classList.add('open');

  // Highlight active row in table
  document.querySelectorAll('#skillsTableBody tr').forEach(r => {
    r.classList.toggle('selected', r.getAttribute('data-skill-id') === skill.id);
  });
}

function closeSkillInspector() {
  state.selectedSkill = null;
  const inspector = document.getElementById('skillInspector');
  if (inspector) inspector.classList.remove('open');

  document.querySelectorAll('#skillsTableBody tr').forEach(r => {
    r.classList.remove('selected');
  });
}

// Subtabs management for Inspector
function setupInspectorSubtabs() {
  const subtabs = [
    { btn: 'subtabInspUnderstand', pane: 'paneInspUnderstand' },
    { btn: 'subtabInspUse', pane: 'paneInspUse' },
    { btn: 'subtabInspRemember', pane: 'paneInspRemember' },
    { btn: 'subtabInspTech', pane: 'paneInspTech' }
  ];

  subtabs.forEach(item => {
    const btn = document.getElementById(item.btn);
    if (btn && !btn.dataset.wired) {
      btn.dataset.wired = 'true';
      btn.addEventListener('click', () => {
        subtabs.forEach(other => {
          document.getElementById(other.btn)?.classList.remove('active');
          const p = document.getElementById(other.pane);
          if (p) {
            p.classList.remove('active');
            p.style.display = 'none';
          }
        });
        btn.classList.add('active');
        const activePane = document.getElementById(item.pane);
        if (activePane) {
          activePane.classList.add('active');
          activePane.style.display = 'flex';
        }
      });
    }
  });
}

// Prompt Tiers management

const EN_CATEGORY_SCENARIOS = {
  design: 'When building website visuals, fixing layout, choosing colors and avoiding repetitive or off-brand AI styling.',
  motion: 'When adding interactive animation, scroll effects (ScrollTrigger) and 3D graphics.',
  security: 'When auditing source code, assessing security vulnerabilities or pentesting services and APIs.',
  office: 'When creating, converting, reading or editing Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and PDF documents.',
  engineering: 'When scaffolding projects, structuring clean front-end and back-end code and setting testing standards.',
  content: 'When writing content, UX copy, tweets and creative copywriting.',
  system: 'When configuring assistants, local Mac automation and developer tooling.'
};

/* The backend writes the understanding text in Persian from fixed templates; mirror them in English. */
function skillUnderstanding(skill) {
  const u = skill.understanding || {};
  if (state.lang !== 'en') return { what: u.what_it_does, when: u.when_to_use, how: u.how_to_use, prompts: skill.prompts || u.prompts || {}, example: u.example_prompt };
  const hasFa = (t) => /[\u0600-\u06FF]/.test(t || '');
  const badge = skill.category_meta?.badge || skill.category || 'AI';
  const name = skill.name;
  const agents = (skill.installations || []).map(i => i.agent_name || i.agent).join(', ') || 'a supported agent (such as Antigravity or Claude Code)';
  const triggers = (skill.triggers || []).slice(0, 4).join(', ');
  const what = u.what_it_does && !hasFa(u.what_it_does) ? u.what_it_does
    : (u.what_it_does && u.what_it_does.startsWith('مهارت محلی') ? `Local skill in the ${badge} area that guides and tunes AI agent behavior.` : getLocalizedSkillDescription(skill.description, skill));
  const when = `${triggers ? `When you need tasks related to: ${triggers}. ` : ''}${EN_CATEGORY_SCENARIOS[skill.category] || 'When you want to hand a task to the agent following this skill’s specialist guidelines.'}`;
  return {
    what, when,
    how: `You can invoke this skill in a chat with ${agents}. Paste the skill name, its trigger keywords or one of the ready prompts below into the agent’s chat.`,
    example: `Use the '${name}' skill to review and carry out this task: [describe the goal or file]`,
    prompts: {
      quick_run: `Invoke the '${name}' skill for the task below:\n[short description of your task]\nDeliver the output quickly, cleanly and in this skill’s standard structure.`,
      pro: `Activate the specialist skill '${name}'.\nTask: [detailed task description]\nProduction requirements:\n- Follow clean-architecture principles and avoid extra code (zero AI slop)\n- No mock or incomplete values\n- Validate every error scenario and edge case`,
      audit: `Using the guidelines of the '${name}' skill, audit the source code or project files.\nCheck:\n1. Deviations from this skill’s reference standards\n2. Technical, security or performance risks\n3. A step-by-step, prioritized remediation plan`
    }
  };
}

function setupPromptTierSwitching(skill) {
  const tiers = [
    { btn: 'btnTierQuick', key: 'quick_run', name: 'quick' },
    { btn: 'btnTierPro', key: 'pro', name: 'pro' },
    { btn: 'btnTierAudit', key: 'audit', name: 'audit' }
  ];

  const updateTierDisplay = (tierObj) => {
    tiers.forEach(t => {
      document.getElementById(t.btn)?.classList.toggle('active', t.name === tierObj.name);
    });

    const promptTextEl = document.getElementById('inspPromptText');
    const U = skillUnderstanding(skill);
    const prompt = U.prompts?.[tierObj.key] || U.prompts?.[tierObj.name] || U.example || `Use the ${skill.name} skill to accomplish the task following best practices.`;
    if (promptTextEl) promptTextEl.innerText = prompt;
  };

  tiers.forEach(t => {
    const btn = document.getElementById(t.btn);
    if (btn) {
      btn.onclick = () => updateTierDisplay(t);
    }
  });

  updateTierDisplay(tiers[0]);
}

// Tags Management in Inspector
function renderInspectorTags(skill) {
  const container = document.getElementById('inspUserTagsList');
  if (!container) return;
  const tags = skill.user_tags || [];
  if (tags.length === 0) {
    container.innerHTML = '<span style="font-size: 0.74rem; color: hsl(var(--muted-foreground));">هنوز برچسبی تعریف نشده است.</span>';
    return;
  }
  container.innerHTML = tags.map(tag => `
    <span class="user-tag-chip">
      <span>#${escapeHtml(tag)}</span>
      <button type="button" class="tag-remove-btn" onclick="removeSkillUserTag('${skill.id}', '${escapeHtml(tag)}')">×</button>
    </span>
  `).join('');
}

async function addSkillUserTag(skillId, newTag) {
  const target = state.skills.find(s => s.id === skillId);
  if (!target || !newTag) return;
  const currentTags = Array.from(new Set([...(target.user_tags || []), newTag]));
  try {
    const data = window.SkillyarPlatform
      ? await window.SkillyarPlatform.saveTags(skillId, currentTags)
      : await fetch('/api/personal/tags', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ skill_id: skillId, tags: currentTags })
        }).then(r => r.json());

    if (data.status === 'ok') {
      target.user_tags = currentTags;
      renderInspectorTags(target);
      showToast(`برچسب #${newTag} اضافه شد`);
      filterAndRenderSkillsTable();
    }
  } catch (e) {
    showToast('خطا در افزودن برچسب');
  }
}

async function removeSkillUserTag(skillId, tagToRemove) {
  const target = state.skills.find(s => s.id === skillId);
  if (!target) return;
  const updated = (target.user_tags || []).filter(t => t !== tagToRemove);
  try {
    const data = window.SkillyarPlatform
      ? await window.SkillyarPlatform.saveTags(skillId, updated)
      : await fetch('/api/personal/tags', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ skill_id: skillId, tags: updated })
        }).then(r => r.json());

    if (data.status === 'ok') {
      target.user_tags = updated;
      renderInspectorTags(target);
      showToast(`برچسب #${tagToRemove} حذف شد`);
      filterAndRenderSkillsTable();
    }
  } catch (e) {
    showToast('خطا در حذف برچسب');
  }
}

async function openInstallationFolder(skill) {
  const path = (skill.installations && skill.installations.length > 0)
    ? skill.installations[0].path
    : (skill.folder_path || '');
  if (!path) {
    showToast('مسیر فولدری برای این مهارت ثبت نشده است.');
    return;
  }
  try {
    const res = await fetch('/api/open-folder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(state.lang === 'en' ? 'Folder opened in macOS Finder.' : 'پوشه در فایندر مک باز شد.');
    } else {
      showToast(data.error || 'خطا در باز کردن پوشه');
    }
  } catch (e) {
    showToast('خطا در باز کردن پوشه!');
  }
}

function updateInspectorContent(skill) {
  window.Features?.renderInspector(skill);
  // Setup Subtabs
  setupInspectorSubtabs();

  // Header meta
  const catPill = document.getElementById('inspCategoryPill');
  if (catPill) {
    const catIconSvg = window.SkillyarIcons ? window.SkillyarIcons.renderCategoryIcon(skill.category, { size: 12 }) : '';
    catPill.innerHTML = `${catIconSvg}<span>${escapeHtml(categoryBadge(skill))}</span>`;
    catPill.style.backgroundColor = skill.category_meta?.color ? `${skill.category_meta.color}22` : 'hsl(var(--muted))';
    catPill.style.color = skill.category_meta?.color || 'hsl(var(--foreground))';
    catPill.style.display = 'inline-flex';
    catPill.style.alignItems = 'center';
    catPill.style.gap = '4px';
  }

  const titleEl = document.getElementById('inspTitle');
  if (titleEl) titleEl.innerText = skill.name;

  const authorEl = document.getElementById('inspAuthor');
  const isEn = state.lang === 'en';
  const estimatedTokens = Math.max(12, Math.round(((skill.body || skill.description || skill.name || '').length) / 3.8));
  if (authorEl) authorEl.innerText = `${isEn ? 'Author: ' : 'نویسنده: '}${skill.author || 'Local Developer'} • ⚡ ~${estimatedTokens.toLocaleString()} ${isEn ? 'tokens' : 'توکن'}`;

  // Header Actions
  const favGlyph = document.getElementById('inspFavoriteGlyph');
  if (favGlyph) {
    favGlyph.innerHTML = window.SkillyarIcons 
      ? window.SkillyarIcons.getSvg('star', { filled: !!skill.is_favorite, size: 16 })
      : (skill.is_favorite ? '★' : '☆');
  }

  const favBtn = document.getElementById('inspFavoriteBtn');
  if (favBtn) {
    favBtn.classList.toggle('active', !!skill.is_favorite);
    favBtn.onclick = () => toggleFavorite(skill.id);
  }

  const saveLaterGlyph = document.getElementById('inspSaveLaterGlyph');
  if (saveLaterGlyph) {
    saveLaterGlyph.innerHTML = window.SkillyarIcons 
      ? window.SkillyarIcons.getSvg('bookmark', { filled: !!skill.is_saved_for_later, size: 16 })
      : '';
  }

  const saveLaterBtn = document.getElementById('inspSaveLaterBtn');
  if (saveLaterBtn) {
    saveLaterBtn.classList.toggle('active', !!skill.is_saved_for_later);
    saveLaterBtn.onclick = () => toggleSavedForLater(skill.id);
  }

  const openFolderBtn = document.getElementById('inspOpenFolderBtn');
  if (openFolderBtn) openFolderBtn.onclick = () => openInstallationFolder(skill);

  const openFolderBtnTech = document.getElementById('inspOpenFolderBtnTech');
  if (openFolderBtnTech) openFolderBtnTech.onclick = () => openInstallationFolder(skill);

  // 1. Pane: Understand (درک کارکرد)
  const whatEl = document.getElementById('inspWhatItDoes');
  if (whatEl) whatEl.innerText = skillUnderstanding(skill).what || skill.description || (isEn ? 'No description available.' : 'توضیحی در دسترس نیست.');

  const whenEl = document.getElementById('inspWhenToUse');
  if (whenEl) whenEl.innerText = skillUnderstanding(skill).when || (isEn ? 'When you need related specialist tasks.' : 'هنگامی که نیاز به اجرای تسک‌های تخصصی مرتبط دارید.');

  const howEl = document.getElementById('inspHowToUse');
  if (howEl) howEl.innerText = skillUnderstanding(skill).how || (isEn ? 'Activated by naming the skill in the agent chat or using its trigger keywords.' : 'با ذکر نام مهارت در چت ایجنت یا استفاده از کلیدواژه‌های تریگر فعال می‌شود.');

  const locsContainer = document.getElementById('inspInstalledSummary');
  if (locsContainer) {
    const locs = skill.installations || [];
    if (locs.length === 0) {
      locsContainer.innerHTML = `<span style="color: hsl(var(--muted-foreground));">${isEn ? 'Currently not installed on any agent.' : 'در حال حاضر روی هیچ ایجنتی نصب نیست (فقط شناسنامه موجود است).'}</span>`;
    } else {
      locsContainer.innerHTML = locs.map(loc => `
        <div class="insp-loc-row">
          <span class="insp-loc-agent"><strong>${escapeHtml(loc.agent_name || loc.agent)}</strong><span class="insp-loc-scope">${escapeHtml(scopeLabel(loc.scope === 'global' ? 'Global' : loc.scope === 'project' ? 'Project' : loc.scope, isEn))}</span></span>
          <code class="insp-loc-path" dir="ltr">${escapeHtml(String(loc.path || '').replace(/^\/Users\/[^/]+/, '~'))}</code>
        </div>
      `).join('');
    }
  }

  // 2. Pane: Use (اجرا و پرامپت آماده)
  setupPromptTierSwitching(skill);

  const copyPromptBtn = document.getElementById('copyInspPromptBtn');
  if (copyPromptBtn) {
    copyPromptBtn.onclick = () => {
      const text = document.getElementById('inspPromptText')?.innerText || '';
      if (!text) return;
      copyTextToClipboard(text);
      showToast(state.lang === 'en' ? 'Prompt copied! Paste it in your agent chat.' : 'پرامپت کپی شد! در چت ایجنت Paste کنید.');
    };
  }

  const customBtn = document.getElementById('inspBuildCustomPromptBtn');
  const customInput = document.getElementById('inspCustomTaskInput');
  if (customBtn && customInput) {
    customBtn.onclick = () => {
      const task = customInput.value.trim();
      if (!task) {
        showToast('لطفاً هدف یا تسک مدنظر خود را بنویسید.');
        return;
      }
      const trig = (skill.triggers || []).slice(0, 3).join(', ');
      const crafted = `You are an expert AI agent. Use the "${skill.name}" skill (${skill.category}) to accomplish the following task:\n\nTask: ${task}\n\nTriggers & Context: ${trig || skill.name}\n\nDeliver production-quality output with zero slop and strict adherence to the skill instructions.`;
      const promptTextEl = document.getElementById('inspPromptText');
      if (promptTextEl) promptTextEl.innerText = crafted;
      showToast(state.lang === 'en' ? 'Custom prompt generated successfully.' : 'پرامپت اختصاصی با موفقیت تولید شد.');
    };
  }

  // 3. Pane: Remember (یادداشت و تگ)
  const noteInput = document.getElementById('inspPersonalNoteInput');
  const saveNoteBtn = document.getElementById('inspSaveNoteBtn');
  const noteStatus = document.getElementById('inspNoteSaveStatus');

  if (noteInput) {
    noteInput.value = skill.personal_note || '';
  }

  if (saveNoteBtn && noteInput) {
    saveNoteBtn.onclick = async () => {
      const noteText = noteInput.value.trim();
      try {
        saveNoteBtn.disabled = true;
        if (noteStatus) noteStatus.innerText = 'در حال ذخیره...';
        const data = window.SkillyarPlatform
          ? await window.SkillyarPlatform.saveNote(skill.id, noteText)
          : await fetch('/api/personal/note', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ skill_id: skill.id, note: noteText })
            }).then(r => r.json());
        if (data.status === 'ok') {
          skill.personal_note = noteText;
          if (noteStatus) noteStatus.innerText = state.lang === 'en' ? 'Saved' : 'ذخیره شد';
          showToast(state.lang === 'en' ? 'Personal note saved.' : 'یادداشت شخصی ذخیره شد.');
          filterAndRenderSkillsTable();
        } else {
          if (noteStatus) noteStatus.innerText = 'خطا در ذخیره';
        }
      } catch (e) {
        if (noteStatus) noteStatus.innerText = 'خطا در ارتباط';
      } finally {
        saveNoteBtn.disabled = false;
      }
    };
  }

  renderInspectorTags(skill);

  const addTagBtn = document.getElementById('inspAddTagBtn');
  const addTagInput = document.getElementById('inspAddTagInput');
  if (addTagBtn && addTagInput) {
    addTagBtn.onclick = () => {
      const val = addTagInput.value.trim();
      if (!val) return;
      addSkillUserTag(skill.id, val);
      addTagInput.value = '';
    };
  }

  document.querySelectorAll('.quick-tag-pill').forEach(pill => {
    pill.onclick = () => {
      if (!state.selectedSkill) return;
      const tag = pill.getAttribute('data-tag');
      if (tag) addSkillUserTag(state.selectedSkill.id, tag);
    };
  });

  // 4. Pane: Tech (فنی و ایجنت‌ها)
  const agentMatrix = document.getElementById('inspAgentMatrix');
  if (agentMatrix) {
    agentMatrix.innerHTML = Object.entries(SUPPORTED_AGENTS_FRONTEND).map(([agentId, cfg]) => {
      const inst = (skill.installations || []).find(i => i.agent === agentId);
      const isInstalled = !!inst;

      return `
        <div class="agent-matrix-row">
          <div class="agent-info-col">
            <span class="agent-matrix-glyph"><img src="${cfg.icon}" width="20" height="20" style="object-fit: contain; vertical-align: middle;" alt=""></span>
            <div>
              <span class="agent-name-txt">${cfg.name}</span>
              <span class="scope-tag">${isInstalled ? `(${isEn && inst.scope === 'سراسری' ? 'Global' : (isEn && inst.scope === 'پروژه' ? 'Project' : inst.scope)})` : (isEn ? '(Not installed)' : '(نصب‌نشده)')}</span>
            </div>
          </div>
          <div>
            ${isInstalled 
              ? `<button class="agent-matrix-btn remove" onclick="openRemoveConfirmDialog('${skill.id}', ['${agentId}'], '${cfg.name}')">${isEn ? 'Remove' : 'حذف'}</button>` 
              : `<button class="agent-matrix-btn install" onclick="openInstallDialogDirect('${skill.id}', '${agentId}')">${isEn ? 'Install' : 'نصب'}</button>`
            }
          </div>
        </div>
      `;
    }).join('');
  }

  const trigsStream = document.getElementById('inspTriggersStream');
  if (trigsStream) {
    const triggers = skill.triggers || [];
    if (triggers.length === 0) {
      trigsStream.innerHTML = `<span style="font-size: 0.78rem; color: hsl(var(--muted-foreground));">${isEn ? `No direct triggers listed (invoked with '${skill.name}').` : `تریگر مستقیمی قید نشده است (با نام '${skill.name}' فراخوانی می‌شود).`}</span>`;
    } else {
      trigsStream.innerHTML = triggers.map(t => `
        <span class="trigger-chip" onclick="copyTextToClipboard('${t}'); showToast(state.lang === 'en' ? 'Trigger copied!' : 'تریگر کپی شد!')">${t}</span>
      `).join('');
    }
  }

  const secBadge = document.getElementById('inspSecBadge');
  const secFlags = document.getElementById('inspSecFlags');
  const sec = skill.security_audit || {};

  if (secBadge) {
    const level = sec.risk_level || 'low';
    secBadge.className = `status-badge-chip ${level === 'high' ? 'issue' : (level === 'medium' ? 'update_available' : 'installed')}`;
    secBadge.innerText = level === 'high' 
      ? (state.lang === 'en' ? 'High Risk' : 'ریسک بالا') 
      : (level === 'medium' 
        ? (state.lang === 'en' ? 'Medium Risk' : 'ریسک متوسط') 
        : (state.lang === 'en' ? 'Risk Level: Safe / Clean' : 'سطح ریسک: پاک / پایین'));
  }

  if (secFlags) {
    const flags = sec.flags || [];
    if (flags.length === 0) {
      secFlags.innerHTML = `<span style="font-size: 0.78rem; color: hsl(var(--muted-foreground));">${isEn ? 'No malicious patterns or dangerous scripts found.' : 'هیچ الگوی مخرب یا اسکریپت خطرناکی یافت نشد.'}</span>`;
    } else {
      secFlags.innerHTML = flags.map(f => `
        <div style="font-size: 0.78rem; color: hsl(var(--amber)); display: flex; gap: 6px;">
          <span>•</span><span>${f}</span>
        </div>
      `).join('');
    }
  }

  const filesCountEl = document.getElementById('inspFilesCount');
  const filesListEl = document.getElementById('inspFilesList');
  const aux = skill.aux_files || [];

  if (filesCountEl) filesCountEl.innerText = isEn ? `${aux.length + 1} file${aux.length === 0 ? '' : 's'}` : `${aux.length + 1} فایل`;
  if (filesListEl) {
    const fileSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('file-text', { size: 13 }) : '';
    const folderSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('folder', { size: 13 }) : '';
    filesListEl.innerHTML = `
      <div class="file-tree-item" style="font-weight: 700; color: hsl(var(--primary)); display: flex; align-items: center; gap: 6px;">
        ${fileSvg} <span>SKILL.md (${isEn ? 'Main manifest' : 'مانیفست اصلی'})</span>
      </div>
      ${aux.map(f => `
        <div class="file-tree-item" style="display: flex; align-items: center; gap: 6px;">
          ${folderSvg} <span>${f.relative_path || f.name} (${Math.round(f.size/1024)} KB)</span>
        </div>
      `).join('')}
    `;
  }

  // Inspector Footer Buttons
  const fullDetailsBtn = document.getElementById('inspFullDetailsBtn');
  if (fullDetailsBtn) fullDetailsBtn.onclick = () => openSkillFullDetails(skill);

  const repairBtn = document.getElementById('inspRepairBtn');
  const hasIssues = skill.status === 'issue' || (state.overview?.action_required || []).some(iss => iss.affected_skill === skill.name || iss.affected_skill === skill.id);
  if (repairBtn) {
    if (hasIssues) {
      repairBtn.style.display = 'inline-flex';
      repairBtn.innerHTML = `<span><i data-lucide="wrench" style="width:14px;height:14px;vertical-align:-2px"></i> ${isEn ? 'Repair & Sync' : 'رفع ایراد و همگام‌سازی'}</span>`;
      window.SkillyarIcons?.refresh?.();
      repairBtn.onclick = () => repairSkill(skill.id, 'auto_fix', repairBtn);
    } else {
      repairBtn.style.display = 'none';
    }
  }

  const installWizardBtn = document.getElementById('inspInstallWizardBtn');
  if (installWizardBtn) installWizardBtn.onclick = () => openInstallDialog(skill);
}

// Supported Frontend Agent Reference Map
const SUPPORTED_AGENTS_FRONTEND = {
  'antigravity': { name: 'Google Antigravity', icon: '/icons/antigravity.svg', iconName: 'bot' },
  'claude-code': { name: 'Claude Code', icon: '/icons/claude.svg', iconName: 'terminal' },
  'cursor': { name: 'Cursor AI', icon: '/icons/cursor.svg', iconName: 'code-2' },
  'codex': { name: 'OpenAI Codex', icon: '/icons/codex.svg', iconName: 'sparkles' },
  'gemini-cli': { name: 'Gemini CLI & Global', icon: '/icons/gemini.svg', iconName: 'zap' },
  'opencode': { name: 'OpenCode', icon: '/icons/opencode.png', iconName: 'code' },
  'hermes': { name: 'Hermes Agent', icon: '/icons/hermes.png', iconName: 'cpu' }
};

/* ---------------- 6. View 3: Agents Screen ---------------- */

function renderAgentsView() {
  const rail = document.getElementById('agentsSelectorRail');
  if (!rail) return;
  const isEn = state.lang === 'en';

  rail.innerHTML = state.agents.map(ag => `
    <div class="agent-rail-item ${ag.id === state.selectedAgentId ? 'active' : ''}" data-agent-id="${ag.id}" onclick="selectAgentWorkbench('${ag.id}')">
      <img src="${ag.icon}" style="width: 28px; height: 28px; object-fit: contain;" alt="">
      <div style="display: flex; flex-direction: column; flex: 1;">
        <span style="font-weight: 700; font-size: 0.92rem; color: hsl(var(--foreground));">${ag.name}</span>
        <span style="font-size: 0.74rem; color: hsl(var(--muted-foreground));">${ag.installed_skills_count} ${isEn ? 'active skills' : 'مهارت فعال'}</span>
      </div>
      <span class="status-indicator-dot" style="background-color: ${ag.detected ? 'hsl(var(--emerald))' : 'hsl(var(--destructive))'};"></span>
    </div>
  `).join('');

  renderActiveAgentWorkbench();
}

function selectAgentWorkbench(agentId) {
  state.selectedAgentId = agentId;
  renderAgentsView();
}

function openAgentDetail(agentId) {
  state.selectedAgentId = agentId;
  switchView('viewAgents');
}

function renderActiveAgentWorkbench() {
  const currentAgent = state.agents.find(a => a.id === state.selectedAgentId) || state.agents[0];
  if (!currentAgent) return;
  const isEn = state.lang === 'en';

  const iconEl = document.getElementById('agentSheetIcon');
  if (iconEl) iconEl.src = currentAgent.icon;

  const titleEl = document.getElementById('agentSheetTitle');
  if (titleEl) titleEl.innerText = currentAgent.name;

  const descEl = document.getElementById('agentSheetDesc');
  if (descEl) descEl.innerText = currentAgent.description;

  const badgeEl = document.getElementById('agentSheetStatusBadge');
  if (badgeEl) {
    badgeEl.innerText = currentAgent.detected ? (isEn ? 'Active & Detected on macOS' : 'فعال و شناسایی‌شده روی مک') : (isEn ? 'Inactive / Path Not Found' : 'غیرفعال / مسیر یافت نشد');
    badgeEl.className = `status-badge-chip ${currentAgent.detected ? 'installed' : 'issue'}`;
  }

  // Setup Sub-tabs
  setupAgentSubtabs(currentAgent);
}

function setupAgentSubtabs(agent) {
  const isEn = state.lang === 'en';
  const btnGlobal = document.getElementById('tabAgentGlobal');
  const btnProj = document.getElementById('tabAgentProject');
  const btnPaths = document.getElementById('tabAgentPaths');

  const paneGlobal = document.getElementById('paneAgentGlobal');
  const paneProj = document.getElementById('paneAgentProject');
  const panePaths = document.getElementById('paneAgentPaths');

  if (btnGlobal && btnProj && btnPaths) {
    btnGlobal.onclick = () => {
      btnGlobal.classList.add('active'); btnProj.classList.remove('active'); btnPaths.classList.remove('active');
      paneGlobal.classList.add('active'); paneProj.classList.remove('active'); panePaths.classList.remove('active');
      paneGlobal.style.display = 'flex'; paneProj.style.display = 'none'; panePaths.style.display = 'none';
    };
    btnProj.onclick = () => {
      btnProj.classList.add('active'); btnGlobal.classList.remove('active'); btnPaths.classList.remove('active');
      paneProj.classList.add('active'); paneGlobal.classList.remove('active'); panePaths.classList.remove('active');
      paneProj.style.display = 'flex'; paneGlobal.style.display = 'none'; panePaths.style.display = 'none';
    };
    btnPaths.onclick = () => {
      btnPaths.classList.add('active'); btnGlobal.classList.remove('active'); btnProj.classList.remove('active');
      panePaths.classList.add('active'); paneGlobal.classList.remove('active'); paneProj.classList.remove('active');
      panePaths.style.display = 'flex'; paneGlobal.style.display = 'none'; paneProj.style.display = 'none';
    };
  }

  // Populate Global Skills for this agent
  const globalSkillsStats = document.getElementById('agentGlobalSkillsStats');
  const globalSkillsList = document.getElementById('agentGlobalSkillsList');
  const agentSkills = agent.skills || [];

  if (globalSkillsStats) {
    globalSkillsStats.innerText = isEn ? `${agentSkills.length} skills installed in ${agent.name} global path.` : `${agentSkills.length} مهارت در مسیر سراسری ${agent.name} نصب است.`;
  }

  if (globalSkillsList) {
    globalSkillsList.innerHTML = agentSkills.map(s => {
      const full = state.skills.find(x => x.id === s.id) || s;
      const color = full.category_meta?.color || '#64748b';
      return `
      <div class="agent-skill-card agent-skill-row" onclick="openSkillInspectorById('${s.id}')" tabindex="0" role="button" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openSkillInspectorById('${s.id}')}">
        <span class="cat-tile" style="--cat:${escapeHtml(color)}">${skillIconSvg(full.name ? full : s, 19)}</span>
        <div class="agent-skill-text">
          <span class="issue-name">${escapeHtml(s.name)}</span>
          <span class="agent-skill-desc">${escapeHtml(getLocalizedSkillDescription(s.description, full))}</span>
        </div>
        <span class="agent-skill-go" aria-hidden="true">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('panel-right-open', { size: 16 }) : ''}</span>
      </div>`;
    }).join('');
  }

  // Populate Paths info
  const pathsGrid = document.getElementById('agentPathsGrid');
  if (pathsGrid) {
    const isEn = state.lang === 'en';
    pathsGrid.innerHTML = `
      <div class="agent-path-workbench-panel">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <strong>${isEn ? 'Global Directory Path:' : 'مسیر دایرکتوری سراسری:'}</strong>
          <span class="status-badge-chip ${agent.is_writable ? 'installed' : 'issue'}">${agent.is_writable ? (isEn ? 'Writable' : 'قابل نوشتن') : (isEn ? 'Read-only' : 'فقط خواندنی')}</span>
        </div>
        <code style="font-family: var(--font-mono); font-size: 0.84rem; direction: ltr; display: block; background: hsl(var(--muted)); padding: 8px 12px; border-radius: 4px;">${agent.global_path}</code>
        <div style="margin-top: 10px; font-size: 0.8rem; color: hsl(var(--muted-foreground));">
          ${isEn ? 'Supported Scopes:' : 'محدوده‌های پشتیبانی‌شده:'} ${agent.supported_scopes.join(', ')} • ${isEn ? 'Manifest Filename:' : 'نام فایل مانیفست:'} ${agent.default_filename}
        </div>
      </div>
    `;
  }
}

/* ---------------- 7. View 4: Discover View ---------------- */

/* ---------------- 7. View 4: Discover View ---------------- */

let discoverListenersAttached = false;
function setupDiscoverListeners() {
  if (discoverListenersAttached) return;
  discoverListenersAttached = true;

  // Category Pills Filter
  const pillsContainer = document.getElementById('discoverCategoryPills');
  if (pillsContainer) {
    pillsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill-btn');
      if (!btn) return;
      pillsContainer.querySelectorAll('.cat-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.discoverFilter = state.discoverFilter || {};
      state.discoverFilter.category = btn.getAttribute('data-cat') || 'all';
      filterAndRenderDiscoverCards();
    });
  }

  // Search Input Filter
  const searchInput = document.getElementById('discoverSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.discoverFilter = state.discoverFilter || {};
      state.discoverFilter.search = e.target.value.trim().toLowerCase();
      filterAndRenderDiscoverCards();
    });
  }

  // Git Import Trigger
  const gitBtn = document.getElementById('btnImportFromGit');
  if (gitBtn) {
    gitBtn.onclick = openGitImportModal;
  }
}

async function renderDiscoverView() {
  setupDiscoverListeners();
  const container = document.getElementById('discoverCardsGrid');
  if (!container) return;

  // Always refresh discover catalog to sync live installation states
  try {
    const res = await fetch('/api/discover');
    if (res.ok) {
      const data = await res.json();
      state.discoverCatalog = data.catalog || [];
    }
  } catch (e) {
    console.warn('Failed to fetch /api/discover, checking fallback:', e);
  }

  // Fallback to static catalog if catalog is empty
  if (state.discoverCatalog.length === 0 && window.SKILLYAR_CATALOG && window.SKILLYAR_CATALOG.skills) {
    state.discoverCatalog = window.SKILLYAR_CATALOG.skills.map(s => ({
      ...s,
      is_recommended: ['antislop', 'ui-ux-pro-max', 'frontend-ui-engineering', 'stageshow', 'motion-design'].includes(s.name)
    }));
  }

  // Sync is_installed against currently detected local skills on user's machine
  const installedSet = new Set((state.skills || []).map(s => s.name.toLowerCase()));
  state.discoverCatalog.forEach(item => {
    item.is_installed = installedSet.has(item.name.toLowerCase());
  });

  filterAndRenderDiscoverCards();
}

function filterAndRenderDiscoverCards() {
  const container = document.getElementById('discoverCardsGrid');
  if (!container) return;
  const isEn = state.lang === 'en';

  const filter = state.discoverFilter || { category: 'all', search: '' };
  const cat = filter.category || 'all';
  const q = filter.search || '';

  let list = state.discoverCatalog;

  // 1. Category Filter
  if (cat === 'recommended') {
    list = list.filter(item => item.is_recommended);
  } else if (cat !== 'all') {
    list = list.filter(item => (item.category || '').toLowerCase() === cat.toLowerCase());
  }

  // 2. Search Query Filter
  if (q) {
    list = list.filter(item => {
      const name = (item.name || '').toLowerCase();
      const title = (item.title || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      const tags = (item.tags || []).join(' ').toLowerCase();
      const triggers = (item.triggers || []).join(' ').toLowerCase();
      return name.includes(q) || title.includes(q) || desc.includes(q) || tags.includes(q) || triggers.includes(q);
    });
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center;">
        <span style="font-size: 2.2rem; display: block; margin-bottom: 12px;">🔍</span>
        <h3 style="font-size: 1.1rem; color: var(--text-main); margin-bottom: 6px;">
          ${isEn ? 'No skills matched your search' : 'هیچ مهارتی با این مشخصات یافت نشد'}
        </h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px;">
          ${isEn 
            ? 'Try broadening your search keywords or clear the category filter to explore all available skills.' 
            : 'کلمه جستجو را کوتاه‌تر کنید، دسته‌بندی را روی «همه مهارت‌ها» قرار دهید یا از دکمه ایمپورت گیت‌هاب استفاده نمایید.'}
        </p>
        <button class="btn btn-secondary btn-sm" onclick="clearDiscoverFilters()">
          ${isEn ? 'Show All Skills' : 'نمایش همه مهارت‌های کاتالوگ'}
        </button>
      </div>
    `;
    return;
  }

  const discoverEnDesc = EN_DESC_BY_NAME;

  container.innerHTML = list.map((item, idx) => {
    let catBadge = item.category_meta?.badge || item.category;
    let desc = item.description || '';
    if (isEn) {
      if (item.category === 'design') catBadge = 'Design & UI';
      else if (item.category === 'engineering') catBadge = 'Engineering';
      else if (item.category === 'security') catBadge = 'Security';
      else if (item.category === 'motion') catBadge = 'Motion & 3D';
      else if (item.category === 'system') catBadge = 'System';

      if (item.description_en || discoverEnDesc[item.name] || discoverEnDesc[item.id]) {
        desc = item.description_en || discoverEnDesc[item.name] || discoverEnDesc[item.id];
      }
    }

    const isFeatured = (idx === 0 && cat === 'all' && !q);
    const recoBadge = item.is_recommended ? `
      <span class="featured-pill" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3);">
        ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('sparkles', { size: 11 }) : '✦'}
        <span>${isEn ? 'Recommended' : 'پیشنهاد ویژه'}</span>
      </span>
    ` : '';

    if (isFeatured) {
      return `
        <div class="discover-card featured-card" data-skill-id="${item.id}">
          <div class="featured-hero-meta">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <div style="display: flex; gap: 6px; align-items: center;">
                <span class="featured-pill">
                  ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('sparkles', { size: 12 }) : '✦'}
                  <span>${isEn ? 'Featured Spotlight' : 'مهارت برگزیده کاتالوگ'}</span>
                </span>
                ${recoBadge}
              </div>
              <span class="discover-stars" style="font-size: 0.82rem;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('star', { filled: true, size: 14, className: 'mr-1' }) : '★'} ${item.stars || '2.8k'}</span>
            </div>
            
            <div class="discover-title-wrap" style="margin-top: 4px;">
              <span class="discover-name" style="font-size: 1.18rem;">${escapeHtml(item.title || item.name)}</span>
              <span class="discover-author" style="font-size: 0.8rem;">${isEn ? 'Curated by: ' : 'توسعه‌دهنده منتخب: '}${escapeHtml(item.author || 'Community')}</span>
            </div>

            <p class="discover-desc reading-measure" style="font-size: 0.88rem; line-height: 1.7; margin: 6px 0;">${escapeHtml(desc)}</p>

            <div style="display: flex; align-items: center; gap: 8px; margin-top: auto;">
              <span class="scope-badge" style="display: inline-flex; align-items: center; gap: 5px; font-weight: 600;">
                ${window.SkillyarIcons ? window.SkillyarIcons.renderCategoryIcon(item.category, { size: 13 }) : ''}
                <span>${escapeHtml(catBadge)}</span>
              </span>
              <span class="status-badge-chip verified" style="background: hsl(var(--emerald) / 0.12); color: hsl(var(--emerald)); border: 1px solid hsl(var(--emerald) / 0.25);">
                ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('check-circle-2', { size: 12 }) : '✓'}
                <span>${isEn ? 'Community Tested' : 'تست‌شده و بدون باگ'}</span>
              </span>
            </div>
          </div>

          <div class="featured-hero-actions">
            <div>
              <span style="font-size: 0.76rem; color: hsl(var(--muted-foreground)); font-weight: 600; display: block; margin-bottom: 6px;">${isEn ? 'Compatible AI Environments:' : 'سازگار با محیط‌های هوش مصنوعی:'}</span>
              <div class="agent-pills-row">
                ${agentLogoStack(item.supported_agents || ['antigravity', 'claude-code', 'cursor', 'codex'])}
              </div>
            </div>

            <div style="display: flex; gap: 8px; align-items: center; justify-content: flex-end; margin-top: 14px;">
              ${item.is_installed 
                ? `<span class="status-badge-chip installed" style="background: rgba(16, 185, 129, 0.15); color: #10b981; padding: 6px 12px; border-radius: 6px; font-weight: 600; font-size: 0.82rem;">${isEn ? '✓ Installed on your system' : '✓ روی سیستم شما نصب است'}</span>`
                : `<button class="btn btn-primary" onclick="openInstallDialogDiscover('${item.id}', '${item.name}')">
                    ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('download', { size: 14 }) : ''}
                    <span>${isEn ? 'Install to My Agents' : 'نصب مستقیم روی ایجنت‌ها'}</span>
                   </button>`
              }
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="discover-card" data-skill-id="${item.id}" style="${item.is_recommended ? 'border-color: rgba(245, 158, 11, 0.35);' : ''}">
        <div class="discover-card-head">
          <div class="discover-title-wrap">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
              <span class="discover-name">${escapeHtml(item.title || item.name)}</span>
              ${recoBadge}
            </div>
            <span class="discover-author">${isEn ? 'By: ' : 'توسعه‌دهنده: '}${escapeHtml(item.author || 'Community')}</span>
          </div>
          <span class="discover-stars">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('star', { filled: true, size: 13, className: 'mr-1' }) : '★'} ${item.stars || '1.8k'}</span>
        </div>

        <p class="discover-desc">${escapeHtml(desc)}</p>

        <div class="agent-pills-row">
          ${agentLogoStack(item.supported_agents || ['antigravity', 'claude-code', 'cursor'])}
        </div>

        <div class="discover-footer">
          <span class="scope-badge" style="display: inline-flex; align-items: center; gap: 4px;">
            ${window.SkillyarIcons ? window.SkillyarIcons.renderCategoryIcon(item.category, { size: 12 }) : ''}
            <span>${escapeHtml(catBadge)}</span>
          </span>
          ${item.is_installed 
            ? `<span class="status-badge-chip installed" style="color: #10b981; font-weight: 600; font-size: 0.76rem;">${isEn ? '✓ Installed' : '✓ نصب‌شده'}</span>`
            : `<button class="btn btn-primary btn-xs" onclick="openInstallDialogDiscover('${item.id}', '${item.name}')">${isEn ? 'Install' : 'نصب روی سیستم'}</button>`
          }
        </div>
      </div>
    `;
  }).join('');

  if (window.SkillyarIcons) {
    window.SkillyarIcons.refresh(container);
  }
}

function clearDiscoverFilters() {
  state.discoverFilter = { category: 'all', search: '' };
  const pills = document.querySelectorAll('#discoverCategoryPills .cat-pill-btn');
  pills.forEach(p => {
    if (p.getAttribute('data-cat') === 'all') p.classList.add('active');
    else p.classList.remove('active');
  });
  const input = document.getElementById('discoverSearchInput');
  if (input) input.value = '';
  filterAndRenderDiscoverCards();
}

function openInstallDialogDiscover(itemId, itemName) {
  const item = (state.discoverCatalog || []).find(c => c.id === itemId || c.name === itemName) || {
    id: itemId,
    name: itemName,
    description: `نصب از کاتالوگ عمومی اسکیلیار (${itemName})`
  };
  openInstallDialog(item);
}

/* ---------------- Git Import Handlers ---------------- */

function renderGitImportAgents(candidateName = '') {
  const grid = document.getElementById('gitImportAgentsGrid');
  if (!grid) return;
  const isEn = state.lang === 'en';

  grid.innerHTML = Object.entries(SUPPORTED_AGENTS_FRONTEND).map(([agentId, cfg]) => {
    const isAlready = candidateName ? (state.skills || []).some(s => 
      s.name.toLowerCase() === candidateName.toLowerCase() && 
      (s.installations || []).some(i => i.agent === agentId)
    ) : false;

    return `
      <label class="agent-checkbox-label">
        <span class="agent-check-icon"><img src="${cfg.icon}" width="22" height="22" style="object-fit: contain; vertical-align: middle;" alt=""></span>
        <div style="display: flex; flex-direction: column; flex: 1; min-width: 0;">
          <span style="font-weight: 600; font-size: 0.86rem; color: hsl(var(--foreground));">${cfg.name}</span>
          <span style="font-size: 0.72rem; color: ${isAlready ? 'hsl(var(--amber))' : 'hsl(var(--muted-foreground))'};">
            ${isAlready ? (isEn ? '● Overwrite existing' : '● بازنویسی نسخه موجود') : (isEn ? '○ Fresh installation' : '○ نصب تازه')}
          </span>
        </div>
        <input type="checkbox" name="gitDestAgent" value="${agentId}" checked style="margin: 0; width: 16px; height: 16px; accent-color: hsl(var(--primary)); cursor: pointer;">
      </label>
    `;
  }).join('');
}

function updateGitTargetDirPreview() {
  const customName = document.getElementById('gitImportCustomName')?.value.trim();
  const targetDirEl = document.getElementById('gitPreviewTargetDir');
  if (targetDirEl) targetDirEl.innerText = customName || 'skill-name';
  renderGitImportAgents(customName);
}

function fillGitSample(url) {
  const input = document.getElementById('gitImportUrlInput');
  if (input) {
    input.value = url;
    input.focus();
    inspectGitImportUrl();
  }
}

function toggleAllGitAgents(checked) {
  const cbs = document.querySelectorAll('input[name="gitDestAgent"]');
  cbs.forEach(cb => { cb.checked = checked; });
}

function openGitImportModal() {
  openNewSkillModal('git');
}

function closeGitImportModal() {
  closeNewSkillModal();
}

async function inspectGitImportUrl() {
  const url = document.getElementById('gitImportUrlInput')?.value.trim();
  if (!url) {
    showToast(state.lang === 'en' ? 'Please enter a GitHub repository URL!' : 'لطفاً آدرس مخزن یا URL گیت‌هاب را وارد کنید!');
    return;
  }

  const btn = document.getElementById('btnInspectGitRepo');
  if (btn) {
    btn.disabled = true;
    btn.innerText = state.lang === 'en' ? 'Checking...' : 'در حال بررسی...';
  }

  try {
    const res = await fetch('/api/import/git', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, preview: true })
    });
    const data = await res.json();
    if (data.status === 'ok' && data.preview) {
      const p = data.preview;
      const previewArea = document.getElementById('gitImportPreviewArea');
      const repoSlugEl = document.getElementById('gitPreviewRepoSlug');
      const branchEl = document.getElementById('gitPreviewBranch');
      const subpathBadge = document.getElementById('gitPreviewSubpathBadge');
      const subpathEl = document.getElementById('gitPreviewSubpath');
      const targetDirEl = document.getElementById('gitPreviewTargetDir');
      const customNameInput = document.getElementById('gitImportCustomName');

      if (previewArea) previewArea.style.display = 'flex';
      if (repoSlugEl) {
        const cleanSlug = (p.clone_url || '').replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
        repoSlugEl.innerText = cleanSlug || 'repository';
      }
      if (branchEl) branchEl.innerText = p.branch || 'main';
      if (subpathBadge && subpathEl) {
        if (p.subpath) {
          subpathEl.innerText = '/' + p.subpath;
          subpathBadge.style.display = 'inline-flex';
        } else {
          subpathBadge.style.display = 'none';
        }
      }
      if (customNameInput && !customNameInput.value) {
        customNameInput.value = p.name || '';
      }
      if (targetDirEl) {
        targetDirEl.innerText = customNameInput?.value?.trim() || p.name || 'skill';
      }
      
      renderGitImportAgents(customNameInput?.value?.trim() || p.name);
      if (window.lucide) window.lucide.createIcons();
      showToast(state.lang === 'en' ? 'Repository verified successfully.' : 'مخزن با موفقیت بررسی و تایید شد.');
    } else {
      showToast(data.message || (state.lang === 'en' ? 'Could not parse repository URL.' : 'بررسی مخزن با خطا مواجه شد.'));
    }
  } catch (err) {
    showToast(state.lang === 'en' ? 'Connection error.' : 'خطا در برقراری ارتباط.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="search"></i><span>${state.lang === 'en' ? 'Inspect' : 'بررسی و تایید'}</span>`;
      if (window.lucide) window.lucide.createIcons();
      if (window.SkillyarIcons) window.SkillyarIcons.refresh(btn);
    }
  }
}

async function confirmGitImport() {
  const url = document.getElementById('gitImportUrlInput')?.value.trim();
  const customName = document.getElementById('gitImportCustomName')?.value.trim();
  const checkedAgents = Array.from(document.querySelectorAll('input[name="gitDestAgent"]:checked')).map(cb => cb.value);

  if (!url) {
    showToast(state.lang === 'en' ? 'Please enter a GitHub repository URL!' : 'لطفاً آدرس مخزن گیت‌هاب را وارد کنید!');
    return;
  }

  if (checkedAgents.length === 0) {
    showToast(state.lang === 'en' ? 'Please select at least one destination agent!' : 'لطفاً حداقل یک ایجنت مقصد انتخاب کنید!');
    return;
  }

  const btn = document.getElementById('btnConfirmGitImport');
  if (btn) {
    btn.disabled = true;
    btn.innerText = state.lang === 'en' ? 'Cloning & installing from GitHub...' : 'در حال دانلود از گیت‌هاب و نصب روی ایجنت‌ها...';
  }

  try {
    const res = await fetch('/api/import/git', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url,
        custom_name: customName || undefined,
        destination_agents: checkedAgents
      })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      const skillName = data.skill_id || data.name || customName || 'جدید';
      showToast(state.lang === 'en' 
        ? `Skill '${skillName}' successfully imported from GitHub and installed!` 
        : `مهارت '${skillName}' با موفقیت از گیت‌هاب دریافت و روی ایجنت‌های شما نصب شد!`);
      closeGitImportModal();
      await refreshAllData();
      switchView('viewMySkills');
      openSkillInspectorById(skillName);
    } else {
      showToast(data.message || (state.lang === 'en' ? 'Import failed.' : 'خطا در ایمپورت مهارت از گیت‌هاب.'));
    }
  } catch (err) {
    showToast(state.lang === 'en' ? 'Network or Git error.' : 'خطا در عملیات گیت یا شبکه.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="download"></i><span>${state.lang === 'en' ? 'Download & Install' : 'دانلود و نصب روی سیستم'}</span>`;
      if (window.lucide) window.lucide.createIcons();
      if (window.SkillyarIcons) window.SkillyarIcons.refresh(btn);
    }
  }
}

window.openGitImportModal = openGitImportModal;
window.closeGitImportModal = closeGitImportModal;
window.inspectGitImportUrl = inspectGitImportUrl;
window.confirmGitImport = confirmGitImport;
window.fillGitSample = fillGitSample;
window.toggleAllGitAgents = toggleAllGitAgents;
window.updateGitTargetDirPreview = updateGitTargetDirPreview;
window.clearDiscoverFilters = clearDiscoverFilters;

/* ---------------- 8. View 5: Activity Log ---------------- */

function enActivityTitle(title) {
  const rules = [
    [/^نصب مهارت\s+(.+)$/, (m) => `Install skill ${m[1]}`],
    [/^حذف مهارت\s+(.+)$/, (m) => `Remove skill ${m[1]}`],
    [/^تعمیر و همگام‌سازی مهارت\s+(.+)$/, (m) => `Repair and sync skill ${m[1]}`],
    [/^ساخت مهارت جدید\s+(.+)$/, (m) => `Create new skill ${m[1]}`]
  ];
  for (const [re, fn] of rules) { const m = title.match(re); if (m) return fn(m); }
  const exact = {
    'اسکن مجدد دیسک و ایجنت‌ها': 'Disk and agents rescan', 'اسکن کامل سیستم و ایجنت‌ها': 'Full system and agents scan',
    'فعال‌سازی لایسنس معتبر': 'Valid license activation', 'غیرفعال‌سازی لایسنس دستگاه': 'Device license deactivation',
    'نصب مهارت': 'Install Skill', 'حذف مهارت': 'Remove Skill', 'واگرد عملیات': 'Undo'
  };
  return exact[title] || title;
}

function renderActivityView() {
  const tbody = document.getElementById('fullActivityTableBody');
  if (!tbody) return;
  const isEn = state.lang === 'en';

  let lastDay = null;
  tbody.innerHTML = state.activities.map(act => {
    let skillNameVal = act.skill_name || '';
    if (isEn) {
      if (skillNameVal === 'تمام اسکیل‌ها' || skillNameVal === 'تمام مهارت‌ها') skillNameVal = 'All Skills';
    }
    const isPersianSkill = /[\u0600-\u06FF]/.test(skillNameVal);
    const skillNameHtml = isPersianSkill
      ? `<span class="activity-skill-name" style="font-weight: 600;">${escapeHtml(skillNameVal)}</span>`
      : `<code style="font-family: var(--font-mono);">${escapeHtml(skillNameVal)}</code>`;

    let titleTxt = act.title;
    let agentTxt = act.agent_name;
    let scopeTxt = act.scope;
    let detailsTxt = act.details || (isEn ? 'Completed' : 'انجام شد');

    if (isEn) {
      titleTxt = enActivityTitle(titleTxt);

      if (agentTxt === 'تمام ایجنت‌ها') agentTxt = 'All Agents';
      if (scopeTxt === 'سراسری' || scopeTxt === 'Global') scopeTxt = 'Global';
      else if (scopeTxt === 'پروژه' || scopeTxt === 'Project') scopeTxt = 'Project';

      if (detailsTxt === 'انجام شد') detailsTxt = 'Completed';
      else if (detailsTxt === 'لایسنس با موفقیت تأیید و در سیستم ذخیره گردید.') detailsTxt = 'Valid license verified and stored.';
      else if (detailsTxt === 'دستگاه غیرفعال شد و به پلن رایگان بازگشت.') detailsTxt = 'Device deactivated and reverted to Free tier.';
      else {
        detailsTxt = detailsTxt
          .replace(/([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*اسکیل همگام‌سازی شدند\./, '$1 skills synchronized.')
          .replace(/روی\s*([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*ایجنت با موفقیت نصب شد\./, 'Successfully installed on $1 agent(s).')
          .replace(/([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*مهارت در پلتفرم‌های\s*(.+?)\s*شناسایی.*/, (match, p1, p2) => {
            const asciiNum = p1.replace(/[\u06F0-\u06F9]/g, d => String.fromCharCode(d.charCodeAt(0) - 1728));
            const cleanPlatforms = p2.replace(/،/g, ',').replace(/\s*و\s*/g, ' and ');
            return `${asciiNum} skills detected across ${cleanPlatforms}.`;
          })
          .replace(/([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*مورد بازگردانی شد\./, '$1 item(s) restored.')
          .replace(/از\s*([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*مقصد با موفقیت حذف شد\./, 'Removed from $1 destination(s).')
          .replace(/تمام مهارت‌ها/, 'All skills')
          .replace(/تمام اسکیل‌ها/, 'All skills');
      }
    }

    const day = String(act.timestamp || '').slice(0, 10);
    const time = String(act.timestamp || '').slice(11);
    let dayRow = '';
    if (day !== lastDay) {
      lastDay = day;
      dayRow = `<tr class="activity-day-row"><td colspan="5">${activityDayLabel(day, isEn)}</td></tr>`;
    }
    const tone = act.status === 'warning' ? 'warn' : act.status === 'error' ? 'bad' : 'ok';
    const scopeChip = scopeTxt && scopeTxt !== 'Global' && scopeTxt !== 'سراسری'
      ? ` <span class="scope-badge">${escapeHtml(scopeTxt)}</span>` : '';

    return `${dayRow}
    <tr>
      <td><span class="activity-action"><span class="activity-icon tone-${tone}" aria-hidden="true">${activityTypeIcon(act.type)}</span><strong>${escapeHtml(titleTxt)}</strong></span></td>
      <td>${skillNameHtml}</td>
      <td>${escapeHtml(agentTxt || '')}${scopeChip}</td>
      <td class="activity-details">${escapeHtml(detailsTxt)}</td>
      <td class="activity-time">${escapeHtml(time)}</td>
    </tr>
  `;
  }).join('');
}

function activityDayLabel(day, isEn) {
  const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const now = new Date();
  const yest = new Date(now.getTime() - 86400000);
  if (day === fmt(now)) return isEn ? 'Today' : 'امروز';
  if (day === fmt(yest)) return isEn ? 'Yesterday' : 'دیروز';
  return day;
}

function activityTypeIcon(type) {
  const p = {
    install: '<path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/>',
    remove: '<path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14"/>',
    scan: '<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',
    undo: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
    create: '<path d="M12 5v14M5 12h14"/>',
    license: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>',
    repair: '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-3 3-2-2z"/>'
  }[type] || '<circle cx="12" cy="12" r="3"/>';
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

/* ---------------- 9. View 6: Settings ---------------- */

function renderSettingsView() {
  renderSettingsExtraCards();
  window.Features?.renderSettings();
  const matrix = document.getElementById('settingsPathsMatrix');
  if (!matrix) return;

  const isEn = state.lang === 'en';

  matrix.innerHTML = state.agents.map(ag => {
    const isDetected = ag.detected !== false;
    const badgeText = isDetected ? (isEn ? 'Detected' : 'شناسایی‌شده') : (isEn ? 'Missing' : 'موجود نیست');
    const badgeClass = isDetected ? 'installed' : 'issue';
    const copyLabel = isEn ? 'Copy Path' : 'کپی مسیر';
    const scopeLabel = isEn ? 'Global' : 'مسیر سراسری';
    const iconContent = ag.icon ? `<img src="${ag.icon}" style="width: 20px; height: 20px;" alt="">` : (window.SkillyarIcons ? window.SkillyarIcons.getSvg('bot', { size: 20 }) : '');

    return `
      <div class="agent-path-row">
        <div class="agent-path-info">
          <div class="agent-path-header">
            <span class="agent-path-icon">${iconContent}</span>
            <div class="agent-path-names">
              <strong class="agent-path-title">${ag.name}</strong>
              <span class="agent-path-scope">${scopeLabel}</span>
            </div>
            <span class="status-badge-chip ${badgeClass}">${badgeText}</span>
          </div>
          <code class="agent-path-code">${ag.global_path || ag.path || ''}</code>
        </div>
        <div class="agent-path-actions">
          <button type="button" class="btn btn-secondary btn-sm copy-path-btn" data-path="${escapeHtml(ag.global_path || ag.path || '')}" onclick="copyAgentPath(this)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>${copyLabel}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  refreshSupportSettingsUI();
  refreshLicenseSettingsUI();
  refreshBackupSettingsUI();
  refreshQuickAccessSettingsUI();
}

function refreshSupportSettingsUI() {
  const notConfiguredBox = document.getElementById('supportStateNotConfigured');
  const configuredBox = document.getElementById('supportStateConfigured');
  const donateBtn = document.getElementById('btnExternalDonate');
  if (!notConfiguredBox || !configuredBox) return;

  const cfg = state.supportConfig || {};
  if (cfg.enabled && cfg.donation_url) {
    notConfiguredBox.style.display = 'none';
    configuredBox.style.display = 'flex';
    if (donateBtn) {
      donateBtn.onclick = () => window.open(cfg.donation_url, '_blank', 'noopener,noreferrer');
    }
  } else {
    notConfiguredBox.style.display = 'flex';
    configuredBox.style.display = 'none';
  }
}

async function refreshLicenseSettingsUI() {
  const badge = document.getElementById('settingsPlanBadge');
  const statusVal = document.getElementById('licenseStatusVal');
  const actForm = document.getElementById('licenseActivationForm');
  const actDetails = document.getElementById('licenseActiveDetails');
  const ownerEl = document.getElementById('activeLicenseOwner');
  const keySnippetEl = document.getElementById('activeLicenseKeySnippet');
  if (!badge) return;

  const isEn = state.lang === 'en';

  try {
    const res = await fetch('/api/license/status');
    const data = await res.json();
    if (data.status === 'ok') {
      const isAct = data.is_activated;
      const plan = data.plan || {};
      const tier = plan.tier || 'free';
      badge.textContent = plan.displayName || (isAct ? 'PRO' : 'Community Free');
      badge.className = 'status-badge-chip ' + (isAct ? 'installed' : 'neutral');

      if (isAct && data.license) {
        statusVal.textContent = isEn 
          ? `Active (${plan.displayName || 'PRO'}). Zero-network cryptographic validation enabled.`
          : `فعال (${plan.displayName || 'نسخه پرو'}). اعتبارسنجی آفلاین Ed25519 فعال است.`;
        if (actForm) actForm.style.display = 'none';
        if (actDetails) {
          actDetails.style.display = 'flex';
          if (ownerEl) ownerEl.textContent = (isEn ? 'Licensed to: ' : 'دارنده لایسنس: ') + data.license.email;
          if (keySnippetEl) keySnippetEl.textContent = (isEn ? 'Key: ' : 'کلید: ') + data.license.key.substring(0, 24) + '...';
        }
      } else {
        statusVal.textContent = isEn
          ? 'Device is running on Community Free tier (Core management enabled).'
          : 'دستگاه در پلن رایگان (Community Free) قرار دارد (مدیریت پایه‌ای فعال است).';
        if (actForm) actForm.style.display = 'flex';
        if (actDetails) actDetails.style.display = 'none';
      }
    }
  } catch (err) {
    console.warn('License status fetch error:', err);
  }
}

function initLicenseEventListeners() {
  const btnAct = document.getElementById('btnActivateLicense');
  const btnDeact = document.getElementById('btnDeactivateLicense');
  const btnDiag = document.getElementById('btnExportDiagnostics');

  if (btnAct) {
    btnAct.addEventListener('click', async () => {
      const email = document.getElementById('inputLicenseEmail')?.value?.trim();
      const key = document.getElementById('inputLicenseKey')?.value?.trim();
      const isEn = state.lang === 'en';
      if (!email || !key) {
        showToast(isEn ? 'Please enter email and license key' : 'لطفاً ایمیل و کلید لایسنس را وارد کنید');
        return;
      }
      try {
        const res = await fetch('/api/license/activate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, license_key: key })
        });
        const data = await res.json();
        if (res.ok && data.status === 'ok') {
          showToast(data.message || (isEn ? 'License activated successfully!' : 'لایسنس با موفقیت فعال شد!'));
          await refreshLicenseSettingsUI();
        } else {
          showToast(data.message || (isEn ? 'Invalid license key' : 'کلید لایسنس نامعتبر است'));
        }
      } catch (e) {
        showToast(isEn ? 'Activation request failed' : 'ارتباط با سرور برای فعال‌سازی برقرار نشد');
      }
    });
  }

  if (btnDeact) {
    btnDeact.addEventListener('click', async () => {
      const isEn = state.lang === 'en';
      if (!confirm(isEn ? 'Are you sure you want to deactivate this device?' : 'آیا از غیرفعال‌سازی این دستگاه اطمینان دارید؟')) return;
      try {
        const res = await fetch('/api/license/deactivate', { method: 'POST' });
        const data = await res.json();
        if (res.ok) {
          showToast(data.message || (isEn ? 'Device deactivated' : 'دستگاه غیرفعال شد'));
          await refreshLicenseSettingsUI();
        }
      } catch (e) {
        showToast(isEn ? 'Deactivation failed' : 'خطا در غیرفعال‌سازی دستگاه');
      }
    });
  }

  if (btnDiag) {
    btnDiag.addEventListener('click', async () => {
      try {
        const res = await fetch('/api/support/diagnostics');
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `skillyar_diagnostics_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(state.lang === 'en' ? 'Sanitized report downloaded' : 'بسته تشخیصی پالایش‌شده دانلود شد');
      } catch (e) {
        showToast('Error exporting diagnostics');
      }
    });
  }
}

function copyAgentPath(btn) {
  const path = btn.getAttribute('data-path');
  if (!path) return;
  const isEn = state.lang === 'en';
  navigator.clipboard.writeText(path).then(() => {
    const span = btn.querySelector('span');
    const orig = span ? span.innerText : '';
    if (span) span.innerText = isEn ? 'Copied!' : 'کپی شد!';
    btn.classList.add('btn-primary');
    btn.classList.remove('btn-secondary');
    setTimeout(() => {
      if (span) span.innerText = orig;
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-secondary');
    }, 2000);
  }).catch(() => {
    showToast(isEn ? 'Failed to copy path' : 'خطا در کپی کردن مسیر');
  });
}

/* ---------------- 10. Multi-Step Install Dialog ---------------- */

let currentInstallTargetSkill = null;

function openInstallDialogById(skillId) {
  const target = state.skills.find(s => s.id === skillId);
  if (target) openInstallDialog(target);
}

function openInstallDialogDirect(skillId, directAgentId) {
  const target = state.skills.find(s => s.id === skillId);
  if (target) openInstallDialog(target, [directAgentId]);
}

function openInstallDialog(skill, preselectedAgents = null) {
  currentInstallTargetSkill = skill;
  const backdrop = document.getElementById('installModalBackdrop');
  const targetNameEl = document.getElementById('installTargetSkillName');
  if (targetNameEl) targetNameEl.innerText = skill.name;

  // Translate modal elements according to active language
  if (backdrop) {
    const dict = I18N[state.lang] || I18N.fa;
    backdrop.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    backdrop.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });
  }

  // Render Destination Checkboxes
  const grid = document.getElementById('installAgentsGrid');
  const isEn = state.lang === 'en';
  if (grid) {
    grid.innerHTML = Object.entries(SUPPORTED_AGENTS_FRONTEND).map(([agentId, cfg]) => {
      const isAlreadyInstalled = (skill.installations || []).some(i => i.agent === agentId);
      const isChecked = preselectedAgents ? preselectedAgents.includes(agentId) : (!isAlreadyInstalled);

      return `
        <label class="agent-checkbox-label">
          <input type="checkbox" name="destAgent" value="${agentId}" ${isChecked ? 'checked' : ''} onchange="updateInstallPreview()">
          <span class="agent-check-icon"><img src="${cfg.icon}" width="20" height="20" style="object-fit: contain; vertical-align: middle;" alt=""></span>
          <div style="display: flex; flex-direction: column;">
            <span style="font-weight: 600; font-size: 0.88rem;">${cfg.name}</span>
            <span style="font-size: 0.72rem; color: ${isAlreadyInstalled ? 'hsl(var(--amber))' : 'hsl(var(--muted-foreground))'};">
              ${isAlreadyInstalled ? (isEn ? '● Already installed (Overwrite)' : '● در حال حاضر نصب است (بازنویسی)') : (isEn ? '○ Fresh installation' : '○ نصب جدید')}
            </span>
          </div>
        </label>
      `;
    }).join('');
  }

  updateInstallPreview();
  window.Features?.installWarning(skill);
  if (backdrop) backdrop.style.display = 'flex';
}

function installPreviewPath(agentId, scope, skillName) {
  const ag = (state.agents || []).find(a => a.id === agentId);
  const file = ag?.default_filename || 'SKILL.md';
  if (!ag) return `${skillName}/${file}`;
  const tilde = (p) => String(p || '').replace(/^\/Users\/[^/]+/, '~');
  const base = scope === 'project' ? `<${state.lang === 'en' ? 'project' : 'پروژه'}>/${ag.project_relative}` : tilde(ag.global_path);
  return `${base}/${skillName}/${file}`;
}

function updateInstallPreview() {
  const previewBox = document.getElementById('installPreviewPaths');
  const conflictBox = document.getElementById('installConflictWarningBox');
  const conflictMsg = document.getElementById('installConflictMsg');
  const overwriteCb = document.getElementById('installOverwriteCheckbox');
  const isEn = state.lang === 'en';
  if (!previewBox || !currentInstallTargetSkill) return;

  const checkedAgents = Array.from(document.querySelectorAll('input[name="destAgent"]:checked')).map(cb => cb.value);
  const scope = document.querySelector('input[name="installScope"]:checked')?.value || 'global';

  if (checkedAgents.length === 0) {
    previewBox.innerHTML = `<span style="color: hsl(var(--destructive));">${isEn ? 'Select at least one destination agent.' : 'حداقل یک ایجنت مقصد را انتخاب کنید.'}</span>`;
    if (conflictBox) conflictBox.style.display = 'none';
    return;
  }

  // Detect conflicts with existing installations
  const alreadyInstalledAgents = (currentInstallTargetSkill.installations || []).map(i => i.agent);
  const conflicting = checkedAgents.filter(ag => alreadyInstalledAgents.includes(ag));

  if (conflictBox) {
    if (conflicting.length > 0) {
      conflictBox.style.display = 'block';
      if (conflictMsg) {
        conflictMsg.innerText = isEn 
          ? `This skill already exists in agent directories (${conflicting.map(a => SUPPORTED_AGENTS_FRONTEND[a]?.name || a).join(', ')}).`
          : `این مهارت از قبل در دایرکتوری ایجنت‌های (${conflicting.map(a => SUPPORTED_AGENTS_FRONTEND[a]?.name || a).join(', ')}) وجود دارد.`;
      }
    } else {
      conflictBox.style.display = 'none';
      if (overwriteCb) overwriteCb.checked = false;
    }
  }

  previewBox.innerHTML = checkedAgents.map(agId => {
    const cfg = SUPPORTED_AGENTS_FRONTEND[agId];
    const isConflict = alreadyInstalledAgents.includes(agId);
    const iconTag = `<img src="${cfg?.icon || '/icons/antigravity.svg'}" width="16" height="16" style="object-fit: contain; vertical-align: middle;" alt="">`;
    return `
      <div style="display: flex; align-items: center; justify-content: space-between; font-family: var(--font-mono); font-size: 0.78rem; padding: 4px 0;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>${iconTag}</span>
          <strong>${cfg?.name}:</strong>
          <code class="install-preview-path" dir="ltr">${installPreviewPath(agId, scope, currentInstallTargetSkill.name)}</code>
        </div>
        ${isConflict 
          ? `<span class="status-badge-chip update_available" style="font-size: 0.7rem;">${isEn ? 'Conflict / Existing' : 'تداخل / قبلاً نصب‌شده'}</span>` 
          : `<span class="status-badge-chip installed" style="font-size: 0.7rem;">${isEn ? 'New Install' : 'نصب تازه'}</span>`}
      </div>
    `;
  }).join('');
}

async function executeInstallConfirm() {
  if (!currentInstallTargetSkill) return;
  const targetSkill = currentInstallTargetSkill;
  const targetSkillId = targetSkill.id;
  const targetSkillName = targetSkill.name;
  const isEn = state.lang === 'en';

  const checkedAgents = Array.from(document.querySelectorAll('input[name="destAgent"]:checked')).map(cb => cb.value);
  const scope = document.querySelector('input[name="installScope"]:checked')?.value || 'global';
  const overwrite = document.getElementById('installOverwriteCheckbox')?.checked || false;
  const confirmBtn = document.getElementById('confirmInstallBtn');

  if (checkedAgents.length === 0) {
    showToast(isEn ? 'Please select at least one destination agent.' : 'لطفاً حداقل یک ایجنت انتخاب کنید!');
    return;
  }

  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.innerText = isEn ? 'Copying and installing to disk...' : 'در حال کپی و نصب در دیسک...';
  }

  try {
    const res = await fetch('/api/install', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skill_id: targetSkillId,
        destination_agents: checkedAgents,
        scope: scope,
        overwrite: overwrite,
        dry_run: false
      })
    });

    let data;
    try {
      data = await res.json();
    } catch (parseErr) {
      throw new Error(isEn ? `Server returned HTTP ${res.status}` : `پاسخ نامعتبر از سرور (${res.status})`);
    }

    if (!res.ok || data.status !== 'ok') {
      const errMsg = data.error || data.message || (isEn ? `Failed with status ${res.status}` : `خطا با کد ${res.status}`);
      showToast(isEn ? `Installation failed: ${errMsg}` : `خطا در نصب: ${errMsg}`);
      return;
    }

    const resultsRaw = data.results || [];
    const resultsList = Array.isArray(resultsRaw) ? resultsRaw : Object.values(resultsRaw);
    const successes = [];
    const conflicts = [];
    const errors = [];

    for (const resInfo of resultsList) {
      const agent = resInfo.agent_name || resInfo.agent || 'Agent';
      if (resInfo.status === 'success') successes.push(agent);
      else if (resInfo.status === 'already_installed') conflicts.push(agent);
      else errors.push(`${agent}: ${resInfo.error || resInfo.status}`);
    }

    if (conflicts.length > 0 && successes.length === 0) {
      showToast(isEn 
        ? `Skill already installed on [${conflicts.join(', ')}]. Check overwrite option.` 
        : `مهارت از قبل در [${conflicts.join(', ')}] نصب است. تیک بازنویسی را بزنید.`);
      if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.innerText = isEn ? 'Confirm and Install to Disk' : 'تایید و اجرای نصب در دیسک';
      }
      return;
    }

    if (successes.length > 0) {
      showToast(isEn 
        ? `Skill "${targetSkillName}" successfully installed to (${successes.join(', ')})` 
        : `مهارت «${targetSkillName}» با موفقیت روی (${successes.join(', ')}) نصب شد.`,
        data.undo_token ? { actionLabel: isEn ? 'Undo' : 'واگرد', onAction: () => undoOperations([data.undo_token]) } : {});
    }
    if (conflicts.length > 0) {
      setTimeout(() => showToast(isEn 
        ? `Skipped on (${conflicts.join(', ')}) due to existing version` 
        : `روی (${conflicts.join(', ')}) دست‌نخورده ماند (تداخل قبلی)`), 1500);
    }
    if (errors.length > 0) {
      setTimeout(() => showToast(isEn 
        ? `Errors on destinations: ${errors.join(', ')}` 
        : `خطا در مقصدهای: ${errors.join(', ')}`), 2500);
    }

    closeInstallModal();
    state.justAddedId = successes.length ? targetSkillId : null;
    setTimeout(() => { state.justAddedId = null; }, 2000);
    if (successes.length > 0) window.skillyarDesktop?.notify?.('Skillyar', isEn ? `"${targetSkillName}" installed` : `«${targetSkillName}» نصب شد`);
    await refreshAllData();
    if (targetSkillId && state.selectedSkill?.id === targetSkillId) {
      const updated = state.skills.find(s => s.id === targetSkillId);
      if (updated) openSkillInspector(updated);
    }
  } catch (err) {
    console.error('Install operation failed:', err);
    showToast(isEn ? `Installation error: ${err.message || 'Connection failed'}` : `خطا در نصب: ${err.message || 'اشکال در ارتباط با سرور'}`);
  } finally {
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.innerText = isEn ? 'Confirm and Install to Disk' : 'تایید و اجرای نصب در دیسک';
    }
  }
}

function closeInstallModal() {
  const backdrop = document.getElementById('installModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
  currentInstallTargetSkill = null;
}

/* ---------------- 11. Remove Dialog & Confirmation ---------------- */

let currentRemoveTarget = null;

function openRemoveConfirmDialog(skillId, agentsList, agentName) {
  // Removal moves files to the trash and shows an Undo toast, so no confirmation step is needed.
  currentRemoveTarget = { skillId, agentsList, agentName };
  return executeRemoveConfirm();
}

function openRemoveConfirmDialogLegacy(skillId, agentsList, agentName) {
  currentRemoveTarget = { skillId, agentsList, agentName };
  const backdrop = document.getElementById('removeConfirmModalBackdrop');
  const msg = document.getElementById('removeWarningMessage');
  const list = document.getElementById('removePathsList');
  const isEn = state.lang === 'en';

  if (backdrop) {
    const dict = I18N[state.lang] || I18N.fa;
    backdrop.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }

  if (msg) {
    msg.innerText = isEn
      ? `Are you sure you want to remove this skill from the ${agentName} directory?`
      : `آیا از حذف این مهارت از دایرکتوری ${agentName} اطمینان دارید؟`;
  }
  if (list) {
    list.innerHTML = `<code style="font-family: var(--font-mono); font-size: 0.8rem;">${isEn ? 'Skill' : 'مهارت'}: ${skillId} • ${isEn ? 'Destination' : 'مقصد'}: ${agentName}</code>`;
  }
  if (backdrop) backdrop.style.display = 'flex';
}

function openBulkRemoveDialog() {
  if (state.selectedSkillIds.size === 0) return;
  currentRemoveTarget = { bulk: true, skillIds: Array.from(state.selectedSkillIds) };
  return executeRemoveConfirm();
}

function openBulkRemoveDialogLegacy() {
  if (state.selectedSkillIds.size === 0) return;
  const count = state.selectedSkillIds.size;
  currentRemoveTarget = { bulk: true, skillIds: Array.from(state.selectedSkillIds) };
  const backdrop = document.getElementById('removeConfirmModalBackdrop');
  const msg = document.getElementById('removeWarningMessage');
  const list = document.getElementById('removePathsList');
  const isEn = state.lang === 'en';

  if (backdrop) {
    const dict = I18N[state.lang] || I18N.fa;
    backdrop.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }

  if (msg) {
    msg.innerText = isEn
      ? `Are you sure you want to remove ${count} selected skill(s) from all agents?`
      : `آیا از حذف ${count} مهارت انتخاب‌شده از تمام ایجنت‌ها اطمینان دارید؟`;
  }
  if (list) {
    list.innerHTML = currentRemoveTarget.skillIds.map(id => `
      <code style="font-family: var(--font-mono); font-size: 0.78rem; display: block;">• ${id}</code>
    `).join('');
  }
  if (backdrop) backdrop.style.display = 'flex';
}

async function executeRemoveConfirm() {
  if (!currentRemoveTarget) return;
  const confirmBtn = document.getElementById('confirmRemoveBtn');
  const isEn = state.lang === 'en';
  const target = currentRemoveTarget;
  if (confirmBtn) confirmBtn.disabled = true;
  const tokens = [];

  try {
    if (target.bulk) {
      for (const sId of target.skillIds) {
        const r = await fetch('/api/remove', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ skill_id: sId })
        });
        const d = await r.json().catch(() => ({}));
        if (d.undo_token) tokens.push(d.undo_token);
      }
      state.selectedSkillIds.clear();
      updateBulkActionBar();
      showToast(isEn ? `${target.skillIds.length} skills removed.` : `${target.skillIds.length} مهارت حذف شد.`,
        tokens.length ? { actionLabel: isEn ? 'Undo' : 'واگرد', onAction: () => undoOperations(tokens) } : {});
    } else {
      const res = await fetch('/api/remove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill_id: target.skillId,
          destination_agents: target.agentsList
        })
      });
      const data = await res.json();
      showToast(isEn ? `Removed from ${target.agentName || 'destination'}.` : `از ${target.agentName || 'مقصد'} حذف شد.`,
        data.undo_token ? { actionLabel: isEn ? 'Undo' : 'واگرد', onAction: () => undoOperations([data.undo_token]) } : {});
    }

    closeRemoveModal();
    await refreshAllData();
    if (state.selectedSkill) {
      const updated = state.skills.find(s => s.id === state.selectedSkill.id);
      if (updated) openSkillInspector(updated);
      else closeSkillInspector();
    }
  } catch (e) {
    showToast(isEn ? 'Error removing skill.' : 'خطا در حذف مهارت!');
  } finally {
    if (confirmBtn) confirmBtn.disabled = false;
  }
}

function closeRemoveModal() {
  const backdrop = document.getElementById('removeConfirmModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
  currentRemoveTarget = null;
}

/* ---------------- 12. Full Skill Details Modal ---------------- */

async function openSkillFullDetails(skill) {
  const backdrop = document.getElementById('skillDetailsModalBackdrop');
  const title = document.getElementById('detailsModalTitle');
  const subtitle = document.getElementById('detailsModalSubtitle');
  const isEn = state.lang === 'en';

  if (title) title.innerText = isEn ? `Skill Specification: ${skill.name}` : `شناسنامه فنی: ${skill.name}`;
  if (subtitle) subtitle.innerText = getLocalizedSkillDescription(skill.description);

  // Overview Tab
  const descEl = document.getElementById('fullDetailDescText');
  if (descEl) descEl.innerText = getLocalizedSkillDescription(skill.description);

  const trigsEl = document.getElementById('fullDetailTriggersList');
  if (trigsEl) {
    trigsEl.innerHTML = (skill.triggers || []).map(t => `<span class="trigger-chip">${t}</span>`).join('') || (isEn ? 'No direct triggers.' : 'بدون تریگر مستقیم.');
  }

  // Installations Tab
  const instBody = document.getElementById('fullDetailInstallationsBody');
  if (instBody) {
    instBody.innerHTML = (skill.installations || []).map(inst => `
      <tr>
        <td><strong>${escapeHtml(inst.agent_name)}</strong></td>
        <td><span class="scope-badge">${isEn && inst.scope === 'سراسری' ? 'Global' : (isEn && inst.scope === 'پروژه' ? 'Project' : inst.scope)}</span></td>
        <td><code style="font-family: var(--font-mono); font-size: 0.78rem;">${escapeHtml(inst.path)}</code></td>
        <td><span class="status-badge-chip ${inst.status}">${inst.status === 'installed' ? (isEn ? 'Healthy' : 'نصب سالم') : (isEn ? 'Issue' : 'اشکال')}</span></td>
        <td><button class="btn btn-destructive btn-xs" onclick="openRemoveConfirmDialog('${skill.id}', ['${inst.agent}'], '${inst.agent_name}')">${isEn ? 'Remove' : 'حذف'}</button></td>
      </tr>
    `).join('');
  }

  // Two-Pane File Explorer
  const treeRail = document.getElementById('detailFileTreeRail');
  const previewCode = document.getElementById('detailFileCodePreview');
  const currentFileNameEl = document.getElementById('previewCurrentFileName');

  if (previewCode) previewCode.innerText = skill.raw_body_preview || (isEn ? 'Loading manifest content...' : 'در حال بارگذاری محتوا...');

  // Fetch full manifest from /api/skill/<id>
  try {
    const res = await fetch(`/api/skill/${skill.id}`);
    const data = await res.json();
    if (data.full_manifest && previewCode) {
      previewCode.innerText = data.full_manifest;
    }
  } catch (e) {}

  if (treeRail) {
    const fileSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('file-text', { size: 13, className: 'mr-1' }) : '';
    const folderSvg = window.SkillyarIcons ? window.SkillyarIcons.getSvg('folder', { size: 13, className: 'mr-1' }) : '';
    treeRail.innerHTML = `
      <div class="file-tree-item active" style="display: flex; align-items: center; gap: 6px;" onclick="showFileInPreview('SKILL.md', \`${escapeBackticks(skill.raw_body_preview)}\`)">${fileSvg} <span>SKILL.md</span></div>
      ${(skill.aux_files || []).map(f => `
        <div class="file-tree-item" style="display: flex; align-items: center; gap: 6px;" onclick="showFileInPreview('${f.name}', '${isEn ? 'Auxiliary file content: ' : 'محتوای فایل کمکی: '}${f.relative_path}')">${folderSvg} <span>${f.name}</span></div>
      `).join('')}
    `;
  }

  // Security Review Box
  const secBox = document.getElementById('fullDetailSecurityBox');
  if (secBox) {
    const sec = skill.security_audit || {};
    secBox.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <strong>${isEn ? 'Security & Shell Command Risk Assessment:' : 'ارزیابی ریسک امنیتی و فرامین شل:'}</strong>
        <span class="status-badge-chip ${sec.risk_level === 'high' ? 'issue' : 'installed'}">${isEn ? 'Level: ' : 'سطح: '}${sec.risk_level || 'low'}</span>
      </div>
      <ul style="padding-right: 20px; line-height: 1.8; font-size: 0.86rem; color: hsl(var(--foreground));">
        <li>${isEn ? 'Executable shell scripts:' : 'استفاده از اسکریپت‌های اجرایی:'} ${sec.has_scripts ? (isEn ? 'Yes' : 'بله') : (isEn ? 'No' : 'خیر')}</li>
        <li>${isEn ? 'Outbound network requests:' : 'درخواست‌های خارجی شبکه:'} ${sec.has_network ? (isEn ? 'Yes' : 'بله') : (isEn ? 'No' : 'خیر')}</li>
        ${(sec.flags || []).map(f => `<li style="color: hsl(var(--amber));">${f}</li>`).join('')}
      </ul>
    `;
  }

  // Setup tabs
  setupDetailsTabs();
  renderDesktopLibraryTab(skill);

  if (backdrop) backdrop.style.display = 'flex';
}

function showFileInPreview(fileName, content) {
  const previewCode = document.getElementById('detailFileCodePreview');
  const currentFileNameEl = document.getElementById('previewCurrentFileName');
  if (currentFileNameEl) currentFileNameEl.innerText = fileName;
  if (previewCode) previewCode.innerText = content;
}

function escapeBackticks(str) {
  return (str || '').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

function setupDetailsTabs() {
  const tabs = [
    { btn: 'tabDetailOverview', pane: 'paneDetailOverview' },
    { btn: 'tabDetailInstallations', pane: 'paneDetailInstallations' },
    { btn: 'tabDetailFiles', pane: 'paneDetailFiles' },
    { btn: 'tabDetailSecurity', pane: 'paneDetailSecurity' },
    { btn: 'tabDetailDesktop', pane: 'paneDetailDesktop' }
  ];

  tabs.forEach(t => {
    const btn = document.getElementById(t.btn);
    if (btn) {
      btn.onclick = () => {
        tabs.forEach(other => {
          document.getElementById(other.btn)?.classList.remove('active');
          const pane = document.getElementById(other.pane);
          if (pane) pane.style.display = 'none';
        });
        btn.classList.add('active');
        const p = document.getElementById(t.pane);
        if (p) p.style.display = 'block';
      };
    }
  });
}

function closeDetailsModal() {
  const backdrop = document.getElementById('skillDetailsModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

/* ---------------- 13. Global Command Palette (Cmd+K) ---------------- */

function setupCommandPalette() {
  const triggerBtn = document.getElementById('globalCommandBtn');
  const backdrop = document.getElementById('commandPaletteBackdrop');
  const input = document.getElementById('paletteInput');
  const stream = document.getElementById('paletteResultsStream');

  if (triggerBtn) {
    triggerBtn.onclick = openCommandPalette;
  }

  if (backdrop) {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeCommandPalette();
    };
  }

  if (input && stream) {
    input.addEventListener('input', (e) => {
      renderPaletteResults(e.target.value.trim().toLowerCase());
    });
  }
}

function openCommandPalette() {
  const backdrop = document.getElementById('commandPaletteBackdrop');
  const input = document.getElementById('paletteInput');
  if (backdrop) {
    backdrop.style.display = 'flex';
    renderPaletteResults('');
    setTimeout(() => input?.focus(), 60);
  }
}

function closeCommandPalette() {
  const backdrop = document.getElementById('commandPaletteBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

function renderPaletteResults(query) {
  const stream = document.getElementById('paletteResultsStream');
  if (!stream) return;

  const isEn = state.lang === 'en';

  // 1. Purpose-based scored skills
  let scoredSkills = [];
  if (query) {
    scoredSkills = state.skills
      .map(s => ({ skill: s, res: scoreSkillPurpose(query, s) }))
      .filter(x => x.res.matched)
      .sort((a, b) => b.res.score - a.res.score)
      .map(x => x.skill);
  } else {
    scoredSkills = state.skills.slice(0, 10);
  }

  const installedSkills = scoredSkills.filter(s => s.status === 'installed' || (s.installations && s.installations.length > 0)).slice(0, 5);
  const savedSkills = scoredSkills.filter(s => s.is_saved_for_later && !installedSkills.includes(s)).slice(0, 4);
  const otherSkills = scoredSkills.filter(s => !installedSkills.includes(s) && !savedSkills.includes(s)).slice(0, 4);

  const matchedAgents = state.agents.filter(a =>
    !query || a.name.toLowerCase().includes(query) || a.short_name.toLowerCase().includes(query)
  );

  const matchedActions = [
    { title: isEn ? 'Go to Overview' : 'رفتن به نمای کلی', action: () => { closeCommandPalette(); switchView('viewOverview'); } },
    { title: isEn ? 'Go to My Skills' : 'رفتن به مهارت‌های من', action: () => { closeCommandPalette(); switchView('viewMySkills'); } },
    { title: isEn ? 'Go to Agents' : 'رفتن به ایجنت‌ها', action: () => { closeCommandPalette(); switchView('viewAgents'); } },
    { title: isEn ? 'Go to Discover' : 'رفتن به کاوش', action: () => { closeCommandPalette(); switchView('viewDiscover'); } },
    { title: isEn ? 'Go to Activity History' : 'رفتن به تاریخچه عملیات', action: () => { closeCommandPalette(); switchView('viewActivity'); } },
    { title: isEn ? 'Open Settings' : 'باز کردن تنظیمات', action: () => { closeCommandPalette(); switchView('viewSettings'); } },
    { title: isEn ? 'Show Not-installed Skills' : 'نمایش مهارت‌های نصب‌نشده', action: () => { closeCommandPalette(); switchView('viewMySkills'); applyQuickView('not-installed'); } },
    { title: isEn ? 'Show Skills Without Agents' : 'نمایش مهارت‌های بدون ایجنت', action: () => { closeCommandPalette(); switchView('viewMySkills'); applyQuickView('orphan'); } },
    { title: isEn ? 'Create New Skill' : 'ساخت مهارت جدید', action: () => { closeCommandPalette(); openNewSkillModal(); } },
    { title: isEn ? 'Rescan Disk Directories' : 'اسکن مجدد تمام مسیرهای دیسک', action: () => { closeCommandPalette(); document.getElementById('rescanBtn')?.click(); } },
    { title: isEn ? 'Typography & Font Studio' : 'استودیو تنظیمات قلم‌ها و ابعاد', action: () => { closeCommandPalette(); openTypographyModal(); } },
    { title: isEn ? 'Toggle Dark / Light Theme' : 'تغییر تم تاریک / روشن', action: () => { closeCommandPalette(); toggleTheme(); } },
    { title: isEn ? 'Switch Language' : 'تغییر زبان به انگلیسی/فارسی', action: () => { closeCommandPalette(); toggleLanguage(); } }
  ].filter(act => !query || act.title.toLowerCase().includes(query)).slice(0, query ? 8 : 6);

  if (scoredSkills.length === 0 && matchedAgents.length === 0 && matchedActions.length === 0) {
    stream.innerHTML = `
      <div style="padding: 24px; text-align: center; color: hsl(var(--muted-foreground));">
        <div class="modal-glyph" style="margin: 0 auto 8px auto; width: 36px; height: 36px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('search', { size: 22 }) : '🔍'}</div>
        <div style="font-weight: 600; color: hsl(var(--foreground)); margin-bottom: 4px;">${isEn ? 'No matching skills found' : 'هیچ مهارتی با این عبارت پیدا نشد'}</div>
        <div style="font-size: 0.8rem; line-height: 1.6;">
          ${isEn 
            ? 'Try searching by task: "UI", "SEO", "animation", "security" or browse the Discover catalog.' 
            : 'کلماتی مثل UI، SEO، انیمیشن، امنیت یا ریسپانسیو را جستجو کنید، یا بخش کاوش را بررسی نمایید.'}
        </div>
      </div>
    `;
    return;
  }

  let html = '';

  if (installedSkills.length > 0) {
    html += `<div class="palette-group-title">${isEn ? 'Already Installed' : 'مهارت‌های نصب‌شده'}</div>`;
    html += installedSkills.map(s => `
      <div class="palette-item-row" onclick="closeCommandPalette(); openSkillInspectorById('${s.id}')">
        <span style="display: inline-flex; align-items: center; gap: 6px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('sparkles', { size: 14 }) : ''} <strong>${s.name}</strong> <span style="font-size: 0.74rem; color: hsl(var(--muted-foreground));">(${s.installations?.length || 1} ${isEn ? 'agent(s)' : 'ایجنت'})</span></span>
        <span class="status-badge-chip installed">${categoryBadge(s)}</span>
      </div>
    `).join('');
  }

  if (savedSkills.length > 0) {
    html += `<div class="palette-group-title">${isEn ? 'Saved for Later' : 'ذخیره برای بعد'}</div>`;
    html += savedSkills.map(s => `
      <div class="palette-item-row" onclick="closeCommandPalette(); openSkillInspectorById('${s.id}')">
        <span style="display: inline-flex; align-items: center; gap: 6px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('bookmark', { size: 14, filled: true }) : ''} <strong>${s.name}</strong></span>
        <span class="status-badge-chip update_available">${categoryBadge(s)}</span>
      </div>
    `).join('');
  }

  if (otherSkills.length > 0) {
    html += `<div class="palette-group-title">${isEn ? 'Available Skills' : 'سایر مهارت‌های شناسایی‌شده'}</div>`;
    html += otherSkills.map(s => `
      <div class="palette-item-row" onclick="closeCommandPalette(); openSkillInspectorById('${s.id}')">
        <span style="display: inline-flex; align-items: center; gap: 6px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('blocks', { size: 14 }) : ''} <strong>${s.name}</strong></span>
        <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground));">${categoryBadge(s)}</span>
      </div>
    `).join('');
  }

  if (matchedAgents.length > 0) {
    html += `<div class="palette-group-title">${isEn ? 'Agents & Workspaces' : 'ایجنت‌ها و ورک‌اسپیس‌ها'}</div>`;
    html += matchedAgents.map(a => `
      <div class="palette-item-row" onclick="closeCommandPalette(); openAgentDetail('${a.id}')">
        <span style="display: inline-flex; align-items: center; gap: 6px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('bot', { size: 14 }) : ''} <strong>${a.name}</strong></span>
        <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground));">${a.installed_skills_count} ${isEn ? 'skills' : 'مهارت'}</span>
      </div>
    `).join('');
  }

  if (matchedActions.length > 0) {
    html += `<div class="palette-group-title">${isEn ? 'Quick Actions' : 'اقدامات سریع سیستم'}</div>`;
    html += matchedActions.map((act, idx) => `
      <div class="palette-item-row" id="paletteAct_${idx}">
        <span style="display: inline-flex; align-items: center; gap: 6px;">${window.SkillyarIcons ? window.SkillyarIcons.getSvg('sliders', { size: 14 }) : ''} <span>${act.title}</span></span>
        <kbd class="kbd-hint">ENTER</kbd>
      </div>
    `).join('');
  }

  stream.innerHTML = html;

  // Wire actions
  matchedActions.forEach((act, idx) => {
    const el = document.getElementById(`paletteAct_${idx}`);
    if (el) el.onclick = act.action;
  });
}

/* ---------------- 14. Modals Wiring ---------------- */

function setupModals() {
  // New Skill Modal
  const topAddSkillBtn = document.getElementById('topAddSkillBtn');
  const closeSkillModalBtn = document.getElementById('closeSkillModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const newSkillForm = document.getElementById('newSkillForm');

  if (topAddSkillBtn) topAddSkillBtn.onclick = openNewSkillModal;
  if (closeSkillModalBtn) closeSkillModalBtn.onclick = closeNewSkillModal;
  if (cancelModalBtn) cancelModalBtn.onclick = closeNewSkillModal;

  if (newSkillForm) {
    newSkillForm.onsubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById('newSkillName')?.value.trim();
      const desc = document.getElementById('newSkillDesc')?.value.trim();
      const body = document.getElementById('newSkillBody')?.value.trim();
      const category = document.getElementById('newSkillCategory')?.value;
      const saveBtn = document.getElementById('saveNewSkillBtn');

      if (!name) return showToast(state.lang === 'en' ? 'Skill technical name is required!' : 'نام مهارت الزامی است!');

      if (saveBtn) saveBtn.disabled = true;

      try {
        const res = await fetch('/api/create-skill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, description: desc, body, category })
        });
        const data = await res.json();
        if (data.status === 'ok') {
          showToast(data.message || (state.lang === 'en' ? 'Skill created successfully.' : 'مهارت با موفقیت ایجاد شد.'));
          closeNewSkillModal();
          newSkillForm.reset();
          await refreshAllData();
          openSkillInspectorById(name);
        } else {
          showToast(state.lang === 'en' ? `Error: ${data.error}` : `خطا: ${data.error}`);
        }
      } catch (err) {
        showToast(state.lang === 'en' ? 'Failed to save skill to disk!' : 'خطا در ذخیره مهارت روی دیسک!');
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    };
  }

  // Install Modal close buttons
  const closeInstallModalBtn = document.getElementById('closeInstallModalBtn');
  const cancelInstallBtn = document.getElementById('cancelInstallBtn');
  const confirmInstallBtn = document.getElementById('confirmInstallBtn');

  if (closeInstallModalBtn) closeInstallModalBtn.onclick = closeInstallModal;
  if (cancelInstallBtn) cancelInstallBtn.onclick = closeInstallModal;
  if (confirmInstallBtn) confirmInstallBtn.onclick = executeInstallConfirm;

  // Remove Modal close buttons
  const closeRemoveModalBtn = document.getElementById('closeRemoveModalBtn');
  const cancelRemoveBtn = document.getElementById('cancelRemoveBtn');
  const confirmRemoveBtn = document.getElementById('confirmRemoveBtn');

  if (closeRemoveModalBtn) closeRemoveModalBtn.onclick = closeRemoveModal;
  if (cancelRemoveBtn) cancelRemoveBtn.onclick = closeRemoveModal;
  if (confirmRemoveBtn) confirmRemoveBtn.onclick = executeRemoveConfirm;

  // Details Modal close buttons
  const closeDetailsModalBtn = document.getElementById('closeDetailsModalBtn');
  const closeDetailsModalBtnBottom = document.getElementById('closeDetailsModalBtnBottom');
  if (closeDetailsModalBtn) closeDetailsModalBtn.onclick = closeDetailsModal;
  if (closeDetailsModalBtnBottom) closeDetailsModalBtnBottom.onclick = closeDetailsModal;

  // Inspector close button
  const inspCloseBtn = document.getElementById('inspCloseBtn');
  if (inspCloseBtn) inspCloseBtn.onclick = closeSkillInspector;
}

function switchNewSkillTab(tab = 'manual') {
  const manualTab = document.getElementById('tabNewSkillManual');
  const gitTab = document.getElementById('tabNewSkillGit');
  const manualForm = document.getElementById('newSkillForm');
  const gitPane = document.getElementById('newSkillGitPane');
  const modalTitle = document.getElementById('newSkillTitle');
  const modalSub = document.getElementById('newSkillSubtitle');
  const modalGlyph = document.getElementById('newSkillModalGlyph');
  const saveBtn = document.getElementById('saveNewSkillBtn');
  const gitConfirmBtn = document.getElementById('btnConfirmGitImport');
  const isEn = state.lang === 'en';

  if (tab === 'git') {
    if (manualTab) manualTab.classList.remove('active');
    if (gitTab) gitTab.classList.add('active');
    if (manualForm) manualForm.style.display = 'none';
    if (gitPane) gitPane.style.display = 'flex';
    if (saveBtn) { saveBtn.hidden = true; saveBtn.style.display = 'none'; }
    if (gitConfirmBtn) { gitConfirmBtn.hidden = false; gitConfirmBtn.style.display = 'inline-flex'; }

    if (modalTitle) modalTitle.innerText = isEn ? 'Import Skill directly from GitHub' : 'ایمپورت مستقیم مهارت از GitHub';
    if (modalSub) modalSub.innerText = isEn ? 'Download, parse manifest, and compile skills from GitHub onto local AI agents' : 'بارگیری، تجزیه مانیفست و استقرار خودکار روی دیسک محلی ایجنت‌ها';
    if (modalGlyph) modalGlyph.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;

    renderGitImportAgents(document.getElementById('gitImportCustomName')?.value.trim() || '');
    setTimeout(() => document.getElementById('gitImportUrlInput')?.focus(), 60);
  } else {
    if (manualTab) manualTab.classList.add('active');
    if (gitTab) gitTab.classList.remove('active');
    if (manualForm) manualForm.style.display = 'flex';
    if (gitPane) gitPane.style.display = 'none';
    if (saveBtn) { saveBtn.hidden = false; saveBtn.style.display = 'inline-flex'; }
    if (gitConfirmBtn) { gitConfirmBtn.hidden = true; gitConfirmBtn.style.display = 'none'; }

    if (modalTitle) modalTitle.innerText = isEn ? 'Create & Register New Skill' : 'ساخت و ثبت مهارت جدید در سیستم مک';
    if (modalSub) modalSub.innerText = isEn ? 'Create standard SKILL.md manifest and deploy to local agents' : 'ایجاد مانیفست استاندارد SKILL.md و اتصال به ایجنت‌های محلی';
    if (modalGlyph) modalGlyph.innerHTML = `<i data-lucide="sparkles"></i>`;
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => document.getElementById('newSkillName')?.focus(), 60);
  }
}

function openNewSkillModal(initialTab = 'manual') {
  const backdrop = document.getElementById('newSkillModalBackdrop');
  if (backdrop) {
    const dict = I18N[state.lang] || I18N.fa;
    backdrop.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    backdrop.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });

    switchNewSkillTab(initialTab);
    backdrop.style.display = 'flex';
  }
}

function closeNewSkillModal() {
  const backdrop = document.getElementById('newSkillModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

window.switchNewSkillTab = switchNewSkillTab;
window.openNewSkillModal = openNewSkillModal;
window.closeNewSkillModal = closeNewSkillModal;

/* ---------------- 15. Global Shortcuts & Keyboard Navigation ---------------- */

function setupShortcuts() {
  window.addEventListener('keydown', (e) => {
    const isEditing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

    // Cmd+K or Ctrl+K for Command Palette
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    // Cmd+, or Ctrl+, for Settings (macOS HIG standard shortcut)
    if ((e.metaKey || e.ctrlKey) && e.key === ',') {
      e.preventDefault();
      switchView('viewSettings');
      return;
    }

    // '/' to search if not editing
    if (e.key === '/' && !isEditing) {
      e.preventDefault();
      openCommandPalette();
      return;
    }

    // Shift+T for Typography Studio
    if ((e.key === 't' || e.key === 'T') && e.shiftKey && !isEditing) {
      e.preventDefault();
      openTypographyModal();
      return;
    }

    // Shift+D for Theme Toggle
    if ((e.key === 'd' || e.key === 'D') && e.shiftKey && !isEditing) {
      e.preventDefault();
      toggleTheme();
      return;
    }

    // Shift+L for Language Toggle
    if ((e.key === 'l' || e.key === 'L') && e.shiftKey && !isEditing) {
      e.preventDefault();
      toggleLanguage();
      return;
    }

    // Escape or Cmd+W closes modals, inspector, context menu (macOS HIG standard sheet dismiss)
    if (e.key === 'Escape' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w')) {
      const ctxMenu = document.getElementById('macosContextMenu');
      if (ctxMenu && ctxMenu.style.display !== 'none') {
        ctxMenu.style.display = 'none';
        if (e.key === 'Escape') return;
      }

      const pBackdrop = document.getElementById('commandPaletteBackdrop');
      if (pBackdrop && pBackdrop.style.display !== 'none') { e.preventDefault(); closeCommandPalette(); return; }

      const tBackdrop = document.getElementById('typographyModalBackdrop');
      if (tBackdrop && tBackdrop.style.display !== 'none') { e.preventDefault(); closeTypographyModal(); return; }

      const iBackdrop = document.getElementById('installModalBackdrop');
      if (iBackdrop && iBackdrop.style.display !== 'none') { e.preventDefault(); closeInstallModal(); return; }

      const dBackdrop = document.getElementById('skillDetailsModalBackdrop');
      if (dBackdrop && dBackdrop.style.display !== 'none') { e.preventDefault(); closeDetailsModal(); return; }

      const rBackdrop = document.getElementById('removeConfirmModalBackdrop');
      if (rBackdrop && rBackdrop.style.display !== 'none') { e.preventDefault(); closeRemoveModal(); return; }

      const nBackdrop = document.getElementById('newSkillModalBackdrop');
      if (nBackdrop && nBackdrop.style.display !== 'none') { e.preventDefault(); closeNewSkillModal(); return; }

      const inspector = document.getElementById('skillInspector');
      if (inspector && inspector.classList.contains('open')) {
        e.preventDefault();
        closeSkillInspector();
        return;
      }
    }

    // Arrow navigation on table rows
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !isEditing && state.activeView === 'viewMySkills') {
      if (state.filteredSkills.length === 0) return;
      e.preventDefault();

      if (e.key === 'ArrowDown') {
        state.focusedRowIndex = (state.focusedRowIndex + 1) % state.filteredSkills.length;
      } else {
        state.focusedRowIndex = (state.focusedRowIndex - 1 + state.filteredSkills.length) % state.filteredSkills.length;
      }

      const target = state.filteredSkills[state.focusedRowIndex];
      if (target) {
        openSkillInspector(target);
        const row = document.querySelector(`tr[data-skill-id="${target.id}"]`);
        if (row) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  });
}

/* ---------------- 15.5 macOS Native Desktop Context Menu (HIG Lens 2 & 4) ---------------- */

function initMacOSContextMenu() {
  let menu = document.getElementById('macosContextMenu');
  if (!menu) {
    menu = document.createElement('div');
    menu.id = 'macosContextMenu';
    menu.className = 'macos-context-menu';
    menu.style.display = 'none';
    document.body.appendChild(menu);
  }

  // Dismiss on outside click, window blur, or scroll
  document.addEventListener('click', (e) => {
    if (menu && menu.style.display !== 'none' && !menu.contains(e.target)) {
      menu.style.display = 'none';
    }
  });

  window.addEventListener('blur', () => {
    if (menu && menu.style.display !== 'none') menu.style.display = 'none';
  });

  window.addEventListener('scroll', () => {
    if (menu && menu.style.display !== 'none') menu.style.display = 'none';
  }, true);

  // Attach context menu listener on container or document
  document.addEventListener('contextmenu', (e) => {
    const skillEl = e.target.closest('[data-skill-id], .skill-row, .skill-card-item, .discover-card, .issue-card');
    const agentEl = e.target.closest('.agent-rail-item, .agent-sheet-header');

    if (!skillEl && !agentEl) {
      if (menu) menu.style.display = 'none';
      return;
    }

    e.preventDefault();
    const isEn = state.lang === 'en';

    if (skillEl) {
      const skillId = skillEl.getAttribute('data-skill-id') || skillEl.id?.replace('skillRow_', '') || skillEl.querySelector('[data-skill-id]')?.getAttribute('data-skill-id');
      const skill = state.skills.find(s => s.id === skillId) || state.discoverCatalog.find(s => s.id === skillId);
      if (!skill) return;

      const isFav = state.personalData?.favorites?.includes(skill.id) || !!skill.is_favorite;

      // Native macOS AppKit Context Menu in Desktop Mode
      if (window.skillyarDesktop && window.skillyarDesktop.showSkillContextMenu) {
        if (menu) menu.style.display = 'none';
        const targetPath = skill.installed_paths?.[0] || skill.installations?.[0]?.path || (skill.path && skill.path !== '-' ? skill.path : null);
        const hasPrompt = !!((skill.triggers && skill.triggers.length > 0) || skill.example_prompt || skill.description);

        window.skillyarDesktop.showSkillContextMenu({
          id: skill.id,
          name: skill.name,
          isFavorite: isFav,
          path: targetPath,
          hasPrompt: hasPrompt
        }).then(res => {
          if (!res || !res.action || res.action === 'closed') return;
          if (res.action === 'copy-prompt') {
            triggerContextAction('quickRun', skill.id);
          } else if (res.action === 'toggle-favorite') {
            triggerContextAction('favorite', skill.id);
          } else if (res.action === 'view-details') {
            triggerContextAction('inspect', skill.id);
          } else if (res.action === 'deploy') {
            openInstallDialogById(skill.id);
          } else if (res.action === 'reveal-finder') {
            showToast(isEn ? 'Revealed in macOS Finder' : 'در فایندر مک نمایش داده شد');
          } else if (res.action === 'delete') {
            showToast(isEn ? 'Use My Skills to manage or delete skills' : 'برای مدیریت و حذف به بخش مهارت‌های من مراجعه کنید');
          }
        });
        return;
      }

      menu.innerHTML = `
        <div class="macos-menu-header">
          <span class="macos-menu-title">${escapeHtml(skill.name)}</span>
          <span class="macos-menu-badge">${escapeHtml(skill.category || 'Skill')}</span>
        </div>
        <div class="macos-menu-divider"></div>
        <div class="macos-menu-item" onclick="triggerContextAction('inspect', '${skill.id}')">
          <i data-lucide="file-text"></i>
          <span>${isEn ? 'Inspect Manifest & Code' : 'شناسنامه فنی و مانیفست'}</span>
        </div>
        <div class="macos-menu-item" onclick="triggerContextAction('quickRun', '${skill.id}')">
          <i data-lucide="terminal"></i>
          <span>${isEn ? 'Copy Quick Prompt' : 'کپی پرامپت اجرای سریع'}</span>
        </div>
        <div class="macos-menu-item" onclick="triggerContextAction('favorite', '${skill.id}')">
          <i data-lucide="star"></i>
          <span>${isFav ? (isEn ? 'Remove from Favorites' : 'حذف از نشان‌شده‌ها') : (isEn ? 'Add to Favorites' : 'افزودن به نشان‌شده‌ها')}</span>
        </div>
        <div class="macos-menu-divider"></div>
        <div class="macos-menu-item" onclick="triggerContextAction('openFolder', '${skill.id}')">
          <i data-lucide="folder"></i>
          <span>${isEn ? 'Reveal Directory in macOS' : 'نمایش پوشه در دیسک مک'}</span>
        </div>
      `;
    } else if (agentEl) {
      const agentId = agentEl.getAttribute('data-agent-id') || state.selectedAgentId;
      const agent = state.agents.find(a => a.id === agentId);
      if (!agent) return;

      menu.innerHTML = `
        <div class="macos-menu-header">
          <span class="macos-menu-title">${escapeHtml(agent.name)}</span>
          <span class="macos-menu-badge">${isEn ? 'Platform' : 'پلتفرم ایجنت'}</span>
        </div>
        <div class="macos-menu-divider"></div>
        <div class="macos-menu-item" onclick="triggerContextAction('rescanAgent', '${agent.id}')">
          <i data-lucide="refresh-cw"></i>
          <span>${isEn ? 'Rescan Agent Manifests' : 'اسکن مجدد مانیفست‌های ایجنت'}</span>
        </div>
        <div class="macos-menu-item" onclick="triggerContextAction('copyAgentPath', '${agent.id}')">
          <i data-lucide="copy"></i>
          <span>${isEn ? 'Copy Global Directory Path' : 'کپی مسیر دایرکتوری سراسری'}</span>
        </div>
      `;
    }

    if (window.lucide) window.lucide.createIcons({ root: menu });

    // Position menu within viewport boundaries
    menu.style.display = 'block';
    const menuWidth = menu.offsetWidth || 220;
    const menuHeight = menu.offsetHeight || 160;

    let posX = e.clientX;
    let posY = e.clientY;

    if (posX + menuWidth > window.innerWidth) posX = window.innerWidth - menuWidth - 8;
    if (posY + menuHeight > window.innerHeight) posY = window.innerHeight - menuHeight - 8;
    if (posX < 8) posX = 8;
    if (posY < 8) posY = 8;

    menu.style.left = `${posX}px`;
    menu.style.top = `${posY}px`;
  });
}

function triggerContextAction(action, targetId) {
  const menu = document.getElementById('macosContextMenu');
  if (menu) menu.style.display = 'none';

  const isEn = state.lang === 'en';
  const skill = state.skills.find(s => s.id === targetId) || state.discoverCatalog.find(s => s.id === targetId);

  if (action === 'inspect' && skill) {
    openSkillInspector(skill);
  } else if (action === 'quickRun' && skill) {
    const trigger = (skill.triggers && skill.triggers[0]) || `Use ${skill.name} to complete task.`;
    navigator.clipboard.writeText(trigger).then(() => {
      showToast(isEn ? 'Quick prompt copied to clipboard!' : 'پرامپت آماده در کلیپ‌بورد کپی شد!');
    });
  } else if (action === 'favorite' && skill) {
    toggleFavorite(skill.id);
  } else if (action === 'openFolder' && skill) {
    const targetPath = skill.installed_paths?.[0] || skill.installations?.[0]?.path;
    if (targetPath) {
      openFolderInOS(targetPath);
    } else {
      showToast(isEn ? 'No local path available for this skill.' : 'مسیر محلی برای این مهارت ثبت نشده است.');
    }
  } else if (action === 'rescanAgent') {
    document.getElementById('rescanBtn')?.click();
  } else if (action === 'copyAgentPath') {
    const agent = state.agents.find(a => a.id === targetId);
    if (agent?.global_path) {
      navigator.clipboard.writeText(agent.global_path).then(() => {
        showToast(isEn ? 'Agent global path copied!' : 'مسیر دایرکتوری سراسری کپی شد!');
      });
    }
  }
}

/* ---------------- 16. Theme Engine ---------------- */

function initTheme() {
  const saved = localStorage.getItem('skillyar-theme') || 'dark';
  applyTheme(saved);

  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.onclick = toggleTheme;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('skillyar-theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = current === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  showToast(newTheme === 'dark' 
    ? (state.lang === 'en' ? 'Dark theme enabled.' : 'تم تاریک فعال شد.') 
    : (state.lang === 'en' ? 'Light theme enabled.' : 'تم روشن فعال شد.'));
}

/* ---------------- 17. Typography Studio Engine ---------------- */

const DEFAULT_TYPOGRAPHY = {
  fontDisplay: "'Vazirmatn', 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontBody: "'Vazirmatn', 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontEn: "'Geist', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, Menlo, monospace",
  rootSize: 16,
  scaleDisplay: 1.0,
  scaleBody: 1.0,
  scalePrompt: 1.0,
  scaleIcons: 1.0,
  lineHeight: 1.85
};

const STORAGE_KEY_TYPOGRAPHY = 'skillyar-typography-config';
let currentTypography = { ...DEFAULT_TYPOGRAPHY };

function initTypography() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_TYPOGRAPHY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Auto-clean any legacy cursive/handwriting fonts
      if (!parsed.fontDisplay || parsed.fontDisplay.includes('cursive') || parsed.fontDisplay.includes('Lalezar')) {
        parsed.fontDisplay = DEFAULT_TYPOGRAPHY.fontDisplay;
      }
      if (!parsed.fontBody || parsed.fontBody.includes('cursive') || parsed.fontBody.includes('Lalezar')) {
        parsed.fontBody = DEFAULT_TYPOGRAPHY.fontBody;
      }
      if (!parsed.fontEn || parsed.fontEn.includes('cursive')) {
        parsed.fontEn = DEFAULT_TYPOGRAPHY.fontEn;
      }
      currentTypography = { ...DEFAULT_TYPOGRAPHY, ...parsed };
      try {
        localStorage.setItem(STORAGE_KEY_TYPOGRAPHY, JSON.stringify(currentTypography));
      } catch (e) {}
    } else {
      currentTypography = { ...DEFAULT_TYPOGRAPHY };
    }
  } catch (e) {
    currentTypography = { ...DEFAULT_TYPOGRAPHY };
  }

  applyTypography(currentTypography, false);
  setupTypographyEventListeners();
}

function applyTypography(config, saveToStorage = false) {
  const root = document.documentElement;
  if (config.fontDisplay) root.style.setProperty('--font-display', config.fontDisplay);
  if (config.fontBody) root.style.setProperty('--font-body', config.fontBody);
  if (config.fontEn) root.style.setProperty('--font-en', config.fontEn);
  if (config.fontMono) root.style.setProperty('--font-mono', config.fontMono);
  if (config.rootSize) root.style.setProperty('--root-font-size', `${config.rootSize}px`);
  if (config.scaleDisplay !== undefined) root.style.setProperty('--scale-display', `${config.scaleDisplay}`);
  if (config.scaleBody !== undefined) root.style.setProperty('--scale-body', `${config.scaleBody}`);
  if (config.scalePrompt !== undefined) root.style.setProperty('--scale-prompt', `${config.scalePrompt}`);
  if (config.scaleIcons !== undefined) root.style.setProperty('--scale-icons', `${config.scaleIcons}`);
  if (config.lineHeight !== undefined) root.style.setProperty('--line-height-fa', `${config.lineHeight}`);

  syncTypographyControlsUI(config);

  if (saveToStorage) {
    try {
      localStorage.setItem(STORAGE_KEY_TYPOGRAPHY, JSON.stringify(config));
    } catch (e) {}
  }
}

function syncTypographyControlsUI(config) {
  const fDisp = document.getElementById('fontDisplaySelect');
  const fBody = document.getElementById('fontBodySelect');
  const fEn = document.getElementById('fontEnSelect');
  const fMono = document.getElementById('fontMonoSelect');

  if (fDisp && config.fontDisplay) fDisp.value = config.fontDisplay;
  if (fBody && config.fontBody) fBody.value = config.fontBody;
  if (fEn && config.fontEn) fEn.value = config.fontEn;
  if (fMono && config.fontMono) fMono.value = config.fontMono;

  const rSlider = document.getElementById('rootSizeSlider');
  const rVal = document.getElementById('rootSizeVal');
  if (rSlider && config.rootSize) {
    rSlider.value = config.rootSize;
    if (rVal) rVal.innerText = `${config.rootSize}px`;
  }

  const dSlider = document.getElementById('displayScaleSlider');
  const dVal = document.getElementById('displayScaleVal');
  if (dSlider && config.scaleDisplay !== undefined) {
    dSlider.value = config.scaleDisplay;
    if (dVal) dVal.innerText = `${Number(config.scaleDisplay).toFixed(2)}×`;
  }

  const bSlider = document.getElementById('bodyScaleSlider');
  const bVal = document.getElementById('bodyScaleVal');
  if (bSlider && config.scaleBody !== undefined) {
    bSlider.value = config.scaleBody;
    if (bVal) bVal.innerText = `${Number(config.scaleBody).toFixed(2)}×`;
  }

  const pSlider = document.getElementById('promptScaleSlider');
  const pVal = document.getElementById('promptScaleVal');
  if (pSlider && config.scalePrompt !== undefined) {
    pSlider.value = config.scalePrompt;
    if (pVal) pVal.innerText = `${Number(config.scalePrompt).toFixed(2)}×`;
  }

  const iSlider = document.getElementById('iconsScaleSlider');
  const iVal = document.getElementById('iconsScaleVal');
  if (iSlider && config.scaleIcons !== undefined) {
    iSlider.value = config.scaleIcons;
    if (iVal) iVal.innerText = `${Number(config.scaleIcons).toFixed(2)}×`;
  }

  const lSlider = document.getElementById('lineHeightSlider');
  const lVal = document.getElementById('lineHeightVal');
  if (lSlider && config.lineHeight !== undefined) {
    lSlider.value = config.lineHeight;
    if (lVal) lVal.innerText = `${Number(config.lineHeight).toFixed(2)}`;
  }
}

function openTypographyModal() {
  const backdrop = document.getElementById('typographyModalBackdrop');
  if (backdrop) {
    syncTypographyControlsUI(currentTypography);
    backdrop.style.display = 'flex';
  }
}

function closeTypographyModal() {
  const backdrop = document.getElementById('typographyModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

function resetTypographyToDefault() {
  currentTypography = { ...DEFAULT_TYPOGRAPHY };
  applyTypography(currentTypography, true);
  showToast('تنظیمات فونت و ابعاد به حالت اولیه بازنشانی شد ↺');
}

function setupTypographyEventListeners() {
  const btn = document.getElementById('typographyBtn');
  const closeBtn = document.getElementById('closeTypographyModalBtn');
  const backdrop = document.getElementById('typographyModalBackdrop');
  const resetBtn = document.getElementById('resetTypographyBtn');
  const saveBtn = document.getElementById('saveTypographyBtn');

  if (btn) btn.onclick = openTypographyModal;
  if (closeBtn) closeBtn.onclick = closeTypographyModal;
  if (backdrop) backdrop.onclick = (e) => { if (e.target === backdrop) closeTypographyModal(); };
  if (resetBtn) resetBtn.onclick = resetTypographyToDefault;
  if (saveBtn) saveBtn.onclick = () => {
    applyTypography(currentTypography, true);
    closeTypographyModal();
    showToast(state.lang === 'en' ? 'Typography settings saved.' : 'تنظیمات تایپوگرافی با موفقیت ذخیره شد.');
  };

  // Font selects
  ['fontDisplaySelect', 'fontBodySelect', 'fontEnSelect', 'fontMonoSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.onchange = (e) => {
        const key = id.replace('Select', '');
        currentTypography[key] = e.target.value;
        applyTypography(currentTypography, true);
      };
    }
  });

  // Range sliders
  const setupSlider = (sliderId, valId, key, isInt = false, suffix = '') => {
    const slider = document.getElementById(sliderId);
    if (slider) {
      slider.oninput = (e) => {
        currentTypography[key] = isInt ? parseInt(e.target.value, 10) : parseFloat(e.target.value);
        const valEl = document.getElementById(valId);
        if (valEl) valEl.innerText = isInt ? `${currentTypography[key]}${suffix}` : `${currentTypography[key].toFixed(2)}${suffix}`;
        applyTypography(currentTypography, false);
      };
      slider.onchange = () => applyTypography(currentTypography, true);
    }
  };

  setupSlider('rootSizeSlider', 'rootSizeVal', 'rootSize', true, 'px');
  setupSlider('displayScaleSlider', 'displayScaleVal', 'scaleDisplay', false, '×');
  setupSlider('bodyScaleSlider', 'bodyScaleVal', 'scaleBody', false, '×');
  setupSlider('promptScaleSlider', 'promptScaleVal', 'scalePrompt', false, '×');
  setupSlider('iconsScaleSlider', 'iconsScaleVal', 'scaleIcons', false, '×');
  setupSlider('lineHeightSlider', 'lineHeightVal', 'lineHeight', false, '');
}

/* ---------------- 18. Utilities ---------------- */

function playHapticFeedback(type = 'copy') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'copy') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.045);
    } else if (type === 'favorite') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
    }
  } catch (e) {
    // Non-critical audio feedback
  }
}

function copyTextToClipboard(text) {
  playHapticFeedback('copy');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

let toastTimer = null;
function showToast(message, opts = {}) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = '';
  const text = document.createElement('span');
  text.className = 'toast-text';
  text.textContent = message;
  toast.appendChild(text);

  if (opts.actionLabel && typeof opts.onAction === 'function') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-action';
    btn.textContent = opts.actionLabel;
    btn.onclick = () => {
      toast.classList.remove('show');
      if (toastTimer) clearTimeout(toastTimer);
      opts.onAction();
    };
    toast.appendChild(btn);
  }
  toast.classList.toggle('has-action', !!opts.actionLabel);
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, opts.duration || (opts.actionLabel ? 8000 : 2800));
}

async function undoOperations(tokens) {
  const isEn = state.lang === 'en';
  const valid = (tokens || []).filter(Boolean);
  if (!valid.length) return;
  try {
    const res = await fetch('/api/undo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokens: valid })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? 'Undone.' : 'واگرد شد.');
    } else {
      showToast(isEn ? 'Could not undo this action.' : 'واگرد این عملیات ممکن نشد.');
    }
  } catch (e) {
    showToast(isEn ? 'Could not undo this action.' : 'واگرد این عملیات ممکن نشد.');
  }
  await refreshAllData();
  if (state.selectedSkill) {
    const updated = state.skills.find(s => s.id === state.selectedSkill.id);
    if (updated) openSkillInspector(updated);
  }
}

/* ---------------- 19. Language & Localization Engine ---------------- */

function initLanguage() {
  const savedLang = localStorage.getItem('skillyar_lang') || 'fa';
  setLanguage(savedLang);

  const faBtn = document.getElementById('langFaBtn');
  if (faBtn) faBtn.onclick = () => setLanguage('fa');

  const enBtn = document.getElementById('langEnBtn');
  if (enBtn) enBtn.onclick = () => setLanguage('en');

  const setFaCard = document.getElementById('settingsChooseFa');
  if (setFaCard) setFaCard.onclick = () => setLanguage('fa');

  const setEnCard = document.getElementById('settingsChooseEn');
  if (setEnCard) setEnCard.onclick = () => setLanguage('en');
}

function updateFilterDropdownOptions(lang) {
  const isEn = lang === 'en';

  // 1. Agent Filter Select
  const agentSelect = document.getElementById('filterAgentSelect');
  if (agentSelect && agentSelect.options.length > 0) {
    const cur = agentSelect.value;
    agentSelect.options[0].text = isEn ? 'All Agents' : 'همه ایجنت‌ها';
    agentSelect.value = cur;
  }

  // 2. Scope Filter Select
  const scopeSelect = document.getElementById('filterScopeSelect');
  if (scopeSelect && scopeSelect.options.length >= 4) {
    const cur = scopeSelect.value;
    scopeSelect.options[0].text = isEn ? 'All Scopes' : 'همه محدوده‌ها';
    scopeSelect.options[1].text = isEn ? 'Global' : 'سراسری';
    scopeSelect.options[2].text = isEn ? 'Project' : 'پروژه';
    scopeSelect.options[3].text = isEn ? 'Multiple' : 'چندگانه';
    scopeSelect.value = cur;
  }

  // 3. Category Filter Select
  const catSelect = document.getElementById('filterCategorySelect');
  if (catSelect && catSelect.options.length >= 8) {
    const cur = catSelect.value;
    catSelect.options[0].text = isEn ? 'All Categories' : 'همه دسته‌ها';
    catSelect.options[1].text = isEn ? 'Design & Anti-Slop' : 'طراحی و ضد-Slop';
    catSelect.options[2].text = isEn ? 'Engineering & Code' : 'مهندسی و معماری';
    catSelect.options[3].text = isEn ? 'Security & Pentest' : 'امنیت و پن‌تست';
    catSelect.options[4].text = isEn ? 'Motion & 3D' : 'موشن و ۳D';
    catSelect.options[5].text = isEn ? 'Docs & Office' : 'اسناد و آفیس';
    catSelect.options[6].text = isEn ? 'Content & Copy' : 'تولید محتوا';
    catSelect.options[7].text = isEn ? 'System & Agents' : 'سیستم و ایجنت';
    catSelect.value = cur;
  }

  // 4. Preset Filter Select
  const presetSelect = document.getElementById('filterPresetSelect');
  if (presetSelect && presetSelect.options.length >= 4) {
    const cur = presetSelect.value;
    presetSelect.options[0].text = isEn ? 'All Scenarios' : 'همه سناریوها';
    presetSelect.options[1].text = isEn ? 'Web & Frontend Bundle' : 'بسته وب و فرانت‌اند';
    presetSelect.options[2].text = isEn ? 'Security & Pentest Bundle' : 'بسته امنیت و پن‌تست';
    presetSelect.options[3].text = isEn ? 'Motion & 3D Bundle' : 'بسته موشن و سه‌بعدی';
    presetSelect.value = cur;
  }

  // 5. Sort Skills Select
  const sortSelect = document.getElementById('sortSkillsSelect');
  if (sortSelect && sortSelect.options.length >= 4) {
    const cur = sortSelect.value;
    sortSelect.options[0].text = isEn ? 'Name (A-Z)' : 'نام (الف-ی)';
    sortSelect.options[1].text = isEn ? 'Name (Z-A)' : 'نام (ی-الف)';
    sortSelect.options[2].text = isEn ? 'Most Installed' : 'بیشترین نصب';
    sortSelect.options[3].text = isEn ? 'Recently Updated' : 'به‌روزرسانی اخیر';
    sortSelect.value = cur;
  }

  // 6. Project Selector
  const projSelect = document.getElementById('projectSelector');
  if (projSelect && projSelect.options.length > 0) {
    const cur = projSelect.value;
    projSelect.options[0].text = isEn ? 'Current Project (skill-pilot)' : 'پروژه فعلی (skill-pilot)';
    projSelect.value = cur;
  }
}

function setLanguage(lang) {
  if (lang !== 'fa' && lang !== 'en') lang = 'fa';
  state.lang = lang;
  localStorage.setItem('skillyar_lang', lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'fa' ? 'rtl' : 'ltr');
  window.skillyarDesktop?.setLanguage?.(lang);
  applyControlLabels();

  // Update header buttons
  const faBtn = document.getElementById('langFaBtn');
  const enBtn = document.getElementById('langEnBtn');
  if (faBtn && enBtn) {
    if (lang === 'fa') {
      faBtn.classList.add('active');
      enBtn.classList.remove('active');
    } else {
      faBtn.classList.remove('active');
      enBtn.classList.add('active');
    }
  }

  // Update settings selection cards
  const setFaCard = document.getElementById('settingsChooseFa');
  const setEnCard = document.getElementById('settingsChooseEn');
  if (setFaCard && setEnCard) {
    if (lang === 'fa') {
      setFaCard.classList.add('active');
      setEnCard.classList.remove('active');
    } else {
      setFaCard.classList.remove('active');
      setEnCard.classList.add('active');
    }
  }

  // Update all data-i18n elements
  const dict = I18N[lang] || I18N.fa;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerText = dict[key];
    }
  });

  // Update all data-i18n-placeholder elements
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  applyStaticTranslations(lang);
  window.Features?.onLanguage();

  // Update dynamic dropdown filter options
  updateFilterDropdownOptions(lang);

  // Update search bar placeholder
  const searchPlaceholderEl = document.getElementById('toolbarSearchPlaceholder');
  if (searchPlaceholderEl) {
    searchPlaceholderEl.innerText = dict.toolbar_search_placeholder;
  }

  // Update palette search placeholder
  const palInp = document.getElementById('paletteInput');
  if (palInp) {
    palInp.placeholder = lang === 'en' ? 'Search all skills, agents, actions... (ESC to close)' : 'جستجو در تمام مهارت‌ها، ایجنت‌ها، اقدامات...';
  }

  // Update root breadcrumb
  const rootCrumb = document.getElementById('toolbarRootBreadcrumb');
  if (rootCrumb) {
    rootCrumb.innerText = dict.breadcrumb_root;
  }

  // Update top add skill button text
  const topNewSkillTxt = document.getElementById('topAddSkillTxt');
  if (topNewSkillTxt) {
    topNewSkillTxt.innerText = dict.top_new_skill;
  }

  // Update header toolbar accessible titles and aria-labels (HIG Lens 1)
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn && dict.theme_toggle_title) {
    themeBtn.title = dict.theme_toggle_title;
    themeBtn.setAttribute('aria-label', dict.theme_toggle_aria);
  }
  const typoBtn = document.getElementById('typographyBtn');
  if (typoBtn && dict.typography_title) {
    typoBtn.title = dict.typography_title;
    typoBtn.setAttribute('aria-label', dict.typography_aria);
  }
  const rescanBtn = document.getElementById('rescanBtn');
  if (rescanBtn && dict.rescan_title) {
    rescanBtn.title = dict.rescan_title;
    rescanBtn.setAttribute('aria-label', dict.rescan_aria);
  }
  const mobBtn = document.getElementById('mobileMenuBtn');
  if (mobBtn && dict.mobile_menu_aria) {
    mobBtn.setAttribute('aria-label', dict.mobile_menu_aria);
  }
  const disBtn = document.getElementById('remoteAnnouncementDismissBtn');
  if (disBtn && dict.banner_dismiss_title) {
    disBtn.title = dict.banner_dismiss_title;
    disBtn.setAttribute('aria-label', dict.banner_dismiss_aria);
  }
  const clrBtn = document.getElementById('clearMySkillsSearch');
  if (clrBtn && dict.search_clear_title) {
    clrBtn.title = dict.search_clear_title;
    clrBtn.setAttribute('aria-label', dict.search_clear_aria);
  }

  // Update breadcrumb and active views
  updateToolbarBreadcrumb();
  updateGlobalCounters();
  renderActiveView();

  if (currentActiveAnnouncement) {
    displayRemoteAnnouncementIfAvailable([currentActiveAnnouncement]);
  }

  if (window.SkillyarIcons) {
    window.SkillyarIcons.refresh();
  }
}

function toggleLanguage() {
  setLanguage(state.lang === 'fa' ? 'en' : 'fa');
}

/* ---------------- Remote Content, Announcements & Catalog Updates ---------------- */

let currentActiveAnnouncement = null;

async function initRemoteContent() {
  try {
    const res = await fetch('/api/content/announcements');
    if (res.ok) {
      const anns = await res.json();
      displayRemoteAnnouncementIfAvailable(anns);
    }
  } catch (e) {
    console.warn('Could not fetch announcements:', e);
  }

  try {
    const res = await fetch('/api/content/manifest');
    if (res.ok) {
      const manifest = await res.json();
      const verEl = document.getElementById('clientCatalogVersion');
      if (verEl && manifest.publication_version) {
        verEl.textContent = manifest.publication_version;
      }
    }
  } catch (e) {
    console.warn('Could not fetch manifest:', e);
  }

  const autoSync = localStorage.getItem('skillyar_auto_refresh_catalog') !== 'false';
  const autoCheckbox = document.getElementById('clientAutoRefreshCatalog');
  if (autoCheckbox) autoCheckbox.checked = autoSync;
  if (autoSync) {
    checkRemoteCatalogUpdates(true /* isSilent */);
  }
}

function displayRemoteAnnouncementIfAvailable(announcements) {
  if (!Array.isArray(announcements) || announcements.length === 0) return;
  const dismissed = JSON.parse(localStorage.getItem('skillyar_dismissed_announcements') || '[]');
  
  const active = announcements.find(a => (a.status === 'active' || a.active !== false) && !dismissed.includes(a.id));
  if (!active) {
    const banner = document.getElementById('remoteAnnouncementBanner');
    if (banner) banner.classList.add('hidden');
    return;
  }

  currentActiveAnnouncement = active;
  const banner = document.getElementById('remoteAnnouncementBanner');
  const icon = document.getElementById('remoteAnnouncementIcon');
  const title = document.getElementById('remoteAnnouncementTitle');
  const msg = document.getElementById('remoteAnnouncementMessage');
  const link = document.getElementById('remoteAnnouncementActionLink');

  if (icon) {
    const iconNames = { info: 'info', tip: 'sparkles', feature: 'zap', warning: 'alert-triangle', update: 'refresh-cw' };
    const iconName = iconNames[active.type] || 'megaphone';
    if (window.SkillyarIcons) {
      icon.innerHTML = window.SkillyarIcons.getSvg(iconName, { size: 16 });
    } else {
      icon.textContent = active.type === 'warning' ? '!' : 'i';
    }
  }
  const isFa = state.lang === 'fa';
  if (title) title.textContent = (isFa && active.title_fa) ? active.title_fa : (active.title || '');
  if (msg) msg.textContent = (isFa && active.body_fa) ? active.body_fa : (active.body || active.message || '');
  if (link) {
    if (active.action_url) {
      link.href = active.action_url;
      link.textContent = (isFa && active.action_label_fa) ? active.action_label_fa : (active.action_label || (isFa ? 'مشاهده مستندات' : 'Documentation'));
      link.classList.remove('hidden');
    } else {
      link.classList.add('hidden');
    }
  }

  if (banner) banner.classList.remove('hidden');
}

function dismissCurrentAnnouncement() {
  if (!currentActiveAnnouncement) return;
  const dismissed = JSON.parse(localStorage.getItem('skillyar_dismissed_announcements') || '[]');
  if (!dismissed.includes(currentActiveAnnouncement.id)) {
    dismissed.push(currentActiveAnnouncement.id);
    localStorage.setItem('skillyar_dismissed_announcements', JSON.stringify(dismissed));
  }
  const banner = document.getElementById('remoteAnnouncementBanner');
  if (banner) banner.classList.add('hidden');
}

async function checkRemoteCatalogUpdates(isSilent = false) {
  const btn = document.getElementById('btnCheckCatalogUpdates');
  const btnText = document.getElementById('btnCheckCatalogUpdatesText');
  if (!isSilent && btn && btnText) {
    btn.disabled = true;
    btnText.textContent = state.lang === 'en' ? 'Checking...' : 'در حال بررسی...';
  }

  try {
    const res = await fetch('/api/content/refresh', { method: 'POST' });
    const data = await res.json();
    if (res.ok && data.status === 'ok') {
      const verEl = document.getElementById('clientCatalogVersion');
      const intEl = document.getElementById('clientCatalogIntegrity');
      const syncEl = document.getElementById('clientCatalogLastSync');

      if (verEl && data.publication_version) verEl.textContent = data.publication_version;
      if (intEl) {
        intEl.textContent = state.lang === 'en' ? 'Verified (SHA-256)' : 'تأییدشده با هش SHA-256';
        intEl.className = 'sync-metric-val text-success';
      }
      if (syncEl) syncEl.textContent = new Date().toLocaleTimeString(state.lang === 'en' ? 'en-US' : 'fa-IR');

      if (!isSilent) {
        showToast(state.lang === 'en' ? 'Catalog and announcements successfully verified & updated.' : 'کاتالوگ و اعلانات با موفقیت بررسی و تأیید شدند.');
      }
    } else {
      if (!isSilent) {
        showToast(state.lang === 'en' ? 'Integrity check failed: cached offline catalog preserved.' : 'خطای راستی‌آزمایی: نسخه محلی کاتالوگ حفظ شد.');
      }
    }
  } catch (err) {
    if (!isSilent) {
      showToast(state.lang === 'en' ? 'Offline: cached catalog preserved.' : 'حالت آفلاین: کاتالوگ ذخیره‌شده حفظ گردید.');
    }
  } finally {
    if (!isSilent && btn && btnText) {
      btn.disabled = false;
      btnText.textContent = state.lang === 'en' ? 'Check for Catalog Updates' : 'بررسی به‌روزرسانی کاتالوگ و اعلانات';
    }
  }
}

function toggleAutoRefreshCatalog(checked) {
  localStorage.setItem('skillyar_auto_refresh_catalog', checked ? 'true' : 'false');
}

/* ==========================================================================
   DESKTOP PARITY ENGINE: PRESETS, WORKSPACES, CENTRAL LIBRARY & GIT SNAPSHOTS
   ========================================================================== */

state.deployMode = 'copy';
state.presetDeployMode = 'copy';
state.presets = [];
state.workspaces = [];
state.librarySkills = [];

async function renderOverviewDesktopSections() {
  const isEn = state.lang === 'en';

  // 0. Health & Token Budget Monitor (Idea 2)
  renderSkillsHealthSection();

  // 1. Presets Grid
  const presetsGrid = document.getElementById('overviewPresetsGrid');
  if (presetsGrid) {
    try {
      const res = await fetch('/api/presets');
      const data = await res.json();
      state.presets = data.presets || [];
      if (state.presets.length === 0) {
        presetsGrid.innerHTML = `<div style="color: hsl(var(--muted-foreground)); font-size: 0.85rem;">${isEn ? 'No presets defined yet.' : 'هنوز بسته‌ای تعریف نشده است.'}</div>`;
      } else {
        presetsGrid.innerHTML = state.presets.map(p => {
          let pName = p.name.replace(/\s*\([A-Za-z][A-Za-z0-9 &\/.+\-]*\)\s*$/, '');
          let pDesc = p.description || '';
          if (isEn) {
            if (p.name.includes('توسعه وب')) {
              pName = 'Web & UI Engineering';
              pDesc = 'Tailwind CSS, React, clean layouts, anti-slop guidelines, and web components.';
            } else if (p.name.includes('تست نفوذ') || p.name.includes('امنیت')) {
              pName = 'Security & Pentest';
              pDesc = 'Automated OWASP Top 10 penetration testing and vulnerability analysis agents.';
            } else if (p.name.includes('موشن')) {
              pName = 'Motion, 3D & Creative';
              pDesc = 'Smooth 60fps animations, ScrollTriggers, physics, and Three.js.';
            }
          }

          return `
            <div class="preset-card">
              <div class="preset-card-head">
                <div>
                  <h3 class="preset-card-title">${escapeHtml(pName)}</h3>
                  <p class="preset-card-desc">${escapeHtml(pDesc)}</p>
                </div>
                <span class="kpi-glyph" style="color: hsl(var(--primary));"><i data-lucide="${p.icon || 'layers'}"></i></span>
              </div>
              <div class="preset-skills-chips">
                ${(p.skills || []).map(s => `<span class="preset-skill-tag">${escapeHtml(s)}</span>`).join('')}
              </div>
              <div class="preset-actions-row">
                <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground));">${(p.skills || []).length} ${isEn ? 'skills' : 'مهارت'}</span>
                <button class="btn btn-secondary btn-xs" onclick="openPresetActionModal('${p.id}')">
                  <i data-lucide="play"></i>
                  <span>${isEn ? 'Apply to Agent...' : 'اعمال روی ایجنت...'}</span>
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    } catch (e) {
      console.warn('Error loading presets', e);
    }
  }

  // 2. Workspaces Grid
  const workspacesGrid = document.getElementById('overviewWorkspacesGrid');
  if (workspacesGrid) {
    try {
      const res = await fetch('/api/workspaces');
      const data = await res.json();
      state.workspaces = data.workspaces || [];
      if (state.workspaces.length === 0) {
        workspacesGrid.innerHTML = `
          <div style="grid-column: 1 / -1; padding: 18px; border: 1px dashed hsl(var(--border)); border-radius: var(--radius); text-align: center; color: hsl(var(--muted-foreground)); font-size: 0.88rem;">
            ${isEn ? 'No local workspaces registered yet. Click "Scan or Register Workspace" to monitor project-scoped skills.' : 'هنوز هیچ پروژه محلی ثبت نشده است. روی «اسکن یا ثبت پروژه محلی» کلیک کنید تا مهارت‌های پروژه‌ای شناسایی شوند.'}
          </div>
        `;
      } else {
        workspacesGrid.innerHTML = state.workspaces.map(ws => `
          <div class="workspace-card">
            <div class="workspace-card-head">
              <div>
                <h3 class="workspace-card-title">${escapeHtml(ws.name)}</h3>
                <p class="workspace-card-desc" dir="ltr" style="font-family: var(--font-mono); font-size: 0.75rem;">${escapeHtml(ws.path)}</p>
              </div>
              <span class="status-badge-chip installed">${ws.type || 'project'}</span>
            </div>
            <div class="workspace-actions-row">
              <span style="font-size: 0.75rem; color: hsl(var(--muted-foreground));">${isEn ? 'Registered' : 'ثبت‌شده'}</span>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-secondary btn-xs" onclick="quickScanWorkspace('${escapeHtml(ws.path)}')">
                  <i data-lucide="scan"></i>
                  <span>${isEn ? 'Scan' : 'اسکن'}</span>
                </button>
                <button class="btn btn-destructive btn-xs" onclick="deleteWorkspace('${ws.id}')">${isEn ? 'Delete' : 'حذف'}</button>
              </div>
            </div>
          </div>
        `).join('');
      }
    } catch (e) {
      console.warn('Error loading workspaces', e);
    }
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

async function renderDesktopLibraryTab(skill) {
  const container = document.getElementById('fullDetailDesktopContent');
  if (!container) return;
  const isEn = state.lang === 'en';

  container.innerHTML = `<div style="padding: 16px; text-align: center; color: hsl(var(--muted-foreground));">${isEn ? 'Checking central library status...' : 'در حال دریافت وضعیت مخزن مرکزی...'}</div>`;

  let libSkills = [];
  try {
    const res = await fetch('/api/library');
    const data = await res.json();
    libSkills = data.skills || [];
    state.librarySkills = libSkills;
  } catch (e) {}

  const inLib = libSkills.find(l => l.id === skill.id || l.name === skill.name);

  const agentsList = [
    { id: 'antigravity', name: 'Google Antigravity', path: '~/.gemini/config/skills' },
    { id: 'claude-code', name: 'Claude Code', path: '~/.claude/skills' },
    { id: 'cursor', name: 'Cursor AI', path: '~/.cursor/skills' },
    { id: 'codex', name: 'OpenAI Codex', path: '~/.codex/skills' },
    { id: 'gemini-cli', name: 'Gemini CLI', path: '~/.agents/skills' },
    { id: 'opencode', name: 'OpenCode', path: '~/.config/opencode/skills' },
    { id: 'hermes', name: 'Hermes Agent', path: '~/.hermes/skills' }
  ];

  const installations = skill.installations || [];

  container.innerHTML = `
    <div class="library-status-banner ${inLib ? 'in-library' : ''}">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="kpi-glyph" style="color: ${inLib ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'};">
          <i data-lucide="${inLib ? 'check-circle-2' : 'archive'}"></i>
        </span>
        <div>
          <h4 style="margin: 0; font-size: 0.95rem; font-weight: 600;">
            ${inLib ? (isEn ? 'Stored in Central Library (~/.skillyar/library)' : 'مستقر در مخزن کتابخانه مرکزی (~/.skillyar/library)') : (isEn ? 'Not yet imported into Central Library' : 'هنوز به کتابخانه مرکزی منتقل نشده است')}
          </h4>
          <p style="margin: 4px 0 0 0; font-size: 0.8rem; color: hsl(var(--muted-foreground));">
            ${inLib ? (isEn ? `Content hash: ${inLib.content_hash ? inLib.content_hash.slice(0, 16) + '...' : 'local'} • Source: ${inLib.source_type || 'local'}` : `هش محتوا: ${inLib.content_hash ? inLib.content_hash.slice(0, 16) + '...' : 'محلی'} • منبع: ${inLib.source_type || 'local'}`) : (isEn ? 'Adopting to central library makes this skill the canonical reference version deployable across all agents.' : 'با انتقال به کتابخانه مرکزی، این مهارت به عنوان مرجع اصلی ذخیره شده و روی تمام ایجنت‌ها قابل استقرار است.')}
          </p>
        </div>
      </div>
      <div>
        ${!inLib ? `
          <button class="btn btn-primary btn-sm" onclick="adoptSkillToCentralLibrary('${skill.id}', '${escapeBackticks(skill.source_path || (installations[0] && installations[0].path) || '')}')">
            <i data-lucide="plus"></i>
            <span>${isEn ? 'Adopt to Central Library' : 'انتقال به کتابخانه مرکزی'}</span>
          </button>
        ` : `
          <button class="btn btn-secondary btn-xs" onclick="checkUpstreamUpdate('${skill.id}')">
            <i data-lucide="refresh-cw"></i>
            <span>${isEn ? 'Check Upstream Changes' : 'بررسی تغییرات سورس'}</span>
          </button>
        `}
      </div>
    </div>

    <!-- Deployment Mode Option -->
    <div style="margin-top: 10px;">
      <label class="modal-label">${isEn ? 'Default Deployment Mode:' : 'حالت استقرار پیش‌فرض (Deployment Mode):'}</label>
      <div class="library-mode-selector">
        <div class="mode-radio-card ${state.deployMode !== 'symlink' ? 'active' : ''}" id="modeCardCopy" onclick="setSkillDeployMode('copy')">
          <div class="mode-card-title"><i data-lucide="copy"></i><span>${isEn ? 'Standalone Copy (Copy Mode)' : 'کپی مستقل (Copy Mode)'}</span></div>
          <div class="mode-card-desc">${isEn ? 'Files are placed independently in agent folders. Edits in one agent do not affect others.' : 'فایل‌ها مستقلاً در دایرکتوری ایجنت قرار می‌گیرند. تغییر در یک ایجنت روی دیگری اثر ندارد.'}</div>
        </div>
        <div class="mode-radio-card ${state.deployMode === 'symlink' ? 'active' : ''}" id="modeCardSymlink" onclick="setSkillDeployMode('symlink')">
          <div class="mode-card-title"><i data-lucide="link-2"></i><span>${isEn ? 'Direct Symlink (Symlink Mode)' : 'پیوند سیم‌لینک (Symlink Mode)'}</span></div>
          <div class="mode-card-desc">${isEn ? 'Direct link to central library. Saves disk space and synchronizes across all agents immediately.' : 'پیوند مستقیم به مخزن مرکزی. صرفه‌جویی در دیسک و همگام‌سازی لحظه‌ای تمام ایجنت‌ها.'}</div>
        </div>
      </div>
    </div>

    <!-- Multi-Agent Deployment Matrix -->
    <div style="margin-top: 10px;">
      <label class="modal-label">${isEn ? 'Deploy to Local Agents:' : 'استقرار روی ایجنت‌های محلی:'}</label>
      <div class="agent-deploy-list">
        ${agentsList.map(ag => {
          const installed = installations.find(i => i.agent === ag.id);
          return `
            <div class="agent-deploy-row">
              <div>
                <strong>${ag.name}</strong>
                <span style="font-size: 0.75rem; color: hsl(var(--muted-foreground)); font-family: var(--font-mono); margin-right: 8px;">${ag.path}</span>
              </div>
              <div>
                ${installed ? `
                  <button class="btn btn-destructive btn-xs" onclick="executeUndeploySkill('${skill.id}', '${ag.id}')">
                    <i data-lucide="trash-2"></i>
                    <span>${isEn ? 'Remove from Agent' : 'حذف از این ایجنت'}</span>
                  </button>
                ` : `
                  <button class="btn btn-secondary btn-xs" onclick="executeDeploySkill('${skill.id}', '${ag.id}')">
                    <i data-lucide="download"></i>
                    <span>${isEn ? 'Deploy to Agent' : 'استقرار روی ایجنت'}</span>
                  </button>
                `}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Diff & Upstream Area -->
    <div id="skillDiffSection" style="display: none; margin-top: 10px;">
      <label class="modal-label">${isEn ? 'Source Diff Preview (Upstream Diff):' : 'پیش‌نمایش تغییرات سورس (Upstream Diff):'}</label>
      <div class="diff-preview-box" id="skillDiffBox"></div>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function setSkillDeployMode(mode) {
  state.deployMode = mode;
  document.getElementById('modeCardCopy')?.classList.toggle('active', mode === 'copy');
  document.getElementById('modeCardSymlink')?.classList.toggle('active', mode === 'symlink');
}

async function adoptSkillToCentralLibrary(skillId, sourcePath) {
  try {
    showToast('در حال انتقال مهارت به کتابخانه مرکزی...');
    const res = await fetch('/api/library/adopt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ skill_name: skillId, source_path: sourcePath })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast('مهارت با موفقیت به کتابخانه مرکزی منتقل شد.');
      const target = state.skills.find(s => s.id === skillId);
      if (target) renderDesktopLibraryTab(target);
    } else {
      showToast('خطا در انتقال: ' + (data.message || 'نامشخص'));
    }
  } catch (e) {
    showToast('خطا در برقراری ارتباط با سرور.');
  }
}

async function executeDeploySkill(skillId, agentId) {
  try {
    showToast(`در حال استقرار روی ${agentId}...`);
    const res = await fetch('/api/deploy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skill_id: skillId,
        agents: [agentId],
        mode: state.deployMode || 'copy',
        overwrite: true
      })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast('مهارت با موفقیت مستقر شد.');
      await fetchAllData();
      const target = state.skills.find(s => s.id === skillId);
      if (target) renderDesktopLibraryTab(target);
    } else {
      showToast('خطا در استقرار: ' + (data.message || ''));
    }
  } catch (e) {
    showToast('خطا در برقراری ارتباط با سرور.');
  }
}

async function executeUndeploySkill(skillId, agentId) {
  try {
    showToast(`در حال حذف از ${agentId}...`);
    const res = await fetch('/api/undeploy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skill_id: skillId,
        agents: [agentId]
      })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast('مهارت با موفقیت از ایجنت حذف شد.');
      await fetchAllData();
      const target = state.skills.find(s => s.id === skillId);
      if (target) renderDesktopLibraryTab(target);
    } else {
      showToast('خطا در حذف: ' + (data.message || ''));
    }
  } catch (e) {
    showToast('خطا در برقراری ارتباط با سرور.');
  }
}

async function checkUpstreamUpdate(skillId) {
  try {
    showToast('در حال بررسی تغییرات سورس گیت...');
    const [resCheck, resDiff] = await Promise.all([
      fetch(`/api/updates/check?skill_id=${encodeURIComponent(skillId)}`).then(r => r.json()),
      fetch(`/api/updates/diff?skill_id=${encodeURIComponent(skillId)}`).then(r => r.json())
    ]);

    const diffSec = document.getElementById('skillDiffSection');
    const diffBox = document.getElementById('skillDiffBox');

    if (diffSec && diffBox) {
      diffSec.style.display = 'block';
      if (resDiff.diff) {
        diffBox.innerText = resDiff.diff;
      } else {
        diffBox.innerText = 'سورس کاملاً با آخرین کامیت گیت همگام است. تغییری وجود ندارد.';
      }
    }

    if (resCheck.status === 'ok') {
      showToast(resCheck.update_available ? 'نسخه جدید در سورس مخزن شناسایی شد!' : 'مخزن کاملاً به‌روز است.');
    }
  } catch (e) {
    showToast('خطا در بررسی سورس.');
  }
}

function openPresetActionModal(presetId) {
  const modal = document.getElementById('presetActionModalBackdrop');
  const sel = document.getElementById('presetModalSelect');
  if (!modal || !sel) return;
  const isEn = state.lang === 'en';

  sel.innerHTML = (state.presets || []).map(p => {
    let pName = p.name.replace(/\s*\([A-Za-z][A-Za-z0-9 &\/.+\-]*\)\s*$/, '');
    if (isEn) {
      if (p.name.includes('توسعه وب')) pName = 'Web & UI Engineering';
      else if (p.name.includes('تست نفوذ') || p.name.includes('امنیت')) pName = 'Security & Pentest';
      else if (p.name.includes('موشن')) pName = 'Motion, 3D & Creative';
    }
    return `<option value="${p.id}" ${p.id === presetId ? 'selected' : ''}>${escapeHtml(pName)}</option>`;
  }).join('');

  updatePresetModalPreview();
  modal.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();
}

function closePresetModal() {
  const modal = document.getElementById('presetActionModalBackdrop');
  if (modal) modal.style.display = 'none';
}

function setPresetDeployMode(mode) {
  state.presetDeployMode = mode;
  document.getElementById('presetModeCopy')?.classList.toggle('active', mode === 'copy');
  document.getElementById('presetModeSymlink')?.classList.toggle('active', mode === 'symlink');
}

function updatePresetModalPreview() {
  const sel = document.getElementById('presetModalSelect');
  const preview = document.getElementById('presetSkillsPreviewList');
  if (!sel || !preview) return;
  const isEn = state.lang === 'en';

  const current = (state.presets || []).find(p => p.id === sel.value);
  if (current) {
    preview.innerHTML = (current.skills || []).map(s => `
      <span class="preset-skill-tag">${escapeHtml(s)}</span>
    `).join('') || (isEn ? 'No skills in this preset.' : 'هیچ مهارتی در این بسته نیست.');
  }
}

async function executePresetAction(action) {
  const sel = document.getElementById('presetModalSelect');
  const agSel = document.getElementById('presetAgentSelect');
  if (!sel || !agSel) return;
  const isEn = state.lang === 'en';

  const presetId = sel.value;
  const agentId = agSel.value;
  const mode = state.presetDeployMode || 'copy';

  try {
    const endpoint = action === 'apply' ? '/api/presets/apply' : '/api/presets/remove';
    showToast(action === 'apply' ? (isEn ? 'Applying preset to agent...' : 'در حال اعمال بسته روی ایجنت...') : (isEn ? 'Removing preset from agent...' : 'در حال حذف بسته از ایجنت...'));
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        preset_id: presetId,
        agent_id: agentId,
        mode: mode
      })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(action === 'apply' ? (isEn ? 'Preset bundle applied successfully.' : 'بسته با موفقیت روی ایجنت اعمال شد.') : (isEn ? 'Preset bundle removed successfully.' : 'بسته با موفقیت از ایجنت حذف شد.'));
      closePresetModal();
      await fetchAllData();
    } else {
      showToast('Error: ' + (data.message || ''));
    }
  } catch (e) {
    showToast(isEn ? 'Error executing preset action.' : 'خطا در انجام عملیات بسته.');
  }
}

function openWorkspaceScanModal() {
  const modal = document.getElementById('workspaceScanModalBackdrop');
  if (modal) {
    modal.style.display = 'flex';
    const area = document.getElementById('wsScanResultsArea');
    if (area) area.style.display = 'none';
  }
}

function closeWorkspaceModal() {
  const modal = document.getElementById('workspaceScanModalBackdrop');
  if (modal) modal.style.display = 'none';
}

async function browseProjectFolder() {
  const isEn = state.lang === 'en';
  let targetPath = null;
  if (window.skillyarDesktop && window.skillyarDesktop.pickFolder) {
    try {
      const selectedPath = await window.skillyarDesktop.pickFolder();
      if (selectedPath) {
        targetPath = selectedPath;
      }
    } catch (e) {}
  }
  if (!targetPath) {
    const manual = prompt(isEn ? 'Enter macOS directory path of your project:' : 'مسیر دایرکتوری پروژه روی سیستم مک را وارد کنید:');
    if (manual) targetPath = manual;
  }
  if (targetPath) {
    document.getElementById('wsScanProjectPath').value = targetPath;
    const nameInput = document.getElementById('wsScanProjectName');
    if (!nameInput.value) {
      nameInput.value = targetPath.split('/').filter(Boolean).pop() || 'Project';
    }
    // Auto-detect stack on folder select
    runProjectStackDetection();
  }
}

async function runWorkspaceScan() {
  const path = document.getElementById('wsScanProjectPath')?.value.trim();
  const isEn = state.lang === 'en';
  if (!path) {
    showToast(isEn ? 'Please enter project path.' : 'لطفاً مسیر پروژه را وارد کنید.');
    return;
  }
  try {
    showToast(isEn ? 'Scanning agent directories in project...' : 'در حال اسکن پوشه‌های ایجنت در پروژه...');
    const res = await fetch(`/api/workspaces/scan?path=${encodeURIComponent(path)}`);
    const data = await res.json();
    const area = document.getElementById('wsScanResultsArea');
    const content = document.getElementById('wsScanResultsContent');
    if (area && content) {
      area.style.display = 'block';
      const skills = data.discovered_skills || [];
      content.innerHTML = `
        <div style="font-weight: 600; margin-bottom: 6px;">
          ${isEn ? `Discovered skills in project: ${skills.length}` : `تعداد مهارت‌های شناسایی‌شده در پروژه: ${skills.length}`}
        </div>
        <ul style="padding-${isEn ? 'left' : 'right'}: 18px; margin: 0; font-size: 0.85rem; line-height: 1.8;">
          ${skills.length === 0 ? `<li>${isEn ? 'No skills found in project local directories.' : 'هیچ مهارتی در مسیرهای محلی پروژه یافت نشد.'}</li>` : skills.map(s => `
            <li><strong dir="ltr">${escapeHtml(s.name)}</strong> (${isEn ? 'at path: ' : 'در مسیر: '}<code dir="ltr">${escapeHtml(s.path)}</code>)</li>
          `).join('')}
        </ul>
      `;
    }
  } catch (e) {
    showToast(isEn ? 'Error scanning workspace.' : 'خطا در اسکن ورک‌اسپیس.');
  }
}

async function saveWorkspaceProject() {
  const name = document.getElementById('wsScanProjectName')?.value.trim();
  const path = document.getElementById('wsScanProjectPath')?.value.trim();
  const isEn = state.lang === 'en';
  if (!name || !path) {
    showToast(isEn ? 'Please enter project name and directory path.' : 'لطفاً نام و مسیر پروژه را وارد کنید.');
    return;
  }
  try {
    showToast(isEn ? 'Registering workspace project...' : 'در حال ثبت پروژه...');
    const res = await fetch('/api/workspaces/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, path, type: 'project' })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? 'Project successfully added to workspaces.' : 'پروژه با موفقیت به ورک‌اسپیس‌ها اضافه شد.');
      closeWorkspaceModal();
      renderOverviewDesktopSections();
    } else {
      showToast('Error: ' + (data.message || ''));
    }
  } catch (e) {
    showToast(isEn ? 'Error saving workspace.' : 'خطا در ذخیره ورک‌اسپیس.');
  }
}

async function deleteWorkspace(wsId) {
  const isEn = state.lang === 'en';
  if (!confirm(isEn ? 'Are you sure you want to remove this workspace?' : 'آیا از حذف این ورک‌اسپیس از لیست اطمینان دارید؟')) return;
  try {
    const res = await fetch('/api/workspaces/remove', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: wsId })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? 'Workspace removed.' : 'ورک‌اسپیس حذف گردید.');
      renderOverviewDesktopSections();
    }
  } catch (e) {
    showToast('خطا در حذف ورک‌اسپیس.');
  }
}

function quickScanWorkspace(path) {
  openWorkspaceScanModal();
  document.getElementById('wsScanProjectPath').value = path;
  runWorkspaceScan();
}

/* ---------------- Idea 2: Skills Health & Token Budget ---------------- */

async function renderSkillsHealthSection() {
  const isEn = state.lang === 'en';
  const badgeEl = document.getElementById('overviewHealthBadge');
  const scoreValEl = document.getElementById('overviewHealthScoreVal');
  const totalTokensEl = document.getElementById('totalActiveTokensVal');
  const activeSkillsCountEl = document.getElementById('activeSkillsCountVal');
  const claudeProgEl = document.getElementById('claudeTokensProgress');
  const claudeHintEl = document.getElementById('claudeTokensHint');
  const cursorProgEl = document.getElementById('cursorTokensProgress');
  const cursorPercentEl = document.getElementById('cursorTokensPercent');
  const collisionsListEl = document.getElementById('overviewCollisionsList');

  try {
    const res = await fetch('/api/skills/health');
    const data = await res.json();
    if (data.status !== 'ok') return;

    const score = data.health_score || 95;
    if (scoreValEl) scoreValEl.innerText = `${score}/100`;

    if (badgeEl) {
      badgeEl.classList.remove('status-warning', 'status-danger');
      if (score < 60) badgeEl.classList.add('status-danger');
      else if (score < 85) badgeEl.classList.add('status-warning');
    }

    const tokens = data.total_estimated_tokens || 0;
    if (totalTokensEl) totalTokensEl.innerText = `${tokens.toLocaleString()} ${isEn ? 'tokens' : 'توکن'}`;
    if (activeSkillsCountEl) activeSkillsCountEl.innerText = `${data.active_skills || 0} ${isEn ? 'active skills' : 'مهارت فعال'}`;

    // Claude budget (200k tokens)
    const claudePct = Math.min(100, Math.round((tokens / 200000) * 100));
    if (claudeProgEl) claudeProgEl.style.width = `${Math.max(2, claudePct)}%`;
    if (claudeHintEl) claudeHintEl.innerText = isEn 
      ? `${claudePct}% of Claude 200k context window utilized` 
      : `${claudePct}٪ از کانتکست ۲۰۰ هزارتایی کلود اشغال شده است`;

    // Cursor rules limit (typically 8,000 tokens threshold)
    const cursorPct = Math.min(100, Math.round((tokens / 8000) * 100));
    if (cursorPercentEl) cursorPercentEl.innerText = `${cursorPct}%`;
    if (cursorProgEl) {
      cursorProgEl.style.width = `${Math.max(3, cursorPct)}%`;
      cursorProgEl.classList.remove('fill-emerald', 'fill-warning', 'fill-danger');
      if (cursorPct > 75) cursorProgEl.classList.add('fill-danger');
      else if (cursorPct > 40) cursorProgEl.classList.add('fill-warning');
      else cursorProgEl.classList.add('fill-emerald');
    }

    // Collisions stream
    if (collisionsListEl) {
      const collisions = data.collisions || [];
      if (collisions.length === 0) {
        collisionsListEl.innerHTML = `
          <div class="no-collision-state">
            <span style="display: inline-flex; align-items: center; gap: 6px;">
              ${window.SkillyarIcons ? window.SkillyarIcons.getSvg('check-circle', { size: 16 }) : '✓'}
              ${isEn ? 'No directive conflicts detected across active skills.' : 'هیچ تداخل یا تناقض دستوری بین مهارت‌های فعال وجود ندارد.'}
            </span>
          </div>`;
      } else {
        collisionsListEl.innerHTML = collisions.map(c => `
          <div class="collision-item">
            <div class="collision-head">
              <span>⚠️ ${escapeHtml(c.type || 'تداخل')}</span>
              <span style="font-size: 0.72rem; color: #f59e0b;">${(c.skills || []).join(' × ')}</span>
            </div>
            <div class="collision-desc">${escapeHtml(c.description || c.recommendation || '')}</div>
          </div>
        `).join('');
      }
    }

    if (window.lucide) window.lucide.createIcons();
  } catch (err) {
    console.warn('Error loading skills health:', err);
  }
}

/* ---------------- Idea 1: Smart Project Stack Detector ---------------- */

async function runProjectStackDetection() {
  const isEn = state.lang === 'en';
  const pathInput = document.getElementById('wsScanProjectPath');
  const projectPath = (pathInput ? pathInput.value : '').trim();
  const btn = document.getElementById('btnRunStackDetect');
  const resultsArea = document.getElementById('stackDetectionResults');
  const chipsEl = document.getElementById('detectedFrameworksChips');
  const recGrid = document.getElementById('recommendedSkillsList');

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span style="display:inline-flex; align-items:center; gap:6px;">${isEn ? 'Analyzing stack...' : 'در حال تحلیل عمیق استک...'}</span>`;
  }

  try {
    const res = await fetch(`/api/workspaces/detect-stack?path=${encodeURIComponent(projectPath)}`);
    const data = await res.json();

    if (resultsArea) resultsArea.style.display = 'block';

    const stack = data.detected_stack || [];
    if (chipsEl) {
      if (stack.length === 0) {
        chipsEl.innerHTML = `<span style="font-size: 0.76rem; color: var(--text-muted);">${isEn ? 'No recognizable manifest found. Generic stack assumed.' : 'مانیفست شناخته‌شده‌ای یافت نشد. استک عمومی در نظر گرفته شد.'}</span>`;
      } else {
        chipsEl.innerHTML = stack.map(item => `
          <span class="stack-chip">
            <strong>${escapeHtml(item.name || item.framework)}</strong>
            <span style="opacity: 0.7; font-size: 0.68rem;">(${escapeHtml(item.file || item.manifest || 'manifest')})</span>
          </span>
        `).join('');
      }
    }

    const recs = data.recommendations || [];
    if (recGrid) {
      if (recs.length === 0) {
        recGrid.innerHTML = `<div style="grid-column: 1/-1; font-size: 0.78rem; color: var(--text-muted);">${isEn ? 'All matching skills are already installed or no specific match found.' : 'تمام مهارت‌های منطبق با این استک از قبل فعال هستند یا مهارت خاصی پیشنهاد نشد.'}</div>`;
      } else {
        recGrid.innerHTML = recs.map(rec => `
          <div class="rec-skill-card">
            <div class="rec-skill-header">
              <span class="rec-skill-name">${escapeHtml(rec.skill_name || rec.name)}</span>
              <span class="rec-skill-match">${escapeHtml(rec.matched_tech || rec.matched_stack || 'Matched')}</span>
            </div>
            <div class="rec-skill-reason">${escapeHtml(rec.reason || '')}</div>
            <button type="button" class="btn btn-secondary btn-xs" onclick="installRecommendedSkillToProject('${escapeHtml(rec.skill_id || rec.id)}')">
              <span>${isEn ? 'Install to Agents' : 'نصب روی ایجنت‌های پروژه'}</span>
            </button>
          </div>
        `).join('');
      }
    }

    if (window.lucide) window.lucide.createIcons();
  } catch (err) {
    console.error('Stack detection error:', err);
    showToast(isEn ? 'Stack detection failed.' : 'خطا در تشخیص استک پروژه.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<span>${isEn ? 'Detect Stack & Recommend' : 'تشخیص استک و پیشنهاد مهارت'}</span>`;
    }
  }
}

function installRecommendedSkillToProject(skillId) {
  openInstallDialogById(skillId);
}

/* ---------------- Idea 6: Visual Git Diff Modal ---------------- */

let currentDiffSkillId = null;

async function openDiffModal(skillId) {
  const isEn = state.lang === 'en';
  currentDiffSkillId = skillId;
  const modal = document.getElementById('gitDiffModalBackdrop');
  const codeViewer = document.getElementById('diffCodeViewer');
  const badge = document.getElementById('diffSkillIdBadge');
  const addStat = document.getElementById('diffStatAdd');
  const delStat = document.getElementById('diffStatDel');

  if (badge) badge.innerText = `Skill: ${skillId}`;
  if (codeViewer) codeViewer.innerHTML = `<code>${isEn ? 'Loading git diff...' : 'در حال دریافت دیف گیت...'}</code>`;
  if (modal) {
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
  }

  try {
    const res = await fetch(`/api/updates/diff?skill_id=${encodeURIComponent(skillId)}`);
    const data = await res.json();
    const rawDiff = data.diff || '';

    let addCount = 0;
    let delCount = 0;

    const lines = rawDiff.split('\n');
    const formattedLines = lines.map(line => {
      if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('@@')) {
        return `<span class="diff-line-header">${escapeHtml(line)}</span>`;
      } else if (line.startsWith('+')) {
        addCount++;
        return `<span class="diff-line-add">${escapeHtml(line)}</span>`;
      } else if (line.startsWith('-')) {
        delCount++;
        return `<span class="diff-line-del">${escapeHtml(line)}</span>`;
      }
      return `<span>${escapeHtml(line)}</span>`;
    });

    if (addStat) addStat.innerText = `+${addCount}`;
    if (delStat) delStat.innerText = `-${delCount}`;
    if (codeViewer) codeViewer.innerHTML = `<code>${formattedLines.join('')}</code>`;

  } catch (err) {
    console.error('Error fetching diff:', err);
    if (codeViewer) codeViewer.innerHTML = `<code style="color: #ef4444;">${isEn ? 'Failed to load diff.' : 'خطا در بارگذاری دیف گیت.'}</code>`;
  }
}

function closeDiffModal() {
  const modal = document.getElementById('gitDiffModalBackdrop');
  if (modal) {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  }
  currentDiffSkillId = null;
}

async function syncUpstreamFromModal() {
  const isEn = state.lang === 'en';
  if (!currentDiffSkillId) return;
  const btn = document.getElementById('btnSyncUpstream');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span>${isEn ? 'Syncing...' : 'در حال همگام‌سازی...'}</span>`;
  }

  try {
    const res = await fetch('/api/updates/pull', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ skill_id: currentDiffSkillId })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? `Skill "${currentDiffSkillId}" updated with safety backup.` : `مهارت «${currentDiffSkillId}» با موفقیت همگام‌سازی شد و نسخه پشتیبان امن ایجاد گردید.`);
      closeDiffModal();
      await refreshAllData();
    } else {
      showToast(data.message || (isEn ? 'Sync failed.' : 'خطا در همگام‌سازی.'));
    }
  } catch (err) {
    console.error('Sync upstream error:', err);
    showToast(isEn ? 'Network error during sync.' : 'خطای ارتباط در حین همگام‌سازی.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<span>${isEn ? 'Sync & Update' : 'همگام‌سازی و اعمال تغییرات (Sync & Update)'}</span>`;
    }
  }
}

async function refreshBackupSettingsUI() {
  const panel = document.getElementById('settingsBackupPanel');
  if (!panel) return;

  try {
    const [resStatus, resVersions] = await Promise.all([
      fetch('/api/backup/status').then(r => r.json()),
      fetch('/api/backup/versions').then(r => r.json())
    ]);

    const snapshots = resVersions.snapshots || [];
    const isEn = state.lang === 'en';

    panel.innerHTML = `
      <div class="backup-stats-strip" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; padding: 6px 0 16px 0; border-bottom: 1px solid hsl(var(--border)); margin-bottom: 16px;">
        <div>
          <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground)); display: block; margin-bottom: 4px;">${isEn ? 'Backup Snapshots:' : 'تعداد نسخه‌های پشتیبان:'}</span>
          <div style="font-size: 1.15rem; font-weight: 700; color: hsl(var(--foreground)); font-family: var(--font-mono);">${resStatus.snapshots_count || 0} <span style="font-size: 0.82rem; font-weight: 500; color: hsl(var(--muted-foreground));">${isEn ? 'snapshots' : 'نسخه'}</span></div>
        </div>
        <div>
          <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground)); display: block; margin-bottom: 4px;">${isEn ? 'Unsaved Changes:' : 'تغییرات ذخیره‌نشده:'}</span>
          <div style="font-size: 1.15rem; font-weight: 700; color: ${resStatus.uncommitted_changes > 0 ? 'hsl(var(--amber))' : 'hsl(var(--emerald))'}; font-family: var(--font-mono);">
            ${resStatus.uncommitted_changes || 0} <span style="font-size: 0.82rem; font-weight: 500; color: hsl(var(--muted-foreground));">${isEn ? 'files' : 'فایل'}</span>
          </div>
        </div>
        <div>
          <span style="font-size: 0.78rem; color: hsl(var(--muted-foreground)); display: block; margin-bottom: 4px;">${isEn ? 'Git Repository Type:' : 'نوع مخزن گیت:'}</span>
          <div style="font-size: 0.88rem; font-weight: 600; color: hsl(var(--foreground)); margin-top: 4px;">${isEn ? 'Local Repo (~/.skillyar)' : 'مخزن محلی (~/.skillyar)'}</div>
        </div>
      </div>

      <div class="backup-snapshot-container">
        <div style="font-weight: 600; font-size: 0.82rem; color: hsl(var(--muted-foreground)); margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between;">
          <span>${isEn ? 'Recent Snapshot History & Rollback' : 'تاریخچه اسنپ‌شات‌های اخیر و امکان بازگردانی (Rollback)'}</span>
          <span style="font-size: 0.75rem; font-family: var(--font-mono);">${snapshots.length} ${isEn ? 'total' : 'کل'}</span>
        </div>
        <div style="border: 1px solid hsl(var(--border)); border-radius: var(--radius); background: hsl(var(--card)); overflow: hidden;">
        ${snapshots.length === 0 ? `
          <div style="padding: 16px; text-align: center; color: hsl(var(--muted-foreground)); font-size: 0.85rem;">${isEn ? 'No snapshot backups created yet.' : 'هنوز هیچ نسخه اسنپ‌شاتی ثبت نشده است.'}</div>
        ` : snapshots.slice(0, 5).map(snap => `
          <div class="backup-snapshot-item">
            <div>
              <span style="font-family: var(--font-mono); font-weight: 600; font-size: 0.8rem; color: hsl(var(--primary));">${snap.tag}</span>
              <p style="margin: 2px 0 0 0; font-size: 0.8rem; color: hsl(var(--foreground));">${escapeHtml(snap.message)}</p>
              <span style="font-size: 0.72rem; color: hsl(var(--muted-foreground)); font-family: var(--font-mono);">${snap.date}</span>
            </div>
            <button class="btn btn-secondary btn-xs" onclick="triggerRestoreSnapshot('${snap.tag}')">
              <i data-lucide="rotate-ccw"></i>
              <span>${isEn ? 'Restore This Version' : 'بازگردانی به این نسخه'}</span>
            </button>
          </div>
        `).join('')}
        </div>
      </div>
    `;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  } catch (e) {
    console.warn('Error fetching backup status', e);
  }
}

async function triggerManualSnapshot() {
  const isEn = state.lang === 'en';
  const msg = prompt(isEn ? 'Enter description or note for this snapshot:' : 'توضیح یا یادداشت این نسخه پشتیبان را وارد کنید:', isEn ? 'Manual snapshot before changes' : 'پشتیبان دستی قبل از تغییرات');
  if (msg === null) return;
  try {
    showToast(isEn ? 'Creating Git snapshot...' : 'در حال ایجاد اسنپ‌شات گیت...');
    const res = await fetch('/api/backup/snapshot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? `Snapshot created: ${data.tag}` : `اسنپ‌شات با برچسب ${data.tag} ایجاد شد.`);
      refreshBackupSettingsUI();
    } else {
      showToast('Error: ' + (data.message || ''));
    }
  } catch (e) {
    showToast(isEn ? 'Error creating snapshot.' : 'خطا در ثبت اسنپ‌شات.');
  }
}

async function triggerRestoreSnapshot(tag) {
  const isEn = state.lang === 'en';
  if (!confirm(isEn ? `Are you sure you want to restore snapshot "${tag}"? Current changes will be safely committed first.` : `آیا از بازگردانی به اسنپ‌شات «${tag}» اطمینان دارید؟ تغییرات فعلی قبل از بازگردانی در یک اسنپ‌شات ایمنی ذخیره خواهد شد.`)) return;
  try {
    showToast(isEn ? `Restoring to ${tag}...` : `در حال بازگردانی به ${tag}...`);
    const res = await fetch('/api/backup/restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tag })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      showToast(isEn ? 'Restoration completed successfully.' : 'بازگردانی با موفقیت انجام شد.');
      await fetchAllData();
      refreshBackupSettingsUI();
    } else {
      showToast('Error: ' + (data.message || ''));
    }
  } catch (e) {
    showToast(isEn ? 'Error restoring snapshot.' : 'خطا در فرآیند بازگردانی.');
  }
}

/* ---------------- 24. Quick Access System & Launcher Controllers ---------------- */

async function refreshQuickAccessSettingsUI() {
  const card = document.getElementById('settingsQuickAccessCard');
  if (!card) return;

  try {
    const res = await fetch('/api/quick-access/settings');
    if (!res.ok) return;
    const data = await res.json();
    const settings = data.settings || {};

    const widgetToggle = document.getElementById('qaWidgetToggle');
    const autoDismissToggle = document.getElementById('qaAutoDismissToggle');
    const edgeSelect = document.getElementById('qaEdgeSelect');
    const subcontrols = document.getElementById('qaWidgetSubcontrols');
    const shortcutKbd = document.getElementById('currentShortcutKbd');
    const statusBadge = document.getElementById('shortcutStatusBadge');

    if (widgetToggle) widgetToggle.checked = !!settings.widgetEnabled;
    if (autoDismissToggle) autoDismissToggle.checked = settings.autoDismissOnCopy !== false;
    if (edgeSelect) edgeSelect.value = settings.widgetEdge || 'right';
    if (subcontrols) subcontrols.style.display = settings.widgetEnabled ? 'flex' : 'none';

    const isMac = navigator.platform?.toUpperCase().indexOf('MAC') >= 0 || navigator.userAgent?.indexOf('Mac') >= 0;
    let dispShortcut = '⌘ + Shift + K';
    if (!isMac) dispShortcut = 'Ctrl + Shift + K';
    if (shortcutKbd) shortcutKbd.textContent = dispShortcut;

    // Check shortcut registration status if running inside desktop Electron
    if (window.skillyarQuickAccess && window.skillyarQuickAccess.checkShortcut) {
      const checkRes = await window.skillyarQuickAccess.checkShortcut(settings.shortcut);
      if (statusBadge) {
        if (checkRes.registered) {
          statusBadge.className = 'status-badge-chip installed';
          statusBadge.textContent = state.lang === 'en' ? 'Registered in OS' : 'ثبت‌شده در سیستم‌عامل';
        } else {
          statusBadge.className = 'status-badge-chip issue';
          statusBadge.textContent = state.lang === 'en' ? 'Shortcut Inactive' : 'غیرفعال یا در حال استفاده';
        }
      }
    }
  } catch (e) {
    console.warn('Failed to refresh quick access settings UI:', e);
  }
}

async function testQuickLauncher() {
  if (window.skillyarQuickAccess && window.skillyarQuickAccess.showLauncher) {
    await window.skillyarQuickAccess.showLauncher();
  } else {
    const popup = window.open('/quick-launcher.html', 'skillyar_quick_launcher', 'width=620,height=420,centerscreen=yes');
    if (popup) popup.focus();
  }
}

async function toggleFloatingWidget(enabled) {
  try {
    const res = await fetch('/api/quick-access/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ widgetEnabled: enabled })
    });
    if (res.ok) {
      const subcontrols = document.getElementById('qaWidgetSubcontrols');
      if (subcontrols) subcontrols.style.display = enabled ? 'flex' : 'none';

      if (window.skillyarQuickAccess && window.skillyarQuickAccess.toggleWidget) {
        await window.skillyarQuickAccess.toggleWidget(enabled);
      }
      showToast(state.lang === 'en' 
        ? (enabled ? 'Floating widget enabled.' : 'Floating widget disabled.')
        : (enabled ? 'ویجت شناور فعال شد.' : 'ویجت شناور غیرفعال شد.')
      );
    }
  } catch (e) {
    console.error('Failed to toggle widget:', e);
  }
}

async function changeWidgetEdge(edge) {
  try {
    const res = await fetch('/api/quick-access/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ widgetEdge: edge })
    });
    if (res.ok && window.skillyarQuickAccess && window.skillyarQuickAccess.updateWidgetBounds) {
      await window.skillyarQuickAccess.updateWidgetBounds({ edge });
    }
  } catch (e) {
    console.error('Failed to change widget edge:', e);
  }
}

async function resetWidgetPosition() {
  try {
    const res = await fetch('/api/quick-access/reset-position', { method: 'POST' });
    if (res.ok) {
      if (window.skillyarQuickAccess && window.skillyarQuickAccess.resetWidgetPosition) {
        await window.skillyarQuickAccess.resetWidgetPosition();
      }
      const edgeSelect = document.getElementById('qaEdgeSelect');
      if (edgeSelect) edgeSelect.value = 'right';
      showToast(state.lang === 'en' ? 'Widget position reset to default.' : 'موقعیت ویجت بازنشانی شد.');
    }
  } catch (e) {
    console.error('Failed to reset widget position:', e);
  }
}

async function toggleAutoDismiss(enabled) {
  try {
    await fetch('/api/quick-access/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ autoDismissOnCopy: enabled })
    });
  } catch (e) {
    console.error('Failed to toggle auto dismiss:', e);
  }
}

// Global Quick Access IPC Listener (Deep-linking)
if (window.skillyarDesktop && window.skillyarDesktop.onNavigateSkill) {
  window.skillyarDesktop.onNavigateSkill(({ skillId, view }) => {
    if (view) switchView(view);
    if (skillId) {
      setTimeout(() => {
        openSkillDetailModal(skillId);
      }, 150);
    }
  });
}

// macOS Native Menu Bar Navigation Listener
if (window.skillyarDesktop && window.skillyarDesktop.onNavigateView) {
  window.skillyarDesktop.onNavigateView((viewId) => {
    if (viewId === 'search') {
      openCommandPalette();
    } else if (viewId === 'newSkill') {
      openNewSkillModal();
    } else if (viewId === 'toggleSidebar') {
      toggleSidebar();
    } else if (viewId) {
      switchView(viewId);
    }
  });
}

// macOS Native Menu Bar Rescan Listener
if (window.skillyarDesktop && window.skillyarDesktop.onRescanRequested) {
  window.skillyarDesktop.onRescanRequested(() => {
    document.getElementById('rescanBtn')?.click();
  });
}

// Browser Mode Pending Open Check on Window Focus
window.addEventListener('focus', async () => {
  try {
    const res = await fetch('/api/quick-access/pending-open');
    if (res.ok) {
      const data = await res.json();
      if (data.pending && data.pending.skill_id) {
        if (data.pending.view) switchView(data.pending.view);
        openSkillDetailModal(data.pending.skill_id);
      }
    }
  } catch (e) {}
});





// Toolbar overflow menu (language, theme, typography, rescan)
function setupToolbarMenu() {
  const btn = document.getElementById('toolbarMoreBtn');
  const menu = document.getElementById('toolbarMenu');
  if (!btn || !menu) return;
  const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const open = () => { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden ? open() : close(); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  menu.querySelectorAll('#themeToggleBtn, #typographyBtn, #rescanBtn').forEach(b => b.addEventListener('click', close));
}


// Scope labels shown in the skills table (backend sends English or Persian values)
function scopeLabel(scope, isEn) {
  const map = {
    Global: ['Global', 'سراسری'], 'سراسری': ['Global', 'سراسری'],
    Builtin: ['Built-in', 'داخلی'],
    Multiple: ['Multiple', 'چندگانه'],
    Project: ['Project', 'پروژه'], 'پروژه': ['Project', 'پروژه']
  };
  const pair = map[scope];
  return pair ? pair[isEn ? 0 : 1] : scope;
}

// Sidebar show/hide (menu: View > Toggle Sidebar, Option-Command-S)
function toggleSidebar(force) {
  const shell = document.querySelector('.app-shell');
  if (!shell) return;
  const collapsed = typeof force === 'boolean' ? force : !shell.classList.contains('sidebar-collapsed');
  shell.classList.toggle('sidebar-collapsed', collapsed);
  const btn = document.getElementById('sidebarToggleBtn');
  if (btn) btn.setAttribute('aria-pressed', String(collapsed));
  try { localStorage.setItem('skillyar_sidebar_collapsed', collapsed ? '1' : '0'); } catch (e) { /* storage unavailable */ }
}

function setupSidebarToggle() {
  const btn = document.getElementById('sidebarToggleBtn');
  if (btn) btn.addEventListener('click', () => toggleSidebar());
  try {
    if (localStorage.getItem('skillyar_sidebar_collapsed') === '1') toggleSidebar(true);
  } catch (e) { /* storage unavailable */ }
  document.addEventListener('keydown', (e) => {
    if (e.metaKey && e.altKey && e.code === 'KeyS') {
      e.preventDefault();
      toggleSidebar();
    }
  });
}

// Desktop bridge: reduce-transparency, and keeping the settings window and main window in sync
function setupDesktopBridge() {
  const root = document.documentElement;
  window.skillyarDesktop?.onReduceTransparency?.((reduce) => root.classList.toggle('reduce-transparency', reduce));

  setupAccentPreference();
  setupDropImport();
  decorateHeadings();

  window.addEventListener('storage', (e) => {
    if (e.key === 'skillyar_lang' && e.newValue && e.newValue !== state.lang) setLanguage(e.newValue);
    if (e.key === 'skillyar-theme' && e.newValue) root.setAttribute('data-theme', e.newValue);
  });
}


/* ---------------- Accessibility layer: dialogs, control labels, table semantics ---------------- */

const CONTROL_LABELS = {
  mySkillsSearchInput: ['جستجو در مهارت‌ها', 'Search skills'],
  qaEdgeSelect: ['لبه پیش‌فرض ویجت روی مانیتور', 'Default widget edge'],
  inspCustomTaskInput: ['وظیفه سفارشی برای ساخت پرامپت', 'Custom task for the prompt'],
  inspPersonalNoteInput: ['یادداشت شخصی درباره این مهارت', 'Personal note about this skill'],
  inspAddTagInput: ['افزودن برچسب جدید', 'Add a tag'],
  paletteInput: ['جستجوی سریع در مهارت‌ها، ایجنت‌ها و اقدامات', 'Quick search skills, agents and actions'],
  presetModalSelect: ['انتخاب سناریو', 'Choose a preset'],
  presetAgentSelect: ['ایجنت مقصد', 'Target agent'],
  wsScanProjectName: ['نام پروژه', 'Project name'],
  wsScanProjectPath: ['مسیر پوشه پروژه', 'Project folder path']
};

function applyControlLabels() {
  const idx = state.lang === 'en' ? 1 : 0;
  for (const [id, pair] of Object.entries(CONTROL_LABELS)) {
    document.getElementById(id)?.setAttribute('aria-label', pair[idx]);
  }
  document.querySelector('.skip-link')?.replaceChildren(state.lang === 'en' ? 'Skip to main content' : 'رفتن به محتوای اصلی');
  document.getElementById('skillsDataTable')?.setAttribute('aria-label', state.lang === 'en' ? 'Skills' : 'فهرست مهارت‌ها');
}

function setupAccessibilityLayer() {
  document.querySelectorAll('#skillsDataTable th, .activity-ledger-table th').forEach(th => th.setAttribute('scope', 'col'));
  applyControlLabels();
  setupDialogFocusManagement();
}

// Each .modal-backdrop is shown/hidden by style.display. Keep aria-hidden in sync (it starts as "true",
// which hid the open dialog from screen readers), move focus in, trap Tab, make the page behind inert,
// and give focus back to whatever opened the dialog.
function setupDialogFocusManagement() {
  const backdrops = [...document.querySelectorAll('.modal-backdrop')];
  const shell = document.querySelector('.app-shell');
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const isOpen = (b) => b.style.display !== 'none' && getComputedStyle(b).display !== 'none';
  const focusables = (root) => [...root.querySelectorAll(FOCUSABLE)].filter(e => e.offsetParent !== null || e === document.activeElement);
  let lastOutside = null;

  const remember = (e) => {
    const target = e && e.type === 'focusin' ? e.target : document.activeElement;
    if (target && target !== document.body && !target.closest('.modal-backdrop')) lastOutside = target;
  };
  // Capture phase: runs before a click/shortcut handler opens the dialog and moves focus.
  document.addEventListener('focusin', remember);
  document.addEventListener('keydown', remember, true);
  document.addEventListener('pointerdown', remember, true);

  const sync = (b) => {
    const open = isOpen(b);
    if ((b.dataset.a11yOpen === '1') === open) return;
    b.dataset.a11yOpen = open ? '1' : '0';
    b.setAttribute('aria-hidden', String(!open));

    if (shell) {
      const anyOpen = backdrops.some(isOpen);
      if (anyOpen && !shell.contains(b)) shell.setAttribute('inert', '');
      else shell.removeAttribute('inert');
    }

    if (open) {
      // The observer runs right after the dialog is shown, before focus moves into it.
      const current = document.activeElement;
      b._returnFocus = (current && current !== document.body && !current.closest('.modal-backdrop')) ? current : lastOutside;
      setTimeout(() => {
        const dialog = b.querySelector('[role="dialog"]') || b;
        if (dialog.contains(document.activeElement)) return;
        (focusables(dialog)[0] || dialog).focus?.();
      }, 0);
    } else {
      const target = b._returnFocus;
      b._returnFocus = null;
      // Let the browser apply the lifted inert state before moving focus back.
      if (target && target.isConnected && target !== document.body) setTimeout(() => target.focus?.(), 0);
    }
  };

  const observer = new MutationObserver((records) => records.forEach(r => sync(r.target)));
  backdrops.forEach(b => {
    b.dataset.a11yOpen = isOpen(b) ? '1' : '0';
    observer.observe(b, { attributes: true, attributeFilter: ['style', 'class'] });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const open = backdrops.filter(isOpen).pop();
    if (!open) return;
    const dialog = open.querySelector('[role="dialog"]') || open;
    const items = focusables(dialog);
    if (!items.length) { e.preventDefault(); dialog.focus?.(); return; }
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  });
}


/* ---------------- Accent color: brand or system ---------------- */

function hexToHsl(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, sat = 0;
  if (max !== min) {
    const d = max - min;
    sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(sat * 100), l: Math.round(l * 100) };
}

function applyAccentPreference(systemHex) {
  const root = document.documentElement;
  const mode = (() => { try { return localStorage.getItem('skillyar_accent') || 'brand'; } catch (e) { return 'brand'; } })();
  const props = ['--primary', '--primary-foreground', '--ring'];
  const hsl = mode === 'system' ? hexToHsl(systemHex) : null;
  if (!hsl) { props.forEach(p => root.style.removeProperty(p)); return; }
  const dark = root.getAttribute('data-theme') !== 'light';
  // Keep the accent legible against both the page and white/black label text.
  const light = dark ? Math.min(Math.max(hsl.l, 52), 66) : Math.min(hsl.l, 38);
  root.style.setProperty('--primary', `${hsl.h} ${Math.max(hsl.s, 55)}% ${light}%`);
  root.style.setProperty('--ring', `${hsl.h} ${Math.max(hsl.s, 55)}% ${light}%`);
  root.style.setProperty('--primary-foreground', dark ? '0 0% 8%' : '0 0% 100%');
}

async function setupAccentPreference() {
  const row = document.getElementById('accentMenuRow');
  const bridge = window.skillyarDesktop;
  if (!row || !bridge?.getAccentColor || bridge.platform !== 'darwin') return;
  row.hidden = false;
  let systemHex = await bridge.getAccentColor();
  const sync = () => {
    const mode = (() => { try { return localStorage.getItem('skillyar_accent') || 'brand'; } catch (e) { return 'brand'; } })();
    document.getElementById('accentBrandBtn')?.classList.toggle('active', mode !== 'system');
    document.getElementById('accentSystemBtn')?.classList.toggle('active', mode === 'system');
    const isEn = state.lang === 'en';
    const label = document.getElementById('accentMenuLabel'); if (label) label.textContent = isEn ? 'Accent color' : 'رنگ تأکید';
    const b = document.getElementById('accentBrandBtn'); if (b) b.textContent = isEn ? 'Brand' : 'برند';
    const sy = document.getElementById('accentSystemBtn'); if (sy) sy.textContent = isEn ? 'System' : 'سیستم';
    applyAccentPreference(systemHex);
  };
  const choose = (mode) => { try { localStorage.setItem('skillyar_accent', mode); } catch (e) { /* storage unavailable */ } sync(); };
  document.getElementById('accentBrandBtn').onclick = () => choose('brand');
  document.getElementById('accentSystemBtn').onclick = () => choose('system');
  bridge.onAccentChanged?.((hex) => { systemHex = hex; sync(); });
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
  sync();
}

/* ---------------- Drag & drop import ---------------- */

function setupDropImport() {
  const overlay = document.getElementById('dropOverlay');
  const bridge = window.skillyarDesktop;
  if (!overlay || !bridge?.getPathForFile) return;
  let depth = 0;
  const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes('Files');
  const show = () => {
    const isEn = state.lang === 'en';
    document.getElementById('dropOverlayTitle').textContent = isEn ? 'Drop to add a skill' : 'رها کنید تا اسکیل اضافه شود';
    document.getElementById('dropOverlayHint').textContent = isEn ? 'A skill folder or a .zip / .skillyar file' : 'پوشه اسکیل یا فایل ‎.zip / ‎.skillyar';
    overlay.hidden = false;
  };
  window.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; e.preventDefault(); depth++; show(); });
  window.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  window.addEventListener('dragleave', (e) => { if (!hasFiles(e)) return; depth = Math.max(0, depth - 1); if (!depth) overlay.hidden = true; });
  window.addEventListener('drop', async (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault(); depth = 0; overlay.hidden = true;
    const isEn = state.lang === 'en';
    const paths = Array.from(e.dataTransfer.files).map(f => bridge.getPathForFile(f)).filter(Boolean);
    let ok = 0, failed = 0;
    for (const p of paths) {
      const isArchive = /\.(zip|skillyar|tar|tgz|tar\.gz)$/i.test(p);
      try {
        const r = await fetch(isArchive ? '/api/import/archive' : '/api/import/folder', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(isArchive ? { archive_path: p } : { source_path: p })
        });
        if (r.ok) ok++; else failed++;
      } catch (err) { failed++; }
    }
    if (!paths.length) return;
    showToast(isEn ? `${ok} added to your library${failed ? `, ${failed} failed` : ''}.` : `${ok} مورد به کتابخانه اضافه شد${failed ? `، ${failed} ناموفق` : ''}.`);
    await refreshAllData();
  });
}

/* ---------------- Settings: privacy card + export/import ---------------- */

function renderSettingsExtraCards() {
  const host = document.getElementById('settingsExtraCards');
  if (!host) return;
  const isEn = state.lang === 'en';
  const facts = isEn ? [
    'The app server listens on this computer only (127.0.0.1), not on your network.',
    'Skills are scanned from your own disk. Nothing is uploaded.',
    'Fonts, icons and scripts are bundled, so the app loads no third-party resources.',
    'The network is used only when you import from a Git URL or open an external link.',
    'Removed skills move to ~/.skillyar/trash for 14 days, so Undo works.'
  ] : [
    'سرور برنامه فقط روی همین کامپیوتر (127.0.0.1) گوش می‌دهد، نه روی شبکه.',
    'اسکیل‌ها از دیسک خودتان خوانده می‌شوند و چیزی آپلود نمی‌شود.',
    'فونت‌ها، آیکون‌ها و اسکریپت‌ها همراه برنامه‌اند و منبع شخص ثالثی بارگذاری نمی‌شود.',
    'شبکه فقط وقتی استفاده می‌شود که از آدرس Git وارد کنید یا لینک خارجی باز کنید.',
    'اسکیل‌های حذف‌شده ۱۴ روز در ~/.skillyar/trash می‌مانند تا «واگرد» کار کند.'
  ];
  const privacyCard = document.getElementById('settingsPrivacyCard');
  if (privacyCard) {
    let list = privacyCard.querySelector('.privacy-facts');
    if (!list) { list = document.createElement('ul'); list.className = 'privacy-facts'; privacyCard.appendChild(list); }
    list.innerHTML = facts.map(f => `<li>${f}</li>`).join('');
  }
  host.innerHTML = `
    <div class="settings-card">
      <div class="settings-card-head"><div class="settings-card-title-wrap">
        <h3 class="settings-card-title" data-ico="download">${isEn ? 'Export and import settings' : 'خروجی و ورودی تنظیمات'}</h3>
        <p class="settings-card-desc">${isEn ? 'Favorites, saved items, notes, tags, saved views and appearance in one file, to move to another Mac.' : 'نشان‌ها، ذخیره‌ها، یادداشت‌ها، برچسب‌ها، نمایش‌های ذخیره‌شده و ظاهر در یک فایل، برای انتقال به مک دیگر.'}</p>
      </div>
      <div class="settings-card-actions">
        <button type="button" class="btn btn-secondary btn-xs" id="exportConfigBtn">${isEn ? 'Export' : 'خروجی'}</button>
        <button type="button" class="btn btn-secondary btn-xs" id="importConfigBtn">${isEn ? 'Import' : 'ورودی'}</button>
        <input type="file" id="importConfigInput" accept="application/json,.json" hidden>
      </div></div>
    </div>`;
  document.getElementById('exportConfigBtn').onclick = exportAppConfig;
  const input = document.getElementById('importConfigInput');
  document.getElementById('importConfigBtn').onclick = () => input.click();
  input.onchange = () => { if (input.files[0]) importAppConfig(input.files[0]); input.value = ''; };
}

const CONFIG_LOCAL_KEYS = ['skillyar_lang', 'skillyar-theme', 'skillyar_saved_views', 'skillyar_accent', 'skillyar_sidebar_collapsed'];

async function exportAppConfig() {
  if (window.Features && !Features.require('config_sync')) return;
  const isEn = state.lang === 'en';
  const local = {};
  CONFIG_LOCAL_KEYS.forEach(k => { try { const v = localStorage.getItem(k); if (v !== null) local[k] = v; } catch (e) { /* skip */ } });
  const data = { app: 'skillyar', version: 1, exported_at: new Date().toISOString(), personal: state.personal || {}, local };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `skillyar-settings-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(isEn ? 'Settings exported.' : 'تنظیمات ذخیره شد.');
}

async function importAppConfig(file) {
  if (window.Features && !Features.require('config_sync')) return;
  const isEn = state.lang === 'en';
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'skillyar') throw new Error('not a Skillyar settings file');
    await fetch('/api/personal/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data.personal || {}) });
    CONFIG_LOCAL_KEYS.forEach(k => { if (data.local && typeof data.local[k] === 'string') { try { localStorage.setItem(k, data.local[k]); } catch (e) { /* skip */ } } });
    showToast(isEn ? 'Settings imported. Reloading...' : 'تنظیمات وارد شد. در حال بارگذاری مجدد...');
    setTimeout(() => location.reload(), 900);
  } catch (e) {
    showToast(isEn ? 'This file is not a valid Skillyar settings file.' : 'این فایل، فایل تنظیمات معتبر اسکیلیار نیست.');
  }
}


/* Rows are real tab stops: Enter or Space on a focused row opens its inspector. */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const row = e.target instanceof Element && e.target.matches('#skillsTableBody > tr[data-skill-id]') ? e.target : null;
  if (!row) return;
  const skill = state.skills.find(sk => sk.id === row.getAttribute('data-skill-id'));
  if (!skill) return;
  e.preventDefault();
  openSkillInspector(skill);
});


/* ---------------- Static HTML strings that have no data-i18n key ---------------- */

const STATIC_EN = {
  'زبان': 'Language', 'فا': 'FA', 'تم تاریک / روشن': 'Dark / light theme', 'فونت و اندازه متن': 'Font and text size',
  'اسکن مجدد دیسک': 'Rescan disk',
  'نمایش/پنهان کردن نوار کناری (⌥⌘S)': 'Show / hide sidebar (⌥⌘S)', 'نمایش یا پنهان کردن نوار کناری': 'Show or hide sidebar',
  'ساخت و ثبت مهارت جدید': 'Create and register a new skill', 'تنظیمات ظاهر و ابزارها': 'Appearance and tools',
  'تغییر زبان به فارسی': 'Switch to Persian', 'تغییر تم تاریک / روشن': 'Toggle dark / light theme', 'تغییر تم': 'Toggle theme',
  'تنظیم فونت‌ها و مقیاس‌ها': 'Fonts and scale', 'تنظیمات تایپوگرافی': 'Typography settings',
  'اسکن مجدد از روی دیسک مک': 'Rescan from the Mac disk', 'اسکن دیسک': 'Rescan disk',
  'مشاهده تمام مهارت‌ها': 'View all skills', 'مشاهده ایجنت‌های متصل': 'View connected agents',
  'مشاهده به‌روزرسانی‌های در دسترس': 'View available updates', 'مشاهده موارد نیازمند بررسی': 'View items that need review',
  'کتابخانه مهارت‌ها': 'Skill library', 'ایجنت‌ها و محیط‌ها': 'Agents and workspaces', 'عملیات و تنظیمات': 'Operations and settings',
  'نمایش‌های ذخیره‌شده': 'Saved views', 'جدول': 'Table', 'ماتریس': 'Matrix', 'نحوه نمایش': 'View mode', 'انتخاب همه': 'Select all',
  'کل توکن‌های فعال:': 'Total active tokens:', 'فشار روی حافظه رول‌های Cursor:': 'Cursor rules memory pressure:',
  'محدوده امن استاندارد: زیر ۴,۰۰۰ توکن برای سرعت پاسخ حداکثری': 'Safe range: under 4,000 tokens for the fastest responses',
  'چه کاری انجام می‌دهد؟': 'What does it do?', 'چه زمانی استفاده کنیم؟': 'When to use it?', 'چگونه استفاده کنیم؟': 'How to use it?',
  'وضعیت و محل نصب روی دیسک': 'Install status and location', 'نشان کردن این مهارت': 'Star this skill', 'ذخیره برای بعد': 'Save for later',
  'درک کارکرد': 'Overview', 'اجرا و پرامپت': 'Run and prompts', 'یادداشت و تگ': 'Notes and tags', 'فنی و ایجنت‌ها': 'Technical and agents',
  'شروع سریع': 'Quick start', 'پروداکشن': 'Production', 'ممیزی': 'Audit', 'جهت ارسال در چت ایجنت': 'To send in the agent chat', 'کپی پرامپت': 'Copy prompt',
  'ساخت پرامپت اختصاصی برای تسک شما': 'Build a prompt for your task', 'هدف خود را بنویسید تا با متدولوژی این مهارت ترکیب شود:': 'Describe your goal to combine it with this skill’s method:',
  'تزریق تسک و ساخت پرامپت': 'Insert task and build prompt', 'یادداشت خصوصی شما': 'Your private note', 'ذخیره محلی': 'Saved locally', 'ذخیره یادداشت': 'Save note',
  'برچسب‌های هدفمند (Purpose Tags)': 'Purpose tags', 'برچسب‌های پیشنهادی سریع:': 'Quick suggested tags:', 'وضعیت نصب روی ایجنت‌ها': 'Install status per agent',
  'پوشه دیسک': 'Disk folder', 'کلیدواژه‌های تریگر واقعی': 'Real trigger keywords', 'ممیزی امنیتی': 'Security audit', 'فایل‌های تشکیل‌دهنده': 'Files',
  'شناسنامه کامل فنی': 'Full technical spec', 'رفع ایراد و همگام‌سازی': 'Repair and sync', 'نصب روی...': 'Install on...',
  'مثال: طراحی فوتر مدرن با پالت دارک': 'e.g. design a modern footer with a dark palette',
  'یادداشت خصوصی درباره این مهارت... (مثال: برای لندینگ‌پیج‌های Next.js عالی است)': 'Private note about this skill... (e.g. great for Next.js landing pages)',
  'افزودن برچسب جدید...': 'Add a new tag...', 'باز کردن پوشه نصب در فایندر مک': 'Reveal install folder in Finder', 'باز کردن پوشه': 'Open folder',
  'بستن شناسنامه فنی': 'Close spec', 'بستن': 'Close', 'بستن پنجره': 'Close window', 'باز کردن پوشه مهارت': 'Open skill folder',
  'استودیو تنظیمات تایپوگرافی و ابعاد': 'Typography and size studio', 'شخصی‌سازی آنی قلم تیترها، متون، کدها، اندازه کلی و ابعاد آیکون‌ها': 'Instantly customize heading, body and code fonts, overall size and icon scale',
  'قلم‌ها': 'Fonts', 'انتخاب قلم‌های سیستم': 'Choose system fonts', 'فونت تیترها و عناوین شاخص:': 'Headings font:', 'لاله‌زار': 'Lalezar', 'وزیرمتن بولد': 'Vazirmatn Bold', 'سیستمی مک': 'Mac system',
  'فونت متون، تب‌ها و کنترل‌ها:': 'Body, tabs and controls font:', 'وزیرمتن': 'Vazirmatn', 'فونت متون انگلیسی و نام اسکیل‌ها:': 'Latin text and skill names font:', 'فونت کدها، مسیرها و پرامپت‌ها:': 'Code, paths and prompts font:',
  'ابعاد و فواصل': 'Sizes and spacing', 'تنظیم اندازه‌ها و مقیاس‌های بصری': 'Adjust sizes and visual scale', 'اندازه پایه کل صفحه:': 'Base page size:',
  'ریز (13px)': 'Small (13px)', 'استاندارد (16px)': 'Standard (16px)', 'بزرگ (21px)': 'Large (21px)', 'بزرگ‌نمایی تیترهای اصلی:': 'Heading scale:',
  'کوچک (0.75×)': 'Small (0.75×)', 'معمولی (1.0×)': 'Normal (1.0×)', 'بزرگ (1.5×)': 'Large (1.5×)', 'بزرگ‌نمایی متن بدنه و فرم‌ها:': 'Body and form text scale:',
  'جمع‌وجور (0.8×)': 'Compact (0.8×)', 'استاندارد (1.0×)': 'Standard (1.0×)', 'بزرگ (1.4×)': 'Large (1.4×)', 'بزرگ‌نمایی متن پرامپت‌ها و کدها:': 'Prompt and code text scale:',
  'فشرده (0.8×)': 'Tight (0.8×)', 'درشت (1.5×)': 'Big (1.5×)', 'مقیاس آیکون‌های سه‌بعدی:': '3D icon scale:', 'ظریف (0.7×)': 'Fine (0.7×)', 'متعادل (1.0×)': 'Balanced (1.0×)', 'بزرگ (1.6×)': 'Large (1.6×)',
  'ارتفاع خطوط فارسی:': 'Persian line height:', 'فشرده (1.6)': 'Tight (1.6)', 'استاندارد (1.85)': 'Standard (1.85)', 'باز (2.4)': 'Open (2.4)',
  'پیش‌نمایش زنده': 'Live preview', 'تست آنی قلم‌ها و ابعاد': 'Instant font and size test', 'نمونه تیتر نمایشی اسکیلیار': 'Skillyar sample headline',
  'بازنشانی پیش‌فرض': 'Reset to defaults', 'اعمال و ذخیره': 'Apply and save', 'بستن پنجره': 'Close window',
  'فعال و شناسایی‌شده': 'Active and detected', 'در حال بارگذاری...': 'Loading...', 'در حال بارگذاری تغییرات...': 'Loading changes...',
  'راست‌چین (RTL) • قلم وزیرمتن': 'Right-to-left (RTL) • Vazirmatn font', 'مدیریت مهارت‌ها': 'Skill management', 'شناسنامه فنی مهارت': 'Skill technical spec',
  'پلتفرم‌ها و ایجنت‌ها': 'Platforms and agents', 'کاوش مهارت‌ها': 'Discover skills', 'تاریخچه عملیات': 'Activity history', 'تنظیمات': 'Settings', 'پالت جستجوی سریع': 'Quick search palette',
  'نمای کلی': 'Overview', 'نشان کردن': 'Star',
  'فیلترهای بیشتر': 'More filters', 'پروفایل پروژه': 'Project profile', 'کارت استک': 'Stack card', 'تبدیل / پروژه': 'Convert / project', 'از روی پروژه': 'From project',
  '۰': '0', 'مشاهده مستندات': 'View documentation', 'بستن اعلان': 'Dismiss announcement'
};
const STATIC_ATTRS = ['title', 'aria-label', 'placeholder'];
const staticOriginals = new WeakMap();

function applyStaticTranslations(lang) {
  const en = lang === 'en';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => n.parentElement && !n.parentElement.closest('script,style') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);
  const norm = (t) => t.replace(/\s+/g, ' ').trim();
  nodes.forEach((node) => {
    let rec = staticOriginals.get(node);
    if (!rec) {
      if (!STATIC_EN[norm(node.textContent)]) return;
      rec = { fa: node.textContent };
      staticOriginals.set(node, rec);
    }
    node.textContent = en ? STATIC_EN[norm(rec.fa)] : rec.fa;
  });
  document.querySelectorAll('[title],[aria-label],[placeholder]').forEach((el) => {
    let rec = staticOriginals.get(el) || {};
    STATIC_ATTRS.forEach((attr) => {
      const cur = el.getAttribute(attr);
      if (cur === null) return;
      if (rec[attr] === undefined) {
        if (!STATIC_EN[norm(cur)]) return;
        rec[attr] = cur;
        staticOriginals.set(el, rec);
      }
      el.setAttribute(attr, en ? STATIC_EN[norm(rec[attr])] : rec[attr]);
    });
  });
}


/* ---------------- Skill x Agent matrix ---------------- */

function getSkillsViewMode() {
  try { return localStorage.getItem('skillyar_skills_mode') === 'matrix' ? 'matrix' : 'table'; } catch (e) { return 'table'; }
}

function setSkillsViewMode(mode) {
  if (mode === 'matrix' && window.Features && !Features.require('matrix_view')) return;
  try { localStorage.setItem('skillyar_skills_mode', mode); } catch (e) { /* storage unavailable */ }
  syncSkillsViewMode();
}

function syncMoreFilters() {
  const group = document.getElementById('filterDropdownsGroup');
  const btn = document.getElementById('moreFiltersBtn');
  if (!group || !btn) return;
  const preset = document.getElementById('filterPresetSelect');
  const active = (state.filters.scope && state.filters.scope !== 'all' ? 1 : 0) + (preset && preset.value !== 'all' ? 1 : 0);
  const badge = document.getElementById('moreFiltersBadge');
  if (badge) { badge.hidden = !active; badge.textContent = active; }
  if (active && !group.classList.contains('filters-expanded') && !btn.dataset.userClosed) group.classList.add('filters-expanded');
  btn.setAttribute('aria-expanded', String(group.classList.contains('filters-expanded')));
  btn.onclick = () => {
    const open = group.classList.toggle('filters-expanded');
    btn.dataset.userClosed = open ? '' : '1';
    btn.setAttribute('aria-expanded', String(open));
  };
}

function syncSkillsViewMode() {
  const matrix = getSkillsViewMode() === 'matrix';
  const tableWrap = document.getElementById('skillsTableWrapper');
  const matrixWrap = document.getElementById('skillsMatrixWrapper');
  if (!tableWrap || !matrixWrap) return;
  tableWrap.hidden = matrix;
  tableWrap.style.display = matrix ? 'none' : '';
  matrixWrap.hidden = !matrix;
  [['viewModeTable', !matrix], ['viewModeMatrix', matrix]].forEach(([id, on]) => {
    const b = document.getElementById(id);
    if (!b) return;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
    b.onclick = () => setSkillsViewMode(id === 'viewModeMatrix' ? 'matrix' : 'table');
  });
  if (matrix) renderSkillsMatrix();
}

function renderSkillsMatrix() {
  const wrap = document.getElementById('skillsMatrixWrapper');
  if (!wrap) return;
  const isEn = state.lang === 'en';
  const agents = state.agents || [];
  const skills = state.filteredSkills || [];
  const scrollTop = wrap.querySelector('.matrix-scroll')?.scrollTop || 0;

  if (!skills.length) {
    wrap.innerHTML = `<div class="matrix-empty">${isEn ? 'No skills match these filters.' : 'مهارتی با این فیلترها پیدا نشد.'}</div>`;
    return;
  }

  const installedOn = (skill, agentId) => (skill.installations || []).filter(i => i.agent === agentId);
  const head = agents.map(ag => {
    const n = skills.filter(s => installedOn(s, ag.id).length).length;
    const icon = SUPPORTED_AGENTS_FRONTEND[ag.id]?.icon || ag.icon;
    return `<th scope="col"><div class="matrix-agent"><img src="${icon}" width="20" height="20" alt=""><span class="matrix-agent-name">${escapeHtml(ag.short_name || ag.name)}</span><span class="matrix-count">${n}/${skills.length}</span></div></th>`;
  }).join('');

  const rows = skills.map(skill => {
    const cells = agents.map(ag => {
      const found = installedOn(skill, ag.id);
      const globalOn = found.some(i => i.scope === 'global');
      const state_ = globalOn ? 'on' : (found.length ? 'partial' : 'off');
      const disabled = ag.detected === false || ag.is_writable === false;
      const label = `${skill.name} · ${ag.name}: ${state_ === 'on' ? (isEn ? 'installed' : 'نصب‌شده') : state_ === 'partial' ? (isEn ? 'project only' : 'فقط پروژه') : (isEn ? 'not installed' : 'نصب‌نشده')}`;
      return `<td><button type="button" class="matrix-switch is-${state_}" role="switch" aria-checked="${state_ === 'on'}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" data-skill="${escapeHtml(skill.id)}" data-agent="${ag.id}" ${disabled ? 'disabled' : ''}><span class="matrix-knob"></span></button></td>`;
    }).join('');
    return `<tr><th scope="row" class="matrix-skill"><span class="matrix-skill-name">${escapeHtml(skill.name)}</span><span class="matrix-skill-cat">${escapeHtml(categoryBadge(skill))}</span></th>${cells}</tr>`;
  }).join('');

  wrap.innerHTML = `
    <div class="matrix-legend">
      <span><i class="matrix-dot on"></i>${isEn ? 'Installed (global)' : 'نصب‌شده (سراسری)'}</span>
      <span><i class="matrix-dot partial"></i>${isEn ? 'Project only' : 'فقط پروژه'}</span>
      <span class="matrix-hint">${isEn ? 'Click a switch to install or remove. Removal can be undone.' : 'روی سوئیچ بزنید تا نصب یا حذف شود. حذف قابل واگرد است.'}</span>
    </div>
    <div class="matrix-scroll"><table class="matrix-table"><thead><tr><th scope="col" class="matrix-skill-head">${isEn ? 'Skill' : 'مهارت'} (${skills.length})</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;

  const sc = wrap.querySelector('.matrix-scroll');
  if (sc) sc.scrollTop = scrollTop;
  wrap.querySelectorAll('.matrix-switch').forEach(btn => {
    btn.onclick = () => toggleMatrixCell(btn);
  });
}

async function toggleMatrixCell(btn) {
  if (btn.dataset.busy) return;
  const isEn = state.lang === 'en';
  const skillId = btn.dataset.skill, agentId = btn.dataset.agent;
  const wasOn = btn.classList.contains('is-on');
  const agentName = SUPPORTED_AGENTS_FRONTEND[agentId]?.name || agentId;
  btn.dataset.busy = '1';
  btn.classList.add('is-busy');
  try {
    if (wasOn) {
      const r = await fetch('/api/remove', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ skill_id: skillId, destination_agents: [agentId] }) });
      const d = await r.json();
      showToast(isEn ? `Removed from ${agentName}.` : `از ${agentName} حذف شد.`, d.undo_token ? { actionLabel: isEn ? 'Undo' : 'واگرد', onAction: () => undoOperations([d.undo_token]) } : {});
    } else {
      const r = await fetch('/api/install', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ skill_id: skillId, destination_agents: [agentId], scope: 'global', overwrite: false }) });
      const d = await r.json();
      const ok = d.status === 'ok' && (d.results || []).some(x => x.status === 'success');
      showToast(ok ? (isEn ? `Installed on ${agentName}.` : `روی ${agentName} نصب شد.`) : (isEn ? `Could not install on ${agentName}.` : `نصب روی ${agentName} ممکن نشد.`),
        ok && d.undo_token ? { actionLabel: isEn ? 'Undo' : 'واگرد', onAction: () => undoOperations([d.undo_token]) } : {});
    }
  } catch (e) {
    showToast(isEn ? 'Network error.' : 'خطا در ارتباط با سرور.');
  }
  await refreshAllData();
}


/* Wrap each search word found in a string with <mark>; input is escaped first, so it is safe for innerHTML. */
function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  const words = String(query || '').trim().split(/\s+/).filter(w => w.length >= 2).slice(0, 5);
  if (!words.length) return safe;
  const pattern = words.map(w => escapeHtml(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  try { return safe.replace(new RegExp(`(${pattern})`, 'gi'), '<mark class="search-hit">$1</mark>'); } catch (e) { return safe; }
}


/* Glyphs next to headings come from icon-masks.css through [data-ico]; setting an attribute survives i18n text updates. */
const HEADING_ICONS = {
  '[data-i18n="overview_title"]': 'layout-dashboard', '[data-i18n="my_skills_title"]': 'blocks', '[data-i18n="agents_title"]': 'bot',
  '[data-i18n="discover_title"]': 'compass', '[data-i18n="activity_title"]': 'history', '[data-i18n="settings_title"]': 'settings',
  '[data-i18n="action_required_title"]': 'shield-alert', '[data-i18n="health_budget_title"]': 'activity', '[data-i18n="connected_agents_title"]': 'plug-zap',
  '[data-i18n="presets_title"]': 'package', '[data-i18n="workspaces_title"]': 'folder-kanban', '[data-i18n="recent_activity_title"]': 'clock',
  '[data-i18n="settings_lang_title"]': 'languages', '[data-i18n="settings_paths_title"]': 'hard-drive', '[data-i18n="settings_backup_title"]': 'git-branch',
  '[data-i18n="settings_qa_title"]': 'zap', '[data-i18n="settings_shortcuts_title"]': 'keyboard', '[data-i18n="support_title"]': 'heart',
  '[data-i18n="privacy_title"]': 'shield-check', '[data-i18n="catalog_sync_title"]': 'cloud-download', '[data-i18n="settings_diag_title"]': 'cpu',
  '[data-i18n="install_modal_title"]': 'download', '[data-i18n="details_modal_title"]': 'file-text', '[data-i18n="remove_dialog_title"]': 'trash-2',
  '[data-i18n="new_skill_modal_title"]': 'sparkles', '#typographyTitle': 'type', '[data-i18n="preset_modal_title"]': 'package',
  '[data-i18n="ws_modal_title"]': 'folder-kanban', '[data-i18n="diff_modal_title"]': 'git-compare', '#agentSheetTitle': 'bot'
};
const CONTROL_ICONS = {
  '#tabAgentGlobal': 'globe', '#tabAgentProject': 'folder', '#tabAgentPaths': 'map-pin',
  '.cat-pill-btn[data-cat="all"]': 'layers', '.cat-pill-btn[data-cat="design"]': 'panels-top-left', '.cat-pill-btn[data-cat="engineering"]': 'code-xml',
  '.cat-pill-btn[data-cat="security"]': 'shield-check', '.cat-pill-btn[data-cat="motion"]': 'clapperboard',
  '#toolbarMenu .menu-row:nth-child(1) .menu-row-label': 'languages', '#toolbarMenu .menu-row:nth-child(2) .menu-row-label': 'moon',
  '#skillsDataTable thead th:nth-child(2)': 'blocks', '#skillsDataTable thead th:nth-child(3)': 'bot', '#skillsDataTable thead th:nth-child(4)': 'globe',
  '#skillsDataTable thead th:nth-child(5)': 'circle-check', '#skillsDataTable thead th:nth-child(6)': 'sliders-horizontal',
  '#viewActivity thead th:nth-child(1)': 'zap', '#viewActivity thead th:nth-child(2)': 'blocks', '#viewActivity thead th:nth-child(3)': 'bot',
  '#viewActivity thead th:nth-child(4)': 'file-text', '#viewActivity thead th:nth-child(5)': 'clock',
  '#accentMenuLabel': 'palette', '#toolbarMenu .menu-row:nth-child(4) .menu-row-label': 'type', '#toolbarMenu .menu-row:nth-child(5) .menu-row-label': 'refresh-cw'
};
const INSPECTOR_SECTION_ICONS = ['layers', 'zap', 'shield-check', 'files'];

function decorateHeadings() {
  Object.entries(HEADING_ICONS).forEach(([sel, ico]) => document.querySelectorAll(sel).forEach(el => el.setAttribute('data-ico', ico)));
  Object.entries(CONTROL_ICONS).forEach(([sel, ico]) => document.querySelectorAll(sel).forEach(el => el.setAttribute('data-ico', ico)));
  document.querySelectorAll('.insp-sec-title').forEach((el, i) => { if (INSPECTOR_SECTION_ICONS[i]) el.setAttribute('data-ico', INSPECTOR_SECTION_ICONS[i]); });
  document.querySelectorAll('.settings-card-title:not([data-ico])').forEach(el => el.setAttribute('data-ico', 'settings'));
}


/* Compatible-agent chips in Discover: show each agent's logo with its name as the tooltip */
function agentLogoStack(list) {
  return `<div class="agent-stack agent-stack-flat">${(list || []).map(id => {
    const cfg = SUPPORTED_AGENTS_FRONTEND[id];
    return `<span class="agent-avatar" title="${escapeHtml(cfg?.name || id)}">${cfg ? `<img src="${cfg.icon}" width="18" height="18" alt="${escapeHtml(cfg.name)}">` : `<b>${escapeHtml(String(id).slice(0, 1).toUpperCase())}</b>`}</span>`;
  }).join('')}</div>`;
}

/* ================= CLOSED BETA & PLATFORM ADAPTER HELPERS ================= */

function openFeedbackModal() {
  const modal = document.getElementById('feedbackModalBackdrop');
  if (!modal) return;
  const badge = document.getElementById('feedbackRuntimeBadge');
  if (badge && window.SkillyarPlatform) {
    badge.innerText = `Skillyar v0.1.0-beta.1 (${window.SkillyarPlatform.getRuntimeName()})`;
  }
  const dict = I18N[state.lang] || I18N.fa;
  modal.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  modal.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.placeholder = dict[key];
  });
  modal.style.display = 'flex';
  setTimeout(() => document.getElementById('feedbackMessageInput')?.focus(), 60);
}

function closeFeedbackModal() {
  const modal = document.getElementById('feedbackModalBackdrop');
  if (modal) modal.style.display = 'none';
}

async function submitBetaFeedback() {
  const cat = document.getElementById('feedbackCategorySelect')?.value || 'general';
  const msg = document.getElementById('feedbackMessageInput')?.value.trim();
  const exp = document.getElementById('feedbackExpectedInput')?.value.trim();
  const contact = document.getElementById('feedbackContactInput')?.value.trim();

  if (!msg) {
    showToast(state.lang === 'en' ? 'Please enter your feedback message.' : 'لطفاً شرح بازخورد یا مشکل را وارد کنید.');
    return;
  }

  const btn = document.getElementById('btnSubmitFeedback');
  if (btn) btn.disabled = true;

  try {
    if (window.SkillyarPlatform) {
      await window.SkillyarPlatform.submitFeedback({ category: cat, message: msg, expected: exp, contact });
    }
    closeFeedbackModal();
    const msgInput = document.getElementById('feedbackMessageInput');
    if (msgInput) msgInput.value = '';
    const expInput = document.getElementById('feedbackExpectedInput');
    if (expInput) expInput.value = '';
    showToast(state.lang === 'en' ? 'Feedback submitted successfully. Thank you!' : 'بازخورد شما با موفقیت ثبت شد. از همراهی شما سپاسگزاریم!');
  } catch (err) {
    showToast('خطا در ثبت بازخورد.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function copyFeedbackDraft() {
  const cat = document.getElementById('feedbackCategorySelect')?.value || 'general';
  const msg = document.getElementById('feedbackMessageInput')?.value.trim() || '(No message provided)';
  const exp = document.getElementById('feedbackExpectedInput')?.value.trim() || 'N/A';
  const contact = document.getElementById('feedbackContactInput')?.value.trim() || 'Anonymous tester';
  const runtime = window.SkillyarPlatform ? window.SkillyarPlatform.getRuntimeName() : 'Skillyar v0.1.0-beta.1';

  const draft = `### [Skillyar Beta Feedback] ${cat.toUpperCase()}
- **Runtime:** ${runtime}
- **App Version:** 0.1.0-beta.1
- **Tester Contact:** ${contact}
- **Date:** ${new Date().toISOString()}

#### Description / Issue:
${msg}

#### Expected Behavior:
${exp}

#### Environment:
- User-Agent: ${navigator.userAgent}
- Screen: ${window.screen.width}x${window.screen.height}
- Language / Dir: ${state.lang} (${document.documentElement.dir || 'rtl'})
`;

  navigator.clipboard.writeText(draft).then(() => {
    showToast(state.lang === 'en' ? 'Feedback draft copied to clipboard!' : 'متن گزارش بازخورد در کلیپ‌بورد کپی شد!');
  }).catch(() => {
    showToast('خطا در کپی کلیپ‌بورد');
  });
}

function checkFirstRunOnboarding() {
  try {
    const done = localStorage.getItem('skillyar_first_run_done');
    if (!done) {
      const modal = document.getElementById('onboardingModalBackdrop');
      if (modal) modal.style.display = 'flex';
    }
  } catch (e) {}
}

function dismissOnboarding() {
  try {
    localStorage.setItem('skillyar_first_run_done', 'true');
  } catch (e) {}
  const modal = document.getElementById('onboardingModalBackdrop');
  if (modal) modal.style.display = 'none';
}

function openDiagnosticsModal() {
  const modal = document.getElementById('diagnosticsModalBackdrop');
  if (!modal) return;
  const viewer = document.getElementById('diagCodeViewer');
  if (viewer && window.SkillyarPlatform) {
    const summary = window.SkillyarPlatform.getDiagnosticsSummary();
    viewer.innerHTML = `<code>${escapeHtml(JSON.stringify(summary, null, 2))}</code>`;
  }
  modal.style.display = 'flex';
}

function closeDiagnosticsModal() {
  const modal = document.getElementById('diagnosticsModalBackdrop');
  if (modal) modal.style.display = 'none';
}

function copyDiagnosticsSummary() {
  if (!window.SkillyarPlatform) return;
  const summary = window.SkillyarPlatform.getDiagnosticsSummary();
  navigator.clipboard.writeText(JSON.stringify(summary, null, 2)).then(() => {
    showToast(state.lang === 'en' ? 'Diagnostics copied to clipboard.' : 'شناسنامه عیب‌یابی در کلیپ‌بورد کپی شد.');
  }).catch(() => {
    showToast('خطا در کپی');
  });
}

function exportPersonalDataFile() {
  if (!window.SkillyarPlatform) return;
  const jsonStr = window.SkillyarPlatform.exportWebPersonalData();
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `skillyar-personal-data-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(state.lang === 'en' ? 'Personal data exported.' : 'پشتیبان‌گیری با موفقیت ذخیره شد.');
}

// Expose globals for onclick handlers
window.openFeedbackModal = openFeedbackModal;
window.closeFeedbackModal = closeFeedbackModal;
window.submitBetaFeedback = submitBetaFeedback;
window.copyFeedbackDraft = copyFeedbackDraft;
window.checkFirstRunOnboarding = checkFirstRunOnboarding;
window.dismissOnboarding = dismissOnboarding;
window.openDiagnosticsModal = openDiagnosticsModal;
window.closeDiagnosticsModal = closeDiagnosticsModal;
window.copyDiagnosticsSummary = copyDiagnosticsSummary;
window.exportPersonalDataFile = exportPersonalDataFile;
