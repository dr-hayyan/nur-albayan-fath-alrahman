/**
 * منصة نور البيان — محرك توليد واجهة الدروس التفاعلية (Micro-Component Architecture)
 * Modular UI Template Engine for Nur Al-Bayan Lesson Pages
 *
 * تم تفكيك هذا القالب إلى مكونات واجهة صغيرة مستقلة (Micro-Renderers) لسهولة
 * القراءة والصيانة وتطوير ميزات المنظومة.
 */
(function (global) {
    'use strict';

    function escapeHTML(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const ICON = {
        back: '<svg class="nb-chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        fwd: '<svg class="nb-chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        gear: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm8.2 4.9l1.6 1.2-1.9 3.3-1.9-.7c-.5.4-1 .7-1.6.9l-.3 2h-3.8l-.3-2c-.6-.2-1.1-.5-1.6-.9l-1.9.7-1.9-3.3 1.6-1.2a6.5 6.5 0 0 1 0-1.9l-1.6-1.2 1.9-3.3 1.9.7c.5-.4 1-.7 1.6-.9l.3-2h3.8l.3 2c.6.2 1.1.5 1.6.9l1.9-.7 1.9 3.3-1.6 1.2c.1.6.1 1.3 0 1.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
        play: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/></svg>',
        rule: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 5.5c3-1.3 6-1 9 .8v13c-3-1.8-6-2.1-9-.8zM21 5.5c-3-1.3-6-1-9 .8v13c3-1.8 6-2.1 9-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
        page: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 3h14v18H5zM8.5 7.5h7M8.5 11.5h7M8.5 15.5h4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        game: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM16.75 12.7l4.3 4.3-4.3 4.3-4.3-4.3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
        room: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 5h18v11H3zM8 20h8M12 16v4M7.5 9h5M7.5 12h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        test: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 3h12v18H6zM9 8l1.5 1.5L13 7M9 14l1.5 1.5L13 13M15 9h.5M15 15h.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };
    const t = (k, d) => escapeHTML(i18n.t(k, d));

    /**
     * 1. شريط المكافآت الفورية: أربع مكافآت بعدّاد لكل منها
     */
    function renderTeacherToolbar() {
        const b = [
            { key: 'star', icon: '⭐', color: '#c9a15b', aria: 'praise_star' },
            { key: 'heart', icon: '❤️', color: '#b3263b', aria: 'praise_heart' },
            { key: 'crown', icon: '👑', color: '#0b3a6c', aria: 'praise_crown' },
            { key: 'trophy', icon: '🏆', color: '#0f7a4a', aria: 'praise_trophy' }
        ].map(x => `<button type="button" onclick="app.awardReward('${x.key}', '${x.icon}', '${x.color}')" class="rw-btn" data-i18n-aria="${x.aria}" data-i18n-title="${x.aria}" aria-label="${t(x.aria)}" title="${t(x.aria)}"><span class="rw-ic" aria-hidden="true">${x.icon}</span><b class="rw-n" data-rw="${x.key}">0</b></button>`).join('');
        return `<div id="teacher-praise-bar" role="toolbar" data-i18n-aria="aria_teacher_praise_toolbar" aria-label="${t('aria_teacher_praise_toolbar')}"><span class="rw-lbl" data-i18n="reward_label">${t('reward_label', 'أنت تستحق:')}</span>${b}</div>`;
    }

    /**
     * 2. ترويسة الدرس: سطر للكتاب والصفحة، وسطر للتنقل داخل الدرس والنقاط
     */
    function renderNavigationHeader(teacherToolbarHtml) {
        const book = NBBooks.current();
        return `
        <header id="top-nav" class="nb-head nb-lesson-head">
            <div class="nb-hrow nb-hrow-1">
                <a id="top-nav-home-btn" class="nb-hb" href="${book.index()}">${ICON.back}<span id="top-nav-book">${escapeHTML(book.name())}</span></a>
                <select id="page-jumper" class="nb-sel" onchange="if(this.value) window.location.href=this.value" data-i18n-aria="nav_page_aria" aria-label="${t('nav_page_aria')}"></select>
                <button type="button" class="nb-hi" data-sfx-toggle></button>
                <button type="button" class="nb-hi" onclick="settingsManager.open()" data-i18n-aria="open_settings_btn" data-i18n-title="open_settings_btn" aria-label="${t('open_settings_btn')}" title="${t('open_settings_btn')}">${ICON.gear}</button>
            </div>
            <div class="nb-hrow nb-hrow-2">
                <button type="button" id="top-nav-prev-btn" onclick="app.prev()" class="nb-hi" data-i18n-aria="prev_card_aria" data-i18n-title="prev_card_aria" aria-label="${t('prev_card_aria')}" title="${t('prev_card_aria')}">${ICON.back}</button>
                <select id="example-navigator" class="nb-sel" onchange="app.jumpTo(this.value)" data-i18n-aria="nav_section_aria" aria-label="${t('nav_section_aria')}"></select>
                <button type="button" id="top-nav-next-btn" onclick="app.next()" class="nb-hi" data-i18n-aria="next_card_aria" data-i18n-title="next_card_aria" aria-label="${t('next_card_aria')}" title="${t('next_card_aria')}">${ICON.fwd}</button>
                <div id="active-student-pill" class="nb-pill nb-student" role="status" style="display:none"><span id="active-student-avatar-icon" aria-hidden="true">📖</span><span id="active-student-name-text"></span></div>
                <div class="nb-pill nb-score"><span data-i18n="score">${t('score')}</span><b id="score-val" aria-live="polite">${NBBooks.num(0)}</b></div>
                <div id="challenge-timer" class="nb-pill nb-timer hidden" role="timer"><span aria-hidden="true">⏱</span><span id="timer-val"></span></div>
            </div>
            ${teacherToolbarHtml}
            <div id="progress-bar" style="--progress: 0;" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" data-i18n-aria="progress_aria" aria-label="${t('progress_aria')}"></div>
        </header>`;
    }

    /**
     * 3. الصفحة الأولى للدرس: العنوان والأعمال المتاحة
     */
    function renderMainMenuStage(title, subtitle, hasRules) {
        const cfg = window.PAGE_CONFIG || {};
        const book = NBBooks.current(), n = cfg.pageNumber, lesson = book.has(n);
        if (cfg.empty) return `
        <section id="main-menu-stage" class="ls-menu">
            <div class="ls-hero"><p id="lesson-unit" class="ls-unit"></p><h1 id="lesson-title"></h1><p id="lesson-subtitle" class="ls-book"></p></div>
            <p class="ls-note" data-i18n="remediation_empty">${t('remediation_empty')}</p>
            <a class="ls-start" href="${NBPath('index.html')}"><span class="ls-ti">${ICON.play}</span><span data-i18n="remediation_go">${t('remediation_go')}</span></a>
        </section>`;
        const tile = (tag, attrs, icon, key, note) => `<${tag} class="ls-tile" ${attrs}><span class="ls-ti">${ICON[icon]}</span><span class="ls-tt"><b data-i18n="${key}">${t(key)}</b><small data-i18n="${note}">${t(note)}</small></span></${tag}>`;
        const tiles = [
            hasRules ? tile('button', 'type="button" onclick="app.jumpTo(\'rules\')"', 'rule', 'lesson_rules', 'ls_rules_note') : '',
            tile('button', 'type="button" onclick="app.jumpTo(\'page\')"', 'page', 'ls_page', 'ls_page_note'),
            lesson ? tile('a', `href="${NBPath('games.html')}?book=${book.id}&p=${n}"`, 'game', 'ls_games', 'ls_games_note') : '',
            tile('button', 'type="button" onclick="app.jumpTo(\'ww_box\')"', 'room', 'games_room_title', 'ls_room_note'),
            lesson ? tile('a', `href="${NBPath('test.html')}?book=${book.id}&u=${book.unitOf(n).id}"`, 'test', 'ls_test', 'ls_test_note') : ''
        ].join('');
        const nav = lesson ? `<nav class="ls-pn" data-i18n-aria="ls_pn_aria" aria-label="${t('ls_pn_aria')}">
                ${book.has(n - 1) ? `<a href="${book.href(n - 1)}">${ICON.back}<span data-i18n="ls_prev_page">${t('ls_prev_page')}</span></a>` : '<span></span>'}
                ${book.has(n + 1) ? `<a href="${book.href(n + 1)}"><span data-i18n="ls_next_page">${t('ls_next_page')}</span>${ICON.fwd}</a>` : '<span></span>'}
            </nav>` : '';
        return `
        <section id="main-menu-stage" class="ls-menu">
            <div class="ls-hero">
                <p id="lesson-unit" class="ls-unit"></p>
                <h1 id="lesson-title">${title}</h1>
                <p id="lesson-subtitle" class="ls-book">${subtitle}</p>
            </div>
            <button type="button" onclick="app.startChallenge()" class="ls-start"><span class="ls-ti">${ICON.play}</span><span data-i18n="${lesson ? 'start_challenge' : 'ls_start_review'}">${t(lesson ? 'start_challenge' : 'ls_start_review')}</span></button>
            <div class="ls-tiles" role="group" data-i18n-aria="nav_section_aria" aria-label="${t('nav_section_aria')}">${tiles}</div>
            ${nav}
        </section>`;
    }

    /**
     * 3b. صفحة الدرس كاملة: كل الكلمات معًا، والضغط على الكلمة يكبّرها
     */
    function renderPageStage() {
        return `
        <section id="page-stage" class="hidden ls-page" data-i18n-aria="ls_page" aria-label="${t('ls_page')}">
            <h2 id="page-stage-title"></h2>
            <p id="page-stage-note" class="ls-note" hidden></p>
            <div id="page-stage-grid"></div>
            <button type="button" class="ls-start" onclick="app.startChallenge()"><span class="ls-ti">${ICON.play}</span><span data-i18n="start_challenge">${t('start_challenge')}</span></button>
        </section>`;
    }

    /**
     * 4. توليد واجهة عرض القواعد التعليمية والتجويدية
     */
    function renderRuleStage(hasRules) {
        if (!hasRules) return '';
        return `
        <!-- STAGE 0: LESSON RULES -->
        <section id="rule-stage" class="hidden ls-rule" role="region" data-i18n-aria="aria_rules_container" aria-label="${escapeHTML(i18n.t('aria_rules_container'))}">
            <div class="text-center shrink-0">
                <span id="rule-step-indicator" class="text-xs font-bold text-emerald-600 bg-emerald-100 px-3.5 py-1 rounded-full uppercase tracking-wider" aria-live="polite" data-i18n="lesson_rules">${escapeHTML(i18n.t('lesson_rules', 'قواعد الدرس'))}</span>
                <h2 id="rule-title" class="text-2xl sm:text-3xl font-black text-slate-800 mt-2" data-i18n="lesson_rules">${escapeHTML(i18n.t('lesson_rules', 'عنوان القاعدة'))}</h2>
                <p id="rule-desc" class="ls-rule-desc"></p>
            </div>
            <div class="ls-rule-card">
                <span id="rule-big-text" class="ls-rule-text quran-font" role="region" data-i18n-aria="aria_current_word" aria-label="${escapeHTML(i18n.t('aria_current_word'))}" aria-live="polite">
                </span>
            </div>
            <div class="ls-rule-btns">
                <button type="button" id="rule-prev-btn" onclick="ruleManager.prev()" class="hidden ls-ghost-d" data-i18n-aria="aria_prev_rule" aria-label="${t('aria_prev_rule')}"></button>
                <button type="button" id="rule-next-btn" onclick="ruleManager.next()" class="ls-start"></button>
            </div>
        </section>`;
    }

    /**
     * 5. توليد واجهة تحدي القراءة الرئيسي
     */
    function renderLearningStage() {
        return `
        <!-- STAGE 1: LEARNING / READING CHALLENGE -->
        <section id="learning-stage" class="hidden ls-learn">
            <div class="ls-learn-head">
                <span id="progress-text" aria-live="polite"></span>
                <div id="status-banner" class="ls-banner hidden" role="status" aria-live="polite"></div>
            </div>

            <!-- Session Drill Active Banner -->
            <div id="session-drill-banner" class="ls-drill hidden" role="region" data-i18n-aria="session_drill_title" aria-label="${escapeHTML(i18n.t('session_drill_title'))}">
                ${NBIcon('heal', 22)}<b id="session-drill-title" data-i18n="session_drill_title">${escapeHTML(i18n.t('session_drill_title'))}</b>
                <span id="session-drill-step-indicator"><span id="drill-cur"></span> / <span id="drill-total"></span></span>
                <button type="button" onclick="app.openEarlyExitModal()" data-i18n-aria="aria_early_exit_modal" aria-label="${escapeHTML(i18n.t('aria_early_exit_modal'))}">${NBIcon('x', 20)}</button>
            </div>

            <div class="ls-word" id="word-display-area" role="region" data-i18n-aria="aria_current_word" aria-label="${escapeHTML(i18n.t('aria_current_word'))}" aria-live="polite" aria-atomic="true"></div>

            <div class="ls-marks">
                <button type="button" onclick="app.evaluate(false)" class="ls-no" data-i18n-aria="mark_incorrect_aria" aria-label="${t('mark_incorrect_aria')}"><span aria-hidden="true">✕</span><span data-i18n="btn_incorrect">${t('btn_incorrect')}</span></button>
                <button type="button" onclick="app.evaluate(true)" class="ls-yes" data-i18n-aria="mark_correct_aria" aria-label="${t('mark_correct_aria')}"><span aria-hidden="true">✓</span><span data-i18n="btn_correct">${t('btn_correct')}</span></button>
            </div>
        </section>`;
    }

    /**
     * 6. توليد تبويبات ألعاب Wordwall
     */
    function renderWordwallTabs() {
        const tabs = [
            { mode: 'box', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16v11H4zM3 5.5h18V9H3zM12 5.500V20M12 5.500C10 1.5 6 2.5 7 5.500M12 5.500c2-4 6-3 5 0"/></svg>', key: 'game_box_tab', active: true },
            { mode: 'curtain', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18M5 4c0 7 0 11-1 16h5c1-5 1-10-1-16M19 4c0 7 0 11 1 16h-5c-1-5-1-10 1-16"/></svg>', key: 'game_curtain_tab' },
            { mode: 'ladder', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8"/></svg>', key: 'game_ladder_tab' },
            { mode: 'wheel', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.5 7.500l11 11M17.5 7.500l-11 11M10.5 1.800h3L12 4.500z"/></svg>', key: 'game_wheel_tab' },
            { mode: 'cards', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4.500l9.5 2.5-3.5 13L5 17.500zM5.5 8L3 9l3 9"/></svg>', key: 'game_cards_tab' },
            { mode: 'tiles', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>', key: 'game_tiles_tab' },
            { mode: 'honeycomb', icon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.500l4.3 2.500v5L12 12.5 7.7 10V5zM7.7 10L3.4 12.500v5L7.7 20l4.3-2.500v-5M16.3 10l4.3 2.500v5L16.3 20 12 17.5"/></svg>', key: 'game_honeycomb_tab' }
        ];

        return tabs.map(tab => {
            const label = i18n.t(tab.key);
            const containerId = (tab.mode === 'box' || tab.mode === 'curtain') ? 'ww-box-container' : `ww-${tab.mode}-container`;
            return `
                <button role="tab" onclick="wordwallRoom.switchMode('${tab.mode}')" id="tab-${tab.mode}" aria-selected="${tab.active ? 'true' : 'false'}" aria-controls="${containerId}" tabindex="${tab.active ? '0' : '-1'}" class="game-tab${tab.active ? ' active' : ''}" data-i18n-aria="${tab.key}" aria-label="${escapeHTML(label)}">
                    <span class="game-tab-i" aria-hidden="true">${tab.icon}</span><span data-i18n="${tab.key}">${escapeHTML(label)}</span>
                </button>`;
        }).join('');
    }

    /**
     * 7. توليد غرفة ألعاب Wordwall الشاملة
     */
    function renderWordwallPlayroom(wordwallTabsHtml) {
        return `
        <!-- STAGE 4: WORDWALL PLAYROOM -->
        <section id="wordwall-stage" class="hidden ls-room">
            <div class="ls-room-head">
                <h2 data-i18n="games_room_title">${t('games_room_title')}</h2>
                <button type="button" id="btn-ww-mistakes-filter" onclick="wordwallRoom.toggleMistakesFilter()" class="ls-chip" data-i18n-aria="aria_ww_filter_mistakes" data-i18n-title="ww_filter_session_mistakes" aria-label="${t('aria_ww_filter_mistakes')}" title="${t('ww_filter_session_mistakes')}"><span id="ww-filter-text" data-i18n="ww_filter_session_mistakes">${t('ww_filter_session_mistakes')}</span></button>
                <a class="ls-chip ls-chip-g" id="ww-all-games" href="${NBPath('games.html')}?book=${NBBooks.current().id}&p=${(window.PAGE_CONFIG && window.PAGE_CONFIG.pageNumber) || ''}"><span data-i18n="ls_all_games">${t('ls_all_games')}</span></a>
            </div>
            <nav id="wordwall-tabs" role="tablist" data-i18n-aria="games_room_title" aria-label="${t('games_room_title')}">
                ${wordwallTabsHtml}
            </nav>
            <div class="ls-room-body">
                <div id="ww-box-container" role="tabpanel" aria-labelledby="tab-box" class="ww-pane">
                    <div id="box-prompt-text" class="ls-tip" data-i18n="prompt_box">
                        ${escapeHTML(i18n.t('prompt_box'))}
                    </div>
                    <div id="box-grid" class="ww-grid"></div>
                </div>

                <div id="ww-ladder-container" role="tabpanel" aria-labelledby="tab-ladder" class="hidden ww-pane" data-i18n-aria="aria_ladder_game" aria-label="${escapeHTML(i18n.t('aria_ladder_game'))}">
                    <div id="ladder-live-announcer" class="sr-only" aria-live="assertive" aria-atomic="true"></div>
                    <div class="ww-bar">
                        <span data-i18n="ladder_round_label">${t('ladder_round_label')}</span>
                        <button type="button" id="ladder-btn-5" onclick="ladderGame.setTarget(5)" class="ls-chip on" data-i18n-aria="ladder_target_5_aria" aria-label="${t('ladder_target_5_aria')}">${NBBooks.num(5)} <span data-i18n="ladder_steps_unit">${t('ladder_steps_unit')}</span></button>
                        <button type="button" id="ladder-btn-10" onclick="ladderGame.setTarget(10)" class="ls-chip" data-i18n-aria="ladder_target_10_aria" aria-label="${t('ladder_target_10_aria')}">${NBBooks.num(10)} <span data-i18n="ladder_steps_unit">${t('ladder_steps_unit')}</span></button>
                        <span id="ladder-step-indicator" class="ls-tip ls-tip-n" aria-live="polite"></span>
                    </div>
                    <div class="ladder-grid">
                        <div id="ladder-rungs" role="region" data-i18n-aria="aria_ladder_steps" aria-label="${t('aria_ladder_steps')}"></div>
                        <div class="ladder-card" onclick="ladderGame.grade(true)" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();ladderGame.grade(true);}" data-i18n-title="ladder_tap_hint" title="${t('ladder_tap_hint')}">
                            <div id="ladder-word-display" role="region" data-i18n-aria="aria_ladder_challenge_word" aria-label="${t('aria_ladder_challenge_word')}" aria-live="polite"></div>
                            <span class="ladder-hint" data-i18n="ladder_tap_hint">${t('ladder_tap_hint')}</span>
                        </div>
                    </div>
                    <div class="ls-marks">
                        <button type="button" onclick="ladderGame.grade(false)" class="ls-no" data-i18n-aria="aria_step_down" aria-label="${t('aria_step_down')}"><span aria-hidden="true">✕</span><span data-i18n="btn_incorrect">${t('btn_incorrect')}</span></button>
                        <button type="button" onclick="ladderGame.grade(true)" class="ls-yes" data-i18n-aria="aria_step_up" aria-label="${t('aria_step_up')}"><span aria-hidden="true">✓</span><span data-i18n="btn_correct">${t('btn_correct')}</span></button>
                    </div>
                    <button type="button" id="ladder-reset-btn" onclick="ladderGame.reset()" class="ls-chip" data-i18n="reset_ladder_round">${t('reset_ladder_round')}</button>
                </div>

                <div id="ww-wheel-container" role="tabpanel" aria-labelledby="tab-wheel" class="hidden ww-pane" data-i18n-aria="game_wheel_tab" aria-label="${escapeHTML(i18n.t('game_wheel_tab'))}">
                    <div class="ls-tip" id="wheel-status" role="status" aria-live="polite" data-i18n="wheel_tap_spin">
                        ${escapeHTML(i18n.t('wheel_tap_spin'))}
                    </div>
                    <div class="ww-wheel">
                        <canvas id="wheel-canvas" width="800" height="800" role="img" data-i18n-aria="aria_wheel_canvas" aria-label="${escapeHTML(i18n.t('aria_wheel_canvas'))}"></canvas>
                        <div class="ww-pin" aria-hidden="true"></div>
                        <button onclick="wheelGame.spin()" id="spin-btn"  data-i18n-aria="aria_spin_wheel" data-i18n="spin_btn" aria-label="${escapeHTML(i18n.t('aria_spin_wheel'))}">
                            ${escapeHTML(i18n.t('spin_btn'))}
                        </button>
                    </div>
                </div>

                <div id="ww-cards-container" role="tabpanel" aria-labelledby="tab-cards" class="hidden ww-pane" data-i18n-aria="game_cards_tab" aria-label="${escapeHTML(i18n.t('game_cards_tab'))}">
                    <div class="flex items-center gap-2.5 flex-wrap justify-center">
                        <div class="ls-tip" data-i18n="prompt_cards">
                            ${escapeHTML(i18n.t('prompt_cards'))}
                        </div>
                        <span id="cards-remaining-badge" class="ls-tip ls-tip-n" aria-live="polite"></span>
                    </div>
                    <div class="card-pile flex justify-center items-center shrink-0 mt-2">
                        <div class="stacked-card sc-3" aria-hidden="true"></div>
                        <div class="stacked-card sc-2" aria-hidden="true"></div>
                        <button type="button" onclick="cardsGame.dealNextCard()" id="active-deck-card" class="stacked-card sc-1" data-i18n-aria="aria_deal_card" aria-label="${escapeHTML(i18n.t('aria_deal_card'))}">
                            <span class="cards-star" aria-hidden="true"></span>
                            <span class="sc-l" data-i18n="deal_card_btn">${escapeHTML(i18n.t('deal_card_btn'))}</span>
                        </button>
                    </div>
                </div>

                <!-- 3D FLIP TILES CONTAINER -->
                <div id="ww-tiles-container" role="tabpanel" aria-labelledby="tab-tiles" class="hidden ww-pane" data-i18n-aria="aria_tiles_game" aria-label="${escapeHTML(i18n.t('aria_tiles_game'))}">
                    <div class="ww-bar">
                        <div id="tiles-prompt-text" class="ls-tip" data-i18n="prompt_tiles">
                            ${escapeHTML(i18n.t('prompt_tiles'))}
                        </div>
                        <div class="flex items-center gap-2">
                            <button onclick="tilesGame.flipAll()" class="ls-chip" data-i18n-aria="aria_flip_all_tiles" aria-label="${escapeHTML(i18n.t('aria_flip_all_tiles'))}"><span data-i18n="flip_all_tiles">${escapeHTML(i18n.t('flip_all_tiles'))}</span></button>
                            <button onclick="tilesGame.reset()" class="ls-chip" data-i18n-aria="aria_reset_tiles" aria-label="${escapeHTML(i18n.t('aria_reset_tiles'))}"><span data-i18n="reset_tiles">${escapeHTML(i18n.t('reset_tiles'))}</span></button>
                        </div>
                    </div>
                    <div id="tiles-grid" class="ww-grid"></div>
                </div>

                <!-- HONEYCOMB MATRIX CONTAINER -->
                <div id="ww-honeycomb-container" role="tabpanel" aria-labelledby="tab-honeycomb" class="hidden ww-pane" data-i18n-aria="aria_honeycomb_game" aria-label="${escapeHTML(i18n.t('aria_honeycomb_game'))}">
                    <div class="ww-bar">
                        <div class="flex items-center gap-2">
                            <span class="ww-t"><span data-i18n="honeycomb_map_title">${escapeHTML(i18n.t('honeycomb_map_title'))}</span></span>
                            <span id="hex-progress-badge" class="ls-tip ls-tip-n"></span>
                        </div>
                        <button onclick="honeycombGame.reset()" class="ls-chip" data-i18n-aria="aria_reset_honeycomb" aria-label="${escapeHTML(i18n.t('aria_reset_honeycomb'))}"><span data-i18n="reset_honeycomb">${escapeHTML(i18n.t('reset_honeycomb'))}</span></button>
                    </div>
                    <div id="honeycomb-grid-container">
                        <div id="honeycomb-board" class="honeycomb-grid"></div>
                    </div>
                </div>
            </div>
            
            <button type="button" onclick="app.finishToSummary()" class="ls-chip ls-report" data-i18n-aria="view_final_report_aria" aria-label="${t('view_final_report_aria')}"><span data-i18n="view_final_report_btn">${t('view_final_report_btn')}</span></button>
        </section>`;
    }

    /**
     * 8. توليد النوافذ المنبثقة التفاعلية (Modals & Overlays)
     */
    function renderModals() {
        return `
        <!-- GIGANTIC WORD DISPLAY MODAL OVERLAY -->
        <div id="word-overlay" class="hidden fixed inset-0 bg-slate-900/80 z-50 flex flex-col justify-center items-center p-3 sm:p-6 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="revealed-info">
            <div class="giant-word-overlay bg-white rounded-[2.5rem] w-full max-w-3xl max-h-[90vh] p-5 sm:p-8 flex flex-col justify-between items-center shadow-2xl border-4 border-emerald-400 overflow-y-auto custom-scrollbar">
                <div class="w-full flex justify-between items-center px-2 shrink-0 mb-3">
                    <span id="revealed-info" class="ls-tip ls-tip-n" data-i18n="question_card_badge">${escapeHTML(i18n.t('question_card_badge'))}</span>
                    <button type="button" onclick="app.closeOverlay()" class="nb-hi" data-i18n-aria="close" aria-label="${escapeHTML(i18n.t('close'))}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>
                </div>
                <div id="giant-arabic-word" class="ls-word" role="region" data-i18n-aria="aria_revealed_word" aria-label="${escapeHTML(i18n.t('aria_revealed_word'))}" aria-live="polite">
                </div>
                <div class="ls-marks">
                    <button type="button" onclick="app.gradeResult(false)" class="ls-no" data-i18n-aria="aria_mark_missed" aria-label="${t('aria_mark_missed')}"><span aria-hidden="true">✕</span><span data-i18n="btn_incorrect">${t('btn_incorrect')}</span></button>
                    <button type="button" onclick="app.gradeResult(true)" class="ls-yes" data-i18n-aria="aria_mark_perfect" aria-label="${t('aria_mark_perfect')}"><span aria-hidden="true">✓</span><span data-i18n="txt_perfect">${t('txt_perfect')}</span></button>
                </div>
            </div>
        </div>

        <!-- EARLY EXIT MODAL FOR SESSION DRILL -->
        <div id="early-exit-modal" class="nd hidden" role="dialog" aria-modal="true" aria-labelledby="early-exit-title" aria-describedby="early-exit-desc">
            <div class="nd-box nd-small">
                <span class="nd-badge" aria-hidden="true">${NBIcon('heal', 28)}</span>
                <h3 id="early-exit-title" data-i18n="early_exit_title">${escapeHTML(i18n.t('early_exit_title'))}</h3>
                <p id="early-exit-desc" data-i18n="early_exit_desc">${escapeHTML(i18n.t('early_exit_desc'))}</p>
                <div class="nd-foot nd-col">
                    <button type="button" class="nd-b" id="btn-early-exit-save" onclick="app.confirmEarlyExit('save')">${NBIcon('check', 20)}<span data-i18n="early_exit_save_btn">${escapeHTML(i18n.t('early_exit_save_btn'))}</span></button>
                    <button type="button" class="nd-b2" id="btn-early-exit-cancel" onclick="app.confirmEarlyExit('cancel')">${NBIcon('again', 20)}<span data-i18n="early_exit_cancel_btn">${escapeHTML(i18n.t('early_exit_cancel_btn'))}</span></button>
                    <button type="button" class="nd-b2" id="btn-early-exit-resume" onclick="app.closeEarlyExitModal()">${NBIcon('play', 20)}<span data-i18n="early_exit_resume_btn">${escapeHTML(i18n.t('early_exit_resume_btn'))}</span></button>
                </div>
            </div>
        </div>`;
    }

    /**
     * 9. توليد شاشة التقرير النهائي للدرس
     */
    function renderSummaryScreen() {
        return `
        <!-- STAGE 5: FINAL SUMMARY SCREEN -->
        <section id="summary-screen" class="hidden ls-sum" role="region" data-i18n-aria="aria_final_summary" aria-label="${escapeHTML(i18n.t('aria_final_summary'))}">
            <h2 class="text-3xl sm:text-4xl font-black text-slate-800" data-i18n="challenge_completed_title">${escapeHTML(i18n.t('challenge_completed_title'))}</h2>
            <div class="grid grid-cols-2 gap-4 items-center">
                <div class="space-y-2">
                    <span class="text-slate-600 font-bold uppercase text-xs sm:text-sm tracking-wider" data-i18n="points_gathered_label">${escapeHTML(i18n.t('points_gathered_label'))}</span>
                    <div id="final-score" class="text-5xl sm:text-6xl font-black text-emerald-600 drop-shadow-sm leading-none" role="status" aria-live="polite">0</div>
                </div>
                <div class="flex flex-col items-center">
                    <div id="summary-ring" class="ls-ring" role="img" data-i18n-aria="aria_chart_summary" aria-label="${escapeHTML(i18n.t('aria_chart_summary'))}"></div>
                    <p id="summary-chart-text" class="mt-2 text-sm font-bold text-slate-600" aria-live="polite"></p>
                </div>
            </div>
            <div class="ls-rule-btns">
                <button type="button" id="btn-review-mistakes" onclick="app.startSessionDrill()" class="hidden ls-start" data-i18n-aria="aria_review_mistakes" aria-label="${t('aria_review_mistakes')}"><span data-i18n="review_mistakes_btn">${t('review_mistakes_btn')}</span></button>
                <button type="button" onclick="app.startChallenge()" class="ls-ghost-d" data-i18n-aria="aria_replay_challenge" aria-label="${t('aria_replay_challenge')}"><span data-i18n="play_again_btn">${t('play_again_btn')}</span></button>
                <button type="button" onclick="app.jumpTo('ww_box')" class="ls-ghost-d" data-i18n-aria="aria_open_games" aria-label="${t('aria_open_games')}"><span data-i18n="games_room_title">${t('games_room_title')}</span></button>
                ${NBBooks.current().has((window.PAGE_CONFIG || {}).pageNumber + 1) ? `<a class="ls-ghost-d" href="${NBBooks.current().href(window.PAGE_CONFIG.pageNumber + 1)}"><span data-i18n="ls_next_page">${t('ls_next_page')}</span></a>` : ''}
            </div>
        </section>`;
    }

    /**
     * الدالة الرئيسية لتركيب وتصيير واجهة التطبيق
     */
    function buildAppUI() {
        if (document.getElementById('learning-stage')) return; // تم البناء مسبقاً

        const cfg = window.PAGE_CONFIG || {};
        const isAr = (typeof i18n !== 'undefined' && i18n.getLocale() === 'ar');
        const title = '';
        const subtitle = '';
        const footerText = escapeHTML(i18n.t('platform_name'));
        const hasRules = (typeof rulesData !== 'undefined' && rulesData.length > 0) ||
                         (cfg.rules && cfg.rules.length > 0) ||
                         (typeof ruleManager !== 'undefined' && typeof ruleManager.hasRules === 'function' && ruleManager.hasRules());

        const game3StageHtml = `
            <!-- STAGE 3C: MIDPOINT GAME 3 (SECRET RIDDLES) -->
            <section id="riddles-stage" class="hidden st ls-stage-ink">
                <h2 class="st-h"><span aria-hidden="true">👑</span> <span data-i18n="secret_riddles_title">${escapeHTML(i18n.t('secret_riddles_title', 'صندوق الفوازير السرية'))}</span> <span aria-hidden="true">👑</span></h2>
                <div id="riddle-container" class="rd-box">
                    <p id="riddle-question" class="text-lg sm:text-2xl font-bold leading-normal"></p>
                    <div id="riddle-options" class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3"></div>
                </div>
                <p id="riddle-feedback" class="rd-fb"></p>
                <div class="flex flex-wrap justify-center gap-3 w-full mt-2 max-w-md">
                    <button onclick="riddlesGame.reset()" class="ls-ghost st-b" data-i18n-aria="reset" aria-label="${escapeHTML(i18n.t('reset'))}"><span data-i18n="reset">${escapeHTML(i18n.t('reset', 'إعادة ضبط'))}</span></button>
                    <button id="riddles-resume-btn" onclick="app.resume(3)" class="ls-gold st-b" data-i18n-aria="skip_and_read" aria-label="${escapeHTML(i18n.t('skip_and_read'))}"><span data-i18n="skip_and_read">${escapeHTML(i18n.t('skip_and_read', 'متابعة القراءة'))}</span></button>
                </div>
            </section>
            <!-- STAGE 3C: MIDPOINT GAME 3 (MEMORY MATCH) -->
            <section id="memory-stage" class="hidden st ls-stage-ink">
                <h2 class="st-h"><span data-i18n="game_memory">${escapeHTML(i18n.t('game_memory', 'تحدي الذاكرة'))}</span> <span aria-hidden="true">🧠</span></h2>
                <div id="memory-board" class="mem-board mt-3"></div>
                <div class="st-s">
                    <h3 id="memory-status"  aria-live="polite" data-i18n="prompt_memory">${escapeHTML(i18n.t('prompt_memory'))}</h3>
                </div>
                <div class="flex flex-wrap justify-center gap-3 w-full mt-4 max-w-md">
                    <button onclick="memoryGame.reset()" class="ls-ghost st-b" data-i18n-aria="reset" aria-label="${escapeHTML(i18n.t('reset'))}"><span data-i18n="reset">${escapeHTML(i18n.t('reset'))}</span></button>
                    <button id="memory-resume-btn" onclick="app.resume(3)" class="ls-gold st-b" data-i18n-aria="skip_and_read" aria-label="${escapeHTML(i18n.t('skip_and_read'))}"><span data-i18n="skip_and_read">${escapeHTML(i18n.t('skip_and_read'))}</span></button>
                </div>
            </section>`;

        const teacherToolbarHtml = renderTeacherToolbar();
        const navHeaderHtml = renderNavigationHeader(teacherToolbarHtml);
        const mainMenuHtml = renderMainMenuStage(title, subtitle, hasRules);
        const ruleStageHtml = renderRuleStage(hasRules);
        const learningStageHtml = renderLearningStage();
        const wordwallTabsHtml = renderWordwallTabs();
        const wordwallStageHtml = renderWordwallPlayroom(wordwallTabsHtml);
        const modalsHtml = renderModals();
        const summaryScreenHtml = renderSummaryScreen();

        const fullHtml = `
        <!-- Interactive Feedback Badge -->
        <div id="badge-ui" class="feedback-badge bg-white shadow-xl px-8 py-3 rounded-full text-2xl sm:text-3xl font-black border-4 border-emerald-400 whitespace-nowrap" role="status" aria-live="assertive"></div>

        ${navHeaderHtml}

        <main class="ls-main">
            ${mainMenuHtml}
            ${renderPageStage()}
            ${ruleStageHtml}

            <!-- STAGE 0.5: GAME TRANSITION -->
            <section id="game-transition-stage" class="hidden ls-break ls-stage-leaf" role="dialog" aria-modal="true" aria-labelledby="transition-title">
                <span class="ls-break-ic" aria-hidden="true">${NBIcon('trophy', 44)}</span>
                <h2 id="transition-title" data-i18n="amazing_job">${escapeHTML(i18n.t('amazing_job'))}</h2>
                <p><span data-i18n="break_message">${escapeHTML(i18n.t('break_message'))}</span> <b id="transition-game-name"></b></p>
                <div class="ls-break-go">
                    <button type="button" id="btn-play-game" onclick="app.enterGame()" class="ls-gold">${NBIcon('game', 22)}<span data-i18n="play_game">${escapeHTML(i18n.t('play_game'))}</span></button>
                    <button type="button" id="btn-skip-game" onclick="app.resume(app.pendingGame)" class="ls-ghost">${NBIcon('book', 22)}<span data-i18n="skip_and_read">${escapeHTML(i18n.t('skip_and_read'))}</span></button>
                </div>
            </section>

            ${learningStageHtml}

            <!-- STAGE 2: MIDPOINT GAME 1 (TIC-TAC-TOE) -->
            <section id="xo-stage" class="hidden st ls-stage-leaf">
                <div class="st-in">
                    <div class="flex flex-col items-center gap-1">
                        <h2 class="st-h"><span data-i18n="game_xo">${escapeHTML(i18n.t('game_xo'))}</span> <span aria-hidden="true">🎮</span></h2>
                        <div class="flex items-center justify-center gap-2 mt-1" role="toolbar" data-i18n-aria="aria_game_mode_controls" aria-label="${escapeHTML(i18n.t('aria_game_mode_controls'))}">
                            <button id="xo-mode-btn" onclick="if(typeof gameAI!=='undefined')gameAI.toggleMode('xo')" class="ls-ghost gm-btn" data-i18n-aria="aria_toggle_opponent" aria-label="${escapeHTML(i18n.t('aria_toggle_opponent'))}"><span data-i18n="ai_mode_vs_computer">${escapeHTML(i18n.t('ai_mode_vs_computer'))}</span></button>
                            <button id="xo-diff-btn" onclick="if(typeof gameAI!=='undefined')gameAI.toggleDifficulty()" class="ls-gold gm-btn" data-i18n-aria="aria_toggle_diff" aria-label="${escapeHTML(i18n.t('aria_toggle_diff'))}"><span data-i18n="diff_easy">${escapeHTML(i18n.t('diff_easy'))}</span></button>
                        </div>
                    </div>
                    <div class="xo-board-container mt-1">
                        <div id="xo-board" class="xo-grid"></div>
                    </div>
                    <div class="st-s">
                        <h3 id="xo-status"  aria-live="polite" data-i18n="xo_default_turn">${escapeHTML(i18n.t('xo_default_turn'))}</h3>
                    </div>
                    <div class="flex flex-wrap justify-center gap-3 w-full mt-2">
                        <button onclick="xoGame.reset()" class="ls-ghost st-b" data-i18n-aria="reset" aria-label="${escapeHTML(i18n.t('reset'))}"><span data-i18n="reset">${escapeHTML(i18n.t('reset'))}</span></button>
                        <button id="xo-resume-btn" onclick="app.resume(1)" class="ls-gold st-b" data-i18n-aria="skip_and_read" aria-label="${escapeHTML(i18n.t('skip_and_read'))}"><span data-i18n="skip_and_read">${escapeHTML(i18n.t('skip_and_read'))}</span></button>
                    </div>
                </div>
            </section>

            <!-- STAGE 3B: MIDPOINT GAME 2 (CONNECT 4) -->
            <section id="c4-stage" class="hidden st ls-stage-ink">
                <div class="st-in">
                    <div class="flex flex-col items-center gap-1">
                        <h2 class="st-h"><span data-i18n="game_c4">${escapeHTML(i18n.t('game_c4'))}</span> <span aria-hidden="true">🟢🟡</span></h2>
                        <div class="flex items-center justify-center gap-2 mt-1" role="toolbar" data-i18n-aria="aria_game_mode_controls" aria-label="${escapeHTML(i18n.t('aria_game_mode_controls'))}">
                            <button id="c4-mode-btn" onclick="if(typeof gameAI!=='undefined')gameAI.toggleMode('c4')" class="ls-ghost gm-btn" data-i18n-aria="aria_toggle_opponent" aria-label="${escapeHTML(i18n.t('aria_toggle_opponent'))}"><span data-i18n="ai_mode_vs_computer">${escapeHTML(i18n.t('ai_mode_vs_computer'))}</span></button>
                            <button id="c4-diff-btn" onclick="if(typeof gameAI!=='undefined')gameAI.toggleDifficulty()" class="ls-gold gm-btn" data-i18n-aria="aria_toggle_diff" aria-label="${escapeHTML(i18n.t('aria_toggle_diff'))}"><span data-i18n="diff_easy">${escapeHTML(i18n.t('diff_easy'))}</span></button>
                        </div>
                    </div>
                    <div id="c4-board-container" class="c4-board-new grid-cols-7 mx-auto mt-1"></div>
                    <div class="st-s">
                        <h3 id="c4-status"  aria-live="polite" data-i18n="c4_select_column">${escapeHTML(i18n.t('c4_select_column'))}</h3>
                    </div>
                    <div class="flex flex-wrap justify-center gap-3 w-full mt-3">
                        <button onclick="c4Game.reset()" class="ls-ghost st-b" data-i18n-aria="reset" aria-label="${escapeHTML(i18n.t('reset'))}"><span data-i18n="reset">${escapeHTML(i18n.t('reset'))}</span></button>
                        <button id="c4-resume-btn" onclick="app.resume(2)" class="ls-gold st-b" data-i18n-aria="skip_and_read" aria-label="${escapeHTML(i18n.t('skip_and_read'))}"><span data-i18n="skip_and_read">${escapeHTML(i18n.t('skip_and_read'))}</span></button>
                    </div>
                </div>
            </section>

            ${game3StageHtml}
            ${wordwallStageHtml}
            ${modalsHtml}
            ${summaryScreenHtml}
        </main>

        <footer class="ls-foot">
            <p><span data-i18n="ls_dua">${escapeHTML(i18n.t('ls_dua'))}</span><a href="${NBPath('team.html')}" data-i18n="ls_dua_team">${escapeHTML(i18n.t('ls_dua_team'))}</a></p>
            <p id="ls-foot-name">${footerText}</p>
        </footer>`;

        const container = document.createElement('div');
        container.className = 'ls-app';
        container.innerHTML = fullHtml;
        document.body.insertBefore(container, document.body.firstChild);

        if (window.SFX) SFX.sync();
        if (typeof updateTemplateFooter === 'function') updateTemplateFooter();
        if (typeof updateActiveStudentPill === 'function') {
            updateActiveStudentPill();
        }

        if (typeof setupModalAccessibility === 'function') {
            setupModalAccessibility();
        }
    }

    global.escapeHTML = escapeHTML;
    global.buildAppUI = buildAppUI;

})(typeof window !== 'undefined' ? window : this);
