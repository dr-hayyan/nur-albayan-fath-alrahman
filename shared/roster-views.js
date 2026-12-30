/* What the students window shows. roster-manager.js owns the behaviour and calls these with itself as `this`. */
(function (g) {
  'use strict';
  var en = function () { return !!(g.i18n && i18n.getLocale && i18n.getLocale() === 'en'); };
  var num = function (n) { return g.NBBooks ? NBBooks.num(n) : String(n); };
  var pct = function (n) { return num(n) + (en() ? '%' : '٪'); };
  var whole = function (v) { return Math.max(0, Math.floor(Number(v) || 0)); };
  var points = function (n) { return i18n.count(n, ['نقطة', 'نقطتان', 'نقاط'], ['point', 'points']); };
  var face = function (v, s, big) { return '<span class="nr-face' + (big ? ' big' : '') + '" aria-hidden="true" style="background:linear-gradient(135deg,' + v._escapeHTML(s.color || '#14925a') + ',#0b3a6c)">' + v._escapeHTML(s.avatar || String(s.name || '').charAt(0) || '📖') + '</span>'; };

  /* one button: action, words, icon, class, extra attributes */
  function btn(v, act, words, icon, cls, data) {
    return '<button type="button" data-action="' + act + '" class="' + (cls || 'nd-b2') + '"' + Object.keys(data || {}).map(function (k) { return ' ' + k + '="' + v._escapeHTML(data[k]) + '"'; }).join('') + '>' + (icon ? NBIcon(icon, 20) : '') + (words ? '<span>' + v._escapeHTML(words) + '</span>' : '') + '</button>';
  }
  function empty(icon, a, b, more) { return '<div class="nr-none">' + NBIcon(icon, 44) + '<b>' + a + '</b><p>' + b + '</p>' + (more || '') + '</div>'; }

  /* the name, badge and colour fields are the same in the "add" and "edit" forms */
  function fields(v, o) {
    return '<div class="nr-pre"><span id="' + o.kind + '-student-preview-avatar" class="nr-face big" style="background:linear-gradient(135deg,' + v._escapeHTML(o.color) + ',#0b3a6c)">' + v._escapeHTML(o.avatar) + '</span><b id="' + o.kind + '-student-preview-name">' + v._escapeHTML(o.name || v._t('student_name_fallback', 'اسم الطالب')) + '</b></div>' +
      '<div class="nd-f"><label for="' + o.kind + '-student-name-input">' + v._escapeHTML(v._t('add_student_label', 'اسم الطالب')) + '</label><input type="text" id="' + o.kind + '-student-name-input" required maxlength="60" value="' + v._escapeHTML(o.name || '') + '" placeholder="' + v._escapeHTML(v._t('student_name_example_placeholder', 'مثال: عبد الرحمن')) + '" autocomplete="off"></div>' +
      '<fieldset class="nd-f"><legend>' + v._escapeHTML(v._t('avatar_picker_title', 'الشارة الرمزية')) + '</legend><div id="' + o.avatars + '" class="nr-pick">' + v._renderAvatarPicker(o.avatar, o.edit, o.letter) + '</div>' +
      (o.edit ? '' : '<button type="button" id="roster-letter-btn" data-action="toggle-first-letter" class="nd-b2 nr-letter' + (o.letter ? ' selected' : '') + '" aria-pressed="' + !!o.letter + '">' + v._escapeHTML(v._t('first_letter_avatar_btn', 'الحرف الأول من الاسم')) + '</button>') + '</fieldset>' +
      '<fieldset class="nd-f"><legend>' + v._escapeHTML(v._t('color_palette_title', 'اللون المميِّز')) + '</legend><div id="' + o.colors + '" class="nr-pick">' + v._renderColorPicker(o.color, o.edit) + '</div></fieldset>' +
      (g.NBCompanion ? '<div class="nd-f">' + NBCompanion.selectHtml(o.kind + '-student-companion', o.companion || '') + '</div>' : '');
  }

  g.RosterViews = {
    renderStudentsList: function (box) {
      var v = this, E = v._escapeHTML.bind(v), t = v._t.bind(v), list = studentManager.getStudents(), id = studentManager.getActiveStudentId();
      if (!list.length) { box.innerHTML = empty('students', E(t('no_students_yet')), E(t('roster_empty_desc')), btn(v, 'switch-tab', t('add_first_student'), 'student', 'nd-b', { 'data-tab': 'add' })); return; }
      box.innerHTML = '<div class="nr-top"><h3>' + E(t('registered_students')) + ' <span class="nr-n">' + num(list.length) + '</span></h3>' +
        (id ? btn(v, 'activate-student', t('switch_to_guest'), 'book', 'nd-b2', { 'data-student-id': '' }) : '<p>' + E(t('select_student_hint')) + '</p>') + '</div><ul class="nr-list">' +
        list.map(function (s) {
          var on = s.id === id, done = Object.keys(s.completedLessons || {}).length, miss = (s.mistakeBank || []).length, d = { 'data-student-id': s.id };
          return '<li class="nr-card' + (on ? ' on' : '') + '"><div class="nr-who">' + face(v, s) + '<div><b>' + E(s.name) + '</b><span>' + (on ? '<em>' + E(t('active_badge')) + '</em>' : '') + points(whole(s.totalScore)) + '</span></div>' +
            btn(v, 'delete-student', '', 'trash', 'nd-ib', { 'data-student-id': s.id, 'aria-label': t('aria_delete_student', '', { name: s.name }), title: t('delete_student') }) + '</div>' +
            '<dl class="nr-two"><div><dt>' + E(t('total_completed_lessons')) + '</dt><dd>' + num(done) + '</dd></div><div class="' + (miss ? 'bad' : '') + '"><dt>' + E(t('mistakes_count')) + '</dt><dd>' + num(miss) + '</dd></div></dl>' +
            '<div class="nr-act">' + (on ? '' : btn(v, 'activate-student', t('set_active_student'), 'check', 'nd-b', d)) + btn(v, 'view-profile', t('open_student_btn'), 'report', 'nd-b2', d) + '</div></li>';
        }).join('') + '</ul>';
    },

    renderStudentProfile: function (box, sid) {
      var v = this, E = v._escapeHTML.bind(v), t = v._t.bind(v), s = studentManager.getStudent(sid);
      if (!s) { v.backToStudentsList(); return; }
      var on = s.id === studentManager.getActiveStudentId(), miss = s.mistakeBank || [], done = s.completedLessons || {}, keys = Object.keys(done), d = { 'data-student-id': s.id };
      var date = s.createdAt ? new Date(s.createdAt).toLocaleDateString(en() ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
      box.innerHTML = '<div class="nr-top">' + btn(v, 'back-to-list', t('back_to_students_list'), 'back', 'nd-b2') + '</div>' +
        '<div class="nr-hero">' + face(v, s, true) + '<div><b>' + E(s.name) + '</b><span>' + (on ? '<em>' + E(t('active_badge')) + '</em>' : '') + points(whole(s.totalScore)) + '</span>' + (date ? '<small>' + E(t('registered_date_label')) + ' ' + E(date) + '</small>' : '') + '</div></div>' +
        '<div class="nr-act wide">' + (on ? '' : btn(v, 'activate-student', t('set_active_student'), 'check', 'nd-b', d)) +
        '<a class="nd-b2" href="' + NBPath('profile.html?student=' + encodeURIComponent(s.id)) + '">' + NBIcon('report', 20) + '<span>' + E(t('full_record_btn')) + '</span></a>' +
        btn(v, 'edit-student', t('edit_student_btn'), 'edit', 'nd-b2', d) + btn(v, 'print-report', t('print_report_btn'), 'print', 'nd-b2', d) + '</div>' +
        '<section class="nd-sec"><h3>' + NBIcon('heal', 22) + '<span>' + E(t('mistake_bank_title')) + '</span><span class="nr-n">' + num(miss.length) + '</span></h3>' +
        (miss.length ? '<p>' + E(t('mistake_bank_desc')) + '</p>' + btn(v, 'launch-remediation', t('remediation_btn'), 'play', 'nd-b', d) + '<ul class="nr-words">' +
          miss.map(function (m) {
            var where = NBBooks.parse(m.lessonId) ? NBBooks.label(m.lessonId) : '';
            return '<li><small>' + E(where) + (m.count > 1 ? ' · ' + num(whole(m.count)) + '×' : '') + '</small><div class="nr-w">' + (m.item && g.WordRenderer ? WordRenderer.toHTML(m.item) : E(m.word || '')) + '</div>' +
              btn(v, 'remove-mistake', t('mastered_btn'), 'check', 'nd-b2', { 'data-student-id': s.id, 'data-word': m.word || '', 'data-lesson-id': m.lessonId || '', 'aria-label': t('aria_master_mistake') }) + '</li>';
          }).join('') + '</ul>' + btn(v, 'clear-mistakes', t('clear_all_mistakes_btn'), 'trash', 'nd-b2 nd-redtx', d)
          : empty('check', E(t('mistake_bank_empty_title')), E(t('mistake_bank_empty_desc')))) + '</section>' +
        '<section class="nd-sec"><h3>' + NBIcon('trophy', 22) + '<span>' + E(t('completed_lessons_title')) + '</span><span class="nr-n">' + num(keys.length) + '</span></h3>' +
        (keys.length ? '<ul class="nr-done">' + keys.map(function (k) {
          var r = done[k] || {}, p = NBBooks.parse(k), st = Math.min(3, whole(r.stars)), acc = Math.min(100, whole(r.accuracy === undefined ? 100 : r.accuracy)), name = NBBooks.label(k);
          return '<li><div><b>' + E(name) + '</b><span>' + points(whole(r.score || r.bestScore)) + ' · ' + E(t('accuracy_label')) + ' ' + pct(acc) + '</span><span class="nr-st" role="img" aria-label="' + E(i18n.count(st, ['نجمة', 'نجمتان', 'نجوم'], ['star', 'stars'])) + '">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? 'on' : '') + '">' + NBIcon('star', 18) + '</i>'; }).join('') + '</span></div>' +
            (p ? '<a class="nd-b2" href="' + p.book.href(p.page) + '">' + E(t('open_lesson_link')) + '</a>' : '') + btn(v, 'delete-lesson-progress', '', 'trash', 'nd-ib', { 'data-student-id': s.id, 'data-lesson-id': k, title: t('delete_lesson_progress'), 'aria-label': t('aria_delete_lesson_progress', '', { lesson: name }) }) + '</li>';
        }).join('') + '</ul>' : empty('book', E(t('no_completed_title')), E(t('no_completed_lessons_hint')))) + '</section>';
    },

    renderAddStudentForm: function (box) {
      box.innerHTML = '<form id="roster-add-student-form" class="nr-form">' + fields(this, { kind: 'new', avatar: this._useFirstLetter ? 'أ' : this._selectedAvatar, color: this._selectedColor, letter: this._useFirstLetter, avatars: 'roster-avatar-grid', colors: 'roster-color-grid' }) +
        '<div class="nd-foot"><button type="submit" class="nd-b">' + NBIcon('check', 20) + '<span>' + this._escapeHTML(this._t('save_student_btn')) + '</span></button></div></form>';
      setTimeout(function () { var i = document.getElementById('new-student-name-input'); if (i) i.focus({ preventScroll: true }); }, 50);
    },

    renderEditStudentForm: function (box, s) {
      box.innerHTML = '<form id="roster-edit-student-form" class="nr-form" data-student-id="' + this._escapeHTML(s.id) + '"><h3>' + this._escapeHTML(this._t('edit_student_title')) + '</h3>' +
        fields(this, { kind: 'edit', edit: true, name: s.name, avatar: this._editSelectedAvatar, color: this._editSelectedColor, companion: g.NBCompanion ? NBCompanion.get(s.id) : '', avatars: 'edit-roster-avatar-grid', colors: 'edit-roster-color-grid' }) +
        '<div class="nd-foot">' + btn(this, 'view-profile', this._t('cancel'), '', 'nd-b2', { 'data-student-id': s.id }) + '<button type="submit" class="nd-b">' + NBIcon('check', 20) + '<span>' + this._escapeHTML(this._t('save')) + '</span></button></div></form>';
    },

    renderBackup: function (box) {
      var v = this, E = v._escapeHTML.bind(v), t = v._t.bind(v), n = studentManager.getStudents().length;
      box.innerHTML = '<section class="nd-sec"><h3>' + NBIcon('download', 22) + '<span>' + E(t('export_backup')) + '</span></h3><p>' + E(t('export_backup_desc')) + '</p>' +
        '<button type="button" data-action="export-json" class="nd-b"' + (n ? '' : ' disabled') + '>' + NBIcon('download', 20) + '<span>' + E(t('export_backup_btn')) + '</span></button></section>' +
        '<section class="nd-sec"><h3>' + NBIcon('upload', 22) + '<span>' + E(t('import_backup')) + '</span></h3><p>' + E(t('import_backup_desc')) + '</p>' +
        '<input type="file" id="roster-import-file-input" accept=".json,application/json" class="hidden" aria-hidden="true" tabindex="-1">' + btn(v, 'trigger-file-input', t('choose_backup_file'), 'upload', 'nd-b2') +
        '<div class="nd-f"><label for="roster-import-textarea">' + E(t('paste_json_label')) + '</label><textarea id="roster-import-textarea" rows="3" dir="ltr" spellcheck="false"></textarea></div>' + btn(v, 'import-text', t('import_pasted_json'), 'check', 'nd-b2') + '</section>';
    }
  };
})(window);
