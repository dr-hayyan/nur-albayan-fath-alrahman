/* The index page of a book. Both books use this file, so the two sections are always the same. */
(function (g) {
  'use strict';
  var P = NBPage, T = P.T, esc = P.esc, num = P.num, B = NBBooks.get(document.body.getAttribute('data-page')), q = '', open = {};
  var cur = B.unitOf(NBBooks.lastPage(B) || B.first).id; open[cur] = 1;

  function norm(s) { return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).trim(); }
  function starsHtml(n) { var h = ''; for (var i = 0; i < 3; i++) h += '<i class="' + (i < n ? 'on' : '') + '">' + NBIcon('star', 14) + '</i>'; return '<span class="sc-stars" aria-label="' + T(num(n) + ' من ' + num(3) + ' نجوم', n + ' of 3 stars') + '" role="img">' + h + '</span>'; }
  function row(n, pr) {
    var d = pr[n], last = NBBooks.lastPage(B) === n;
    return '<li><a class="sc-pg' + (d ? ' done' : '') + (last ? ' last' : '') + '" href="' + B.href(n) + '"><span class="sc-n">' + num(n) + '</span><span class="sc-t">' + esc(B.title(n)) + (d ? (d.stars ? starsHtml(d.stars) : '<small>' + T('تمّت قراءتها', 'Read') + '</small>') : last ? '<small>' + T('آخر صفحة فتحتها', 'Last page you opened') + '</small>' : '') + '</span>' + (d ? '<span class="sc-ok" aria-hidden="true">' + NBIcon('check', 18) + '</span>' : '<svg class="nb-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>') + '</a></li>';
  }
  function units() {
    var pr = NBBooks.progress(B), v = norm(q), found = 0;
    var h = B.units.map(function (u) {
      var pages = []; for (var n = u.from; n <= u.to; n++) pages.push(n);
      var hit = v ? pages.filter(function (p) { return /^\d+$/.test(v) ? String(p) === v : norm(B.title(p, 'ar') + ' ' + B.title(p, 'en')).indexOf(v) >= 0; }) : pages;
      if (!hit.length) return ''; found += hit.length;
      var dn = pages.filter(function (p) { return pr[p]; }).length, on = v || open[u.id];
      return '<section class="sc-unit' + (on ? ' on' : '') + '" id="u-' + u.id + '"><h2><button type="button" class="sc-uh" data-unit="' + u.id + '" aria-expanded="' + !!on + '"><span class="sc-un"><b>' + esc(T(u.ar, u.en)) + '</b><small>' + T('الصفحات ' + num(u.from) + ' إلى ' + num(u.to), 'Pages ' + u.from + ' to ' + u.to) + '</small></span><span class="sc-up">' + T(num(dn) + ' من ' + num(pages.length), dn + ' of ' + pages.length) + '</span>' + NBIcon('down', 20) + '</button></h2>' +
        (on ? '<div class="sc-ub"><div class="sc-act"><a class="p-btn l s" href="games.html?book=' + B.id + '&u=' + u.id + '">' + NBIcon('game', 18) + T('ألعاب الوحدة', 'Unit games') + '</a><a class="p-btn l s" href="test.html?book=' + B.id + '&u=' + u.id + '">' + NBIcon('test', 18) + T('اختبار الوحدة', 'Unit test') + '</a></div><ul class="sc-list">' + hit.map(function (n) { return row(n, pr); }).join('') + '</ul></div>' : '') + '</section>';
    }).join('');
    document.getElementById('sc-units').innerHTML = found ? h : '<p class="p-empty">' + T('لا توجد صفحة تطابق بحثك. جرّب رقم الصفحة أو كلمة من العنوان.', 'No page matches your search. Try a page number or a word from the title.') + '</p>';
    var all = document.getElementById('sc-all'); if (all) { var every = B.units.every(function (u) { return open[u.id]; }); all.textContent = every ? T('طيّ الوحدات', 'Close all units') : T('فتح كل الوحدات', 'Open all units'); all.setAttribute('data-every', every ? '1' : ''); all.hidden = !!v; }
  }
  P.start(function () {
    var root = document.getElementById('sc-root');
    root.innerHTML = NBBookCard(B, false).replace('<h2>', '<h1>').replace('</h2>', '</h1>') +
      '<div class="sc-tools"><label class="p-search"><span class="sr-only">' + T('ابحث في الصفحات', 'Search the pages') + '</span>' + NBIcon('search', 20) + '<input type="search" id="sc-q" value="' + esc(q) + '" placeholder="' + T('ابحث عن درس أو رقم صفحة', 'Search for a lesson or page number') + '"></label><button type="button" class="p-btn l" id="sc-all"></button></div><div id="sc-units"></div>';
    units();
    document.getElementById('sc-q').addEventListener('input', function () { q = this.value; units(); });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-unit]'), a = e.target.closest('#sc-all');
    if (b) { var id = b.getAttribute('data-unit'); if (q) return; open[id] = open[id] ? 0 : 1; units(); var n = document.querySelector('[data-unit="' + id + '"]'); if (n) n.focus({ preventScroll: true }); if (g.NBFx) NBFx.snd('tap'); }
    if (a) { var ev = a.getAttribute('data-every'); B.units.forEach(function (u) { open[u.id] = ev ? 0 : 1; }); units(); if (g.NBFx) NBFx.snd('tap'); }
  });
})(window);
