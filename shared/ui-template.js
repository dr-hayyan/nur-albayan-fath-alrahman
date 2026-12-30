/**
 * تحديث شارة الطالب النشط في ترويسة الدرس تلقائياً عبر studentManager
 */
function updateActiveStudentPill() {
    const pill = document.getElementById('active-student-pill');
    const nameEl = document.getElementById('active-student-name-text');
    const avatarEl = document.getElementById('active-student-avatar-icon');
    if (!nameEl || !avatarEl) return;

    if (typeof studentManager !== 'undefined' && typeof studentManager.getActiveStudent === 'function') {
        const student = studentManager.getActiveStudent();
        if (student && (student.name || student.id)) {
            nameEl.textContent = student.name || (typeof i18n !== 'undefined' ? i18n.t('student_name_placeholder') : 'طالب');
            avatarEl.textContent = student.avatar || '📖';
            if (pill) {
                pill.setAttribute('aria-label', `${typeof i18n !== 'undefined' ? i18n.t('active_badge') : 'الطالب الحالي'}: ${student.name}`);
                pill.title = student.name;
            }
            if (pill) pill.style.display = '';
            return;
        }
    }
    if (pill) pill.style.display = 'none';

    const defaultText = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('general_session') : 'حصة عامة';
    nameEl.textContent = defaultText;
    avatarEl.textContent = '📖';
    if (pill) {
        pill.setAttribute('aria-label', defaultText);
        pill.title = defaultText;
    }
}

/**
 * تحديث تذييل صفحة الدرس تلقائياً
 */
function updateTemplateFooter() {
    const cfg = window.PAGE_CONFIG || {};
    const cat = window.NBCatalog;
    const footerEl = document.querySelector('footer');
    if (footerEl && typeof i18n !== 'undefined') footerEl.textContent = i18n.t('platform_name');
    const titleEl = document.querySelector('#main-menu-stage h1');
    if (titleEl && typeof i18n !== 'undefined') titleEl.textContent = i18n.t('app_title');
    const subEl = document.getElementById('lesson-subtitle');
    const unitEl = document.getElementById('lesson-unit');
    if (cat && cat.has(cfg.pageNumber)) {
        const isAr = i18n.getLocale() === 'ar';
        const t = cat.title(cfg.pageNumber);
        if (subEl) subEl.textContent = t;
        if (unitEl) {
            const un = cat.unitOf(cfg.pageNumber);
            const pg = cfg.pageNumber === 'remediation' ? '' : (isAr ? ' • الصفحة ' + cfg.pageNumber : ' • Page ' + cfg.pageNumber);
            unitEl.textContent = (isAr ? un.ar : un.en) + pg;
        }
        document.title = t + ' | ' + i18n.t('app_title');
    }
}

/**
 * مزامنة وتحديث واجهة الدرس التصريحية عند تغيير اللغة بالاعتماد التام على i18n.translateDOM
 */
function updateDynamicLessonUI() {
    if (typeof i18n !== 'undefined' && typeof i18n.translateDOM === 'function') {
        i18n.translateDOM();
    }
    updateActiveStudentPill();
    updateTemplateFooter();
}

// إتاحة الدوال عالمياً وتحديث الشارة عند جاهزية الصفحة
window.updateActiveStudentPill = updateActiveStudentPill;
window.updateTemplateFooter = updateTemplateFooter;
window.updateDynamicLessonUI = updateDynamicLessonUI;

if (typeof document !== 'undefined') {
    const initTopBar = () => {
        updateActiveStudentPill();
        setupModalAccessibility();
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTopBar);
    } else {
        initTopBar();
    }
}

// الاستماع لحدث تغيير اللغة أو الاشتراك في المتجر الموحد لتحديث الواجهة تلقائياً
if (typeof window !== 'undefined') {
    if (typeof window.addEventListener === 'function') {
        window.addEventListener(NBContracts.EVENTS.LOCALE_CHANGED, updateDynamicLessonUI);
    }
    if (typeof nbStore !== 'undefined' && typeof nbStore.subscribe === 'function') {
        nbStore.subscribe('locale', updateDynamicLessonUI);
    }
}
