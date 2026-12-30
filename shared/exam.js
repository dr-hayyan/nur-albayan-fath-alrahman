/* Test yourself: a test for every unit and for each whole book, the review of wrong answers, and a certificate to print. */
(function (g) {
  'use strict';
  var P = g.NBPage, W = g.NBW, T = P.T, esc = P.esc, num = P.num, icon = g.NBIcon, PASS = 60, SKILLS = ['haraka', 'missing', 'madd', 'letters'], root, book, run = null, view = 'menu';
  function $(s) { return root.querySelector(s); }
  function unitName(u) { return u ? T('اختبار ' + u.ar, u.en + ' test') : T('الاختبار الشامل لكتاب ' + book.ar, 'Full test of ' + book.en); }
  function best(u) { try { var s = StudentGames.gameStats('exam_' + book.id + '_' + (u ? u.id : 'all')); return s ? s.best : null; } catch (e) { return null; } }
  function top() { g.scrollTo(0, 0); var h = $('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }

  function menu() {
    view = 'menu'; run = null;
    var row = function (u, n) { var b = best(u); return '<button type="button" class="ex-u' + (u ? '' : ' full') + '" data-u="' + (u ? u.id : 'all') + '"><span class="ex-ic" aria-hidden="true">' + icon(u ? 'test' : 'trophy', 24) + '</span><span><b>' + esc(u ? T(u.ar, u.en) : T('الاختبار الشامل', 'Full book test')) + '</b><small>' + (u ? T('الصفحات ' + num(u.from) + ' إلى ' + num(u.to), 'Pages ' + u.from + ' to ' + u.to) + ' · ' : '') + T(num(n) + (n > 10 ? ' سؤالًا' : ' أسئلة'), n + ' questions') + '</small></span>' + (b === null ? '' : '<em>' + num(b) + T('٪', '%') + '</em>') + '</button>'; };
    root.innerHTML = '<div class="pg-title"><h1>' + T('اختبر نفسك', 'Test yourself') + '</h1><p>' + T('اختر اختبارًا من كلمات دروسك، ثم راجع أخطاءك. ومن يحصل على ' + num(PASS) + '٪ أو أكثر ينل شهادة.', 'Choose a test from your lesson words, then review your mistakes. Score ' + PASS + '% or more to earn a certificate.') + '</p></div>' +
      '<div class="p-seg p-seg-c" role="group" aria-label="' + T('الكتاب', 'Book') + '">' + NBBooks.list.map(function (b) { return '<button type="button" data-book="' + b.id + '" aria-pressed="' + (b === book) + '">' + esc(b.name()) + '</button>'; }).join('') + '</div>' +
      '<div class="ex-list">' + row(null, 20) + book.units.map(function (u) { return row(u, 10); }).join('') + '</div>';
  }
  function url(u) { return 'test.html?book=' + book.id + (u ? '&u=' + u : ''); }
  function start(id, push) {
    var u = id === 'all' ? null : book.unit(id); if (id !== 'all' && !u) return menu();
    var n = u ? 10 : 20, qs = W.quiz({ book: book.id, unit: u ? u.id : '' }, n, u ? 1 : 2, SKILLS);
    run = { u: u, id: id, qs: qs, i: 0, pick: [], wording: null }; if (push) try { history.pushState({ t: id }, '', url(id)); } catch (e) {}
    show(); top();
  }
  function choice(c, k, cls, dis) { return '<button type="button" class="gk-b ' + (cls || '') + '" data-k="' + k + '"' + (dis ? ' disabled' : ' aria-pressed="' + /on/.test(cls || '') + '"') + '>' + (c.text ? '<span class="qz-tx">' + c.html + '</span>' : c.html) + '</button>'; }
  function show() {
    view = 'run'; var q = run.qs[run.i], n = run.qs.length, last = run.i === n - 1, left = 0; for (var j = 0; j < n; j++) if (run.pick[j] === undefined) left++;
    root.innerHTML = '<div class="ex-bar"><button type="button" class="p-btn l s" data-a="quit">' + icon('x', 18) + T('خروج', 'Exit') + '</button><h1>' + esc(unitName(run.u)) + '</h1></div>' +
      '<div class="ex-dots" role="group" aria-label="' + T('الأسئلة', 'Questions') + '">' + run.qs.map(function (_, i) { return '<button type="button" data-q="' + i + '" class="' + (run.pick[i] !== undefined ? 'a' : '') + '"' + (i === run.i ? ' aria-current="step"' : '') + ' aria-label="' + T('السؤال ', 'Question ') + num(i + 1) + '">' + num(i + 1) + '</button>'; }).join('') + '</div>' +
      '<section class="p-card ex-q"><p class="ex-no">' + T('السؤال ' + num(run.i + 1) + ' من ' + num(n), 'Question ' + (run.i + 1) + ' of ' + n) + '</p><p class="ex-pr">' + q.prompt + '</p><div class="qz-word">' + q.wordHtml + '</div><div class="qz-ch ' + (q.row ? 'row' : 'col') + ' n' + q.choices.length + '">' + q.choices.map(function (c, k) { return choice(c, k, run.pick[run.i] === k ? 'on' : ''); }).join('') + '</div></section>' +
      '<div class="ex-nav"><button type="button" class="p-btn l" data-a="prev"' + (run.i ? '' : ' disabled') + '>' + T('السابق', 'Previous') + '</button>' + (last || !left ? '<button type="button" class="p-btn" data-a="end">' + T('أنهِ الاختبار', 'Finish the test') + '</button>' : '<button type="button" class="p-btn n" data-a="next">' + T('التالي', 'Next') + '</button>') + '</div><p class="ex-left" role="status"></p>';
  }
  function finish() {
    var left = []; run.qs.forEach(function (_, i) { if (run.pick[i] === undefined) left.push(i); });
    if (left.length && !run.warn) { run.warn = 1; run.i = left[0]; show(); $('.ex-left').textContent = T('بقي ' + (left.length === 1 ? 'سؤال واحد' : num(left.length) + ' من الأسئلة') + ' بلا إجابة. أجب، أو اضغط «أنهِ الاختبار» مرة أخرى.', left.length + ' not answered yet. Answer, or press Finish again.'); var nx = $('[data-a=next]'); if (nx) nx.insertAdjacentHTML('afterend', '<button type="button" class="p-btn" data-a="end">' + T('أنهِ الاختبار', 'Finish the test') + '</button>'); return; }
    var ok = 0; run.qs.forEach(function (q, i) { var c = q.choices[run.pick[i]], r = !!(c && c.ok); if (r) ok++; try { if (StudentGames.hasStudent()) StudentGames.recordAnswer({ skill: q.skill, word: q.word, page: q.rec, ok: r }); } catch (e) {} });
    run.score = ok; run.pct = Math.round(100 * ok / run.qs.length); run.saved = false;
    try { if (StudentGames.hasStudent()) run.saved = StudentGames.recordGame({ game: 'exam_' + book.id + '_' + run.id, level: 'medium', score: run.pct, correct: ok, wrong: run.qs.length - ok }).saved; } catch (e) {}
    var s = P.student(); run.name = s ? s.name : ''; run.teacher = P.get('nb_teacher', ''); if (run.pct >= PASS) NBFx.win(); else NBFx.snd('lose'); result(); top();
  }
  function wording() { return run.wording !== null ? run.wording : T('تشهد منصة شهرين بأن الطالب المذكور أتمّ ' + unitName(run.u) + ' بنجاح، وحصل على الدرجة الموضحة أدناه. نسأل الله له التوفيق والسداد.', 'Shahrayn certifies that the student named above completed the ' + unitName(run.u) + ' successfully, with the score shown below. May Allah grant them success.'); }
  function today() { try { return new Date().toLocaleDateString(P.en() ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return ''; } }
  function cert() {
    var st = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2l2.400 5.600L20 6l-2.200 5.200L22 14l-5.600.4L15 20l-3-4.200L9 20l-1.400-5.600L2 14l4.200-2.800L4 6l5.600 1.600z" fill="#c9a15b"/></svg>';
    return '<div class="ct-in"><img class="ct-logo" src="shared/vendor/logo.png" alt=""><h2>' + st + '<span>' + T('شهادة إتمام الاختبار', 'Certificate of Completion') + '</span>' + st + '</h2><p class="ct-name">' + (esc(run.name) || '&nbsp;') + '</p><p class="ct-text">' + esc(wording()) + '</p><p class="ct-score">' + T('الدرجة: ', 'Score: ') + T(num(run.score) + ' من ' + num(run.qs.length) + ' (' + num(run.pct) + '٪)', run.score + ' out of ' + run.qs.length + ' (' + run.pct + '%)') + '</p>' +
      '<div class="ct-foot"><div><span>' + T('المعلم', 'Teacher') + '</span><b>' + (esc(run.teacher) || '&nbsp;') + '</b></div><div class="ct-seal"><img src="shared/vendor/seal-shahrayn.png" alt=""><b>' + T('إدارة منصة شهرين', 'Shahrayn Platform') + '</b></div><div><span>' + T('التاريخ', 'Date') + '</span><b>' + esc(today()) + '</b></div></div></div>';
  }
  function result() {
    view = 'end'; var ok = run.pct >= PASS, bad = run.qs.map(function (q, i) { return { q: q, k: run.pick[i], i: i }; }).filter(function (x) { return !(x.q.choices[x.k] && x.q.choices[x.k].ok); });
    root.innerHTML = '<div class="pg-title no-print"><h1>' + (run.pct >= 90 ? T('ممتاز، بارك الله فيك', 'Excellent work') : ok ? T('أحسنت، اجتزت الاختبار', 'Well done, you passed') : T('راجع أخطاءك ثم أعد المحاولة', 'Review your mistakes, then try again')) + '</h1></div>' +
      '<section class="p-card ex-res no-print"><div class="ex-pct' + (ok ? '' : ' low') + '"><b>' + num(run.pct) + T('٪', '%') + '</b><span>' + T(num(run.score) + ' من ' + num(run.qs.length), run.score + ' of ' + run.qs.length) + '</span></div><div class="ex-acts"><button type="button" class="p-btn" data-a="again">' + icon('again', 20) + T('أعد الاختبار', 'Take it again') + '</button><button type="button" class="p-btn l" data-a="menu">' + T('كل الاختبارات', 'All tests') + '</button><a class="p-btn l" href="games.html?book=' + book.id + (run.u ? '&u=' + run.u.id : '') + '">' + icon('game', 20) + T('تدرّب بالألعاب', 'Practise with games') + '</a></div>' + (run.saved ? '<p class="ex-sv">' + T('حُفظت النتيجة في سجل ', 'Result saved for ') + esc(run.name) + '</p>' : StudentGames.hasStudent() ? '' : '<p class="ex-sv">' + T('لحفظ النتائج اختر طالبًا من أعلى الصفحة قبل الاختبار.', 'To save results, choose a student at the top of the page before the test.') + '</p>') + '</section>' +
      (ok ? '<section class="no-print"><h2 class="pg-h2">' + T('الشهادة', 'Certificate') + '</h2><div class="p-card ex-form"><label class="p-field">' + T('اسم الطالب', 'Student name') + '<input id="f-name" maxlength="60" autocomplete="off" value="' + esc(run.name) + '"></label><label class="p-field">' + T('اسم المعلم', 'Teacher name') + '<input id="f-teacher" maxlength="60" autocomplete="off" value="' + esc(run.teacher) + '"></label><label class="p-field wide">' + T('نص الشهادة', 'Certificate wording') + '<textarea id="f-text" rows="3" maxlength="400">' + esc(wording()) + '</textarea></label><button type="button" class="p-btn n wide" data-a="print">' + icon('print', 20) + T('اطبع الشهادة أو احفظها PDF', 'Print the certificate or save it as PDF') + '</button></div></section><div class="cert" id="cert">' + cert() + '</div>' : '') +
      (bad.length ? '<section class="no-print"><h2 class="pg-h2">' + T('راجع أخطاءك', 'Review your mistakes') + '</h2><div class="ex-rev">' + bad.map(function (x) { var c = x.q.choices.filter(function (o) { return o.ok; })[0], w = x.q.choices[x.k]; return '<article class="p-card"><p class="ex-no">' + T('السؤال ', 'Question ') + num(x.i + 1) + '</p><p class="ex-pr">' + x.q.prompt + '</p><div class="qz-word">' + (x.q.revealHtml || x.q.wordHtml) + '</div><dl><div class="r"><dt>' + T('الصحيح', 'Correct') + '</dt><dd>' + c.html + '</dd></div><div class="w"><dt>' + T('إجابتك', 'Your answer') + '</dt><dd>' + (w ? w.html : T('بلا إجابة', 'No answer')) + '</dd></div></dl></article>'; }).join('') + '</div></section>' : '');
    ['name', 'teacher', 'text'].forEach(function (f) { var e = document.getElementById('f-' + f); if (e) e.addEventListener('input', function () { if (f === 'text') run.wording = e.value; else run[f] = e.value; if (f === 'teacher') P.set('nb_teacher', e.value); document.getElementById('cert').innerHTML = cert(); }); });
  }

  P.start(function () { if (!root) return; if (view === 'menu') menu(); });
  P.onStudent = function () { if (view === 'menu') menu(); };
  g.addEventListener('nb:locale-changed', function () { if (!root || view === 'menu') return; if (view === 'run') { var id = run.id; start(id); } else result(); });
  g.addEventListener('popstate', route);
  function route() { var q = P.query('u'); book = NBBooks.get(P.query('book') || P.get('nb_gx_book', 'nur')); if (q && (q === 'all' || book.unit(q))) start(q); else { menu(); g.scrollTo(0, 0); } }
  document.addEventListener('DOMContentLoaded', function () {
    root = document.getElementById('ex-root'); route();
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var a = b.getAttribute('data-a'), k = b.getAttribute('data-k'), q = b.getAttribute('data-q');
      if (b.hasAttribute('data-book')) { book = NBBooks.get(b.getAttribute('data-book')); P.set('nb_gx_book', book.id); try { history.replaceState(null, '', url()); } catch (x) {} NBFx.snd('flip'); menu(); }
      else if (b.hasAttribute('data-u')) { NBFx.snd('slide'); start(b.getAttribute('data-u'), true); }
      else if (k !== null) { run.pick[run.i] = +k; NBFx.snd('tap'); var y = g.scrollY; show(); g.scrollTo(0, y); var on = $('[data-k="' + k + '"]'); if (on) on.focus({ preventScroll: true }); }
      else if (q !== null) { run.i = +q; NBFx.snd('flip'); show(); }
      else if (a === 'next' || a === 'prev') { run.i += a === 'next' ? 1 : -1; NBFx.snd('flip'); show(); }
      else if (a === 'end') finish(); else if (a === 'again') start(run.id); else if (a === 'print') g.print();
      else if (a === 'quit' || a === 'menu') { try { history.replaceState(null, '', url()); } catch (x) {} menu(); top(); }
    });
  });
})(window);
