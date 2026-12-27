/**
 * ============================================================================
 * محرك التشغيل المركزي لبوابة مدرسة الساحل للتعليم الخاص
 * AL SAHA SCHOOL PORTAL - Core Shell Controller
 * ============================================================================
 * الميزات الرئيسية:
 * - قراءة تلقائية لجميع المنظومات من apps-config.js (يدعم 20+ منظومة).
 * - تحميل كسول (Lazy Loading): لا يتم تحميل أي منظومة إلا عند فتحها.
 * - الاحتفاظ بالجلسات (Keep-Alive Pool): التنقل السريع دون إعادة تحميل البوابة.
 * - معالجة احترافية للتحميل، بطء الشبكة، انقطاع الإنترنت، وقيود التضمين.
 * - دعم كامل للحاسوب واللوحي والهاتف (Windows / iPhone / Android).
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. مكتبة الأيقونات المدمجة (SVG موحدة وخفيفة بدون مكتبات خارجية)
     -------------------------------------------------------------------------- */
  const ICONS = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
    students: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>`,
    finance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/></svg>`,
    exams: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    teachers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    timetable: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
    library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    hr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    archive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
    transport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 11h18"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>`,
    clinic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    messages: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    portal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    launch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`
  };

  /* --------------------------------------------------------------------------
     2. الحالة المركزية وقراءة الإعدادات
     -------------------------------------------------------------------------- */
  const config = window.PORTAL_CONFIG || {};
  const rawApps = Array.isArray(window.PORTAL_APPS) ? window.PORTAL_APPS : [];

  const apps = rawApps
    .filter((app) => app && app.enabled !== false && app.id && app.url)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  const state = {
    activeView: 'home', // 'home' | 'app'
    activeAppId: null,
    selectedCategory: 'الكل',
    searchQuery: '',
    /** @type {Map<string, { iframe: HTMLIFrameElement, loaded: boolean, failed: boolean, timer: number | null }>} */
    frames: new Map(),
    sidebarCollapsed: false,
    deferredInstallPrompt: null
  };

  /* --------------------------------------------------------------------------
     3. عناصر واجهة المستخدم (DOM Cache)
     -------------------------------------------------------------------------- */
  const dom = {
    shell: document.getElementById('portal-shell'),
    menuToggleBtn: document.getElementById('menu-toggle-btn'),
    brandHomeTrigger: document.getElementById('brand-home-trigger'),
    sidebarCollapseBtn: document.getElementById('sidebar-collapse-btn'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    sidebarSearch: document.getElementById('sidebar-search'),
    sidebarNav: document.getElementById('sidebar-nav'),
    sidebarAppsCount: document.getElementById('sidebar-apps-count'),
    sidebarSessionsCount: document.getElementById('sidebar-sessions-count'),

    topbarTitle: document.getElementById('topbar-title'),
    topbarSubtitle: document.getElementById('topbar-subtitle'),
    topbarSchoolLogo: document.getElementById('topbar-school-logo'),
    topbarMinistryLogo: document.getElementById('topbar-ministry-logo'),
    topbarMinistryLabel: document.getElementById('topbar-ministry-label'),

    activeIndicator: document.getElementById('active-indicator'),
    activeIndicatorLabel: document.getElementById('active-indicator-label'),
    workspaceActions: document.getElementById('workspace-actions'),
    btnHome: document.getElementById('btn-home'),
    btnReloadApp: document.getElementById('btn-reload-app'),
    btnOpenExternal: document.getElementById('btn-open-external'),
    btnFullscreen: document.getElementById('btn-fullscreen'),

    offlineBanner: document.getElementById('offline-banner'),
    networkStatusText: document.getElementById('network-status-text'),

    dashboardView: document.getElementById('dashboard-view'),
    heroSchoolLogo: document.getElementById('hero-school-logo'),
    heroMinistryLogo: document.getElementById('hero-ministry-logo'),
    heroMinistryLabel: document.getElementById('hero-ministry-label'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    todayDate: document.getElementById('today-date'),
    heroAppsCount: document.getElementById('hero-apps-count'),
    gridCountBadge: document.getElementById('grid-count-badge'),
    categoryFilters: document.getElementById('category-filters'),
    appsGrid: document.getElementById('apps-grid'),

    workspaceView: document.getElementById('workspace-view'),
    iframePool: document.getElementById('iframe-pool'),
    loadingOverlay: document.getElementById('loading-overlay'),
    loaderSchoolLogo: document.getElementById('loader-school-logo'),
    loaderTitle: document.getElementById('loader-title'),
    loaderDesc: document.getElementById('loader-desc'),
    loaderOpenExternal: document.getElementById('loader-open-external'),

    fallbackOverlay: document.getElementById('fallback-overlay'),
    fallbackTitle: document.getElementById('fallback-title'),
    fallbackDesc: document.getElementById('fallback-desc'),
    fallbackRetryBtn: document.getElementById('fallback-retry-btn'),
    fallbackExternalBtn: document.getElementById('fallback-external-btn'),

    footerText: document.getElementById('footer-text'),
    btnThemeToggle: document.getElementById('btn-theme-toggle'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    themeIconSun: document.getElementById('theme-icon-sun'),
    btnInstallApp: document.getElementById('btn-install-app'),
    installModal: document.getElementById('install-modal'),
    installModalClose: document.getElementById('install-modal-close'),
    installModalOk: document.getElementById('install-modal-ok'),
    installModalDesc: document.getElementById('install-modal-desc'),
    installModalSteps: document.getElementById('install-modal-steps')
  };

  /* --------------------------------------------------------------------------
     4. أدوات مساعدة
     -------------------------------------------------------------------------- */
  function getIcon(name) {
    return ICONS[name] || ICONS.portal;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getAppById(id) {
    return apps.find((a) => a.id === id) || null;
  }

  function isMobileViewport() {
    return window.innerWidth <= 820;
  }

  function formatArabicDate() {
    try {
      return new Intl.DateTimeFormat('ar-LY', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(new Date());
    } catch (_) {
      return new Date().toLocaleDateString('ar');
    }
  }

  function formatCountAr(count, singular, dual, plural) {
    if (count === 1) return `1 ${singular}`;
    if (count === 2) return dual;
    if (count >= 3 && count <= 10) return `${count} ${plural}`;
    return `${count} ${singular}`;
  }

  function bindImageFallback(imgEl) {
    if (!imgEl) return;
    imgEl.addEventListener('error', () => {
      imgEl.style.display = 'none';
      const fallback = imgEl.parentElement && imgEl.parentElement.querySelector('.brand-logo-fallback');
      if (fallback) fallback.style.display = 'inline';
    });
  }

  /* --------------------------------------------------------------------------
     5. تهيئة الهوية البصرية والبيانات الثابتة
     -------------------------------------------------------------------------- */
  function initBranding() {
    if (config.portalNameAr) {
      if (dom.topbarTitle) dom.topbarTitle.textContent = config.portalNameAr;
      document.title = `${config.portalNameAr} | ${config.portalNameEn || 'PORTAL'}`;
    }
    if (config.portalNameEn && dom.topbarSubtitle) {
      dom.topbarSubtitle.textContent = config.portalNameEn;
    }
    if (config.schoolFullName && dom.heroTitle) {
      dom.heroTitle.textContent = `مرحباً بكم في بوابة ${config.schoolFullName}`;
    }
    if (config.subtitle && dom.heroSubtitle) {
      dom.heroSubtitle.textContent = config.subtitle;
    }
    if (config.footerText && dom.footerText) {
      dom.footerText.textContent = config.footerText;
    }

    const schoolLogo = config.logos && config.logos.school;
    const ministryLogo = config.logos && config.logos.ministry;
    const ministryLabel = (config.logos && config.logos.ministryLabel) || 'وزارة التربية والتعليم';

    [dom.topbarSchoolLogo, dom.heroSchoolLogo, dom.loaderSchoolLogo].forEach((img) => {
      if (img && schoolLogo) {
        img.src = schoolLogo;
        bindImageFallback(img);
      }
    });

    [dom.topbarMinistryLogo, dom.heroMinistryLogo].forEach((img) => {
      if (img && ministryLogo) {
        img.src = ministryLogo;
        bindImageFallback(img);
      }
    });

    if (dom.topbarMinistryLabel) dom.topbarMinistryLabel.textContent = ministryLabel;
    if (dom.heroMinistryLabel) dom.heroMinistryLabel.textContent = ministryLabel;
    if (dom.todayDate) dom.todayDate.textContent = formatArabicDate();

    const appsLabel = formatCountAr(apps.length, 'منظومة مفعّلة', 'منظومتان مفعّلتان', 'منظومات مفعّلة');
    if (dom.sidebarAppsCount) dom.sidebarAppsCount.textContent = appsLabel;
    if (dom.heroAppsCount) {
      dom.heroAppsCount.textContent = formatCountAr(apps.length, 'منظومة متاحة', 'منظومتان متاحتان', 'منظومات متاحة');
    }
  }

  /* --------------------------------------------------------------------------
     6. بناء القائمة الجانبية (Sidebar)
     -------------------------------------------------------------------------- */
  function renderSidebar() {
    const query = state.searchQuery.trim().toLowerCase();
    const filteredApps = apps.filter((app) => {
      if (!query) return true;
      return (
        (app.name && app.name.toLowerCase().includes(query)) ||
        (app.shortName && app.shortName.toLowerCase().includes(query)) ||
        (app.category && app.category.toLowerCase().includes(query)) ||
        (app.description && app.description.toLowerCase().includes(query))
      );
    });

    const isHomeActive = state.activeView === 'home';
    let html = `
      <button class="nav-item ${isHomeActive ? 'active' : ''}" type="button" data-action="home" title="لوحة التحكم الرئيسية">
        <span class="nav-item-icon">${getIcon('home')}</span>
        <span class="nav-item-label">لوحة التحكم الرئيسية</span>
      </button>
      <div class="nav-divider"></div>
    `;

    if (filteredApps.length === 0) {
      html += `<div class="nav-section-title">لا توجد منظومات مطابقة</div>`;
      dom.sidebarNav.innerHTML = html;
      return;
    }

    // عرض المنظومات مباشرة بالترتيب المعتمد دون عناوين تصنيف نصية للحفاظ على تناسق القائمة الجانبية
    let addedExternalDivider = false;
    filteredApps.forEach((app, idx) => {
      const isExternal = app.openMode === 'external';
      if (isExternal && !addedExternalDivider && idx > 0) {
        html += `<div class="nav-divider"></div>`;
        addedExternalDivider = true;
      }
      const isActive = !isExternal && state.activeView === 'app' && state.activeAppId === app.id;
      const hasSession = !isExternal && state.frames.has(app.id);
      const iconHtml = app.logo
        ? `<span class="nav-item-icon has-logo"><img src="${escapeHtml(app.logo)}" alt="" referrerpolicy="no-referrer" loading="lazy" decoding="async"></span>`
        : `<span class="nav-item-icon">${getIcon(app.icon)}</span>`;
      const trailingHtml = isExternal
        ? `<span class="nav-external-indicator" title="يفتح في نافذة مستقلة">${ICONS.external}</span>`
        : `<span class="nav-session-dot" title="جلسة مفتوحة"></span>`;
      html += `
        <button
          class="nav-item ${isActive ? 'active' : ''} ${hasSession ? 'has-session' : ''} ${isExternal ? 'is-external' : ''}"
          type="button"
          data-app-id="${escapeHtml(app.id)}"
          title="${escapeHtml(app.name)}${isExternal ? ' (يفتح في نافذة مستقلة)' : ''}"
        >
          ${iconHtml}
          <span class="nav-item-label">${escapeHtml(app.name)}</span>
          ${trailingHtml}
        </button>
      `;
    });

    dom.sidebarNav.innerHTML = html;
    updateSessionsCounter();
  }

  /* --------------------------------------------------------------------------
     7. بناء تصنيفات وبطاقات لوحة التحكم الرئيسية (Dashboard)
     -------------------------------------------------------------------------- */
  function renderCategoryFilters() {
    const categories = ['الكل', ...new Set(apps.map((a) => a.category || 'عام'))];
    if (categories.length <= 2) {
      dom.categoryFilters.innerHTML = '';
      return;
    }

    dom.categoryFilters.innerHTML = categories
      .map(
        (cat) => `
          <button
            class="filter-chip ${state.selectedCategory === cat ? 'active' : ''}"
            type="button"
            role="tab"
            aria-selected="${state.selectedCategory === cat}"
            data-category="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join('');
  }

  function renderDashboardCards() {
    const visibleApps =
      state.selectedCategory === 'الكل'
        ? apps
        : apps.filter((a) => (a.category || 'عام') === state.selectedCategory);

    dom.gridCountBadge.textContent = String(visibleApps.length);

    if (visibleApps.length === 0) {
      dom.appsGrid.innerHTML = `
        <div class="empty-state">
          <p>لا توجد منظومات مفعّلة ضمن هذا التصنيف حالياً.</p>
        </div>
      `;
      return;
    }

    dom.appsGrid.innerHTML = visibleApps
      .map((app) => {
        const isExternal = app.openMode === 'external';
        const hasSession = !isExternal && state.frames.has(app.id);
        const launchLabel = isExternal
          ? 'فتح في نافذة مستقلة'
          : (hasSession ? 'متابعة العمل في المنظومة' : 'تشغيل المنظومة');
        const cardIconHtml = app.logo
          ? `<div class="app-card-icon has-logo"><img src="${escapeHtml(app.logo)}" alt="${escapeHtml(app.name)}" referrerpolicy="no-referrer" loading="lazy" decoding="async"></div>`
          : `<div class="app-card-icon">${getIcon(app.icon)}</div>`;
        const modeBadgeHtml = isExternal
          ? `<span class="external-mode-badge">نافذة مستقلة</span>`
          : `<span class="session-badge">جلسة نشطة</span>`;
        const actionsHtml = isExternal
          ? `
              <a
                class="btn-launch is-external"
                href="${escapeHtml(app.url)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>${launchLabel}</span>
                ${ICONS.external}
              </a>
            `
          : `
              <button class="btn-launch" type="button" data-launch-id="${escapeHtml(app.id)}">
                <span>${launchLabel}</span>
                ${ICONS.launch}
              </button>
              <a
                class="btn-external"
                href="${escapeHtml(app.url)}"
                target="_blank"
                rel="noopener noreferrer"
                title="فتح في نافذة مستقلة"
                aria-label="فتح ${escapeHtml(app.name)} في نافذة مستقلة"
              >
                ${ICONS.external}
              </a>
            `;
        return `
          <article class="app-card ${hasSession ? 'has-session' : ''} ${isExternal ? 'is-external' : ''}" data-card-id="${escapeHtml(app.id)}">
            <div class="app-card-top">
              ${cardIconHtml}
              <div class="app-card-badges">
                <span class="cat-badge">${escapeHtml(app.category || 'منظومة مدرسية')}</span>
                ${modeBadgeHtml}
              </div>
            </div>

            <div class="app-card-body">
              <h3>${escapeHtml(app.name)}</h3>
              <p>${escapeHtml(app.description || 'تشغيل المنظومة عبر بوابة مدرسة الساحل الموحدة.')}</p>
            </div>

            <div class="app-card-actions">
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateSessionsCounter() {
    const count = state.frames.size;
    dom.sidebarSessionsCount.textContent = formatCountAr(
      count,
      'جلسة مفتوحة',
      'جلستان مفتوحتان',
      'جلسات مفتوحة'
    );
  }

  /* --------------------------------------------------------------------------
     8. إدارة التنقل وتشغيل المنظومات داخل Iframe (Lazy + Keep-Alive)
     -------------------------------------------------------------------------- */
  function showHome(updateHash = true) {
    state.activeView = 'home';
    state.activeAppId = null;

    dom.dashboardView.classList.remove('hidden');
    dom.workspaceView.classList.add('hidden');
    dom.workspaceActions.classList.add('hidden');
    hideOverlays();

    dom.activeIndicator.className = 'active-indicator is-home';
    dom.activeIndicatorLabel.textContent = 'لوحة التحكم الرئيسية';

    renderSidebar();
    renderDashboardCards();
    closeMobileSidebar();

    if (updateHash && window.location.hash !== '#home') {
      history.replaceState(null, '', '#home');
    }
  }

  function openApp(appId, updateHash = true) {
    const app = getAppById(appId);
    if (!app) {
      showHome(updateHash);
      return;
    }

    // إذا كانت منظومة مستقبلية مضبوطة على الفتح الخارجي فقط
    if (app.openMode === 'external') {
      closeMobileSidebar();
      window.open(app.url, '_blank', 'noopener,noreferrer');
      return;
    }

    state.activeView = 'app';
    state.activeAppId = app.id;

    dom.dashboardView.classList.add('hidden');
    dom.workspaceView.classList.remove('hidden');
    dom.workspaceActions.classList.remove('hidden');

    dom.activeIndicatorLabel.textContent = app.name;
    closeMobileSidebar();

    if (updateHash) {
      const targetHash = `#app/${encodeURIComponent(app.id)}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    // إذا لم يكن هناك اتصال بالإنترنت ولم تُحمّل المنظومة مسبقاً
    if (!navigator.onLine && !state.frames.has(app.id)) {
      activateFrameVisibility(null);
      showFallback(
        app,
        'لا يوجد اتصال بالإنترنت',
        'تعذّر تحميل المنظومة بسبب انقطاع الاتصال بالشبكة. يرجى التحقق من الإنترنت ثم إعادة المحاولة.'
      );
      renderSidebar();
      return;
    }

    // التحقق من وجود جلسة محفوظة مسبقاً (Keep-Alive)
    let entry = state.frames.get(app.id);
    if (!entry) {
      entry = createAppFrame(app);
      state.frames.set(app.id, entry);
    }

    activateFrameVisibility(app.id);

    if (entry.loaded) {
      hideOverlays();
      dom.activeIndicator.className = 'active-indicator';
    } else if (entry.failed) {
      showFallback(app);
    } else {
      showLoading(app);
      dom.activeIndicator.className = 'active-indicator is-loading';
    }

    renderSidebar();
    renderDashboardCards();
  }

  function createAppFrame(app) {
    const iframe = document.createElement('iframe');
    iframe.className = 'app-frame';
    iframe.dataset.appId = app.id;
    iframe.title = app.name;
    iframe.allow = 'clipboard-read; clipboard-write; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    // لا نضع sandbox مقيّد حتى تعمل نوافذ الطباعة (A4) وواتساب وجلسات Google Apps Script بسلاسة

    const entry = {
      iframe,
      loaded: false,
      failed: false,
      timer: null
    };

    const timeoutMs = config.iframeLoadTimeoutMs || 18000;
    entry.timer = window.setTimeout(() => {
      if (!entry.loaded) {
        entry.failed = true;
        if (state.activeView === 'app' && state.activeAppId === app.id) {
          showFallback(
            app,
            'استغرق التحميل وقتاً أطول من المعتاد',
            'قد يكون الاتصال بطيئاً أو أن إعدادات المتصفح تقيّد التضمين داخل الإطار. يمكنك إعادة المحاولة أو فتح المنظومة في نافذة مستقلة.'
          );
        }
      }
    }, timeoutMs);

    iframe.addEventListener('load', () => {
      if (entry.timer) {
        clearTimeout(entry.timer);
        entry.timer = null;
      }
      entry.loaded = true;
      entry.failed = false;

      if (state.activeView === 'app' && state.activeAppId === app.id) {
        hideOverlays();
        dom.activeIndicator.className = 'active-indicator';
      }
    });

    iframe.addEventListener('error', () => {
      if (entry.timer) {
        clearTimeout(entry.timer);
        entry.timer = null;
      }
      entry.failed = true;
      if (state.activeView === 'app' && state.activeAppId === app.id) {
        showFallback(app);
      }
    });

    iframe.src = app.url;
    dom.iframePool.appendChild(iframe);
    return entry;
  }

  function activateFrameVisibility(activeId) {
    state.frames.forEach((entry, id) => {
      if (id === activeId) {
        entry.iframe.classList.add('active');
      } else {
        entry.iframe.classList.remove('active');
      }
    });
  }

  function reloadActiveApp() {
    if (!state.activeAppId) return;
    const app = getAppById(state.activeAppId);
    if (!app) return;

    const existing = state.frames.get(app.id);
    if (existing) {
      if (existing.timer) clearTimeout(existing.timer);
      existing.iframe.remove();
      state.frames.delete(app.id);
    }

    openApp(app.id, false);
  }

  function showLoading(app) {
    dom.fallbackOverlay.classList.remove('visible');
    dom.loaderTitle.textContent = `جاري فتح ${app.name}...`;
    dom.loaderDesc.textContent = 'يتم الآن تحميل المنظومة مع الحفاظ على جلسة المستخدم وبياناتها الأصلية.';
    dom.loadingOverlay.classList.add('visible');
  }

  function showFallback(app, customTitle, customDesc) {
    dom.loadingOverlay.classList.remove('visible');
    dom.fallbackTitle.textContent = customTitle || `تعذّر عرض ${app.name} داخل البوابة`;
    dom.fallbackDesc.textContent =
      customDesc ||
      'قد يمنع المتصفح التضمين أو حدث خطأ مؤقت في الاتصال. يمكنك إعادة المحاولة أو فتح المنظومة مباشرة في نافذة مستقلة.';
    dom.fallbackOverlay.classList.add('visible');
    dom.activeIndicator.className = 'active-indicator is-loading';
  }

  function hideOverlays() {
    dom.loadingOverlay.classList.remove('visible');
    dom.fallbackOverlay.classList.remove('visible');
  }

  /* --------------------------------------------------------------------------
     9. القائمة الجانبية (طي/توسيع على الحاسوب + درج على الهاتف)
     -------------------------------------------------------------------------- */
  function applySidebarCollapsed(collapsed) {
    state.sidebarCollapsed = collapsed;
    dom.shell.classList.toggle('sidebar-collapsed', collapsed);
    dom.menuToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    try {
      localStorage.setItem('alsaha_portal_sidebar_collapsed', collapsed ? '1' : '0');
    } catch (_) {}
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      const isOpen = dom.shell.classList.toggle('mobile-sidebar-open');
      dom.sidebarBackdrop.classList.toggle('visible', isOpen);
      dom.menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    } else {
      applySidebarCollapsed(!state.sidebarCollapsed);
    }
  }

  function closeMobileSidebar() {
    dom.shell.classList.remove('mobile-sidebar-open');
    dom.sidebarBackdrop.classList.remove('visible');
  }

  /* --------------------------------------------------------------------------
     10. وضع ملء الشاشة وحالة الشبكة والروابط المباشرة (Hash Routing)
     -------------------------------------------------------------------------- */
  function toggleFullscreen() {
    const target = dom.workspaceView;
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function updateNetworkStatus() {
    const online = navigator.onLine;
    dom.offlineBanner.classList.toggle('visible', !online);
    if (dom.networkStatusText) {
      dom.networkStatusText.textContent = online ? 'متصل بالشبكة' : 'غير متصل بالإنترنت';
    }
  }

  function handleRouteFromHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#app/')) {
      const appId = decodeURIComponent(hash.slice(5));
      if (getAppById(appId)) {
        openApp(appId, false);
        return;
      }
    }
    showHome(false);
  }

  /* --------------------------------------------------------------------------
     11. ربط الأحداث (Event Listeners)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // زر القائمة الجانبية والطي
    dom.menuToggleBtn.addEventListener('click', toggleSidebar);
    dom.sidebarCollapseBtn.addEventListener('click', () => applySidebarCollapsed(!state.sidebarCollapsed));
    dom.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    // العودة للرئيسية من الشعار أو الزر
    dom.brandHomeTrigger.addEventListener('click', () => showHome(true));
    dom.brandHomeTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showHome(true);
      }
    });
    dom.btnHome.addEventListener('click', () => showHome(true));

    // أزرار شريط مساحة العمل
    dom.btnReloadApp.addEventListener('click', reloadActiveApp);
    dom.btnFullscreen.addEventListener('click', toggleFullscreen);
    dom.btnOpenExternal.addEventListener('click', () => {
      const app = getAppById(state.activeAppId);
      if (app) window.open(app.url, '_blank', 'noopener,noreferrer');
    });

    // أزرار شاشات التحميل والخطأ
    dom.loaderOpenExternal.addEventListener('click', () => {
      const app = getAppById(state.activeAppId);
      if (app) window.open(app.url, '_blank', 'noopener,noreferrer');
    });
    dom.fallbackRetryBtn.addEventListener('click', reloadActiveApp);
    dom.fallbackExternalBtn.addEventListener('click', () => {
      const app = getAppById(state.activeAppId);
      if (app) window.open(app.url, '_blank', 'noopener,noreferrer');
    });

    // النقر داخل القائمة الجانبية (Event Delegation)
    dom.sidebarNav.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-item');
      if (!btn) return;
      if (btn.dataset.action === 'home') {
        showHome(true);
      } else if (btn.dataset.appId) {
        openApp(btn.dataset.appId, true);
      }
    });

    // البحث الفوري في القائمة الجانبية
    dom.sidebarSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value || '';
      renderSidebar();
    });

    // تصفية التصنيفات في لوحة التحكم
    dom.categoryFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      state.selectedCategory = chip.dataset.category || 'الكل';
      renderCategoryFilters();
      renderDashboardCards();
    });

    // تشغيل منظومة من بطاقات لوحة التحكم
    dom.appsGrid.addEventListener('click', (e) => {
      const launchBtn = e.target.closest('[data-launch-id]');
      if (!launchBtn) return;
      openApp(launchBtn.dataset.launchId, true);
    });

    // مراقبة حالة الشبكة والروابط وتغيير حجم الشاشة
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    window.addEventListener('hashchange', handleRouteFromHash);
    window.addEventListener('resize', () => {
      if (!isMobileViewport()) closeMobileSidebar();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileSidebar();
        closeInstallModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     11.4. التبديل بين وضع النهار والوضع المظلم (Light / Dark Mode)
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    if (dom.themeIconMoon) dom.themeIconMoon.classList.toggle('hidden', isDark);
    if (dom.themeIconSun) dom.themeIconSun.classList.toggle('hidden', !isDark);

    if (dom.btnThemeToggle) {
      const label = isDark ? 'التبديل إلى وضع النهار' : 'التبديل إلى الوضع المظلم';
      dom.btnThemeToggle.title = label;
      dom.btnThemeToggle.setAttribute('aria-label', label);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#060f1f' : '#0b1f3a');
    }

    try {
      localStorage.setItem('alsaha_portal_theme', isDark ? 'dark' : 'light');
    } catch (_) {}
  }

  function initThemeToggle() {
    let savedTheme = 'light';
    try {
      const stored = localStorage.getItem('alsaha_portal_theme');
      if (stored === 'dark' || stored === 'light') {
        savedTheme = stored;
      }
    } catch (_) {}

    applyTheme(savedTheme);

    if (dom.btnThemeToggle) {
      dom.btnThemeToggle.addEventListener('click', () => {
        const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
        applyTheme(isCurrentlyDark ? 'light' : 'dark');
      });
    }
  }

  /* --------------------------------------------------------------------------
     11.5. تفعيل التثبيت كتطبيق (PWA Install — Android / Windows / macOS / iOS)
     -------------------------------------------------------------------------- */
  function isStandaloneMode() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIosDevice() {
    const ua = window.navigator.userAgent || '';
    const isStandardIos = /iPad|iPhone|iPod/.test(ua);
    const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return isStandardIos || isIpadOs;
  }

  function showInstallButton() {
    if (dom.btnInstallApp && !isStandaloneMode()) {
      dom.btnInstallApp.classList.remove('hidden');
    }
  }

  function hideInstallButton() {
    if (dom.btnInstallApp) {
      dom.btnInstallApp.classList.add('hidden');
    }
  }

  function isAndroidDevice() {
    return /Android/i.test(window.navigator.userAgent || '');
  }

  function openInstallModal() {
    if (!dom.installModal) return;

    if (dom.installModalDesc && dom.installModalSteps) {
      if (isIosDevice()) {
        dom.installModalDesc.textContent =
          'لتثبيت البوابة على الشاشة الرئيسية في أجهزة iPhone وiPad عبر متصفح Safari، اتبع الخطوتين التاليتين:';
        dom.installModalSteps.innerHTML =
          '<li>اضغط على زر <strong>المشاركة (Share)</strong> أسفل شاشة Safari.</li>' +
          '<li>اختر <strong>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</strong> ثم اضغط <strong>إضافة</strong>.</li>';
      } else if (isAndroidDevice()) {
        dom.installModalDesc.textContent =
          'لتثبيت البوابة كتطبيق على هاتف Android، اتبع الخطوتين التاليتين:';
        dom.installModalSteps.innerHTML =
          '<li>اضغط على قائمة المتصفح <strong>(⋮)</strong> في أعلى الشاشة.</li>' +
          '<li>اختر <strong>«تثبيت التطبيق» (Install app)</strong> أو <strong>«الإضافة إلى الشاشة الرئيسية»</strong>.</li>';
      } else {
        dom.installModalDesc.textContent =
          'لتثبيت البوابة كتطبيق مستقل على سطح المكتب في متصفح Chrome أو Edge أو Brave:';
        dom.installModalSteps.innerHTML =
          '<li>اضغط على أيقونة <strong>التثبيت</strong> في شريط العنوان، أو افتح قائمة المتصفح <strong>(☰ / ⋮)</strong> في الزاوية العلوية.</li>' +
          '<li>اختر <strong>«الحفظ والمشاركة / Save and share»</strong> ثم <strong>«تثبيت الصفحة كتطبيق» (Install page as app)</strong>.</li>';
      }
    }

    dom.installModal.hidden = false;
  }

  function closeInstallModal() {
    if (dom.installModal) {
      dom.installModal.hidden = true;
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return;
    }
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    });
  }

  function initPwaInstall() {
    registerServiceWorker();

    if (isStandaloneMode()) {
      hideInstallButton();
      return;
    }

    // إظهار زر التثبيت دائماً ما دامت البوابة مفتوحة داخل المتصفح وليست مثبّتة بعد
    showInstallButton();

    // التقاط حدث التثبيت الرسمي بنقرة واحدة في Chrome / Edge / Brave / Android
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      showInstallButton();
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      hideInstallButton();
      closeInstallModal();
    });

    if (dom.btnInstallApp) {
      dom.btnInstallApp.addEventListener('click', async () => {
        if (state.deferredInstallPrompt) {
          const promptEvent = state.deferredInstallPrompt;
          state.deferredInstallPrompt = null;
          try {
            promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            if (choice && choice.outcome === 'accepted') {
              hideInstallButton();
            }
          } catch (_) {
            openInstallModal();
          }
        } else {
          openInstallModal();
        }
      });
    }

    if (dom.installModalClose) {
      dom.installModalClose.addEventListener('click', closeInstallModal);
    }
    if (dom.installModalOk) {
      dom.installModalOk.addEventListener('click', closeInstallModal);
    }
    if (dom.installModal) {
      dom.installModal.addEventListener('click', (e) => {
        if (e.target === dom.installModal) closeInstallModal();
      });
    }
  }

  /* --------------------------------------------------------------------------
     12. نقطة الانطلاق (Bootstrap)
     -------------------------------------------------------------------------- */
  function init() {
    initBranding();

    // استرجاع تفضيل طي القائمة على الحاسوب
    try {
      const savedCollapsed = localStorage.getItem('alsaha_portal_sidebar_collapsed') === '1';
      if (savedCollapsed && !isMobileViewport()) {
        applySidebarCollapsed(true);
      }
    } catch (_) {}

    renderCategoryFilters();
    renderSidebar();
    renderDashboardCards();
    updateNetworkStatus();
    initThemeToggle();
    bindEvents();
    initPwaInstall();
    handleRouteFromHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
