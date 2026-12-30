/* The record of one student: totals, both books, skills, daily activity, tests, games and the words to review. */
(function (g) {
  'use strict';
  var P = g.NBPage, T = P.T, esc = P.esc, num = P.num, icon = g.NBIcon, root;
  var SK = { haraka: ['الحركات', 'Vowel marks'], missing: ['الحرف الناقص', 'Missing letter'], madd: ['حروف المدّ', 'Madd letters'], listen: ['الاستماع', 'Listening'], build: ['تركيب الكلمة', 'Building words'], rule: ['أحكام القراءة', 'Reading rules'], rules: ['أحكام القراءة', 'Reading rules'], letters: ['الحروف', 'Letters'], letter: ['الحروف', 'Letters'], order: ['ترتيب الحروف', 'Letter order'], spell: ['الإملاء', 'Spelling'], read: ['القراءة', 'Reading'], memory: ['الذاكرة', 'Memory'] };
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function per(n) { return num(n) + T('٪', '%'); }
  function key(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function meter(label, n, txt, cls) { return '<div class="pr-m"><span>' + label + '</span><b>' + txt + '</b><i class="' + (cls || '') + '" role="img" aria-label="' + txt + '"><u style="width:' + n + '%"></u></i></div>'; }
  function card(title, body, cls) { return '<section class="p-card ' + (cls || '') + '"><h2>' + title + '</h2>' + body + '</section>'; }
  function none(t) { return '<p class="pr-no">' + t + '</p>'; }
  function progress(st, b) { var o = {}, c = st.completedLessons || {}; Object.keys(c).forEach(function (k) { var p = NBBooks.parse(k); if (p && p.book === b && c[k] && c[k].attempts > 0) o[p.page] = c[k]; }); return o; }

  function bookCard(st, b) {
    var pr = progress(st, b), done = Object.keys(pr).length, all = b.last - b.first + 1;
    return card(icon('book', 22) + esc(b.name()), meter(T('الصفحات المنجزة', 'Pages done'), pct(done, all), T(num(done) + ' من ' + num(all), done + ' of ' + all), 'big') + '<div class="pr-us">' + b.units.map(function (u) { var n = 0, t = u.to - u.from + 1; for (var p = u.from; p <= u.to; p++) if (pr[p]) n++; return meter(esc(T(u.ar, u.en)), pct(n, t), T(num(n) + ' من ' + num(t), n + ' of ' + t)); }).join('') + '</div><a class="p-btn l s no-print" href="' + b.index() + '">' + T('افتح الفهرس', 'Open the index') + '</a>');
  }
  function activity(st) {
    var map = {}, days = [], max = 1, sum = 0, t = new Date(); (st.activity || []).forEach(function (a) { map[a.d] = a; });
    for (var i = 13; i >= 0; i--) { var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i), a = map[key(d)] || { n: 0, ok: 0 }; days.push({ d: d, n: a.n, ok: a.ok }); max = Math.max(max, a.n); sum += a.n; }
    if (!sum) return none(T('لم تُجب عن أسئلة في آخر أسبوعين. كل إجابة في الألعاب تُسجّل هنا.', 'No answers in the last two weeks. Every answer in the games is counted here.'));
    var loc = P.en() ? 'en-GB' : 'ar-EG', best = days.reduce(function (m, x) { return x.n > m.n ? x : m; }, days[0]);
    return '<div class="pr-ch">' + days.map(function (x) {
      var full = x.d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }), tip = full + T('، ', ', ') + i18n.count(x.n, ['إجابة', 'إجابتان', 'إجابات'], ['answer', 'answers']) + T('، منها ' + num(x.ok) + ' صحيحة', ', ' + x.ok + ' correct');
      return '<div class="pr-c" tabindex="0" role="img" aria-label="' + esc(tip) + '"><span class="pr-tip" aria-hidden="true">' + esc(tip) + '</span>' + (x === best || x === days[13] && x.n ? '<b>' + num(x.n) + '</b>' : '') + '<i style="height:' + (x.n ? Math.max(3, 100 * x.n / max) : 0) + '%"></i><small>' + num(x.d.getDate()) + '</small></div>';
    }).join('') + '</div><p class="pr-cap">' + i18n.count(sum, ['إجابة', 'إجابتان', 'إجابات'], ['answer', 'answers']) + T(' في آخر أسبوعين. الرقم أسفل كل عمود هو يوم الشهر.', ' in the last two weeks. The number under each bar is the day of the month.') + '</p>';
  }
  function draw() {
    var id = P.query('student'), st = null, all = []; try { all = studentManager.getStudents ? studentManager.getStudents() : []; st = (id && studentManager.getStudent(id)) || studentManager.getActiveStudent(); } catch (e) {}
    if (!st) { root.innerHTML = '<div class="pg-title"><h1>' + T('سجل الطالب', 'Student record') + '</h1></div><div class="p-empty"><p>' + T('اختر طالبًا أو أضف طالبًا جديدًا ليظهر سجله هنا.', 'Choose a student, or add a new one, to see the record here.') + '</p><button type="button" class="p-btn" data-do="students" style="margin-top:1rem">' + icon('student', 20) + T('اختر طالبًا', 'Choose a student') + '</button></div>'; return; }
    var pages = 0, stars = 0, games = st.games || {}, plays = 0, skills = {}, days = (st.activity || []).length, act = null; try { act = studentManager.getActiveStudent(); } catch (e) {} act = act && act.id === st.id;
    NBBooks.list.forEach(function (b) { var p = progress(st, b); Object.keys(p).forEach(function (k) { pages++; stars += Math.min(3, +p[k].stars || 0); }); });
    Object.keys(st.skills || {}).forEach(function (k) { var n = (SK[k] || ['مهارات أخرى', 'Other skills'])[P.en() ? 1 : 0], s = skills[n] || (skills[n] = { ok: 0, all: 0 }), v = st.skills[k]; s.ok += +v.ok || 0; s.all += (+v.ok || 0) + (+v.wrong || 0); });
    var tests = [], list = []; Object.keys(games).forEach(function (k) {
      var x = games[k], m = /^exam_(nur|fath)_(\w+)$/.exec(k); if (m) { var b = NBBooks.get(m[1]), u = b.unit(m[2]); if (u || m[2] === 'all') tests.push({ n: b.name() + ': ' + (u ? T(u.ar, u.en) : T('الاختبار الشامل', 'Full book test')), best: x.best, last: x.last, plays: x.plays, h: 'test.html?book=' + b.id + '&u=' + m[2] }); return; }
      plays += x.plays || 0; var gm = NBGameList.get(k), nm = gm ? NBGameList.name(gm) : k === 'daily' ? T('التحدي اليومي', 'Daily challenge') : k === 'review' ? T('الكلمات المتعثرة', 'Missed words') : ''; if (nm) list.push({ n: nm, i: gm ? gm.icon : 'calendar', best: x.best, plays: x.plays, last: x.last, h: 'games.html?g=' + k });
    });
    tests.sort(function (a, b) { return b.last - a.last; }); list.sort(function (a, b) { return b.plays - a.plays; });
    var words = {}, rev = []; (st.reviewItems || []).concat((st.mistakeBank || []).map(function (m) { return { word: m.word, wrong: m.count }; })).forEach(function (r) { if (r.word && !words[r.word]) { words[r.word] = 1; rev.push(r); } }); rev.sort(function (a, b) { return (b.wrong || 0) - (a.wrong || 0); });
    var sk = Object.keys(skills).map(function (n) { return { n: n, p: pct(skills[n].ok, skills[n].all), all: skills[n].all }; }).sort(function (a, b) { return b.p - a.p; });
    var kpi = function (i, v, l) { return '<div><span aria-hidden="true">' + icon(i, 24) + '</span><b>' + v + '</b><small>' + l + '</small></div>'; };
    var when = st.createdAt ? new Date(st.createdAt).toLocaleDateString(P.en() ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
    root.innerHTML = '<section class="pr-top"><span class="pr-av" aria-hidden="true">' + esc(st.avatar || '📖') + '</span><div><h1>' + esc(st.name) + '</h1>' + (when ? '<p>' + T('منذ ', 'Since ') + esc(when) + '</p>' : '') + '</div><div class="pr-act no-print">' + (act ? '' : '<button type="button" class="p-btn" data-a="active">' + T('اجعله الطالب الحالي', 'Make this the current student') + '</button>') + '<button type="button" class="p-btn l" data-do="students">' + icon('students', 20) + T('الطلاب', 'Students') + '</button><button type="button" class="p-btn l" data-a="print">' + icon('print', 20) + T('اطبع السجل', 'Print the record') + '</button></div></section>' +
      '<div class="pr-k">' + kpi('book', num(pages), T('صفحات منجزة', 'pages done')) + kpi('star', num(stars), T('نجوم الدروس', 'lesson stars')) + kpi('game', num(plays), T('جولات الألعاب', 'games played')) + kpi('calendar', num(days), T('أيام النشاط', 'active days')) + '</div>' +
      '<div class="pr-g">' + NBBooks.list.map(function (b) { return bookCard(st, b); }).join('') +
      card(icon('report', 22) + T('الإجابات في آخر أسبوعين', 'Answers in the last two weeks'), activity(st)) +
      card(icon('bulb', 22) + T('نسبة الإجابات الصحيحة', 'Correct answers by skill'), sk.length ? sk.map(function (x) { return meter(esc(x.n) + ' <small>(' + i18n.count(x.all, ['إجابة', 'إجابتان', 'إجابات'], ['answer', 'answers']) + ')</small>', x.p, per(x.p)); }).join('') : none(T('العب من كلمات الدروس لتظهر المهارات هنا.', 'Play games with lesson words to see the skills here.'))) +
      card(icon('test', 22) + T('الاختبارات', 'Tests'), tests.length ? '<ul class="pr-l">' + tests.slice(0, 8).map(function (x) { return '<li><a href="' + x.h + '"><span>' + esc(x.n) + '</span><b>' + per(x.best) + '</b></a></li>'; }).join('') + '</ul>' : none(T('لا توجد اختبارات بعد.', 'No tests yet.')) + '<a class="p-btn l s no-print" href="test.html">' + T('ابدأ اختبارًا', 'Take a test') + '</a>') +
      card(icon('game', 22) + T('أكثر الألعاب لعبًا', 'Most played games'), list.length ? '<ul class="pr-l">' + list.slice(0, 8).map(function (x) { return '<li><a href="' + x.h + '"><span>' + icon(x.i, 20) + esc(x.n) + '</span><small>' + T('أفضل نتيجة ', 'Best ') + num(x.best || 0) + '</small></a></li>'; }).join('') + '</ul>' : none(T('لم تُلعب ألعاب بعد.', 'No games played yet.')) + '<a class="p-btn l s no-print" href="games.html">' + T('افتح الألعاب', 'Open the games') + '</a>') +
      card(icon('heal', 22) + T('كلمات تحتاج إلى مراجعة', 'Words to review') + (rev.length ? ' <em>' + num(rev.length) + '</em>' : ''), rev.length ? '<div class="pr-w">' + rev.slice(0, 24).map(function (r) { return '<span class="ar-word" dir="rtl" lang="ar">' + esc(r.word) + '</span>'; }).join('') + '</div>' + (act ? '<a class="p-btn s no-print" href="games.html?g=review">' + T('راجعها الآن', 'Review them now') + '</a>' : '') : none(T('لا توجد كلمات للمراجعة. أحسنت!', 'Nothing to review. Well done!')), 'wide') + '</div>';
  }
  P.start(function () { if (root) draw(); });
  document.addEventListener('DOMContentLoaded', function () { root = document.getElementById('pf-root'); draw(); root.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.getAttribute('data-a') === 'print') g.print(); else { studentManager.setActiveStudent(P.query('student')); NBFx.snd('right'); draw(); } }); });
})(window);
