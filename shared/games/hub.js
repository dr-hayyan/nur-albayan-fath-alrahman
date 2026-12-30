/* The games page: choose the book and the part of it, then a game. Every game is offered for both books. */
(function (g) {
  'use strict';
  var P = g.NBPage, K = g.NBKit, L = g.NBGameList, T = P.T, esc = P.esc, num = P.num, S = K.state, cat = 'all', find = '', root;
  function book() { return NBBooks.get(S.book); }
  function read() {
    var q = new URLSearchParams(location.search), b = NBBooks.get(q.get('book') || P.get('nb_gx_book', 'nur')), p = parseInt(q.get('p'), 10);
    S.book = b.id; S.page = b.has(p) ? p : 0; S.unit = !S.page && b.unit(q.get('u')) ? q.get('u') : ''; var lq = q.get('level'), lv = /^[0-2]$/.test(lq) ? +lq : ['easy', 'medium', 'hard'].indexOf(lq); S.level = lv >= 0 ? lv : Math.max(0, Math.min(2, +P.get('nb_gx_level', 0) || 0));
    return q.get('g') || '';
  }
  function url(id) { return 'games.html?book=' + S.book + (S.page ? '&p=' + S.page : S.unit ? '&u=' + S.unit : '') + (id ? '&g=' + id : ''); }
  function go(id, push) { try { history[push ? 'pushState' : 'replaceState']({ g: push ? id : '' }, '', url(id)); } catch (e) {} }
  function scopeName() {
    var b = book(); if (S.page) return T('كلمات صفحة ' + num(S.page) + ' من ' + b.ar, 'Words of page ' + S.page + ', ' + b.en); if (S.unit) { var u = b.unit(S.unit); return b.name() + ': ' + T(u.ar, u.en); } return T('كلمات كتاب ' + b.ar + ' كله', 'Words of the whole ' + b.en + ' book');
  }
  function lessonPage() { var b = book(); return S.page || (S.unit ? b.unit(S.unit).from : 0) || NBBooks.lastPage(b) || b.first; }

  function card(x) {
    var n = K.best(x.id), plays = null; try { plays = StudentGames.gameStats(x.id); } catch (e) {}
    var in_ = '<span class="gc-ic gk-' + x.cat + '" aria-hidden="true">' + NBIcon(x.icon, 34) + '</span><span class="gc-tx"><b>' + esc(L.name(x)) + '</b><small>' + esc(L.line(x)) + '</small>' + (plays ? '<em>' + NBIcon('star', 14) + num(n) + '</em>' : '') + '</span>';
    return x.go ? '<a class="gc" data-id="' + x.id + '" href="' + book().href(lessonPage(), 'go=' + x.go) + '">' + in_ + '</a>' : '<a class="gc" data-play="' + x.id + '" data-id="' + x.id + '" href="' + url(x.id) + '">' + in_ + '</a>';
  }
  function norm(s) { return s.toLowerCase().replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); }
  function grid() {
    var f = norm(find.trim()), h = L.cats.map(function (c) {
      if (cat !== 'all' && cat !== c.id && !f) return ''; var list = L.all.filter(function (x) { return x.cat === c.id && (!f || norm(x.ar + ' ' + x.dar + ' ' + x.en + ' ' + x.den).indexOf(f) >= 0); }); if (!list.length) return '';
      return '<section class="gx-sec"><h2>' + '<span class="gk-' + c.id + '">' + NBIcon(c.icon, 22) + '</span>' + esc(T(c.ar, c.en)) + ' <small>' + num(list.length) + '</small></h2><div class="gc-grid">' + list.map(card).join('') + '</div></section>';
    }).join('');
    document.getElementById('gx-grid').innerHTML = h || '<p class="p-empty">' + T('لا توجد لعبة بهذا الاسم.', 'No game with that name.') + '</p>';
  }
  function hub() {
    K.close(); root = root || document.getElementById('gx-root'); root.removeAttribute('data-game'); var b = book(), due = K.reviewWords().length, dDone = false, streak = 0; try { dDone = StudentGames.dailyDone(); streak = StudentGames.dailyStreak(); } catch (e) {}
    var opt = '<option value="">' + T('كل الكتاب', 'The whole book') + '</option>' + b.units.map(function (u) { return '<option value="u:' + u.id + '"' + (S.unit === u.id && !S.page ? ' selected' : '') + '>' + esc(T(u.ar, u.en)) + '</option>'; }).join('');
    var pg = '<option value="">' + T('كل الصفحات', 'All pages') + '</option>', un = S.page ? b.unitOf(S.page) : S.unit ? b.unit(S.unit) : null, a = un && !S.page ? un.from : b.first, z = un && !S.page ? un.to : b.last;
    for (var n = a; n <= z; n++) pg += '<option value="' + n + '"' + (S.page === n ? ' selected' : '') + '>' + num(n) + ': ' + esc(b.title(n)) + '</option>';
    root.innerHTML = '<div class="pg-title"><h1>' + T('ألعاب ', 'Games: ') + esc(b.name()) + '</h1><p>' + T(num(L.all.length) + ' لعبة من كلمات دروسك، بأصوات طبيعية وبلا موسيقى.', L.all.length + ' games from your lesson words, with natural sounds and no music.') + '</p></div>' +
      '<section class="gx-set"><div class="p-seg p-seg-c" role="group" aria-label="' + T('الكتاب', 'Book') + '">' + NBBooks.list.map(function (x) { return '<button type="button" data-book="' + x.id + '" aria-pressed="' + (x === b) + '">' + esc(x.name()) + '</button>'; }).join('') + '</div>' +
      '<div class="gx-sels"><label class="p-field">' + T('الوحدة', 'Unit') + '<select id="gx-unit">' + (S.page ? opt.replace('value="u:' + un.id + '"', 'value="u:' + un.id + '" selected') : opt) + '</select></label><label class="p-field">' + T('الصفحة', 'Page') + '<select id="gx-page">' + pg + '</select></label></div>' +
      (S.page ? '<a class="p-btn l s" href="' + b.href(S.page) + '">' + T('رجوع إلى درس الصفحة ' + num(S.page), 'Back to the lesson on page ' + S.page) + '</a>' : '') + '</section>' +
      '<section class="gx-two"><button type="button" class="gx-day" data-play="daily"><span aria-hidden="true">' + NBIcon('calendar', 30) + '</span><span><b>' + T('التحدي اليومي', 'Daily challenge') + '</b><small>' + (dDone ? T('أنجزت تحدي اليوم، ويمكنك إعادته للتدريب', 'Done for today. You can replay it for practice') : T('عشرة أسئلة جديدة كل يوم', 'Ten new questions every day')) + (streak > 1 ? ' · ' + num(streak) + ' ' + T('أيام متتالية', 'days in a row') : '') + '</small></span></button>' +
      '<button type="button" class="gx-day n" data-play="review"><span aria-hidden="true">' + NBIcon('heal', 30) + '</span><span><b>' + T('الكلمات المتعثرة', 'Missed words') + '</b><small>' + (due ? i18n.count(due, ['كلمة', 'كلمتان', 'كلمات'], ['word', 'words']) + T(due === 2 ? ' تحتاجان إلى مراجعة' : ' تحتاج إلى مراجعة', due === 1 ? ' needs review' : ' need review') : T('لا توجد كلمات للمراجعة الآن', 'Nothing to review now')) + '</small></span></button></section>' +
      '<div class="gx-find"><label class="p-search"><span class="sr-only">' + T('ابحث عن لعبة', 'Search for a game') + '</span>' + NBIcon('search', 20) + '<input type="search" id="gx-q" value="' + esc(find) + '" placeholder="' + T('ابحث عن لعبة', 'Search for a game') + '"></label><button type="button" class="p-btn n s" id="gx-any">' + NBIcon('swap', 18) + T('اختر لي لعبة', 'Pick one for me') + '</button></div>' +
      '<div class="gx-cats" role="group" aria-label="' + T('أنواع الألعاب', 'Game types') + '"><button type="button" data-cat="all" aria-pressed="' + (cat === 'all') + '">' + T('الكل', 'All') + '</button>' + L.cats.map(function (c) { return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + NBIcon(c.icon, 18) + esc(T(c.ar, c.en)) + '</button>'; }).join('') + '</div><div id="gx-grid"></div>';
    grid();
    document.getElementById('gx-q').addEventListener('input', function () { find = this.value; grid(); });
    document.getElementById('gx-unit').addEventListener('change', function () { S.unit = this.value.slice(2); S.page = 0; go('', false); hub(); document.getElementById('gx-unit').focus(); });
    document.getElementById('gx-page').addEventListener('change', function () { S.page = +this.value || 0; if (S.page) S.unit = ''; go('', false); hub(); document.getElementById('gx-page').focus(); });
  }
  var keepY = 0;
  function open(id, back) {
    if (id === 'daily' || id === 'review') { if (back) return show(); return K.play(id, { title: id === 'daily' ? T('التحدي اليومي', 'Daily challenge') : T('الكلمات المتعثرة', 'Missed words'), back: 'hub', fixed: 1, daily: id === 'daily', saveAs: id, noSave: id === 'review' ? true : (function () { try { return StudentGames.dailyDone(); } catch (e) { return false; } })() }); }
    var x = L.get(id); if (!x) return show(); if (x.go) { location.href = book().href(lessonPage(), 'go=' + x.go); return; } K.intro(id);
  }
  function show() {
    find = ''; var pushed = false; try { pushed = !!(history.state && history.state.g); } catch (e) {}
    if (pushed) { K.close(); history.back(); return; }
    go('', false); hub(); g.scrollTo(0, keepY);
  }
  g.NBHub = { show: show, open: open, scopeName: scopeName, book: book };

  P.start(function () { if (!root) return; if (K.run) return; var id = root.getAttribute('data-game'); if (id && root.querySelector('.gk-intro')) K.intro(id); else if (!id) { var y = g.scrollY; hub(); g.scrollTo(0, y); } });
  document.addEventListener('DOMContentLoaded', function () {
    root = document.getElementById('gx-root'); var id = read(); K.init(root);
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-book]'), c = e.target.closest('[data-cat]'), p = e.target.closest('[data-play]');
      if (b) { S.book = b.getAttribute('data-book'); S.page = 0; S.unit = ''; P.set('nb_gx_book', S.book); go('', false); hub(); NBFx.snd('flip'); }
      else if (c) { cat = c.getAttribute('data-cat'); find = ''; document.getElementById('gx-q').value = ''; root.querySelectorAll('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); grid(); NBFx.snd('tap'); }
      else if (e.target.closest('#gx-any')) { var l = L.all.filter(function (x) { return !x.go; }), x = l[Math.floor(Math.random() * l.length)]; keepY = 0; go(x.id, true); open(x.id); NBFx.snd('slide'); }
      else if (p && !e.ctrlKey && !e.metaKey) { e.preventDefault(); keepY = g.scrollY; var i = p.getAttribute('data-play'); go(i, true); open(i); }
    });
    if (id) open(id); else hub();
  });
  g.addEventListener('popstate', function () { var id = read(); if (id) open(id); else { hub(); g.scrollTo(0, keepY); } });
})(window);
