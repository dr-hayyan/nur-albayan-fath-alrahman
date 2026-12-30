/* Everything the root pages share: language of static text, header buttons, active student,
   the open tab, offline support, and small helpers for the page scripts. */
(function (g) {
  'use strict';
  function en() { return !!(g.i18n && i18n.getLocale() === 'en'); }
  function T(ar, e) { return en() ? e : ar; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function student() { try { return studentManager.getActiveStudent(); } catch (e) { return null; } }

  /* Static text carries its English next to it: <h1 data-en="Team">فريق العمل</h1> */
  function translate(root) {
    var e = en();
    (root || document).querySelectorAll('[data-en]').forEach(function (el) {
      if (el.__ar === undefined) el.__ar = el.innerHTML;
      el.innerHTML = e ? el.getAttribute('data-en') : el.__ar;
    });
    (root || document).querySelectorAll('[data-en-label]').forEach(function (el) {
      if (el.__arl === undefined) el.__arl = el.getAttribute('aria-label');
      var v = e ? el.getAttribute('data-en-label') : el.__arl; el.setAttribute('aria-label', v); if (el.title !== undefined && el.hasAttribute('title')) el.title = v;
    });
    var t = document.querySelector('meta[name="nb:title-en"]');
    if (t) { if (!t.__ar) t.__ar = document.title; document.title = e ? t.content : t.__ar; }
  }
  function paintStudent() {
    var s = student(), n = document.getElementById('hd-student-name'), a = document.getElementById('hd-student-av'), b = document.getElementById('hd-student');
    if (!b) return;
    n.textContent = s ? s.name : T('اختر طالبًا', 'Choose a student');
    a.innerHTML = s ? esc(s.avatar || '📖') : NBIcon('student', 20);
    b.classList.toggle('on', !!s);
    b.setAttribute('aria-label', s ? T('الطالب الحالي: ', 'Current student: ') + s.name : T('اختر طالبًا', 'Choose a student')); b.title = b.getAttribute('aria-label');
  }
  function paint() { translate(); paintStudent(); if (g.NBPage.render) g.NBPage.render(); if (g.NBRewards) NBRewards.paint(); }

  g.NBPage = {
    en: en, T: T, esc: esc, get: get, student: student, translate: translate, num: function (n) { return NBBooks.num(n); },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    query: function (k) { return new URLSearchParams(location.search).get(k) || ''; },
    /* render(): draws the page; it runs again when the language, the student or the results change */
    start: function (render) { this.render = render; }
  };

  /* the card of a book: on the home page (full) and at the top of its index */
  g.NBBookCard = function (b, full) {
    var num = g.NBPage.num;
    var pr = NBBooks.progress(b), done = Object.keys(pr).length, all = b.last - b.first + 1, last = NBBooks.lastPage(b), pct = Math.round(100 * done / all);
    var go = last || b.first;
    return '<article class="bk bk-' + b.id + '"><div class="bk-top"><span class="bk-cover" aria-hidden="true">' + NBIcon('khatam', 54) + '<b>' + esc(b.name()).replace(/\S+-\S+/, '<span class="nw">$&</span>') + '</b></span><div class="bk-tx"><h2>' + esc(T(b.full[0], b.full[1])) + '</h2>' +
      '<p>' + T('الصفحات ' + num(b.first) + ' إلى ' + num(b.last), 'Pages ' + b.first + ' to ' + b.last) + ' <span>(' + T(num(b.units.length) + ' وحدات', b.units.length + ' units') + ')</span>' + '</p>' +
      '<div class="bk-bar" role="img" aria-label="' + T('أُنجز ' + num(done) + ' من ' + num(all), done + ' of ' + all + ' done') + '"><i style="width:' + pct + '%"></i></div><small>' + T('أُنجز ' + num(done) + ' من ' + num(all) + ' صفحة', done + ' of ' + all + ' pages done') + '</small></div></div>' +
      '<a class="bk-go" href="' + b.href(go) + '">' + NBIcon('play', 20) + '<span>' + (last ? T('تابع من صفحة ' + num(last), 'Continue from page ' + last) : T('ابدأ من أول صفحة', 'Start from the first page')) + '</span></a>' +
      '<div class="bk-row">' + (full ? '<a href="' + b.index() + '">' + NBIcon('book', 20) + '<span>' + T('الفهرس', 'Index') + '</span></a>' : '<a href="book.html#' + b.id + '">' + NBIcon('library', 20) + '<span>' + T('الصفحات', 'Pages') + '</span></a>') +
      '<a href="games.html?book=' + b.id + '">' + NBIcon('game', 20) + '<span>' + T('الألعاب', 'Games') + '</span></a><a href="test.html?book=' + b.id + '">' + NBIcon('test', 20) + '<span>' + T('الاختبار', 'Test') + '</span></a></div></article>';
  };


  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-do]'); if (!b) return;
    var d = b.getAttribute('data-do');
    if (d === 'lang') i18n.toggleLocale();
    else if (d === 'settings') settingsManager.open();
    else if (d === 'students') rosterManager.open();
    else return;
    if (g.NBFx) NBFx.snd('tap');
  });
  document.addEventListener('DOMContentLoaded', function () {
    var here = document.body.getAttribute('data-page');
    document.querySelectorAll('[data-nav="' + here + '"]').forEach(function (a) { a.setAttribute('aria-current', 'page'); });
    try { rosterManager.init(); } catch (e) {}
    paint();
    if (g.setupModalAccessibility) setupModalAccessibility();
  });
  g.addEventListener('nb:locale-changed', paint);
  var E = g.NBContracts.EVENTS, wait = 0;
  [E.STUDENT_CHANGED, E.STUDENT_CREATED, E.STUDENT_UPDATED, E.STUDENT_DELETED, E.STUDENT_PROGRESS_UPDATED].forEach(function (ev) {
    g.addEventListener(ev, function () { clearTimeout(wait); wait = setTimeout(function () { paintStudent(); if (g.NBPage.onStudent) g.NBPage.onStudent(); else if (g.NBPage.render) g.NBPage.render(); }, 30); });
  });
})(window);
