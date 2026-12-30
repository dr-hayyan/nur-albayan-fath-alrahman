/* Question games: vowel marks, missing letter, madd, listening, the contests with moving scenes,
   word building, the two pair-matching memories, the daily challenge and mistake review. */
(function (g) {
  'use strict';
  var K = g.NBKit, W = g.NBW, T = W.T, num = W.num, esc = W.esc, ALL = ['haraka', 'missing', 'madd', 'letters'];

  /* one question screen. o: {qs | make(), scene, endless, qtime, need} */
  function quiz(A, o) {
    var r = { qs: o.qs || W.quiz(A.sc, o.count || 10, A.lv, o.skills || ALL), i: 0, hist: [], ok: 0, bad: 0, scene: o.scene || '', endless: !!o.endless, spin: 0, spinPrev: 0, lastBonus: 0, fall: 0, rival: 0 }, busy = false, pl = W.pool(A.sc, 20);
    if (!r.qs.length) { A.html('<p class="p-empty">' + T('لا توجد أسئلة الآن.', 'No questions right now.') + '</p>'); return; }
    function scene(just) { return r.scene ? NBScenes.render(r, just) : ''; }
    function draw() {
      var q = r.qs[r.i]; busy = false; A.ask(q.prompt); if (!r.endless) A.step(r.i, r.qs.length);
      A.html('<div class="qz">' + (r.scene ? '<div class="qz-scene">' + scene() + '</div>' : '') + (q.speak ? '<button type="button" class="p-btn qz-hear">' + NBIcon('listen', 24) + T('استمع إلى الكلمة', 'Hear the word') + '</button>' : '<div class="qz-word">' + q.wordHtml + '</div>') +
        '<div class="qz-ch ' + (q.row ? 'row' : 'col') + ' n' + q.choices.length + '">' + q.choices.map(function (c, i) { return '<button type="button" class="gk-b" data-i="' + i + '"' + (c.ok ? ' data-ok="1"' : '') + '>' + (c.text ? '<span class="qz-tx">' + c.html + '</span>' : c.html) + '</button>'; }).join('') + '</div><div class="qz-fb"></div></div>');
      if (q.speak) W.speak(q.speak);
      if (o.qtime) A.time(o.qtime, function () { answer(null); });
    }
    function answer(b) {
      if (busy || A.over) return; busy = true; var q = r.qs[r.i], c = b ? q.choices[+b.getAttribute('data-i')] : null, ok = !!(c && c.ok), rec = { skill: q.skill, word: q.word, rec: q.rec };
      if (o.qtime) A.clock = null;
      A.$$('.gk-b').forEach(function (x, i) { x.disabled = true; if (q.choices[i].ok) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (ok) { r.ok++; A.good(b, rec); } else { r.bad++; A.miss(b, rec); }
      r.hist.push(ok ? 1 : 0);
      if (r.scene === 'wheel') { if (ok) { r.spinPrev = r.spin; r.spin += 720 + Math.floor(Math.random() * 360); var ix = Math.floor(((360 - (r.spin % 360)) % 360) / 45) % 8; r.lastBonus = NBScenes.wheelBonus[ix]; A.after(900, function () { if (r.lastBonus) A.add(r.lastBonus); }); A.snd('slide'); } else r.lastBonus = 0; }
      if (r.scene === 'cars') r.rival = Math.min(r.qs.length, r.rival + .4 + Math.random() * [.45, .65, .8][A.lv]);
      if (r.scene === 'stairs' && !ok && r.ok - r.fall > 0) r.fall++;
      var s = A.$('.qz-scene'); if (s) s.innerHTML = scene(ok); if (ok && SOUND[r.scene]) A.after(120, function () { A.snd(SOUND[r.scene]); });
      var w = A.$('.qz-word'); if (w && q.revealHtml) w.innerHTML = q.revealHtml;
      if (o.after) o.after(ok, q);
      if (r.endless) { if (!ok) A.more(-3); A.after(ok ? 420 : 1100, next); return; }
      if (ok && !q.explain) { A.after(r.scene === 'wheel' ? 1500 : 850, next); return; }
      if (ok) { A.say(q.explain, 'ok'); A.after(1300, function () { A.say(''); next(); }); return; }
      A.$('.qz-fb').innerHTML = '<p>' + (q.explain ? esc(q.explain) : T('الجواب الصحيح ملوّن بالأخضر', 'The right answer is in green')) + '</p><button type="button" class="p-btn" data-next>' + (r.i + 1 >= r.qs.length ? T('النتيجة', 'Result') : T('التالي', 'Next')) + '</button>';
      A.$('[data-next]').focus({ preventScroll: true });
    }
    function next() {
      if (A.over) return; r.i++;
      if (r.endless && r.i >= r.qs.length - 2) { for (var k = 0; k < 8; k++) { var q = W.mixQ(pl, A.lv, o.skills || ALL); if (q) r.qs.push(q); } }
      if (r.i >= r.qs.length) return done(); draw();
    }
    function done() { A.step(r.qs.length, r.qs.length); var e = {}; if (r.scene === 'cars') { e.title = r.ok - 0 >= r.rival ? T('سبقت المنافس، ما شاء الله!', 'You beat the rival!') : T('سبقك المنافس هذه المرة', 'The rival won this time'); } if (r.scene === 'lock') { var op = r.ok >= NBScenes.lockNeed; if (op) A.add(30); e.title = op ? T('انفتح القفل، أحسنت!', 'The lock is open, well done!') : T('ما زال القفل مغلقًا، أعد المحاولة', 'Still locked. Try again'); } e.wait = 500; A.end(e); }
    A.click('.gk-b', answer); A.click('[data-next]', next); A.click('.qz-hear', function () { W.speak(r.qs[r.i].speak); });
    A.on(document, 'keydown', function (e) { var n = '123456'.indexOf(e.key), b = A.$$('.gk-b')[n]; if (n >= 0 && b && !b.disabled && !A.paused) b.click(); });
    if (r.endless) A.time(o.sec || A.by(75, 60, 45), function () { A.end({ win: r.ok > 0, acc: r.ok >= A.by(12, 14, 14) ? 100 : r.ok >= 7 ? 70 : r.ok ? 40 : 0 }); });
    draw();
  }
  var SOUND = { cards: 'flip', chest: 'glitter', balloons: 'pop', stairs: 'wood', cars: 'engine', rocket: 'whoosh', treasure: 'glitter', targets: 'arrow', bridge: 'wood', lock: 'stone', bowling: 'crack', basket: 'whoosh', penalty: 'hit', timerace: 'tick', lightning: 'crack' };
  K.quiz = quiz;

  var one = { haraka: ['انظر إلى الحرف الملوّن في الكلمة، ثم اضغط اسم حركته. بعد كل خطأ يظهر لك الجواب الصحيح.', 'Look at the coloured letter, then press the name of its mark. After a mistake you see the right answer.'],
    missing: ['في الكلمة مكان فارغ. اختر الحرف الذي يكمل الكلمة كما قرأتها في الدرس.', 'One letter is missing. Choose the letter that completes the word as you read it in the lesson.'],
    madd: ['حروف المدّ ثلاثة: الألف وقبلها فتحة، والواو وقبلها ضمة، والياء وقبلها كسرة. ابحث عنها في الكلمة ثم أجب.', 'The madd letters are alif after fatha, waw after damma and ya after kasra. Look for them, then answer.'],
    listen: ['اضغط زر الاستماع ثم اختر الكلمة التي سمعتها. تحتاج اللعبة إلى صوت عربي في جهازك.', 'Press the listen button, then choose the word you heard. Your device needs an Arabic voice.'] };
  Object.keys(one).forEach(function (id) {
    K.add(id, { how: one[id], start: function (A) {
      if (id !== 'listen' || W.voice()) return quiz(A, { skills: [id] });
      /* voices may load a moment after the page */
      A.html('<p class="p-empty">' + T('جارٍ تجهيز الصوت العربي…', 'Getting the Arabic voice ready…') + '</p>');
      A.after(1200, function () { if (W.voice()) return quiz(A, { skills: [id] }); A.html('<div class="p-empty"><p>' + T('لا يوجد صوت عربي في هذا الجهاز، لذلك ستظهر لك حروف الكلمة بدل نطقها.', 'This device has no Arabic voice, so you will see the letters of the word instead.') + '</p><p style="margin-top:.8rem"><button type="button" class="p-btn" data-go>' + T('ابدأ بالحروف', 'Start with letters') + '</button></p></div>'); A.click('[data-go]', function () { quiz(A, { skills: ['letters'] }); }); });
    } });
  });

  var SC = { cards: 0, wheel: 0, chest: 0, balloons: 0, stairs: 0, cars: 0, rocket: 0, treasure: 0, targets: 0, bridge: 0, lock: 0, bowling: 0, basket: 0, penalty: 0 };
  var how = ['أجب عن عشرة أسئلة من كلمات الكتاب. كل إجابة صحيحة تتقدم بك في المشهد، والإجابات المتتالية تزيد نقاطك.', 'Answer ten questions from the book. Each right answer moves you on, and streaks add more points.'];
  Object.keys(SC).forEach(function (id) { K.add(id, { how: how, start: function (A) { quiz(A, { scene: id }); } }); });
  K.add('lightning', { how: ['لكل سؤال ثوانٍ قليلة. إذا انتهى الوقت حُسب السؤال خطأً، فكن سريعًا.', 'Each question has a few seconds. If time runs out it counts as a mistake, so be quick.'], start: function (A) { quiz(A, { scene: 'lightning', qtime: A.by(11, 9, 7) }); } });
  K.add('timerace', { how: ['أجب عن أكبر عدد من الأسئلة قبل أن ينتهي الوقت. الخطأ ينقص ثلاث ثوانٍ.', 'Answer as many as you can before time runs out. A mistake costs three seconds.'], start: function (A) { quiz(A, { scene: 'timerace', endless: true }); } });
  K.add('race', { how: ['أسئلة متنوعة سريعة بلا توقف حتى ينتهي الوقت. الخطأ ينقص ثلاث ثوانٍ.', 'Fast mixed questions until the time is up. A mistake costs three seconds.'], start: function (A) { quiz(A, { endless: true }); } });

  /* ---------- build the word ---------- */
  K.add('build', { how: ['اضغط الحروف بترتيبها الصحيح لتكوّن الكلمة. اضغط حرفًا في السطر الأعلى لتعيده، وزر التلميح يضع لك حرفًا.', 'Press the letters in the right order to make the word. Press a placed letter to take it back. The hint places one letter for you.'], start: function (A) {
    var ws = A.words(8, function (w) { var n = W.clusters(w).length; return n >= A.by(3, 4, 5) && n <= A.by(4, 5, 8); }), i = 0, cs, tl, sl, tries, hint, lock;
    function load() { var w = ws[i]; if (!w) return A.end({ wait: 300 }); A.step(i, ws.length); cs = W.clusters(w.w).map(function (c) { return c.c; }); var n = 0; do { tl = A.shuffle(cs); } while (tl.join('') === cs.join('') && n++ < 12); sl = cs.map(function () { return -1; }); tries = 0; hint = 0; lock = false; draw(); }
    function draw(cls) {
      A.html('<div class="bd"><div class="bd-row bd-slots" dir="rtl">' + sl.map(function (k, j) { return '<button type="button" class="gk-b bd-s ' + (k >= 0 ? 'on ' : '') + (cls || '') + '" data-s="' + j + '" aria-label="' + T('خانة ', 'Slot ') + num(j + 1) + '">' + (k >= 0 ? W.letter(tl[k]) : '') + '</button>'; }).join('') + '</div><div class="bd-row" dir="rtl">' + tl.map(function (c, k) { return '<button type="button" class="gk-b bd-t" data-k="' + k + '"' + (sl.indexOf(k) >= 0 ? ' disabled' : '') + (c === cs[sl.indexOf(-1)] ? ' data-ok="1"' : '') + '>' + W.letter(c) + '</button>'; }).join('') + '</div><div class="gk-acts"><button type="button" class="p-btn l s" data-h>' + NBIcon('bulb', 18) + T('تلميح', 'Hint') + '</button><button type="button" class="p-btn l s" data-c>' + T('مسح', 'Clear') + '</button></div></div>');
    }
    function put(k) { var j = sl.indexOf(-1); if (j < 0 || lock) return; sl[j] = k; A.snd('wood'); draw(); if (sl.indexOf(-1) < 0) check(); }
    function check() {
      var w = ws[i]; lock = true;
      if (sl.map(function (k) { return tl[k]; }).join('') === cs.join('')) { draw('ok'); A.good(A.$('.bd-slots'), { skill: 'build', word: w.w, rec: w.rec, pts: tries ? 5 : hint ? 7 : 12 }); A.html('<div class="bd"><div class="qz-word gk-popin">' + W.html(w.w) + '</div></div>'); A.after(950, function () { i++; load(); }); return; }
      tries++; draw('no'); if (tries === 1) A.miss(A.$('.bd-slots'), { skill: 'build', word: w.w, rec: w.rec }); else { A.snd('wrong'); NBFx.shake(A.$('.bd-slots')); }
      if (tries >= 3) { A.say(T('هذه هي الكلمة الصحيحة', 'This is the right word')); A.after(700, function () { A.html('<div class="bd"><div class="qz-word">' + W.html(w.w) + '</div><button type="button" class="p-btn" data-n>' + T('التالي', 'Next') + '</button></div>'); }); return; }
      A.after(700, function () { sl = sl.map(function () { return -1; }); lock = false; draw(); });
    }
    A.ask(T('رتّب الحروف لتكوّن الكلمة', 'Put the letters in order to make the word'));
    A.click('[data-k]', function (b) { put(+b.getAttribute('data-k')); });
    A.click('[data-s]', function (b) { var j = +b.getAttribute('data-s'); if (lock || sl[j] < 0) return; sl.splice(j, 1); sl.push(-1); A.snd('slide'); draw(); });
    A.click('[data-c]', function () { if (lock) return; sl = sl.map(function () { return -1; }); draw(); });
    A.click('[data-h]', function () { if (lock) return; for (var j = 0; j < cs.length; j++) if (sl[j] < 0 || tl[sl[j]] !== cs[j]) break; sl = sl.map(function (k, q) { return q < j ? k : -1; }); for (var k = 0; k < tl.length; k++) if (tl[k] === cs[j] && sl.indexOf(k) < 0) { hint++; put(k); return; } });
    A.click('[data-n]', function () { A.say(''); i++; load(); });
    load();
  } });

  /* ---------- matching cards (words, rules) ---------- */
  function pairs(A, cards, n, skill) {
    var open = [], done = 0, moves = 0, lock = false, hasT = cards.some(function (c) { return c.t; }); cards = A.shuffle(cards); A.info('pairs', T('الأزواج', 'Pairs'), num(0) + ' / ' + num(n)); A.info('moves', T('المحاولات', 'Tries'), 0);
    A.html('<div class="mm mm-' + cards.length + '">' + cards.map(function (c, i) { return '<button type="button" class="mm-c" data-c="' + i + '" data-p="' + c.p + '" aria-label="' + T('بطاقة ', 'Card ') + num(i + 1) + '"><span class="mm-in"><span class="mm-f">' + NBIcon('khatam', 34) + '</span><span class="mm-k' + (c.t ? ' tx' : '') + '">' + (c.t ? '<b>' + esc(c.t) + '</b>' : W.letter(c.w)) + '</span></span></button>'; }).join('') + '</div>');
    A.click('.mm-c', function (b) {
      var i = +b.getAttribute('data-c'); if (lock || open.indexOf(i) >= 0 || cards[i].ok) return; A.snd('flip'); b.classList.add('open'); b.setAttribute('aria-label', cards[i].t || cards[i].w); open.push(i); if (open.length < 2) return;
      moves++; A.info('moves', T('المحاولات', 'Tries'), moves); var x = cards[open[0]], y = cards[open[1]], bx = A.$('[data-c="' + open[0] + '"]'), word = x.t ? y : x, rec = { skill: skill, word: word.v || '', rec: word.rec }; lock = true;
      if (x.p === y.p && !(x.t && y.t) && (!x.t === !y.t) === !hasT) { x.ok = y.ok = 1; done++; A.after(260, function () { bx.classList.add('ok'); b.classList.add('ok'); A.good(b, rec); open = []; lock = false; A.info('pairs', T('الأزواج', 'Pairs'), num(done) + ' / ' + num(n)); if (done >= n) { var a = Math.round(100 * n / Math.max(n, moves * .62)); A.end({ acc: Math.min(100, a) }); } }); }
      else A.after(280, function () { A.miss(null, { quiet: 1 }); A.snd('drop'); NBFx.shake(bx); NBFx.shake(b); A.after(720, function () { [bx, b].forEach(function (e) { e.classList.remove('open'); e.setAttribute('aria-label', T('بطاقة', 'Card')); }); open = []; lock = false; }); });
    });
  }
  K.add('memory', { how: ['اقلب بطاقتين في كل مرة. طابق الكلمة المشكولة بالكلمة نفسها من غير تشكيل، وتذكّر أماكن البطاقات.', 'Turn two cards at a time. Match each vowelled word with the same word without marks, and remember where the cards are.'], start: function (A) {
    var n = A.by(4, 6, 8), c = []; A.words(n, function (w) { var k = W.clusters(w).length; return k >= 3 && k <= 6; }).forEach(function (x, i) { c.push({ p: i, w: x.w, v: x.w, rec: x.rec }, { p: i, w: W.plain(x.w), v: x.w, rec: x.rec }); }); pairs(A, c, c.length / 2, 'memory');
  } });
  K.add('rules', { how: ['طابق اسم الحكم بكلمة فيها هذا الحكم: الشدة أو التنوين أو السكون أو المد.', 'Match the name of a rule with a word that shows it: shaddah, tanween, sukoon or madd.'], start: function (A) {
    var R = W.RULES.slice(0, 4), c = [], n = 0, use = {};
    for (var k = 0; k < A.by(1, 2, 2); k++) R.forEach(function (r, i) { if (k && i >= A.by(0, 2, 4)) return; var x = A.words(1, function (w) { return !use[w] && r.test(w) && R.every(function (q) { return q === r || !q.test(w); }) && W.clusters(w).length <= 6; })[0]; if (!x) return; use[x.w] = 1; c.push({ p: i, t: T(r.ar, r.en), v: x.w, rec: x.rec }, { p: i, w: x.w, v: x.w, rec: x.rec }); n++; });
    pairs(A, c, n, 'memory');
  } });

  /* ---------- daily challenge and review (opened from the games page) ---------- */
  K.add('daily', { how: ['عشرة أسئلة جديدة كل يوم، وهي نفسها لجميع الطلاب. تُحفظ أول نتيجة في اليوم.', 'Ten new questions every day, the same for every student. The first score of the day is saved.'], start: function (A) { var qs = W.seeded('nb-' + A.sc.book + StudentGames.todayKey(), function () { return W.quiz({ book: A.sc.book }, 10, 1, ALL); }); quiz(A, { qs: qs, scene: 'treasure' }); } });
  K.add('review', { how: ['تعود إليك هنا الكلمات التي أخطأت فيها حتى تتقنها.', 'Words you got wrong come back here until you master them.'], start: function (A) {
    var pl = W.pool(A.sc, 20), qs = []; K.reviewWords().slice(0, 12).forEach(function (r) { var q = null, order = A.shuffle(['missing', 'haraka', 'madd']); if (order.indexOf(r.skill) > 0) { order.splice(order.indexOf(r.skill), 1); order.unshift(r.skill); } for (var i = 0; i < 3 && !q; i++) q = W.makeQ(order[i], pl, 1, { w: r.word, rec: String(r.page || '') }); if (q) qs.push(q); });
    if (qs.length) return quiz(A, { qs: qs, after: function (ok, q) { try { var id = studentManager.getActiveStudentId(); if (id) { studentManager.recordRemediationAttempt(id, q.word, ok); if (ok) StudentGames.recordReview(q.word, q.skill); } } catch (e) {} } });
    A.html('<p class="p-empty">' + T('لا توجد كلمات للمراجعة الآن. العب، وستظهر هنا الكلمات التي تحتاج إلى مراجعة.', 'Nothing to review now. Play, and words that need review will appear here.') + '</p>');
  } });
  K.reviewWords = function () {
    var out = [], seen = {}, ok = /^[\u0621-\u064A\u0671\u064B-\u0655\u0670\u06E1\u06E2]+$/;
    function put(w, p, k) { if (w && ok.test(w) && !seen[w]) { seen[w] = 1; out.push({ word: w, page: p, skill: k }); } }
    try { StudentGames.dueReview(40).forEach(function (r) { put(r.word, r.page, r.skill); }); var s = studentManager.getActiveStudent(); if (s && s.mistakeBank) s.mistakeBank.forEach(function (m) { if (!m.mastered) put(m.word, m.lessonId); }); } catch (e) {}
    return out;
  };
})(window);
