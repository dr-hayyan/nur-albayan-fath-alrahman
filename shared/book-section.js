/* Book section index (Nur Al-Bayan / Fath Al-Rahman): units, pages, lessons, games and tests. */
(function () {
  'use strict';
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function isAr() { return !window.i18n || i18n.getLocale() === 'ar'; }
  function num(n) { return isAr() ? String(n).replace(/\d/g, function (d) { return AD[d]; }) : String(n); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var T = {
    ar: { back: 'الرئيسية', pages: 'صفحة', lesson: 'ابدأ الدرس', bookpg: 'صفحة الكتاب', games: 'ألعاب المسابقة والمنافسة', test: 'اختبر نفسك', nurT: 'كتاب نور البيان', nurS: 'فهرس الوحدات والصفحات والدروس والألعاب', frT: 'كتاب فتح الرحمن', frS: 'فهرس صفحات الكتاب، تصفّحها واحدة بعد الأخرى', part: 'الجزء', range: 'من الصفحة', to: 'إلى', open: 'افتح', lang: 'English', all: 'الاختبار الشامل للكتاب', allS: 'اختبار كامل في كل وحدات الكتاب مع شهادة فورية', unitsH: 'الوحدات', chap: 'الأبواب', search: 'ابحث عن درس أو رقم صفحة…', start: 'ابدأ من الصفحة ٦', cont: 'تابع من حيث توقفت', learn: 'بدء الدرس والتعلم', fstart: 'ابدأ من الصفحة ٥', fcont: 'تابع من الصفحة', pgn: 'صفحة', empty: 'لا توجد نتائج مطابقة.', rem: 'علاج الأخطاء', remS: 'جلسة تدريب بنك الأخطاء' },
    en: { back: 'Home', pages: 'pages', lesson: 'Start lesson', bookpg: 'Book page', games: 'Contest and Competition Games', test: 'Test yourself', nurT: 'Nur Al-Bayan book', nurS: 'Index of units, pages, lessons and games', frT: 'Fath Al-Rahman book', frS: 'Index of the book pages, browse them one by one', part: 'Part', range: 'Pages', to: 'to', open: 'Open', lang: 'العربية', all: 'Full book test', allS: 'A full test across every unit with an instant certificate', unitsH: 'Units', chap: 'Chapters', search: 'Search for a lesson or page number…', start: 'Start at page 6', cont: 'Continue where you left off', learn: 'Start Lesson and Learning', fstart: 'Start at page 5', fcont: 'Continue from page', pgn: 'Page', empty: 'No matching results.', rem: 'Mistake Practice', remS: 'Mistake Bank practice session' }
  };
  var AVAIL = [6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,39,40,41,42,43,44,45,46,50,51,52,53,54,55,56,57,58,59,60,62,63,64,65,66,67,68,70,71,72,73,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95];
  function render() {
    var l = isAr() ? 'ar' : 'en', t = T[l], kind = document.body.getAttribute('data-book'), h = '';
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var ttl = kind === 'nur' ? t.nurT : t.frT;
    document.title = ttl;
    document.getElementById('bs-title').textContent = ttl;
    document.getElementById('bs-sub').textContent = kind === 'nur' ? t.nurS : t.frS;
    document.getElementById('bs-back').textContent = t.back;
    document.getElementById('bs-lang').textContent = t.lang;
    if (kind === 'nur') {
      var lastN = +(localStorage.getItem('nb_nur_last') || 0);
      h += '<div class="bs-tools"><input id="bs-q" type="search" aria-label="' + esc(t.search) + '" placeholder="' + esc(t.search) + '"><a class="bs-go" href="pages/' + (lastN ? Math.min(95, lastN + 1) : 6) + '.html">' + esc(lastN ? t.cont + ' · ' + t.pgn + ' ' + num(Math.min(95, lastN + 1)) : t.start) + '</a></div>';
      h += '<ul class="bs-list bs-rem"><li><a class="bs-row" href="pages/remediation.html"><span class="bs-n">٠</span><span class="bs-t">' + esc(t.rem + ': ' + t.remS) + '</span></a></li></ul>';
      NBCatalog.units.forEach(function (u) {
        if (u.id === 'remediation') return;
        var pg = []; for (var n = u.from; n <= u.to; n++) pg.push(n);
        h += '<details class="bs-unit" open><summary><span class="bs-uname">' + esc(l === 'ar' ? u.ar : u.en) + '</span><span class="bs-ucount">' + num(pg.length) + ' ' + t.pages + '</span></summary>' +
          '<div class="bs-actions"><a class="bs-chip g" href="games.html">' + esc(t.games) + '</a><a class="bs-chip t" href="test.html?u=' + u.id + '">' + esc(t.test) + '</a></div><ul class="bs-list">' +
          pg.map(function (n) {
            return '<li><a class="bs-row" href="pages/' + n + '.html"><span class="bs-n">' + num(n) + '</span><span class="bs-t">' + esc(NBCatalog.title(n, l)) + '</span></a>' +
              (AVAIL.indexOf(n) >= 0 ? '<a class="bs-bk" href="book.html#nb-' + n + '" aria-label="' + esc(t.bookpg + ' ' + num(n)) + '">' + esc(t.bookpg) + '</a>' : '') + '</li>';
          }).join('') + '</ul></details>';
      });
      h += '<a class="bs-final" href="test.html?u=all"><b>' + esc(t.all) + '</b><span>' + esc(t.allS) + '</span></a>';
    } else {
      var Fd = window.FATH, lastF = +(localStorage.getItem('nb_fath_last') || 0), dn = {}; try { dn = JSON.parse(localStorage.getItem('nb_fath_done') || '{}'); } catch (e) {}
      var body = '';
      Fd.chapters.forEach(function (ch) {
        body += '<details class="bs-unit" open><summary><span class="bs-uname">' + esc(l === 'ar' ? ch.ar : ch.en) + '</span><span class="bs-ucount">' + t.range + ' ' + num(ch.from) + ' ' + t.to + ' ' + num(ch.to) + '</span></summary><div class="bs-actions"><a class="bs-chip g" href="games.html">' + esc(t.games) + '</a></div><ul class="bs-list">';
        for (var n = ch.from; n <= ch.to; n++) {
          var ti = Fd.titles[n], inter = !!Fd.pages[n];
          body += '<li><a class="bs-row" href="fath-lesson.html?p=' + n + '"><span class="bs-n">' + num(n) + '</span><span class="bs-t">' + esc(ti[l === 'ar' ? 0 : 1]) + (dn[n] ? ' ✓' : '') + '</span></a><a class="bs-bk" href="book.html#fr-' + (n + 1) + '">' + esc(t.bookpg) + '</a></li>';
        }
        body += '</ul></details>';
      });
      h = '<div class="bs-tools"><input id="bs-q" type="search" aria-label="' + esc(t.search) + '" placeholder="' + esc(t.search) + '"><a class="bs-go" href="fath-lesson.html?p=' + (lastF || 5) + '">' + esc(lastF ? t.fcont + ' ' + num(lastF) : t.fstart) + '</a></div>' + body;
    }
    document.getElementById('bs-root').innerHTML = h;
    var q = document.getElementById('bs-q'); if (q) q.addEventListener('input', function () { var v = q.value.trim().toLowerCase(); document.querySelectorAll('.bs-list li[data-q],.bs-list li').forEach(function (li) { li.style.display = (!v || li.textContent.toLowerCase().indexOf(v) >= 0) ? '' : 'none'; }); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var r = function () { if (!window.i18n || !window.NBCatalog || !i18n._locales || !i18n._locales.en) return setTimeout(r, 30); render(); window.addEventListener('nb:locale-changed', render); };
    r();
    document.getElementById('bs-lang').addEventListener('click', function () { i18n.toggleLocale(); setTimeout(render, 50); });
  });
})();
