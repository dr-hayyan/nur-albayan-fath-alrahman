/* "Test yourself": partial tests per unit, a full book test, and an instant editable certificate. */
(function () {
  'use strict';
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function isAr() { return !window.i18n || i18n.getLocale() === 'ar'; }
  function num(n) { return isAr() ? String(n).replace(/\d/g, function (d) { return AD[d]; }) : String(n); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var T = {
    ar: { title: 'اختبر نفسك', pick: 'اختر الاختبار', part: 'اختبار جزئي', full: 'الاختبار الشامل للكتاب', q: 'سؤال', of: 'من', next: 'التالي', fin: 'إنهاء الاختبار', home: 'الرئيسية', lang: 'English', res: 'نتيجتك', cert: 'شهادتك الفورية', sname: 'اسم الطالب', tname: 'اسم المعلم', wording: 'نص الشهادة', date: 'التاريخ', print: 'طباعة أو حفظ PDF', again: 'اختبار جديد', ctitle: 'شهادة إتمام الاختبار', ctext: 'تشهد منصة شهرين بأن الطالب المذكور أتمّ {t} بنجاح، وحصل على الدرجة الموضحة أدناه. نسأل الله له التوفيق والسداد.', tl: 'المعلم', dl: 'التاريخ', ph: 'اكتب اسم الطالب', ph2: 'اكتب اسم المعلم', plat: 'إدارة منصة شهرين', sc: 'الدرجة', noq: 'لا توجد أسئلة كافية لهذا الاختبار.', stud: 'الطالب' },
    en: { title: 'Test yourself', pick: 'Choose a test', part: 'Unit test', full: 'Full book test', q: 'Question', of: 'of', next: 'Next', fin: 'Finish test', home: 'Home', lang: 'العربية', res: 'Your result', cert: 'Your instant certificate', sname: 'Student name', tname: 'Teacher name', wording: 'Certificate wording', date: 'Date', print: 'Print or save as PDF', again: 'New test', ctitle: 'Certificate of Completion', ctext: 'Shahrayn certifies that the student named above completed {t} successfully, with the score shown below. May Allah grant them success.', tl: 'Teacher', dl: 'Date', ph: 'Type the student name', ph2: 'Type the teacher name', plat: 'Shahrayn Platform Administration', sc: 'Score', noq: 'Not enough questions for this test.', stud: 'Student' }
  };
  var root, st = { scope: null, qs: [], i: 0, pick: {}, score: 0, name: '', teacher: '', wording: null };
  function L() { return T[isAr() ? 'ar' : 'en']; }
  function unitName(id) {
    if (id === 'all') return L().full;
    var u = NBCatalog.units.filter(function (x) { return x.id === id; })[0];
    return u ? (isAr() ? u.ar : u.en) : '';
  }
  function today() { try { return new Date().toLocaleDateString(isAr() ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Africa/Cairo' }); } catch (_) { return new Date().toDateString(); } }
  function studentName() { try { var s = studentManager && studentManager.getActiveStudent(); return s ? s.name : ''; } catch (_) { return ''; } }
  function menu() {
    var t = L(), h = '<h1>' + esc(t.title) + '</h1><p class="bs-sub">' + esc(t.pick) + '</p><div class="ex-card ex-pick">';
    h += '<button type="button" class="full" data-s="all"><span>' + esc(t.full) + '</span><span>' + num(20) + ' ' + esc(t.q) + '</span></button>';
    NBCatalog.units.forEach(function (u) { if (u.id === 'remediation') return; h += '<button type="button" data-s="' + u.id + '"><span>' + esc(t.part) + ': ' + esc(isAr() ? u.ar : u.en) + '</span><span>' + num(10) + '</span></button>'; });
    root.innerHTML = h + '</div>';
    root.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { start(b.getAttribute('data-s')); }; });
  }
  function start(scope) {
    st.scope = scope; st.i = 0; st.pick = {}; st.score = 0;
    st.qs = NBArcade.genTest(scope, scope === 'all' ? 20 : 10);
    if (st.qs.length < 3) { root.innerHTML = '<div class="ex-card">' + esc(L().noq) + '</div><button class="bs-btn" id="ex-m">' + esc(L().title) + '</button>'; document.getElementById('ex-m').onclick = menu; return; }
    show();
  }
  function show() {
    var t = L(), q = st.qs[st.i], n = st.qs.length, last = st.i === n - 1;
    var h = '<div class="ex-card"><div class="ex-meta">' + esc(unitName(st.scope)) + ' · ' + esc(t.q) + ' ' + num(st.i + 1) + ' ' + esc(t.of) + ' ' + num(n) + '</div><div class="ex-prog"><i style="width:' + (100 * st.i / n) + '%"></i></div>';
    h += '<p class="ex-prompt">' + esc(q.prompt) + '</p><div class="ex-word">' + q.wordHtml + '</div><div class="ex-choices">' +
      q.choices.map(function (c, k) { return '<button type="button" class="ex-choice' + (st.pick[st.i] === k ? ' on' : '') + '" data-k="' + k + '">' + c.html + '</button>'; }).join('') + '</div>';
    h += '<div class="ex-nav"><span></span><button type="button" class="bs-btn" id="ex-next"' + (st.pick[st.i] === undefined ? ' disabled style="opacity:.5"' : '') + '>' + esc(last ? t.fin : t.next) + '</button></div></div>';
    root.innerHTML = h;
    root.querySelectorAll('.ex-choice').forEach(function (b) { b.onclick = function () { st.pick[st.i] = +b.getAttribute('data-k'); show(); }; });
    document.getElementById('ex-next').onclick = function () { if (st.pick[st.i] === undefined) return; if (last) finish(); else { st.i++; show(); } };
  }
  function finish() {
    var ok = 0; st.qs.forEach(function (q, i) { if (q.choices[st.pick[i]] && q.choices[st.pick[i]].ok) ok++; });
    st.score = ok; if (!st.name) st.name = studentName();
    certificate();
  }
  function defaultWording() { return L().ctext.replace('{t}', unitName(st.scope)); }
  function certHtml() {
    var t = L(), pct = Math.round(100 * st.score / st.qs.length);
    var star = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2l2.4 5.6L20 6l-2.2 5.2L22 14l-5.6.4L15 20l-3-4.2L9 20l-1.4-5.6L2 14l4.2-2.8L4 6l5.6 1.6z" fill="#c9a15b"/></svg>';
    return '<img src="shared/vendor/logo.png" alt="" width="64" height="66"><div class="c-star">' + star + '<span class="c-title">' + esc(t.ctitle) + '</span>' + star + '</div>' +
      '<div class="c-name" id="c-name">' + esc(st.name || '………') + '</div><div class="c-text" id="c-text">' + esc(st.wording !== null ? st.wording : defaultWording()) + '</div>' +
      '<div class="c-score">' + esc(t.sc) + ': ' + num(st.score) + ' / ' + num(st.qs.length) + ' (' + num(pct) + '٪)</div>' +
      '<div class="c-foot"><div><span>' + esc(t.tl) + '</span><b id="c-teacher">' + esc(st.teacher || '………') + '</b></div><div><span>' + esc(t.dl) + '</span><b id="c-date">' + esc(today()) + '</b></div></div>' +
      '<div class="c-seal"><img src="shared/vendor/seal-shahrayn.png" alt=""></div><div class="c-sign">' + esc(t.plat) + '</div>';
  }
  function certificate() {
    var t = L();
    var h = '<h1>' + esc(t.res) + '</h1><div class="ex-card"><div class="ex-score">' + num(st.score) + ' / ' + num(st.qs.length) + '</div></div>' +
      '<h2>' + esc(t.cert) + '</h2><div class="ex-card ex-noprint ex-form"><div><label for="f-name">' + esc(t.sname) + '</label><input id="f-name" value="' + esc(st.name) + '" placeholder="' + esc(t.ph) + '"></div>' +
      '<div><label for="f-teacher">' + esc(t.tname) + '</label><input id="f-teacher" value="' + esc(st.teacher) + '" placeholder="' + esc(t.ph2) + '"></div>' +
      '<div><label for="f-text">' + esc(t.wording) + '</label><textarea id="f-text" rows="4">' + esc(st.wording !== null ? st.wording : defaultWording()) + '</textarea></div></div>' +
      '<div class="cert" id="cert">' + certHtml() + '</div><div class="ex-nav ex-noprint"><button class="bs-btn" id="ex-print" type="button">' + esc(t.print) + '</button><button class="bs-btn" id="ex-again" type="button" style="background:#0b3a6c;box-shadow:0 3px 0 #061f3a">' + esc(t.again) + '</button></div>';
    root.innerHTML = h;
    var upd = function () { st.name = document.getElementById('f-name').value; st.teacher = document.getElementById('f-teacher').value; st.wording = document.getElementById('f-text').value; var c = document.getElementById('cert'); c.innerHTML = certHtml(); };
    ['f-name', 'f-teacher', 'f-text'].forEach(function (id) { document.getElementById(id).addEventListener('input', upd); });
    document.getElementById('ex-print').onclick = function () { window.print(); };
    document.getElementById('ex-again').onclick = function () { st.wording = null; menu(); };
  }
  function render() {
    var t = L(); document.documentElement.lang = isAr() ? 'ar' : 'en'; document.documentElement.dir = isAr() ? 'rtl' : 'ltr'; document.title = t.title;
    document.getElementById('ex-back').textContent = t.home; document.getElementById('ex-lang').textContent = t.lang;
    if (!st.scope) menu();
  }
  document.addEventListener('DOMContentLoaded', function () {
    root = document.getElementById('ex-root');
    var r = function () { if (!window.i18n || !window.NBCatalog || !window.NBArcade || !window.NBWords || !i18n._locales || !i18n._locales.en) return setTimeout(r, 30); render(); var u = (location.search.match(/[?&]u=([\w]+)/) || [])[1]; if (u) start(u); };
    r();
    document.getElementById('ex-lang').addEventListener('click', function () { i18n.toggleLocale(); setTimeout(function () { st.scope = null; st.wording = null; render(); }, 60); });
  });
})();
