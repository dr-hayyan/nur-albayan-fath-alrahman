/**
 * Nur Al-Bayan Interactive Platform - Student Roster Manager
 * Manages the student roster modal, active student state, and mistaken words.
 * Clean, declarative (data-i18n*), accessible (WCAG 2.1 AA) and protected against XSS & memory leaks.
 */

/**
 * Roster Dashboard Manager - محرك لوحة إدارة ومتابعة الطلاب
 */
const rosterManager = {
    _isInitialized: false,
    _lastFocusedElement: null,
    _activeTab: 'students', // 'students' | 'add' | 'backup'
    _selectedStudentIdForView: null,
    _selectedAvatar: '📖',
    _selectedColor: '#14925a',
    _useFirstLetter: false,
    _editingStudentId: null,
    _editSelectedAvatar: '📖',
    _editSelectedColor: '#14925a',
    _availableAvatars: ['📖', '🌙', '🌟', '🌿', '🌳', '👑', '🚀', '🎯', '🧭', '🏆', '🌸', '💡'],
    _availableColors: [
        { hex: '#14925a', key: 'color_emerald', name: 'زمردي' },
        { hex: '#0f766e', key: 'color_teal', name: 'فيروزي' },
        { hex: '#1f7fa8', key: 'color_cyan', name: 'سماوي' },
        { hex: '#14508f', key: 'color_blue', name: 'أزرق' },
        { hex: '#4a4aa0', key: 'color_indigo', name: 'نيلي' },
        { hex: '#7a4a94', key: 'color_purple', name: 'بنفسجي' },
        { hex: '#c28a2c', key: 'color_amber', name: 'عنبري' },
        { hex: '#b3263b', key: 'color_rose', name: 'وردي' }
    ],

    /**
     * دالة حراسة آمنة للترجمة تمنع أخطاء ReferenceError
     * @private
     */
    _t(key, fallback = null, params = {}) {
        if (typeof i18n !== 'undefined' && typeof i18n.t === 'function') {
            try {
                return i18n.t(key, fallback, params);
            } catch (e) {
                return fallback || key;
            }
        }
        let res = fallback || key;
        if (params && typeof params === 'object') {
            Object.entries(params).forEach(([pKey, pVal]) => {
                const valStr = String(pVal !== undefined && pVal !== null ? pVal : '');
                res = res.replace(new RegExp(`\\{${pKey}\\}`, 'g'), () => valStr);
            });
        }
        return res;
    },

    /**
     * تعقيم وترميز النصوص لمنع ثغرات XSS وحماية سمات ARIA
     * @private
     */
    _escapeHTML(str) {
        if (str === null || str === undefined) return '';
        if (typeof escapeHTML === 'function') return escapeHTML(str);
        if (typeof studentManager !== 'undefined' && typeof studentManager.escapeHTML === 'function') {
            return studentManager.escapeHTML(str);
        }
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    _dir() {
        return (typeof i18n !== 'undefined' && i18n.getActiveMeta) ? i18n.getActiveMeta().dir : 'rtl';
    },

    ensureModalDOM() {
        let modal = document.getElementById('student-roster-modal');
        if (!modal) {
            const tx = (tag, key) => `<${tag} data-i18n="${key}">${this._escapeHTML(this._t(key))}</${tag}>`;
            const tab = (name, icon, key) => `<button type="button" id="tab-btn-${name}" data-action="switch-tab" data-tab="${name}" class="nd-tab" role="tab" aria-selected="false" aria-controls="roster-tab-content">${NBIcon(icon, 20)}${tx('span', key)}</button>`;
            document.body.insertAdjacentHTML('beforeend', `<div id="student-roster-modal" class="nd hidden" role="dialog" aria-modal="true" aria-labelledby="roster-modal-title"><div class="nd-box nd-wide">
  <header class="nd-head">${NBIcon('students', 30)}<div><h2 id="roster-modal-title" data-i18n="roster_modal_title">${this._escapeHTML(this._t('roster_modal_title', 'الطلاب'))}</h2>${tx('p', 'roster_modal_subtitle')}</div>
    <button type="button" class="nd-x" id="roster-modal-close-btn" data-action="close" data-i18n-aria="close" aria-label="${this._escapeHTML(this._t('close', 'إغلاق'))}">${NBIcon('x', 24)}</button></header>
  <div class="nd-tabs" role="tablist" data-i18n-aria="roster_tabs_aria" aria-label="${this._escapeHTML(this._t('roster_tabs_aria'))}">${tab('students', 'students', 'tab_students_list')}${tab('add', 'student', 'tab_add_student')}${tab('backup', 'box', 'tab_backup')}</div>
  <div id="roster-tab-content" class="nd-body" role="tabpanel"></div>
</div></div>`);
            modal = document.getElementById('student-roster-modal');
        }
        modal.dir = this._dir();
        if (typeof i18n !== 'undefined' && typeof i18n.translateDOM === 'function') i18n.translateDOM(modal);
    },

    init() {
        this.ensureModalDOM();
        if (typeof studentManager !== 'undefined') {
            studentManager.init();
        }
        this.updateHeaderBar();
        if (!this._isInitialized) {
            this.setupEventListeners();
            this._isInitialized = true;
        }
    },

    setupEventListeners() {
        const updateAll = () => {
            this.updateHeaderBar();
            if (this.isOpen()) {
                this.renderContent();
            }
        };

        window.addEventListener(NBContracts.EVENTS.STUDENT_CHANGED, updateAll);
        window.addEventListener(NBContracts.EVENTS.STUDENT_CREATED, updateAll);
        window.addEventListener(NBContracts.EVENTS.STUDENT_UPDATED, updateAll);
        window.addEventListener(NBContracts.EVENTS.STUDENT_DELETED, updateAll);
        window.addEventListener(NBContracts.EVENTS.STUDENT_PROGRESS_UPDATED, updateAll);
        window.addEventListener(NBContracts.EVENTS.LESSON_COMPLETED, updateAll);
        
        window.addEventListener(NBContracts.EVENTS.LOCALE_CHANGED, () => {
            this.updateHeaderBar();
            if (document.getElementById('student-roster-modal')) this.ensureModalDOM();
            if (this.isOpen()) {
                this.renderContent();
            }
        });

        // مزامنة الطالب النشط مع موزع الحالة المركزي nbStore
        if (typeof nbStore !== 'undefined' && typeof nbStore.subscribe === 'function') {
            nbStore.subscribe('activeStudentId', (newId) => {
                if (typeof studentManager !== 'undefined' && studentManager.getActiveStudentId() !== newId) {
                    studentManager.setActiveStudent(newId);
                }
                this.updateHeaderBar();
                if (this.isOpen()) {
                    this.renderContent();
                }
            });
        }

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });

        const modal = document.getElementById('student-roster-modal');
        if (modal) {
            // تفويض أحداث النقر (Click Event Delegation)
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.close();
                    return;
                }

                const actionTarget = e.target.closest('[data-action]');
                if (!actionTarget || !modal.contains(actionTarget)) return;

                const action = actionTarget.getAttribute('data-action');
                const studentId = actionTarget.getAttribute('data-student-id');
                const word = actionTarget.getAttribute('data-word');
                const lessonId = actionTarget.getAttribute('data-lesson-id');
                const tab = actionTarget.getAttribute('data-tab');
                const avatar = actionTarget.getAttribute('data-avatar');
                const color = actionTarget.getAttribute('data-color');

                switch (action) {
                    case 'close':
                        this.close();
                        break;
                    case 'switch-tab':
                        if (tab) this.switchTab(tab);
                        break;
                    case 'activate-student':
                        this.handleActivateStudent(studentId || null);
                        break;
                    case 'delete-student':
                        if (studentId) this.handleDeleteStudent(studentId);
                        break;
                    case 'view-profile':
                        if (studentId) this.viewStudentProfile(studentId);
                        break;
                    case 'back-to-list':
                        this.backToStudentsList();
                        break;
                    case 'export-json':
                        this.handleExportJSON();
                        break;
                    case 'import-text':
                        this.handleImportText();
                        break;
                    case 'trigger-file-input':
                        const fileIn = document.getElementById('roster-import-file-input');
                        if (fileIn) fileIn.click();
                        break;
                    case 'select-avatar':
                        if (avatar) this.selectAvatar(avatar);
                        break;
                    case 'select-color':
                        if (color) this.selectColor(color);
                        break;
                    case 'edit-student':
                        if (studentId) this.openEditStudentForm(studentId);
                        break;
                    case 'select-edit-avatar':
                        if (avatar) this.selectEditAvatar(avatar);
                        break;
                    case 'select-edit-color':
                        if (color) this.selectEditColor(color);
                        break;
                    case 'print-report':
                        if (studentId) this.printStudentReport(studentId);
                        break;
                    case 'launch-remediation':
                        if (studentId) this.launchRemediation(studentId);
                        break;
                    case 'remove-mistake':
                        if (studentId && word) this.handleRemoveMistake(studentId, word, lessonId);
                        break;
                    case 'clear-mistakes':
                        if (studentId) this.handleClearAllMistakes(studentId);
                        break;
                    case 'delete-lesson-progress':
                        if (studentId && lessonId) this.handleDeleteLessonProgress(studentId, lessonId);
                        break;
                    case 'toggle-first-letter':
                        this.toggleFirstLetter(!this._useFirstLetter);
                        break;
                }
            });

            // تفويض أحداث الإرسال للنماذج (Submit Event Delegation)
            modal.addEventListener('submit', (e) => {
                const form = e.target;
                if (form.id === 'roster-add-student-form') {
                    this.handleCreateStudent(e);
                } else if (form.id === 'roster-edit-student-form') {
                    const studentId = form.getAttribute('data-student-id');
                    this.handleSaveEditedStudent(e, studentId);
                }
            });

            // تفويض أحداث الإدخال لتحديث المعاينة الحية (Input Event Delegation)
            modal.addEventListener('input', (e) => {
                if (e.target.id === 'new-student-name-input') {
                    this.updateNewStudentPreview();
                } else if (e.target.id === 'edit-student-name-input') {
                    this.updateEditStudentPreview();
                }
            });

            // تفويض أحداث التغيير لملفات الاستيراد (Change Event Delegation)
            modal.addEventListener('change', (e) => {
                if (e.target.id === 'roster-import-file-input') {
                    this.handleImportFile(e.target);
                }
            });
        }
    },

    updateHeaderBar() {
        if (typeof studentManager === 'undefined') return;
        const active = studentManager.getActiveStudent();
        const avatarEl = document.getElementById('active-student-avatar');
        const nameEl = document.getElementById('active-student-name');
        const scoreEl = document.getElementById('active-student-score');
        const btnEl = document.getElementById('active-student-btn');

        if (active) {
            const studentName = active.name || this._t('student_name_fallback', 'طالب');
            const totalScore = active.totalScore || 0;
            if (btnEl) btnEl.classList.remove('hidden');
            if (avatarEl) avatarEl.textContent = active.avatar || '📖';
            if (nameEl) { const cp = (typeof NBCompanion !== 'undefined') ? NBCompanion.label(NBCompanion.get(active.id)) : ''; nameEl.textContent = cp ? studentName + ' · ' + cp : studentName; }
            if (scoreEl) scoreEl.textContent = '⭐ ' + NBBooks.num(totalScore);
            if (btnEl) btnEl.setAttribute('aria-label', this._t('aria_active_student_info', `الطالب الحالي: ${studentName}، إجمالي النقاط: ${totalScore}`, { name: studentName, score: totalScore }));
        } else {
            if (btnEl) btnEl.classList.add('hidden');
            if (avatarEl) avatarEl.textContent = '📖';
            if (nameEl) nameEl.textContent = this._t('guest_session', (window.i18n && i18n.getLocale && i18n.getLocale()==='en') ? 'Choose a student' : 'اختر طالبًا');
            if (scoreEl) scoreEl.textContent = '⭐ ' + NBBooks.num(0);
            if (btnEl) btnEl.setAttribute('aria-label', this._t('aria_guest_session_info', 'وضع الضيف / حصة عامة. انقر لاختيار أو إضافة طالب'));
        }
    },

    isOpen() {
        const modal = document.getElementById('student-roster-modal');
        return modal && !modal.classList.contains('hidden');
    },

    open(tab = 'students', studentId = null) {
        this.ensureModalDOM();
        this._lastFocusedElement = document.activeElement;
        this._activeTab = tab;
        this._selectedStudentIdForView = studentId;

        const modal = document.getElementById('student-roster-modal');
        if (!modal) return;

        if (typeof i18n !== 'undefined' && typeof i18n.translateDOM === 'function') {
            i18n.translateDOM(modal);
        }

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        this.renderContent();
        this.trapFocus(modal);

        const closeBtn = document.getElementById('roster-modal-close-btn');
        if (closeBtn) closeBtn.focus();
    },

    close() {
        const modal = document.getElementById('student-roster-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        document.body.style.overflow = '';

        if (this._lastFocusedElement && typeof this._lastFocusedElement.focus === 'function') {
            this._lastFocusedElement.focus();
        }
    },

    switchTab(tabName) {
        this._activeTab = tabName;
        if (tabName !== 'students') {
            this._selectedStudentIdForView = null;
        }
        this.renderContent(true);
    },

    viewStudentProfile(studentId) {
        this._selectedStudentIdForView = studentId;
        this._activeTab = 'students';
        this.renderContent(true);
    },

    backToStudentsList() {
        this._selectedStudentIdForView = null;
        this.renderContent(true);
    },

    selectAvatar(emoji) {
        this._selectedAvatar = emoji;
        this._useFirstLetter = false;
        this.updateAvatarSelectionUI();
    },

    toggleFirstLetter(useLetter) {
        this._useFirstLetter = !!useLetter;
        this.updateAvatarSelectionUI();
    },

    selectColor(hex) {
        this._selectedColor = hex;
        this.updateColorSelectionUI();
    },

    selectEditAvatar(av) {
        this._editSelectedAvatar = av;
        const grid = document.getElementById('edit-roster-avatar-grid');
        if (grid) {
            grid.querySelectorAll('.avatar-option-btn').forEach(btn => {
                const matches = btn.getAttribute('data-avatar') === av;
                btn.classList.toggle('selected', matches);
                btn.setAttribute('aria-pressed', matches ? 'true' : 'false');
            });
        }
        this.updateEditStudentPreview();
    },

    selectEditColor(hex) {
        this._editSelectedColor = hex;
        const grid = document.getElementById('edit-roster-color-grid');
        if (grid) {
            grid.querySelectorAll('.color-swatch-btn').forEach(btn => {
                const matches = btn.getAttribute('data-color') === hex;
                btn.classList.toggle('selected', matches);
                btn.setAttribute('aria-pressed', matches ? 'true' : 'false');
            });
        }
        this.updateEditStudentPreview();
    },

    updateAvatarSelectionUI() {
        const grid = document.getElementById('roster-avatar-grid');
        if (grid) {
            const buttons = grid.querySelectorAll('.avatar-option-btn');
            buttons.forEach(btn => {
                const avatar = btn.getAttribute('data-avatar');
                if (!this._useFirstLetter && avatar === this._selectedAvatar) {
                    btn.classList.add('selected');
                    btn.setAttribute('aria-pressed', 'true');
                } else {
                    btn.classList.remove('selected');
                    btn.setAttribute('aria-pressed', 'false');
                }
            });
        }
        const letterBtn = document.getElementById('roster-letter-btn');
        if (letterBtn) {
            if (this._useFirstLetter) {
                letterBtn.classList.add('selected');
                letterBtn.setAttribute('aria-pressed', 'true');
            } else {
                letterBtn.classList.remove('selected');
                letterBtn.setAttribute('aria-pressed', 'false');
            }
        }
        this.updateNewStudentPreview();
    },

    updateColorSelectionUI() {
        const grid = document.getElementById('roster-color-grid');
        if (grid) {
            const buttons = grid.querySelectorAll('.color-swatch-btn');
            buttons.forEach(btn => {
                const col = btn.getAttribute('data-color');
                if (col === this._selectedColor) {
                    btn.classList.add('selected');
                    btn.setAttribute('aria-pressed', 'true');
                } else {
                    btn.classList.remove('selected');
                    btn.setAttribute('aria-pressed', 'false');
                }
            });
        }
        this.updateNewStudentPreview();
    },

    /**
     * تحديث بطاقة المعاينة للطالب في وضعي الإضافة والتعديل
     * @private
     */
    _updatePreviewCard(avatarElId, nameElId, inputElId, selectedAvatar, selectedColor, useFirstLetter = false) {
        const nameInput = document.getElementById(inputElId);
        const nameEl = document.getElementById(nameElId);
        const avEl = document.getElementById(avatarElId);
        const enteredName = nameInput ? nameInput.value.trim() : '';

        let displayAvatar = selectedAvatar;
        if (useFirstLetter) {
            displayAvatar = enteredName ? enteredName.charAt(0) : 'أ';
        }

        const fallbackName = this._t('student_name_fallback', 'اسم الطالب');
        if (nameEl) nameEl.textContent = enteredName || fallbackName;
        if (avEl) {
            avEl.textContent = displayAvatar;
            avEl.style.background = `linear-gradient(135deg, ${selectedColor}, #0b3a6c)`;
        }
    },

    updateNewStudentPreview() {
        this._updatePreviewCard('new-student-preview-avatar', 'new-student-preview-name', 'new-student-name-input', this._selectedAvatar, this._selectedColor, this._useFirstLetter);
    },

    updateEditStudentPreview() {
        this._updatePreviewCard('edit-student-preview-avatar', 'edit-student-preview-name', 'edit-student-name-input', this._editSelectedAvatar, this._editSelectedColor, false);
    },

    /**
     * توليد شفرة HTML لشبكة اختيار الأيقونات التعبيرية (Avatars) مع تفويض الأحداث
     * @private
     */
    _renderAvatarPicker(selectedAvatar, isEdit = false, useFirstLetter = false) {
        const actionName = isEdit ? 'select-edit-avatar' : 'select-avatar';
        return (this._availableAvatars || []).map(av => {
            const isSel = !useFirstLetter && av === selectedAvatar;
            const safeAv = this._escapeHTML(av);
            const label = this._t('aria_select_avatar', `اختيار الرمز ${safeAv}`, { avatar: safeAv });
            return `
            <button type="button" data-action="${actionName}" data-avatar="${safeAv}" class="avatar-option-btn${isSel ? ' selected' : ''}" aria-pressed="${isSel ? 'true' : 'false'}" aria-label="${this._escapeHTML(label)}">
              <span aria-hidden="true">${safeAv}</span>
            </button>`;
        }).join('');
    },

    /**
     * توليد شفرة HTML لشبكة اختيار الألوان المميزة (Colors) مع تفويض الأحداث
     * @private
     */
    _renderColorPicker(selectedColor, isEdit = false) {
        const actionName = isEdit ? 'select-edit-color' : 'select-color';
        return (this._availableColors || []).map(c => {
            const hex = typeof c === 'object' ? c.hex : c;
            const name = typeof c === 'object' ? (c.key ? this._t(c.key, c.name) : c.name) : c;
            const isSel = hex === selectedColor;
            const safeHex = this._escapeHTML(hex);
            const safeName = this._escapeHTML(name);
            const label = this._t('aria_select_color', `اختيار اللون ${safeName}`, { color: safeName });
            return `
            <button type="button" data-action="${actionName}" data-color="${safeHex}" class="color-swatch-btn${isSel ? ' selected' : ''}" style="background-color: ${safeHex}" aria-pressed="${isSel ? 'true' : 'false'}" aria-label="${this._escapeHTML(label)}">
            </button>`;
        }).join('');
    },

    handleCreateStudent(e) {
        if (e && e.preventDefault) e.preventDefault();
        const nameInput = document.getElementById('new-student-name-input');
        if (!nameInput) return;

        const name = nameInput.value.trim();
        if (!name) {
            NBToast(this._t('toast_enter_student_name', 'اكتب اسم الطالب أولًا'), 'bad');
            nameInput.focus();
            return;
        }

        let avatar = this._selectedAvatar;
        if (this._useFirstLetter) {
            avatar = name.charAt(0);
        }

        if (typeof studentManager !== 'undefined') {
            const created = studentManager.createStudent({
                name: name,
                avatar: avatar,
                color: this._selectedColor
            });

            try { const cs = document.getElementById('new-student-companion'); if (cs && typeof NBCompanion !== 'undefined') NBCompanion.set(created.id, cs.value); } catch (_) {}
            // ربط تنشيط الطالب الجديد بموزع الحالة المركزي
            if (typeof nbStore !== 'undefined' && typeof nbStore.set === 'function') {
                nbStore.set('activeStudentId', created.id);
            }

            nameInput.value = '';
            this._activeTab = 'students';
            this._selectedStudentIdForView = created.id;
            this.renderContent(true);
        }
    },

    handleActivateStudent(studentId) {
        // ربط تنشيط وتغيير الطالب بموزع الحالة المركزي nbStore
        if (typeof nbStore !== 'undefined' && typeof nbStore.set === 'function') {
            nbStore.set('activeStudentId', studentId || null);
        }

        if (typeof studentManager !== 'undefined') {
            studentManager.setActiveStudent(studentId);
            this.updateHeaderBar();
            this.renderContent();
        }
    },

    async handleDeleteStudent(studentId) {
        if (typeof studentManager === 'undefined') return;
        const student = studentManager.getStudent(studentId);
        const name = student ? student.name : this._t('student_name_fallback', 'الطالب');

        const confirmMsg = this._t('confirm_delete_student', `هل أنت متأكد من حذف الطالب (${name})؟`, { name });
        if (await NBAsk(confirmMsg, { danger: true, yes: this._t('confirm_delete_yes', 'نعم، احذف') })) {
            // إذا كان المحذوف هو النشط نقوم بتحديث موزع الحالة
            if (typeof nbStore !== 'undefined' && typeof nbStore.set === 'function') {
                if (nbStore.get('activeStudentId') === studentId) {
                    nbStore.set('activeStudentId', null);
                }
            }

            studentManager.deleteStudent(studentId);
            if (this._selectedStudentIdForView === studentId) {
                this._selectedStudentIdForView = null;
            }
            this.updateHeaderBar();
            this.renderContent();
        }
    },

    handleRemoveMistake(studentId, word, lessonId) {
        if (typeof studentManager !== 'undefined') {
            studentManager.removeMistake(studentId, word, lessonId);
            this.renderContent();
        }
    },

    async handleClearAllMistakes(studentId) {
        if (typeof studentManager === 'undefined') return;
        const student = studentManager.getStudent(studentId);
        const name = student ? student.name : this._t('student_name_fallback', 'الطالب');

        const confirmMsg = this._t('confirm_clear_mistakes', `هل تريد مسح كافة الكلمات المتعثرة من بنك أخطاء (${name})؟`, { name });
        if (await NBAsk(confirmMsg, { danger: true, yes: this._t('confirm_delete_yes', 'نعم، احذف') })) {
            if (typeof studentManager.clearStudentMistakes === 'function') {
                studentManager.clearStudentMistakes(studentId);
            } else if (student && Array.isArray(student.mistakeBank)) {
                student.mistakeBank.forEach(m => {
                    studentManager.removeMistake(studentId, m.word);
                });
            }
            this.renderContent();
        }
    },

    handleExportJSON() {
        if (typeof studentManager !== 'undefined') {
            studentManager.exportJSON();
        }
    },

    handleImportFile(input) {
        const file = input && input.files && input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => this._import(String(reader.result || ''));
        reader.onerror = () => NBToast(this._t('toast_file_read_failed', 'تعذّرت قراءة الملف'), 'bad');
        reader.readAsText(file, 'utf-8');
        input.value = '';
    },

    handleImportText() {
        const textarea = document.getElementById('roster-import-textarea');
        if (!textarea) return;
        const raw = textarea.value.trim();
        if (!raw) {
            NBToast(this._t('toast_paste_json', 'الصق نص النسخة الاحتياطية أولًا'), 'bad');
            textarea.focus();
            return;
        }
        this._import(raw);
    },

    /** الاستيراد يستبدل الطلاب المسجلين، فيُسأل المعلم أولًا */
    async _import(raw) {
        if (typeof studentManager === 'undefined') return;
        try { StudentBackup.parse(raw); } catch (_) { NBToast(this._t('toast_import_bad', 'هذا ليس ملف نسخة احتياطية صالحًا'), 'bad'); return; }
        if (studentManager.getStudents().length && !await NBAsk(this._t('confirm_import', 'سيحل ما في النسخة محل الطلاب المسجلين الآن. أتريد المتابعة؟'), { danger: true, icon: 'upload', yes: this._t('confirm_import_yes', 'نعم، استبدلهم') })) return;
        const res = studentManager.importJSON(raw);
        if (res && res.success) {
            this._activeTab = 'students';
            this.renderContent();
            this.updateHeaderBar();
        }
    },

    launchRemediation(studentId) {
        if (typeof studentManager !== 'undefined') {
            studentManager.setActiveStudent(studentId);
        }
        if (typeof nbStore !== 'undefined' && typeof nbStore.set === 'function') {
            nbStore.set('activeStudentId', studentId);
        }
        window.location.href = NBPath('pages/remediation.html');
    },

    trapFocus(modal) {
        const focusableSelector = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        
        modal.onkeydown = (e) => {
            if (e.key !== 'Tab') return;
            const focusable = Array.from(modal.querySelectorAll(focusableSelector));
            if (focusable.length === 0) return;

            const firstEl = focusable[0];
            const lastEl = focusable[focusable.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === firstEl) {
                    e.preventDefault();
                    lastEl.focus();
                }
            } else {
                if (document.activeElement === lastEl) {
                    e.preventDefault();
                    firstEl.focus();
                }
            }
        };
    },

    renderContent(top) {
        // تحديث حالة أزرار التبويب
        ['students', 'add', 'backup'].forEach(tab => {
            const btn = document.getElementById(`tab-btn-${tab}`);
            if (btn) {
                const isActive = this._activeTab === tab;
                if (isActive) {
                    btn.setAttribute('aria-selected', 'true');
                } else {
                    btn.setAttribute('aria-selected', 'false');
                }
            }
        });

        const container = document.getElementById('roster-tab-content');
        if (!container) return;

        if (this._activeTab === 'students') {
            if (this._selectedStudentIdForView) {
                this.renderStudentProfile(container, this._selectedStudentIdForView);
            } else {
                this.renderStudentsList(container);
            }
        } else if (this._activeTab === 'add') {
            this.renderAddStudentForm(container);
        } else if (this._activeTab === 'backup') {
            this.renderBackupSection(container);
        }
        if (top) container.scrollTop = 0;

    },

    renderStudentsList(container) {
        return RosterViews.renderStudentsList.call(this, container);
    },

    renderStudentProfile(container, studentId) {
        return RosterViews.renderStudentProfile.call(this, container, studentId);
    },

    renderAddStudentForm(container) {
        return RosterViews.renderAddStudentForm.call(this, container);
    },

    openEditStudentForm(studentId) {
        if (typeof studentManager === 'undefined') return;
        const student = studentManager.getStudent(studentId);
        if (!student) return;

        this._editingStudentId = studentId;
        this._editSelectedAvatar = student.avatar || '📖';
        this._editSelectedColor = student.color || '#14925a';

        const container = document.getElementById('roster-tab-content');
        if (!container) return;
        RosterViews.renderEditStudentForm.call(this, container, student);
        container.scrollTop = 0;
    },

    handleSaveEditedStudent(e, studentId) {
        if (e && e.preventDefault) e.preventDefault();
        const nameInput = document.getElementById('edit-student-name-input');
        if (!nameInput) return;
        const name = nameInput.value.trim();
        if (!name) return;

        if (typeof studentManager !== 'undefined') {
            studentManager.updateStudent(studentId, {
                name: name,
                avatar: this._editSelectedAvatar,
                color: this._editSelectedColor
            });
            try { const cs = document.getElementById('edit-student-companion'); if (cs && typeof NBCompanion !== 'undefined') NBCompanion.set(studentId, cs.value); } catch (_) {}
            this.updateHeaderBar();
            this.viewStudentProfile(studentId);
        }
    },

    async handleDeleteLessonProgress(studentId, lessonId) {
        if (typeof studentManager === 'undefined') return;
        const confirmMsg = this._t('confirm_delete_lesson_progress', `أتريد إلغاء نتيجة ونجوم (${NBBooks.label(lessonId)}) لهذا الطالب؟`, { lesson: NBBooks.label(lessonId) });

        if (await NBAsk(confirmMsg, { danger: true, yes: this._t('confirm_delete_yes', 'نعم، احذف') })) {
            studentManager.deleteLessonProgress(studentId, lessonId);
            this.updateHeaderBar();
            this.viewStudentProfile(studentId);
        }
    },

    renderBackupSection(container) {
        return RosterViews.renderBackup.call(this, container);
    },

    /**
     * طباعة بطاقة تقرير إنجاز الطالب بتنسيق A4 أنيق
     * @param {string} studentId
     */
    printStudentReport(studentId) {
        if (typeof StudentReport === 'undefined') return;
        return StudentReport.print(studentId);
    }
};

// تشغيل وتهيئة محرك لوحة الطلاب عند اكتمال تحميل الصفحة
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => rosterManager.init());
    } else {
        rosterManager.init();
    }
}
