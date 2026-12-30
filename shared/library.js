/* Library: every page of the two books, opened as a whole page. */
(function (g) {
  'use strict';
  var P = NBPage, T = P.T, esc = P.esc, num = P.num, tab = 'nur';
  function fromHash() {
    var h = location.hash.slice(1), m = /^(nb|fr)-(\d+)$/.exec(h);
    /* links saved from the old version of the site */
    if (m) { var b = NBBooks.get(m[1] === 'fr' ? 'fath' : 'nur'), n = +m[2] - (m[1] === 'fr' ? 1 : 0); if (b.has(n)) { location.replace(b.href(n, 'go=page')); return; } }
    if (h === 'fath' || h === 'fr') tab = 'fath'; else if (h === 'nur' || h === 'nb') tab = 'nur';
  }
  fromHash();
  g.addEventListener('hashchange', function () { fromHash(); P.render(); });
  P.start(function () {
    var B = NBBooks.get(tab), pr = NBBooks.progress(B);
    document.getElementById('lb-root').innerHTML = '<div class="pg-title"><h1>' + T('مكتبة الكتابين', 'Library') + '</h1><p>' + T('اختر رقم الصفحة لتفتحها كاملة، ثم اضغط أي كلمة لتكبيرها وقراءتها.', 'Pick a page number to open the whole page, then press any word to enlarge and read it.') + '</p></div>' +
      '<div class="p-seg p-seg-c" role="group" aria-label="' + T('الكتاب', 'Book') + '">' + NBBooks.list.map(function (b) { return '<button type="button" data-tab="' + b.id + '" aria-pressed="' + (b.id === tab) + '">' + esc(b.name()) + '</button>'; }).join('') + '</div>' +
      B.units.map(function (u) {
        var h = ''; for (var n = u.from; n <= u.to; n++) h += '<li><a href="' + B.href(n, 'go=page') + '" class="' + (pr[n] ? 'done' : '') + '" title="' + esc(B.title(n)) + '" aria-label="' + T('صفحة ', 'Page ') + num(n) + ': ' + esc(B.title(n)) + '">' + num(n) + '</a></li>';
        return '<section class="lb-u"><h2>' + esc(T(u.ar, u.en)) + '</h2><ul class="lb-g">' + h + '</ul></section>';
      }).join('');
  });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (!b) return; tab = b.getAttribute('data-tab'); try { history.replaceState(null, '', '#' + tab); } catch (x) {} P.render(); var n = document.querySelector('[data-tab="' + tab + '"]'); if (n) n.focus(); if (g.NBFx) NBFx.snd('flip'); });
})(window);
