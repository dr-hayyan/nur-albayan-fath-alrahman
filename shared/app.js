const app = {
    idx: 0,
    score: 0,
    stats: { ok: 0, err: 0 },
    clock: 10.0,
    timer: null,
    feedbackTimer: null,
    advanceTimer: null,
    drillTransitionTimer: null,
    _isAdvancing: false,
    hasPlayedGame1: false,
    hasPlayedGame2: false,
    hasPlayedGame3: false,
    currentActiveIndex: null,
    pendingGame: 0,
    chartInstance: null,
    order: null,
    mistakeIndices: [],
    keyboardBound: false,
    _localeBound: false,
    isSessionDrill: false,
    sessionDrillQueue: [],
    sessionDrillIdx: 0,
    initialSessionMistakes: [],
    sessionMistakesHistory: [],
    enableGameBreaks: false,

    init() {
        buildAppUI();
        if (typeof settingsManager !== 'undefined') {
            const s = settingsManager.get();
            this.enableGameBreaks = !!s.gameBreaksEnabled;
            settingsManager.apply(s);
        } else {
            try {
                const saved = localStorage.getItem('nb_teacher_settings');
                if (saved !== null) {
                    const parsed = JSON.parse(saved);
                    this.enableGameBreaks = !!parsed.gameBreaksEnabled;
                }
            } catch (e) {}
        }
        const toggleEl = document.getElementById('toggle-game-breaks');
        if (toggleEl) toggleEl.checked = this.enableGameBreaks;

        this.populateSelector();
        this.populatePageJumper();
        if (typeof xoGame !== 'undefined') xoGame.init();
        if (typeof c4Game !== 'undefined') c4Game.init();
        if (typeof memoryGame !== 'undefined' && document.getElementById('memory-stage')) memoryGame.init();
        if (typeof riddlesGame !== 'undefined' && document.getElementById('riddles-stage')) riddlesGame.init();
        if (typeof wordwallRoom !== 'undefined') wordwallRoom.init();
        if (typeof ruleManager !== 'undefined' && typeof ruleManager.hasRules === 'function' && ruleManager.hasRules()) ruleManager.init();

        const cfg = window.PAGE_CONFIG || {}, book = NBBooks.current();
        if (book.has(cfg.pageNumber)) NBBooks.visit(book, cfg.pageNumber);
        // الروابط تفتح الدرس على المكان المطلوب مباشرة، مثل ?go=page أو ?go=ww_box
        const go = new URLSearchParams(location.search).get('go');
        this.jumpTo(go && /^(menu|page|rules|word_\d+|ww_[a-z]+|game_[a-z0-9]+)$/.test(go) ? go : 'menu');

        if (!this._localeBound) {
            this._localeBound = true;
            window.addEventListener(NBContracts.EVENTS.LOCALE_CHANGED, () => {
                this.populateSelector();
                this.populatePageJumper();
                if (typeof updateActiveStudentPill === 'function') {
                    updateActiveStudentPill();
                }
            });
        }

        if (!this.keyboardBound) {
            this.keyboardBound = true;
            document.addEventListener('keydown', (e) => {
                // فحص المفاتيح التوجيهية وتجاهلها لعدم التعارض مع اختصارات المتصفح
                if (e.ctrlKey || e.altKey || e.metaKey) return;

                // حظر التفاعل بالمفاتيح السريعة إذا كان التركيز داخل حقل إدخال
                if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

                // حظر التفاعل بالمفاتيح إذا كانت نافذة الإعدادات مفتوحة
                const settingsModal = document.getElementById('nb-settings-modal');
                if (settingsModal && !settingsModal.classList.contains('hidden')) return;

                // حظر التفاعل بالمفاتيح إذا كانت نافذة قائمة الطلاب مفتوحة
                const rosterModal = document.getElementById('student-roster-modal');
                if (rosterModal && !rosterModal.classList.contains('hidden')) return;

                // حظر التفاعل بالمفاتيح إذا كانت نافذة تأكيد الخروج المبكر مفتوحة
                const earlyExitModal = document.getElementById('early-exit-modal');
                if (earlyExitModal && !earlyExitModal.classList.contains('hidden')) {
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        app.closeEarlyExitModal();
                    }
                    return;
                }

                // تعطيل مفتاح Escape أثناء طور المعالجة الفورية وقصر الخروج على زر (✕) الذي يفتح نافذة التأكيد
                if (app.isSessionDrill) {
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        app.openEarlyExitModal();
                        return;
                    }
                }

                const overlay = document.getElementById('word-overlay');
                const isOverlayOpen = overlay && !overlay.classList.contains('hidden');
                const learningStage = document.getElementById('learning-stage');
                const isLearning = learningStage && !learningStage.classList.contains('hidden');

                const ruleStage = document.getElementById('rule-stage');
                const isRuleActive = ruleStage && !ruleStage.classList.contains('hidden');
                if (isRuleActive && typeof ruleManager !== 'undefined') {
                    if (e.key === 'ArrowLeft' || e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        ruleManager.next();
                    } else if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        ruleManager.prev();
                    }
                    return;
                }

                if (isOverlayOpen) {
                    if (e.key === 'Escape') app.closeOverlay();
                    else if (e.key === '1' || e.key === '١' || e.key === 'ArrowUp') { e.preventDefault(); app.gradeResult(false); }
                    else if (e.key === '2' || e.key === '٢' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); app.gradeResult(true); }
                    return;
                }

                const wwStage = document.getElementById('wordwall-stage');
                const isWordwall = wwStage && !wwStage.classList.contains('hidden');
                if (isWordwall && typeof wordwallRoom !== 'undefined' && wordwallRoom.mode === 'ladder' && typeof ladderGame !== 'undefined') {
                    if (e.key === '1' || e.key === '١' || e.key === 'ArrowDown') { e.preventDefault(); ladderGame.grade(false); }
                    else if (e.key === '2' || e.key === '٢' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ladderGame.grade(true); }
                    else if (e.key === 'r' || e.key === 'R' || e.key === 'ق') ladderGame.reset();
                    return;
                }

                if (isLearning) {
                    if (e.key === 'ArrowRight' || e.key === 'PageUp') {
                        e.preventDefault();
                        app.prev();
                    } else if (e.key === 'ArrowLeft' || e.key === 'PageDown' || e.key === 'n' || e.key === 'N') {
                        e.preventDefault();
                        app.next();
                    } else if (e.key === '1' || e.key === '١' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        app.evaluate(false);
                    } else if (e.key === '2' || e.key === '٢' || e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        app.evaluate(true);
                    }
                }
            });
        }
    },

    hideAll() {
        this.clearAdvanceTimer();
        if (this.timer) { clearInterval(this.timer); this.timer = null; }
        if (this.feedbackTimer) { clearTimeout(this.feedbackTimer); this.feedbackTimer = null; }
        if (this.drillTransitionTimer) { clearTimeout(this.drillTransitionTimer); this.drillTransitionTimer = null; }
        this._isAdvancing = false;
        this.closeOverlay();
        this.closeEarlyExitModal();

        // تنظيف الألعاب النشطة
        if (typeof xoGame !== 'undefined' && typeof xoGame.cleanup === 'function') xoGame.cleanup();
        if (typeof c4Game !== 'undefined' && typeof c4Game.cleanup === 'function') c4Game.cleanup();
        if (typeof memoryGame !== 'undefined' && typeof memoryGame.cleanup === 'function') memoryGame.cleanup();
        if (typeof riddlesGame !== 'undefined' && typeof riddlesGame.cleanup === 'function') riddlesGame.cleanup();
        if (typeof wordwallRoom !== 'undefined' && typeof wordwallRoom.cleanup === 'function') wordwallRoom.cleanup();

        const drillBanner = document.getElementById('session-drill-banner');
        if (drillBanner) drillBanner.classList.add('hidden');
        ['main-menu-stage', 'page-stage', 'rule-stage', 'game-transition-stage', 'learning-stage', 'xo-stage', 'c4-stage', 'memory-stage', 'riddles-stage', 'wordwall-stage', 'summary-screen'].forEach(id => {
            const el = document.getElementById(id); if (el) el.classList.add('hidden');
        });
    },

    jumpTo(val) {
        if (this.drillTransitionTimer) {
            clearTimeout(this.drillTransitionTimer);
            this.drillTransitionTimer = null;
        }
        val = String(val || 'menu');
        this.hideAll();
        this.isSessionDrill = false;
        const show = id => { const el = document.getElementById(id); if (el) el.classList.remove('hidden'); return !!el; };
        const topNav = document.getElementById('top-nav'); if (topNav) topNav.classList.remove('hidden');
        // شريط المكافآت يظهر وقت التعلم وألعاب الفصل فقط، فلا يزاحم الصفحة الأولى
        document.body.classList.toggle('nb-praise', /^(word_|ww_|session_drill)/.test(val));

        if (val.startsWith('word_')) {
            const targetWordIdx = parseInt(val.split('_')[1], 10);
            if (!Number.isNaN(targetWordIdx) && targetWordIdx >= 0) {
                if (!this.order && typeof dataset !== 'undefined') {
                    this.order = Array.from({ length: dataset.length }, (_, i) => i);
                    const settings = (typeof settingsManager !== 'undefined') ? settingsManager.get() : {};
                    if (settings.shuffleCards) this.shuffle(this.order);
                }
                const foundPos = (this.order) ? this.order.indexOf(targetWordIdx) : targetWordIdx;
                this.idx = (foundPos !== -1) ? foundPos : targetWordIdx;
                show('learning-stage');
                this.render();
            }
        } else if (val.startsWith('ww_')) {
            show('wordwall-stage');
            wordwallRoom.switchMode(val.slice(3));
        } else {
            const go = {
                menu: () => show('main-menu-stage'),
                page: () => { this.renderPage(); show('page-stage'); },
                rules: () => { if (ruleManager.hasRules() && show('rule-stage')) ruleManager.render(); else { val = 'menu'; show('main-menu-stage'); } },
                session_drill: () => this.startSessionDrill(),
                transition_1: () => this.showGameTransition(1),
                transition_2: () => this.showGameTransition(2),
                transition_3: () => this.showGameTransition(3),
                game_xo: () => show('xo-stage'),
                game_c4: () => show('c4-stage'),
                game_memory: () => { show('memory-stage'); memoryGame.init(); },
                game_riddles: () => { show('riddles-stage'); riddlesGame.reset(); },
                summary: () => this.finishToSummary()
            };
            if (!go[val]) val = 'menu';
            go[val]();
        }
        const sel = document.getElementById('example-navigator'); if (sel) sel.value = val;
        window.scrollTo(0, 0);
    },

    /** كل كلمات الصفحة في شبكة واحدة، مقسّمة على عناوين المجموعات إن وُجدت */
    renderPage() {
        const grid = document.getElementById('page-stage-grid');
        if (!grid || typeof dataset === 'undefined') return;
        const cfg = window.PAGE_CONFIG || {}, book = NBBooks.current(), ar = i18n.getLocale() !== 'en';
        const title = document.getElementById('page-stage-title');
        if (title) title.textContent = book.has(cfg.pageNumber) ? book.title(cfg.pageNumber) : i18n.t('ls_page');
        const note = document.getElementById('page-stage-note');
        if (note) { const txt = cfg.note ? cfg.note[ar ? 0 : 1] : ''; note.textContent = txt; note.hidden = !txt; }
        const plain = item => this.getPlainWord(item).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g, '').length;
        const verses = dataset.filter(d => plain(d) > 9).length * 2 > dataset.length ? ' verses' : '';
        let html = '', section = null, open = false;
        dataset.forEach((item, i) => {
            const h = item.h ? item.h[ar ? 0 : 1] : '';
            if (!open || h !== section) {
                if (open) html += '</div>';
                if (h) html += `<h3 class="ls-sec">${escapeHTML(h)}</h3>`;
                html += `<div class="ls-grid${verses}">`; section = h; open = true;
            }
            const len = plain(item);
            const size = len > 22 ? ' x4' : (len > 11 ? ' x2' : '');
            html += `<button type="button" class="ls-cell${size}" onclick="app.revealWord(${i}, 'page')" aria-label="${escapeHTML(this.getPlainWord(item))}">${WordRenderer.toHTML(item)}${item.r ? `<small>${escapeHTML(item.r)}</small>` : ''}</button>`;
        });
        grid.innerHTML = html + (open ? '</div>' : '');
    },

    startChallenge() {
        this.idx = 0; this.score = 0; this.stats = { ok: 0, err: 0 };
        this.hasPlayedGame1 = false; this.hasPlayedGame2 = false; this.hasPlayedGame3 = false;
        this.mistakeIndices = [];
        this.isSessionDrill = false; this.sessionDrillQueue = []; this.sessionDrillIdx = 0; this.sessionMistakesHistory = [];
        this.updateDrillNavOption();
        this.updateScoreUI();

        // مزامنة الدرس الحالي والنقاط مع موزع الحالة المركزي
        if (typeof nbStore !== 'undefined' && typeof nbStore.setState === 'function') {
            const lessonId = (typeof window.PAGE_CONFIG !== 'undefined' && window.PAGE_CONFIG.lessonId)
                ? window.PAGE_CONFIG.lessonId
                : (window.location.pathname.match(/(\d+)\.html/) || [])[1] || null;
            nbStore.setState({ score: 0, currentLessonId: lessonId }, { silent: true });
        }

        if (typeof dataset !== 'undefined' && Array.isArray(dataset)) {
            this.order = Array.from({ length: dataset.length }, (_, i) => i);
            const settings = (typeof settingsManager !== 'undefined') ? settingsManager.get() : {};
            if (settings.shuffleCards) {
                this.shuffle(this.order);
            }
        } else {
            this.order = null;
        }

        const firstWordIdx = (this.order && this.order.length > 0) ? this.order[0] : 0;
        this.jumpTo(`word_${firstWordIdx}`);
    },

    populateSelector() {
        const selector = document.getElementById('example-navigator');
        if (!selector || typeof dataset === 'undefined') return;
        const currentVal = selector.value;
        selector.innerHTML = '';
        const group = (key, items) => {
            const g = document.createElement('optgroup'); g.label = i18n.t(key);
            items.forEach(([value, label, id]) => { const o = document.createElement('option'); o.value = value; o.textContent = label; if (id) o.id = id; g.appendChild(o); });
            selector.appendChild(g);
        };
        const main = [['menu', i18n.t('main_menu')]];
        if (typeof ruleManager !== 'undefined' && ruleManager.hasRules()) main.push(['rules', i18n.t('lesson_rules')]);
        main.push(['page', i18n.t('ls_page')]);
        if (this.mistakeIndices && this.mistakeIndices.length > 0) main.push(['session_drill', i18n.t('ls_drill_today', null, { n: this.mistakeIndices.length }), 'nav-opt-session-drill']);
        group('group_overview', main);
        group('group_cards', dataset.map((item, i) => [`word_${i}`, i18n.t('card_label', null, { num: i + 1, word: this.getPlainWord(item) })]));
        group('group_wordwall', ['box', 'curtain', 'ladder', 'wheel', 'cards', 'tiles', 'honeycomb'].map(m => [`ww_${m}`, i18n.t(`game_${m}_tab`)]));
        group('group_mini_games', ['xo', 'c4', 'memory', 'riddles'].map(m => [`game_${m}`, i18n.t(`game_${m}`)]));
        selector.value = currentVal || 'menu';
        if (selector.selectedIndex < 0) selector.value = 'menu';
    },

    populatePageJumper() {
        const jumper = document.getElementById('page-jumper');
        if (!jumper) return;
        const cfg = window.PAGE_CONFIG || {}, book = NBBooks.current(), ar = i18n.getLocale() !== 'en';
        jumper.innerHTML = '';
        const add = (parent, value, text, on) => { const o = document.createElement('option'); o.value = value; o.textContent = text; o.selected = !!on; parent.appendChild(o); };
        if (!book.has(cfg.pageNumber)) add(jumper, '', i18n.t('ls_pick_page'), true);
        book.units.forEach(u => {
            const g = document.createElement('optgroup'); g.label = ar ? u.ar : u.en;
            for (let n = u.from; n <= u.to; n++) add(g, book.href(n), `${i18n.t('ls_page_n')} ${NBBooks.num(n)}: ${book.title(n)}`, n === cfg.pageNumber);
            jumper.appendChild(g);
        });
    },

    updateDrillNavOption() {
        const selector = document.getElementById('example-navigator');
        if (!selector) return;
        let opt = document.getElementById('nav-opt-session-drill');
        const count = (this.mistakeIndices) ? this.mistakeIndices.length : 0;
        const label = i18n.t('ls_drill_today', null, { n: NBBooks.num(count) });

        if (count > 0) {
            if (opt) {
                opt.textContent = label;
            } else {
                this.populateSelector();
            }
        } else {
            if (opt) {
                opt.remove();
            }
        }
    },

    shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },

    // تعقيم وتطهير نصوص HTML ضد هجمات XSS وفق معيار القائمة البيضاء الصارمة (Strict Whitelist)
    setSafeHTML(el, htmlStr) {
        if (!el) return;
        const template = document.createElement('template');
        template.innerHTML = htmlStr || '';
        const content = template.content;

        const ALLOWED_TAGS = new Set(['SPAN', 'BDI', 'RUBY', 'RT', 'B', 'STRONG', 'EM', 'I', 'DIV']);
        const ALLOWED_ATTRS = new Set(['class', 'style', 'dir', 'lang', 'aria-hidden']);

        const allElements = Array.from(content.querySelectorAll('*'));
        for (const node of allElements) {
            if (!ALLOWED_TAGS.has(node.tagName.toUpperCase())) {
                node.replaceWith(...node.childNodes);
                continue;
            }
            for (let j = node.attributes.length - 1; j >= 0; j--) {
                const attr = node.attributes[j];
                const attrName = attr.name.toLowerCase();
                const val = attr.value.trim().toLowerCase();
                if (!ALLOWED_ATTRS.has(attrName) || val.startsWith('javascript:') || val.includes('data:') || val.includes('vbscript:')) {
                    node.removeAttribute(attr.name);
                }
            }
        }
        el.replaceChildren(content);
    },

    /** full: بطاقة التعلم والتكبير، ومعها خطوات التهجي وموضع الآية. وبدونها بطاقة الألعاب المختصرة */
    renderWordInto(container, item, full) {
        if (typeof WordRenderer === 'undefined') return;
        WordRenderer.renderInto(container, item, { full });
        if (full) container.insertAdjacentHTML('beforeend', WordRenderer.metaHTML(item));
    },

    getPlainWord(item) {
        return typeof WordRenderer !== 'undefined' ? WordRenderer.getPlainWord(item) : '';
    },

    render() {
        if (typeof dataset === 'undefined' || dataset.length === 0) return;
        const currentItemIdx = (this.order && this.order[this.idx] !== undefined) ? this.order[this.idx] : this.idx;
        const item = dataset[currentItemIdx];
        if (!item) return;

        const area = document.getElementById('word-display-area');
        const banner = document.getElementById('status-banner');
        const timerBox = document.getElementById('challenge-timer');
        const navSelect = document.getElementById('example-navigator');
        if (navSelect) navSelect.value = `word_${currentItemIdx}`;
        this.updateProgress(this.idx + 1, dataset.length, 'Card');
        if (area) {
            this.renderWordInto(area, item, true);
            const plain = this.getPlainWord(item);
            const cardLabel = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('card_label', null, { num: this.idx + 1, word: plain }) : `Card ${this.idx + 1}: ${plain}`;
            area.setAttribute('aria-label', cardLabel);
            area.tabIndex = -1;
            area.focus({ preventScroll: true });
        }
        if (banner) { banner.classList.add('hidden'); banner.classList.remove('pulse-danger'); }
        if (timerBox) timerBox.classList.add('hidden');
        if (this.timer) { clearInterval(this.timer); this.timer = null; }

        if (item.t === 'golden') {
            if (typeof Sound !== 'undefined' && typeof Sound.playChime === 'function') Sound.playChime();
            if (banner) {
                banner.innerText = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_golden_word') : "🌟 Golden Word! (+10)";
                banner.className = "ls-banner b-gold";
                banner.classList.remove('hidden');
            }
        } else if (item.t === 'danger') {
            if (typeof Sound !== 'undefined' && typeof Sound.danger === 'function') Sound.danger();
            if (banner) {
                banner.innerText = i18n.t(settingsManager.get().noPenaltyMode ? 'warning_danger' : 'warning_danger_penalty');
                banner.className = "ls-banner b-red";
                banner.classList.remove('hidden');
            }
        } else if (item.t === 'speed') {
            if (banner) {
                banner.innerText = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('speed_challenge_banner', '⚡ SPEED CHALLENGE!') : "⚡ SPEED CHALLENGE!";
                banner.className = "ls-banner b-ink";
                banner.classList.remove('hidden');
            }
            if (timerBox) timerBox.classList.remove('hidden');
            this.startClock();
        }
    },

    updateScoreUI() {
        const scoreEl = document.getElementById('score-val');
        if (scoreEl) scoreEl.innerText = NBBooks.num(this.score);
        if (typeof nbStore !== 'undefined' && typeof nbStore.set === 'function') {
            nbStore.set('score', this.score, { silent: true });
        }
    },

    clearAdvanceTimer() {
        if (this.advanceTimer) {
            clearTimeout(this.advanceTimer);
            this.advanceTimer = null;
        }
        this._isAdvancing = false;
    },

    scheduleAdvance(callback, delay = 600) {
        const settings = (typeof settingsManager !== 'undefined') ? settingsManager.get() : {};
        if (settings.manualAdvance) return;

        this.clearAdvanceTimer();
        this._isAdvancing = true;
        this.advanceTimer = setTimeout(() => {
            this._isAdvancing = false;
            this.advanceTimer = null;
            if (typeof callback === 'function') {
                callback();
            } else {
                this.next();
            }
        }, delay);
    },

    _getLessonSession() {
        return (typeof LessonSession !== 'undefined') ? LessonSession : ((typeof window !== 'undefined' && window.LessonSession) ? window.LessonSession : null);
    },

    recordMistake(origIndex) {
        const session = this._getLessonSession();
        if (session && typeof session.recordMistake === 'function') {
            return session.recordMistake.call(this, origIndex);
        }
        if (origIndex === null || origIndex === undefined) return;
        if (!this.mistakeIndices) this.mistakeIndices = [];
        if (!this.mistakeIndices.includes(origIndex)) {
            this.mistakeIndices.push(origIndex);
        }
        if (!this.sessionMistakesHistory) this.sessionMistakesHistory = [];
        if (!this.sessionMistakesHistory.includes(origIndex)) {
            this.sessionMistakesHistory.push(origIndex);
        }
        if (typeof this.updateDrillNavOption === 'function') this.updateDrillNavOption();
    },

    _evaluateDrillItem(drillItem, origIndex, item, isCorrect, isAr) {
        const remediation = (typeof RemediationSession !== 'undefined') ? RemediationSession : ((typeof window !== 'undefined' && window.RemediationSession) ? window.RemediationSession : null);
        if (remediation && typeof remediation.evaluateItem === 'function') {
            return remediation.evaluateItem.call(this, drillItem, origIndex, item, isCorrect, isAr);
        }
    },

    startClock() {
        const session = this._getLessonSession();
        if (session && typeof session.startClock === 'function') {
            return session.startClock.call(this);
        }
    },

    updateProgress(current, total, prefix = 'Card') {
        const session = this._getLessonSession();
        if (session && typeof session.updateProgress === 'function') {
            return session.updateProgress.call(this, current, total, prefix);
        }
    },

    evaluate(isCorrect) {
        const session = this._getLessonSession();
        if (session && typeof session.evaluate === 'function') {
            return session.evaluate.call(this, isCorrect);
        }
    },

    next() {
        const session = this._getLessonSession();
        if (session && typeof session.next === 'function') {
            return session.next.call(this);
        }
    },

    startSessionDrill() {
        return RemediationSession.start.call(this);
    },

    renderSessionDrill() {
        return RemediationSession.render.call(this);
    },

    finishSessionDrill() {
        return RemediationSession.finish.call(this);
    },

    openEarlyExitModal() {
        const modal = document.getElementById('early-exit-modal');
        if (modal) {
            modal.classList.remove('hidden');
            const saveBtn = document.getElementById('btn-early-exit-save');
            if (saveBtn) saveBtn.focus();
        }
    },

    closeEarlyExitModal() {
        const modal = document.getElementById('early-exit-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    },

    confirmEarlyExit(action) {
        this.closeEarlyExitModal();
        this.isSessionDrill = false;

        if (action === 'cancel') {
            // استرجاع قائمة الأخطاء الأصلية دون تعديل
            if (this.initialSessionMistakes) {
                this.mistakeIndices = [...this.initialSessionMistakes];
            }
        }
        // في حالة 'save' يتم الاحتفاظ بما تم إنجازه وشطبه تلقائياً
        this.updateDrillNavOption();
        this.finishToSummary();
    },

    toggleGameBreaks(enabled) {
        this.enableGameBreaks = enabled;
        if (typeof settingsManager !== 'undefined') {
            settingsManager.save({ gameBreaksEnabled: enabled });
        }
    },

    prev() {
        const session = this._getLessonSession();
        if (session && typeof session.prev === 'function') {
            return session.prev.call(this);
        }
    },

    awardReward(kind, icon, color) {
        if (typeof NBRewards !== 'undefined') NBRewards.add(kind);
        const name = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('praise_' + kind) : icon;
        this.triggerFeedback(name, color, true);
    },

    triggerFeedback(txt, color, playSound = false) {
        const missed = /f43f5e|e11d48|b3263b/i.test(String(color));
        if (missed) NBFx.snd('wrong');
        else if (playSound) { NBFx.snd('glitter'); fireCelebration(); }
        const badge = document.getElementById('badge-ui'); if (!badge) return;
        badge.innerText = txt; badge.style.color = color; badge.style.borderColor = color; badge.classList.add('active'); badge.style.opacity = '1';
        if (this.feedbackTimer) clearTimeout(this.feedbackTimer);
        this.feedbackTimer = setTimeout(() => {
            badge.classList.remove('active');
            badge.style.opacity = '0';
            this.feedbackTimer = null;
        }, 1200);
    },

    setGameResumeState(btnId, isFinished, targetText, defaultText) {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        btn.textContent = isFinished ? targetText : defaultText;
        btn.classList.toggle('is-ready', !!isFinished);
    },

    showGameTransition(gameNum) {
        this.pendingGame = gameNum;
        const stage = document.getElementById('game-transition-stage'); if (stage) stage.classList.remove('hidden');
        let gameName = "";
        if (gameNum === 1) {
            gameName = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('game_xo') : "Tic-Tac-Toe";
        } else if (gameNum === 2) {
            gameName = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('game_c4') : "Connect 4";
        } else if (gameNum === 3) {
            const isRiddles = (typeof PAGE_CONFIG !== 'undefined' && PAGE_CONFIG.game3 === 'riddles');
            if (isRiddles) {
                gameName = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('game_riddles') : "Riddles";
            } else {
                gameName = (typeof i18n !== 'undefined' && i18n.t) ? i18n.t('game_memory') : "Memory Match";
            }
        }
        const titleEl = document.getElementById('transition-game-name'); if (titleEl) titleEl.innerText = gameName;
    },

    enterGame() {
        if (this.pendingGame === 1) this.jumpTo('game_xo');
        else if (this.pendingGame === 2) this.jumpTo('game_c4');
        else if (this.pendingGame === 3) {
            const isRiddles = (typeof PAGE_CONFIG !== 'undefined' && PAGE_CONFIG.game3 === 'riddles');
            this.jumpTo(isRiddles ? 'game_riddles' : 'game_memory');
        }
    },

    resume(gameNum) {
        // فُتحت اللعبة من خارج الدرس: الرجوع إلى بداية الدرس
        if (!this.order) { this.jumpTo('menu'); return; }
        if (gameNum === 1) this.hasPlayedGame1 = true;
        if (gameNum === 2) this.hasPlayedGame2 = true;
        if (gameNum === 3) {
            this.hasPlayedGame3 = true;
            if (typeof dataset !== 'undefined' && this.idx < dataset.length - 1) {
                this.idx++;
                const wordIdx = (this.order && this.order[this.idx] !== undefined) ? this.order[this.idx] : this.idx;
                this.jumpTo(`word_${wordIdx}`);
            } else {
                this.playWordwall();
            }
            return;
        }
        if (typeof dataset !== 'undefined' && this.idx < dataset.length - 1) {
            this.idx++;
            const wordIdx = (this.order && this.order[this.idx] !== undefined) ? this.order[this.idx] : this.idx;
            this.jumpTo(`word_${wordIdx}`);
        }
        else { this.playWordwall(); }
    },

    playWordwall() { this.jumpTo('ww_box'); },

    revealWord(index, triggerType) {
        if (typeof dataset === 'undefined' || !dataset[index]) return;
        this.currentActiveIndex = index;
        const item = dataset[index];
        const infoEl = document.getElementById('revealed-info'); if (infoEl) infoEl.innerText = `${item.info || (typeof i18n !== 'undefined' && i18n.t ? i18n.t('question_card_badge') : 'Card')} • ${NBBooks.num(index + 1)}`;
        const giantSpan = document.getElementById('giant-arabic-word');
        if (giantSpan) {
            this.renderWordInto(giantSpan, item, true);
        }
        const overlay = document.getElementById('word-overlay');
        if (overlay) {
            overlay.classList.remove('hidden');
            const closeBtn = overlay.querySelector('button');
            if (closeBtn) closeBtn.focus();
        }
        if ((triggerType === 'box' || triggerType === 'curtain') && typeof wordwallRoom !== 'undefined') {
            const boxEl = document.getElementById(`box-${index}`); if (boxEl) boxEl.classList.add('opened');
            wordwallRoom.openedBoxes.add(index);
        }
    },

    closeOverlay() { const overlay = document.getElementById('word-overlay'); if (overlay) overlay.classList.add('hidden'); },

    gradeResult(isCorrect) {
        if (typeof PAGE_CONFIG !== 'undefined' && PAGE_CONFIG.pageNumber === 'remediation') {
            const currentWord = (typeof dataset !== 'undefined' && this.currentActiveIndex !== null && dataset[this.currentActiveIndex]) ? dataset[this.currentActiveIndex] : null;
            if (currentWord && typeof studentManager !== 'undefined') {
                const res = studentManager.recordRemediationAttempt(studentManager.getActiveStudentId(), currentWord, isCorrect);
                if (isCorrect) {
                    this.score += res.mastered ? 5 : 2;
                    this.stats.ok++;
                    const feedback = res.mastered ? ((typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_mastered') : 'أتقنت الكلمة! 🌟') : ((typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_well_done') : 'أحسنت! ⭐');
                    this.triggerFeedback(feedback, '#14925a', true);
                } else {
                    this.stats.err++;
                    this.triggerFeedback((typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_needs_practice') : 'تحتاج تدريباً إضافياً ⭐', '#c8364a', false);
                }
                if (typeof honeycombGame !== 'undefined' && this.currentActiveIndex !== null) {
                    honeycombGame.markStatus(this.currentActiveIndex, isCorrect);
                }
                this.updateScoreUI();
                this.closeOverlay();
                return;
            }
        }

        if (isCorrect) {
            this.score += 5;
            this.stats.ok++;
            this.triggerFeedback((typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_magnificent') : 'Magnificent! ❤️⭐', '#14925a', true);
        } else {
            this.stats.err++;
            this.recordMistake(this.currentActiveIndex);
            this.triggerFeedback((typeof i18n !== 'undefined' && i18n.t) ? i18n.t('fb_keep_trying') : 'Keep Trying! ⭐', '#c8364a', false);
        }

        // تحديث حالة خلية النحل والصناديق إذا كانت الألعاب نشطة
        if (typeof honeycombGame !== 'undefined' && this.currentActiveIndex !== null) {
            honeycombGame.markStatus(this.currentActiveIndex, isCorrect);
        }
        if (typeof wordwallRoom !== 'undefined' && this.currentActiveIndex !== null && typeof wordwallRoom.markBoxStatus === 'function') {
            wordwallRoom.markBoxStatus(this.currentActiveIndex, isCorrect);
        }

        // التسجيل الذري اللحظي للطالب النشط
        if (typeof studentManager !== 'undefined' && studentManager.hasActiveStudent()) {
            const lessonId = this.getLessonId();
            const currentWord = (typeof dataset !== 'undefined' && this.currentActiveIndex !== null && dataset[this.currentActiveIndex]) ? dataset[this.currentActiveIndex] : null;
            studentManager.recordCardEvaluation({
                lessonId,
                isCorrect,
                pointsAwarded: isCorrect ? 5 : 0,
                wordData: currentWord,
                cardIndex: this.currentActiveIndex,
                totalCards: dataset ? dataset.length : 0
            });
        }

        this.updateScoreUI();
        this.closeOverlay();
    },

    finishToSummary() {
        return LessonSummary.finish.call(this);
    },

    getLessonId() {
        if (typeof window !== 'undefined') {
            if (window.PAGE_CONFIG) {
                if (window.PAGE_CONFIG.lessonId) return String(window.PAGE_CONFIG.lessonId);
                if (window.PAGE_CONFIG.id) return String(window.PAGE_CONFIG.id);
                if (window.PAGE_CONFIG.pageNumber !== undefined && window.PAGE_CONFIG.pageNumber !== null) return String(window.PAGE_CONFIG.pageNumber);
                if (window.PAGE_CONFIG.page !== undefined && window.PAGE_CONFIG.page !== null) return String(window.PAGE_CONFIG.page);
                const text = `${window.PAGE_CONFIG.subtitle || ''} ${window.PAGE_CONFIG.title || ''} ${window.PAGE_CONFIG.footer || ''}`;
                const m = text.match(/(?:Page|صفحة|درس|الدرس)\s*(\d+)/i);
                if (m) return m[1];
            }
            if (window.location && window.location.pathname) {
                if (/remediation\.html/i.test(window.location.pathname)) return 'remediation';
                const pathMatch = window.location.pathname.match(/(\d+)\.html/i);
                if (pathMatch) return pathMatch[1];
            }
        }
        return '1';
    },

    // معالجة حدث تبديل الطالب
    onStudentChanged(student) {
        if (typeof updateActiveStudentPill === 'function') {
            updateActiveStudentPill();
        }
    },

    drawChart() {
        return LessonSummary.drawChart.call(this);
    },

    destroy() {
        this.hideAll();
        if (this.chartInstance) {
            this.chartInstance.destroy();
            this.chartInstance = null;
        }
    }
};

// تصدير كائن التطبيق العام
if (typeof window !== 'undefined') {
    window.app = app;
    if (window.NurAlBayan) {
        window.NurAlBayan.app = app;
    }
}

// الاستماع لحدث تبديل الطالب لتحديث واجهة الدرس تلقائياً بدون تكرار
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener(NBContracts.EVENTS.STUDENT_CHANGED, (e) => {
        if (typeof app !== 'undefined' && typeof app.onStudentChanged === 'function') {
            app.onStudentChanged(e && e.detail ? e.detail : null);
        }
    });
}

// تشغيل التطبيق تلقائياً عند جاهزية DOM
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof app !== 'undefined') {
                app.init();
            }
        });
    } else {
        if (typeof app !== 'undefined') {
            app.init();
        }
    }
}
