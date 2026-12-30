/* New letter and word games: search, wordle, lantern, sort, order, tf, odd, cipher, half, shapes, chain, dots, keys. */
(function (g) {
  'use strict';
  var K = g.NBKit, W = g.NBW, T = W.T, num = W.num, esc = W.esc;
  function L(s) { return '<span class="lt" lang="ar" dir="rtl">' + esc(s) + '</span>'; }
  function rec(x, skill) { return { skill: skill, word: x.w, rec: x.rec }; }
  /* words with a hamza standing alone cannot be typed on the 28-letter keyboard: they are skipped */
  function len(w) { var b = W.bare(w); return b.indexOf('\u0621') >= 0 ? 0 : b.length; }

  /* ---- word search ---- */
  K.add('search', { how: ['الكلمات مكتوبة تحت الشبكة. مرّر إصبعك من أول حرف في الكلمة إلى آخرها، أو اضغط الحرف الأول ثم الأخير. تأتي الكلمات من اليمين إلى اليسار ومن الأعلى إلى الأسفل، وفي المستوى الصعب مائلة أيضًا.', 'The words are listed under the grid. Drag from the first letter to the last, or press the first letter and then the last. Words run right to left and top to bottom, and also diagonally on the hard level.'], start: function (A) {
    var n = A.by(7, 8, 9), want = A.by(4, 6, 7), dirs = A.by([[0, 1], [1, 0]], [[0, 1], [1, 0]], [[0, 1], [1, 0], [1, 1], [1, -1]]), grid, placed, found = 0, from = null, down = null, moved = false;
    var ws = A.words(want * 5, function (w) { var k = len(w); return k >= 3 && k <= n - 1; });
    function build() {
      grid = []; for (var i = 0; i < n * n; i++) grid.push(''); placed = [];
      ws.forEach(function (x) {
        if (placed.length >= want) return; var b = W.bare(x.w); if (placed.some(function (p) { return p.b.indexOf(b) >= 0 || b.indexOf(p.b) >= 0; })) return;
        for (var t = 0; t < 80; t++) { var d = A.pick(dirs), r = A.ri(0, n - 1), c = A.ri(0, n - 1), er = r + d[0] * (b.length - 1), ec = c + d[1] * (b.length - 1); if (er < 0 || ec < 0 || er >= n || ec >= n) continue; var cells = [], ok = true; for (var k = 0; k < b.length; k++) { var q = (r + d[0] * k) * n + c + d[1] * k; if (grid[q] && grid[q] !== b[k]) { ok = false; break; } cells.push(q); } if (!ok) continue; cells.forEach(function (q, k) { grid[q] = b[k]; }); placed.push({ x: x, b: b, cells: cells }); return; }
      });
      for (i = 0; i < n * n; i++) if (!grid[i]) grid[i] = A.pick(W.ALPHA);
    }
    build(); A.info('left', T('الكلمات', 'Words'), num(0) + ' / ' + num(placed.length));
    A.html('<div class="ws"><div class="ws-g" dir="rtl" style="--n:' + n + '">' + grid.map(function (c, i) { return '<button type="button" class="ws-c" data-i="' + i + '">' + L(c) + '</button>'; }).join('') + '</div><ul class="ws-w">' + placed.map(function (p, i) { return '<li data-w="' + i + '">' + L(p.x.w) + '</li>'; }).join('') + '</ul></div>');
    function path(a, b) { var r1 = a / n | 0, c1 = a % n, r2 = b / n | 0, c2 = b % n, dr = Math.sign(r2 - r1), dc = Math.sign(c2 - c1), m = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1)); if (r1 !== r2 && c1 !== c2 && Math.abs(r2 - r1) !== Math.abs(c2 - c1)) return [a]; var o = []; for (var k = 0; k <= m; k++) o.push((r1 + dr * k) * n + c1 + dc * k); return o; }
    function mark(p) { A.$$('.ws-c.on').forEach(function (e) { e.classList.remove('on'); }); p.forEach(function (q) { A.$('[data-i="' + q + '"]').classList.add('on'); }); }
    function test(p) {
      var key = p.join(), hit = placed.filter(function (o) { return !o.done && (o.cells.join() === key || o.cells.slice().reverse().join() === key); })[0]; mark([]);
      if (!hit) { if (p.length > 2) { A.snd('drop'); } return false; }
      hit.done = true; found++; p.forEach(function (q) { var e = A.$('[data-i="' + q + '"]'); e.classList.add('ok'); e.style.setProperty('--h', (found * 47) % 360); }); A.$('[data-w="' + placed.indexOf(hit) + '"]').classList.add('ok'); A.good(A.$('[data-i="' + p[p.length >> 1] + '"]'), rec(hit.x, 'read')); A.info('left', T('الكلمات', 'Words'), num(found) + ' / ' + num(placed.length));
      if (found >= placed.length) A.end({ acc: A.played < placed.length * A.by(16, 18, 22) ? 100 : 80 }); return true;
    }
    var G = A.$('.ws-g'); G.style.touchAction = 'none'; A.dbg = { placed: placed };
    function at(e) { var x = document.elementFromPoint(e.clientX, e.clientY), b = x && x.closest && x.closest('.ws-c'); return b ? +b.getAttribute('data-i') : -1; }
    A.on(G, 'pointerdown', function (e) { var i = at(e); if (i < 0 || A.over) return; down = i; moved = false; if (from === null) { mark([i]); A.snd('tap'); } });
    A.on(G, 'pointermove', function (e) { if (down === null) return; var i = at(e); if (i >= 0 && i !== down) { moved = true; from = null; mark(path(down, i)); } });
    A.on(document, 'pointerup', function (e) { if (down === null || A.over) return; var i = at(e), a = down; down = null; if (moved) { if (i >= 0) test(path(a, i)); else mark([]); return; } if (from === null) { from = a; mark([a]); } else { var f = from; from = null; if (f !== a) test(path(f, a)); else mark([]); } });
    A.on(G, 'keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); var i = +e.target.getAttribute('data-i'); if (from === null) { from = i; mark([i]); } else { var f = from; from = null; test(path(f, i)); } });
  } });

  /* ---- on-screen keyboard shared by two games ---- */
  var KB = ['ابتثجحخ', 'دذرزسشص', 'ضطظعغفق', 'كلمنهوي'];
  function kb(cls) { return '<div class="kb ' + (cls || '') + '" dir="rtl">' + KB.map(function (r, i) { return '<div>' + r.split('').map(function (c) { return '<button type="button" data-c="' + c + '">' + L(c) + '</button>'; }).join('') + '</div>'; }).join('') + (cls === 'full' ? '<div><button type="button" class="w" data-c="del">' + T('حذف', 'Delete') + '</button><button type="button" class="w g" data-c="ok">' + T('تحقّق', 'Check') + '</button></div>' : '') + '</div>'; }
  var ALIAS = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ة': 'ه', 'ؤ': 'و', 'ئ': 'ي' };
  function typed(e) { var c = ALIAS[e.key] || e.key; return e.key === 'Enter' ? 'ok' : e.key === 'Backspace' ? 'del' : W.ALPHA.indexOf(c) >= 0 ? c : null; }

  /* ---- secret word ---- */
  K.add('wordle', { how: ['خمّن الكلمة السرية في ست محاولات. الأخضر: الحرف صحيح وفي مكانه. الذهبي: الحرف موجود في مكان آخر. الأزرق الداكن: الحرف غير موجود. تُكتب الهمزات ألفًا والتاء المربوطة هاءً.', 'Guess the word in six tries. Green: right letter, right place. Gold: the letter is somewhere else. Dark: not in the word. Hamza is typed as alif and ta marbuta as ha.'], start: function (A) {
    var n = A.by(3, 4, 5), x = A.words(1, function (w) { return len(w) === n && W.plain(w).length === n; })[0], word = W.bare(x.w), row = 0, cur = '', busy = false, known = {}; A.dbg = { word: word };
    A.ask(T('كلمة من ' + (n === 2 ? 'حرفين' : num(n) + ' أحرف'), 'A word of ' + n + ' letters')); A.info('try', T('المحاولة', 'Try'), num(1) + ' / ' + num(6));
    A.html('<div class="wd"><div class="wd-g" dir="rtl" style="--n:' + n + '">' + Array.from({ length: 6 * n }, function (_, i) { return '<span data-q="' + i + '"></span>'; }).join('') + '</div>' + kb('full') + '</div>');
    function show() { for (var i = 0; i < n; i++) { var e = A.$('[data-q="' + (row * n + i) + '"]'); e.innerHTML = cur[i] ? L(cur[i]) : ''; e.className = cur[i] ? 'f' : (i === cur.length ? 'c' : ''); } }
    function key(c) {
      if (busy || A.over || A.paused) return; if (c === 'del') { cur = cur.slice(0, -1); A.snd('slide'); return show(); }
      if (c !== 'ok') { if (cur.length < n) { cur += c; A.snd('tap'); show(); } return; }
      if (cur.length < n) { A.say(T('أكمل الحروف أولًا', 'Fill all the letters first'), 'no'); NBFx.shake(A.$('.wd-g')); return; }
      A.say(''); busy = true; var res = [], left = word.split(''); for (var i = 0; i < n; i++) if (cur[i] === word[i]) { res[i] = 'ok'; left[i] = ''; } for (i = 0; i < n; i++) if (!res[i]) { var k = left.indexOf(cur[i]); if (k >= 0) { res[i] = 'near'; left[k] = ''; } else res[i] = 'off'; }
      res.forEach(function (r, i) { var e = A.$('[data-q="' + (row * n + i) + '"]'), c = cur[i]; A.after(160 * i, function () { e.className = 'f flip ' + r; A.snd(r === 'ok' ? 'drop' : 'flip'); var rank = { off: 1, near: 2, ok: 3 }; if (!known[c] || rank[known[c]] < rank[r]) { known[c] = r; var b = A.$('.kb [data-c="' + c + '"]'); if (b) b.className = r; } }); });
      A.after(160 * n + 260, function () {
        if (cur === word) { A.good(A.$('.wd-g'), { skill: 'read', word: x.w, rec: x.rec, pts: 80 - row * 10 }); return A.end({ acc: row <= 2 ? 100 : row <= 4 ? 75 : 50, extra: W.html(x.w), wait: 900 }); }
        A.bad++; row++; cur = ''; busy = false; if (row >= 6) return A.end({ win: false, acc: 20, extra: T('الكلمة هي', 'The word was') + '<br>' + W.html(x.w) }); A.info('try', T('المحاولة', 'Try'), num(row + 1) + ' / ' + num(6)); show();
      });
    }
    A.click('.kb [data-c]', function (b) { key(b.getAttribute('data-c')); }); A.on(document, 'keydown', function (e) { var c = typed(e); if (c && !e.ctrlKey && !e.metaKey) { if (c === 'ok' && e.target.closest && e.target.closest('button')) return; e.preventDefault(); key(c); } }); show();
  } });

  /* ---- light the lantern ---- */
  K.add('lantern', { how: ['اكشف حروف الكلمة حرفًا حرفًا. كل حرف خاطئ ينقص زيت القنديل، فإذا نفد انطفأ. أضئ خمسة قناديل. تُكتب الهمزات ألفًا والتاء المربوطة هاءً.', 'Find the letters of the word one at a time. Each wrong letter uses oil, and with no oil the lantern goes out. Light five lanterns. Hamza is typed as alif and ta marbuta as ha.'], start: function (A) {
    var ws = A.words(5, function (w) { var k = len(w); return k >= A.by(3, 4, 5) && k <= A.by(5, 6, 9); }), i = 0, x, b, got, oil, MAX = A.by(8, 7, 6), busy;
    function lamp() { var k = oil / MAX, h = 46 * k; return '<svg viewBox="0 0 120 170" class="ln-svg" aria-hidden="true"><circle cx="60" cy="96" r="' + (30 + 26 * k) + '" fill="#f6d98a" opacity="' + (.15 + .5 * k) + '"/><path d="M60 4v14M36 18h48l-8 16H44z" fill="#c9a15b" stroke="#8a6320" stroke-width="3"/><path d="M40 36h40c12 22 12 68 0 92H40c-12-24-12-70 0-92z" fill="rgba(255,252,244,.75)" stroke="#0b3a6c" stroke-width="4"/><path d="M40 128h40l6 18H34z" fill="#0b3a6c"/><rect x="' + 40 + '" y="' + (126 - h * .8) + '" width="40" height="' + (h * .8) + '" rx="4" fill="#dfae4f"/>' + (oil > 0 ? '<path class="ln-f" d="M60 ' + (58) + 'c10 12 14 18 14 26a14 14 0 0 1-28 0c0-8 4-14 14-26z" fill="#e8792b"/><path d="M60 72c5 6 7 9 7 13a7 7 0 0 1-14 0c0-4 2-7 7-13z" fill="#ffe08a"/>' : '') + '</svg>'; }
    function load() { x = ws[i]; if (!x) return A.end({ wait: 300 }); A.step(i, ws.length); b = W.bare(x.w); got = {}; oil = MAX; busy = false; A.dbg = { word: b }; draw(); }
    function word() { return '<div class="ln-w" dir="rtl">' + b.split('').map(function (c) { return '<span class="' + (got[c] ? 'on' : '') + '">' + (got[c] ? L(c) : '') + '</span>'; }).join('') + '</div>'; }
    function draw() { A.html('<div class="ln"><div class="ln-top"><div class="ln-l">' + lamp() + '</div>' + '<div class="ln-m">' + word() + '<p>' + T('الزيت: ', 'Oil: ') + num(oil) + '</p></div></div>' + kb() + '</div>'); }
    function refresh() { A.$('.ln-l').innerHTML = lamp(); A.$('.ln-m').innerHTML = word() + '<p>' + T('الزيت: ', 'Oil: ') + num(oil) + '</p>'; }
    function key(c) {
      var e = A.$('.kb [data-c="' + c + '"]'); if (busy || A.over || A.paused || !e || e.disabled) return; e.disabled = true;
      if (b.indexOf(c) >= 0) { got[c] = 1; e.className = 'ok'; A.snd('drop'); refresh(); if (b.split('').every(function (q) { return got[q]; })) { busy = true; A.good(A.$('.ln-l'), { skill: 'read', word: x.w, rec: x.rec, pts: 10 + oil * 2 }); A.snd('glitter'); A.after(250, function () { A.$('.ln-m').innerHTML = '<div class="qz-word gk-popin">' + W.html(x.w) + '</div>'; }); A.after(1500, function () { i++; load(); }); } }
      else { oil--; e.className = 'off'; A.snd('fall'); refresh(); NBFx.shake(A.$('.ln-l')); if (oil <= 0) { busy = true; A.miss(null, rec(x, 'read')); A.$('.ln-m').innerHTML = '<div class="qz-word">' + W.html(x.w) + '</div>'; A.after(1800, function () { i++; load(); }); } }
    }
    A.click('.kb [data-c]', function (e) { key(e.getAttribute('data-c')); }); A.on(document, 'keydown', function (e) { var c = typed(e); if (c && c.length === 1 && !e.ctrlKey) { e.preventDefault(); key(c); } }); A.ask(T('ما الكلمة؟ اختر حروفها', 'What is the word? Choose its letters')); load();
  } });

  /* ---- sorting baskets ---- */
  var BC = ['#0f7a4a', '#14508f', '#9a5b12', '#7d1f46'];
  function basket(c) { return '<svg viewBox="0 0 120 84" aria-hidden="true"><path d="M22 34C26 4 94 4 98 34" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/><path d="M8 34h104l-12 46H20z" fill="' + c + '"/><path d="M14 48h92M18 62h84M40 34l4 46M60 34v46M80 34l-4 46" stroke="#fff" stroke-opacity=".28" stroke-width="3"/></svg>'; }
  K.add('sort', { how: ['انظر إلى الكلمة ثم اضغط السلة التي تحمل حكمها، أو اسحب الكلمة إليها. في كل كلمة حكم واحد من أحكام السلال.', 'Look at the word, then press the basket of its rule, or drag the word there. Each word has only one of the basket rules.'], start: function (A) {
    var R = W.RULES.slice(0, 4), use = A.by(['shadda', 'madd'], ['shadda', 'tanween', 'madd'], ['shadda', 'tanween', 'sukun', 'madd']), rs = use.map(function (id) { return R.filter(function (r) { return r.id === id; })[0]; }), N = A.by(10, 12, 16), items = [], i = 0, busy = false;
    rs.forEach(function (r) { A.words(Math.ceil(N / rs.length), function (w) { return W.clusters(w).length <= 8 && r.test(w) && rs.every(function (q) { return q === r || !q.test(w); }); }).forEach(function (x) { items.push({ x: x, r: r.id }); }); });
    items = A.shuffle(items).slice(0, N); A.ask(T('في أي سلة تضع الكلمة؟', 'Which basket does the word go in?'));
    A.html('<div class="srt"><div class="so-w"></div><div class="so-b n' + rs.length + '">' + rs.map(function (r, k) { return '<button type="button" data-r="' + r.id + '">' + basket(BC[k]) + '<b style="background:' + BC[k] + '">' + T(r.ar, r.en) + '</b></button>'; }).join('') + '</div></div>');
    function draw() { var o = items[i]; if (!o) return A.end({ wait: 300 }); busy = false; A.step(i, items.length); A.$('.so-w').innerHTML = '<div class="so-c gk-popin">' + W.html(o.x.w) + '</div>'; A.$$('[data-r]').forEach(function (b) { b.removeAttribute('data-ok'); if (b.getAttribute('data-r') === o.r) b.setAttribute('data-ok', 1); }); drag(A.$('.so-c')); }
    function put(b) {
      if (busy) return; busy = true; var o = items[i], ok = b.getAttribute('data-r') === o.r, c = A.$('.so-c'), R1 = c.getBoundingClientRect(), R2 = b.getBoundingClientRect(), z = c.currentCSSZoom || 1; c.style.transition = 'transform .32s cubic-bezier(.4,-.3,.7,1),opacity .32s'; c.style.transform = 'translate(' + ((R2.left + R2.width / 2 - R1.left - R1.width / 2) / z + (c._x || 0)) + 'px,' + ((R2.top + R2.height * .3 - R1.top - R1.height / 2) / z + (c._y || 0)) + 'px) scale(.3)'; c.style.opacity = '.2'; A.snd('whoosh');
      A.after(320, function () { if (ok) { NBFx.pop(b); A.good(b, rec(o.x, 'madd')); A.after(260, function () { i++; draw(); }); } else { A.miss(b, rec(o.x, 'madd')); var good = rs.filter(function (r) { return r.id === o.r; })[0]; A.say(T('في الكلمة ' + good.ar, 'The word has ' + good.en), 'no'); c.style.transition = ''; c.style.transform = ''; c.style.opacity = 1; NBFx.glow(A.$('[data-r="' + o.r + '"]')); A.after(1500, function () { A.say(''); i++; draw(); }); } });
    }
    function drag(c) { var s = null; c.style.touchAction = 'none'; c.addEventListener('pointerdown', function (e) { if (busy) return; s = { x: e.clientX, y: e.clientY }; try { c.setPointerCapture(e.pointerId); } catch (x) {} }); c.addEventListener('pointermove', function (e) { if (!s || busy) return; var z = c.currentCSSZoom || 1; c._x = (e.clientX - s.x) / z; c._y = (e.clientY - s.y) / z; c.style.transform = 'translate(' + c._x + 'px,' + c._y + 'px)'; }); c.addEventListener('pointerup', function (e) { if (!s || busy) return; s = null; c.style.pointerEvents = 'none'; var t = document.elementFromPoint(e.clientX, e.clientY), b = t && t.closest('[data-r]'); c.style.pointerEvents = ''; if (b) put(b); else { c._x = c._y = 0; c.style.transform = ''; } }); }
    A.click('[data-r]', put); draw();
  } });

  /* ---- alphabet order ---- */
  K.add('order', { how: ['اضغط الحروف بترتيبها الهجائي من الألف إلى الياء. الخطأ يضيف ثلاث ثوانٍ إلى وقتك.', 'Press the letters in alphabet order from alif to ya. A mistake adds three seconds.'], start: function (A) {
    var N = A.by(10, 18, 28), s = A.lv === 2 ? 0 : A.ri(0, 28 - N), seq = W.ALPHA.slice(s, s + N), at = 0, bad = 0;
    A.html('<div class="od" dir="rtl">' + A.shuffle(seq).map(function (c) { return '<button type="button" class="gk-b" data-c="' + c + '">' + L(c) + '</button>'; }).join('') + '</div>');
    function mark() { A.ask(T('الحرف المطلوب: رقم ' + num(at + 1) + ' من ' + num(N), 'Letter ' + (at + 1) + ' of ' + N) + (at ? T('، بعد ', ', after ') + W.NAME[seq[at - 1]] : T('، ابدأ بالحرف ', ', start with ') + W.NAME[seq[0]])); A.$$('[data-c]').forEach(function (b) { b.toggleAttribute('data-ok', b.getAttribute('data-c') === seq[at]); }); }
    A.every(1000, function () { A.info('sec', '', num(Math.round(A.played) + bad * 3), 'clock'); }); A.info('sec', '', 0, 'clock');
    A.click('[data-c]', function (b) { if (b.getAttribute('data-c') === seq[at]) { b.disabled = true; b.classList.add('ok'); at++; A.good(b, { pts: 5, quiet: at < N }); A.snd('wood'); if (at >= N) { A.step(N, N); var t = A.played + bad * 3; return A.end({ acc: t < N * 1.7 ? 100 : t < N * 3 ? 75 : 50 }); } A.step(at, N); mark(); } else { bad++; A.miss(b); NBFx.text(b, '+' + num(3) + T(' ث', 's'), '#a82339'); } }); A.step(0, N); mark();
  } });

  /* ---- true or false ---- */
  function claims(x, A) {
    var w = x.w, c = W.clusters(w), R = W.RULES, out = [], r = A.pick(R.slice(0, A.by(4, 6, 6))), has = r.test(w), n = c.length, d = A.pick([-1, 1]);
    out.push({ t: T('في هذه الكلمة ' + r.ar, 'This word has ' + r.en), v: has }); if (A.lv) { var tell = Math.random() < .5; out.push({ t: T('هذه الكلمة مكوّنة من ' + ((tell ? n : n + d) === 2 ? 'حرفين' : num(tell ? n : n + d) + ((tell ? n : n + d) > 10 ? ' حرفًا' : ' أحرف')), 'This word has ' + (tell ? n : n + d) + ' letters'), v: tell }); }
    var f = c[0].b, same = Math.random() < .5, o = same ? f : A.pick(W.ALPHA.filter(function (q) { return q !== f; })); if (W.NAME[f]) out.push({ t: T('أول حرف في الكلمة: ' + W.NAME[o], 'The first letter is ' + o), v: same });
    if (A.lv === 2) { var m = W.maddIdx(w).length, tr = Math.random() < .5; if (!/[\u0653-\u0655]/.test(w)) out.push({ t: T('عدد حروف المدّ في الكلمة: ' + num(tr ? m : m + 1), 'Madd letters in the word: ' + (tr ? m : m + 1)), v: tr }); }
    return A.pick(out);
  }
  K.add('tf', { how: ['اقرأ العبارة وانظر إلى الكلمة، ثم اضغط «صحيح» أو «خطأ». أجب عن أكبر عدد قبل انتهاء الوقت.', 'Read the statement, look at the word, and press True or False. Answer as many as you can in time.'], start: function (A) {
    var pl = A.pool(20), cur, x, lock = false; A.html('<div class="tf"><div class="tf-c"></div><div class="tf-b"><button type="button" class="p-btn" data-v="1">' + NBIcon('check', 26) + T('صحيح', 'True') + '</button><button type="button" class="p-btn tf-n" data-v="0">' + NBIcon('x', 26) + T('خطأ', 'False') + '</button></div></div>');
    function next() { x = A.pick(pl); cur = claims(x, A); lock = false; A.ask(cur.t); A.$('.tf-c').innerHTML = '<div class="gk-popin">' + W.html(x.w) + '</div>'; A.$$('[data-v]').forEach(function (b) { b.toggleAttribute('data-ok', (b.getAttribute('data-v') === '1') === cur.v); }); }
    function ans(v, b) { if (lock) return; lock = true; var ok = v === cur.v; A.$('.tf-c').className = 'tf-c ' + (ok ? 'ok' : 'no'); if (ok) A.good(b, rec(x, 'read')); else { A.miss(b, rec(x, 'read')); A.more(-2); } A.after(ok ? 330 : 700, function () { A.$('.tf-c').className = 'tf-c'; next(); }); }
    A.click('[data-v]', function (b) { ans(b.getAttribute('data-v') === '1', b); }); A.on(document, 'keydown', function (e) { if (A.over || A.paused) return; var r = document.documentElement.dir === 'rtl'; if (e.key === 'ArrowRight') ans(r, A.$('[data-v="' + (r ? 1 : 0) + '"]')); if (e.key === 'ArrowLeft') ans(!r, A.$('[data-v="' + (r ? 0 : 1) + '"]')); });
    A.time(A.by(60, 55, 50), function () { A.end({ win: A.ok > 0 }); }); next();
  } });

  /* ---- odd one out ---- */
  K.add('odd', { how: ['في كل كلمات اللوحة حكم واحد إلا كلمة واحدة ليس فيها هذا الحكم. اضغط الكلمة المختلفة.', 'Every word on the board has the same rule except one. Press the odd word.'], start: function (A) {
    var N = 8, i = 0, k = A.by(4, 6, 9), lock;
    function next() {
      if (i >= N) return A.end({ wait: 300 }); A.step(i, N); lock = false; var r = A.pick(W.RULES.slice(0, 4)), yes = A.words(k - 1, function (w) { return r.test(w) && W.clusters(w).length <= 7; }), no = A.words(1, function (w) { return !r.test(w) && W.clusters(w).length <= 7 && W.clusters(w).length >= 3; }); A.ask(T('أي كلمة ليس فيها ' + r.ar + '؟', 'Which word has no ' + r.en + '?'));
      A.html('<div class="cg n' + k + '">' + A.shuffle(yes.map(function (x) { return { x: x }; }).concat([{ x: no[0], ok: 1 }])).map(function (o, j) { return '<button type="button" class="gk-b" style="--i:' + j + '" data-w="' + esc(o.x.w) + '" data-r="' + o.x.rec + '"' + (o.ok ? ' data-ok="1"' : '') + '>' + W.letter(o.x.w) + '</button>'; }).join('') + '</div>');
    }
    A.click('[data-w]', function (b) { if (lock) return; lock = true; var ok = b.hasAttribute('data-ok'), g0 = A.$('[data-ok]'), o = { skill: 'read', word: g0.getAttribute('data-w'), rec: g0.getAttribute('data-r') }; g0.classList.add('ok'); if (ok) A.good(b, o); else { b.classList.add('no'); A.miss(b, o); } i++; A.after(ok ? 750 : 1400, next); }); next();
  } });

  /* ---- crack the code ---- */
  var SY = ['M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z', 'M12 3l8 5v8l-8 5-8-5V8z', 'M4 20L12 4l8 16z', 'M12 3l9 9-9 9-9-9z', 'M5 5h14v14H5z', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M14.500 2.500a9.800 9.800 0 1 0 7 13.500A8.500 8.500 0 0 1 14.500 2.500z', 'M4 4h16L12 20z', 'M12 2.500l2.800 2.700h4v4L21.500 12l-2.700 2.800v4h-4L12 21.500l-2.800-2.700h-4v-4L2.500 12l2.700-2.800v-4h4z', 'M3 8h18l-4 10H7z', 'M12 3c5 5 7 8 7 11a7 7 0 0 1-14 0c0-3 2-6 7-11z', 'M7 4h10l4 8-4 8H7l-4-8z'], SC = ['#0f7a4a', '#b3472a', '#14508f', '#8a6320', '#7d1f46', '#0d6b74'];
  function sym(i, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 34) + '" height="' + (s || 34) + '" aria-hidden="true"><path d="' + SY[i] + '" fill="' + SC[i % 6] + '"/></svg>'; }
  K.add('cipher', { how: ['كل رمز في المفتاح يقابل حرفًا. انظر إلى رموز الكلمة واضغط حروفها بالترتيب حتى تكشف الكلمة.', 'Each symbol in the key stands for a letter. Look at the symbols of the word and press its letters in order to reveal it.'], start: function (A) {
    var ws = A.words(5, function (w) { var k = len(w); return k >= A.by(3, 4, 5) && k <= A.by(4, 6, 8); }), i = 0, b, at, keyL, map;
    function load() {
      var x = ws[i]; if (!x) return A.end({ wait: 300 }); A.step(i, ws.length); b = W.bare(x.w); at = 0; keyL = []; b.split('').forEach(function (c) { if (keyL.indexOf(c) < 0) keyL.push(c); }); A.shuffle(W.ALPHA).forEach(function (c) { if (keyL.length < A.by(6, 8, 10) && keyL.indexOf(c) < 0) keyL.push(c); }); keyL = A.shuffle(keyL); var o = A.shuffle(SY.map(function (_, k) { return k; })); map = {}; keyL.forEach(function (c, k) { map[c] = o[k]; });
      A.html('<div class="cp"><div class="cp-w" dir="rtl">' + b.split('').map(function (c, k) { return '<span data-p="' + k + '">' + sym(map[c], 40) + '<b></b></span>'; }).join('') + '</div><p class="cp-h">' + T('مفتاح الشيفرة', 'The key') + '</p><div class="cp-k" dir="rtl">' + keyL.map(function (c) { return '<button type="button" class="gk-b" data-c="' + c + '">' + sym(map[c], 30) + L(c) + '</button>'; }).join('') + '</div></div>'); cur();
    }
    function cur() { A.$$('[data-p]').forEach(function (e, k) { e.classList.toggle('cur', k === at); }); A.$$('[data-c]').forEach(function (e) { e.toggleAttribute('data-ok', e.getAttribute('data-c') === b[at]); }); }
    A.click('[data-c]', function (e) { if (at >= b.length) return; var x = ws[i]; if (e.getAttribute('data-c') !== b[at]) { A.miss(e, rec(x, 'read')); return; } var s = A.$('[data-p="' + at + '"]'); s.classList.add('on'); s.querySelector('b').innerHTML = L(b[at]); A.snd('stone'); at++; if (at < b.length) return cur(); A.good(A.$('.cp-w'), { skill: 'read', word: x.w, rec: x.rec, pts: 15 }); A.after(450, function () { A.$('.cp-w').innerHTML = '<div class="gk-popin">' + W.html(x.w) + '</div>'; }); A.after(1500, function () { i++; load(); }); });
    A.ask(T('حوّل الرموز إلى حروف', 'Turn the symbols into letters')); load();
  } });

  /* ---- word halves ---- */
  K.add('half', { how: ['اضغط أول الكلمة من العمود الأيمن، ثم آخرها من العمود الأيسر، حتى تجتمع كل الكلمات.', 'Press the start of a word, then its end in the other column, until every word is joined.'], start: function (A) {
    var rounds = 2, r = 0, n = A.by(4, 5, 6), used = {}, sel, left, set;
    function load() {
      if (r >= rounds) return A.end({ wait: 300 }); A.step(r, rounds); var ends = {}; set = A.words(n * 4, function (w) { return !used[w] && W.clusters(w).length >= 4 && W.clusters(w).length <= 8; }).map(function (x) { var c = W.clusters(x.w).map(function (q) { return q.c; }), m = c.length >> 1; return { x: x, a: c.slice(0, m).join(''), b: c.slice(m).join('') }; }).filter(function (o) { if (ends['a' + o.a] || ends['b' + o.b]) return false; ends['a' + o.a] = ends['b' + o.b] = 1; return true; });
      var pickd = []; set.forEach(function (o) { if (pickd.length < n && pickd.every(function (p) { return !W.exists(p.a + o.b) && !W.exists(o.a + p.b); })) pickd.push(o); }); set = pickd; set.forEach(function (o) { used[o.x.w] = 1; }); left = set.length; sel = null;
      function col(k) { return '<div class="hf-c">' + A.shuffle(set).map(function (o) { return '<button type="button" class="gk-b" data-' + k + '="' + set.indexOf(o) + '">' + W.letter(k === 'a' ? o.a + (W.shape(o.a.replace(/[\u064B-\u0655\u0670\u06E1]/g, '').slice(-1), 0).length > 1 ? '\u0640' : '') : '\u0640' + o.b) + '</button>'; }).join('') + '</div>'; }
      A.html('<div class="hf">' + col('a') + col('b') + '</div>'); tip();
    }
    function tip() { A.$$('[data-b]').forEach(function (e) { e.toggleAttribute('data-ok', sel !== null && +e.getAttribute('data-b') === sel); }); A.$$('[data-a]').forEach(function (e) { e.toggleAttribute('data-ok', sel === null && !e.disabled); }); }
    A.click('[data-a]', function (b) { A.$$('[data-a].on').forEach(function (e) { e.classList.remove('on'); }); sel = +b.getAttribute('data-a'); b.classList.add('on'); A.snd('tap'); tip(); });
    A.click('[data-b]', function (b) { if (sel === null) { A.say(T('اختر أول الكلمة أولًا', 'Choose the start first')); return; } var k = +b.getAttribute('data-b'), o = set[sel], a = A.$('[data-a="' + sel + '"]'); if (k !== sel) { A.miss(b, rec(o.x, 'build')); return; } A.say(''); [a, b].forEach(function (e) { e.disabled = true; e.classList.remove('on'); e.classList.add('ok'); }); A.good(b, rec(o.x, 'build')); A.say(''); var s = document.createElement('div'); s.className = 'hf-j gk-popin'; s.innerHTML = W.letter(o.x.w); A.$('.hf').appendChild(s); A.after(900, function () { s.remove(); }); sel = null; tip(); if (--left <= 0) { r++; A.after(1000, load); } });
    A.ask(T('صِل أول الكلمة بآخرها', 'Join each start with its end')); load();
  } });

  /* ---- letter shapes ---- */
  K.add('shapes', { how: ['يتغيّر شكل الحرف في أول الكلمة ووسطها وآخرها. اختر الشكل الصحيح للموضع المطلوب.', 'A letter changes its shape at the start, middle and end of a word. Choose the right shape for the place.'], start: function (A) {
    var P = [['أول الكلمة', 'the start of the word'], ['وسط الكلمة', 'the middle of the word'], ['آخر الكلمة', 'the end of the word']], D = 'بتثجحخسشصضطظعغفقكلمنهي'.split(''), N = 12, i = 0, lock;
    function next() {
      if (i >= N) return A.end({ wait: 300 }); A.step(i, N); lock = false; var c = A.pick(D), p = A.ri(0, 2), o = [], look = (W.LOOK.filter(function (s) { return s.indexOf(c) >= 0; })[0] || '').split('').filter(function (q) { return q !== c && D.indexOf(q) >= 0; }); [0, 1, 2].forEach(function (q) { o.push({ s: W.shape(c, q), ok: q === p }); }); if (A.lv) { var alt = look.length ? A.pick(look) : A.pick(D.filter(function (q) { return q !== c; })); o.push({ s: W.shape(alt, p) }); if (A.lv === 2) o.push({ s: W.shape(alt, (p + 1) % 3) }); }
      A.ask(T('كيف يُكتب حرف ' + W.NAME[c] + ' في ' + P[p][0] + '؟', 'How is ' + c + ' written at ' + P[p][1] + '?')); A.html('<div class="sh"><div class="sh-b">' + L(c) + '</div><div class="cg n' + o.length + '">' + A.shuffle(o).map(function (q, j) { return '<button type="button" class="gk-b sh-o" style="--i:' + j + '"' + (q.ok ? ' data-ok="1"' : '') + ' data-s>' + L(q.s) + '</button>'; }).join('') + '</div></div>');
    }
    A.click('[data-s]', function (b) { if (lock) return; lock = true; A.$('[data-ok]').classList.add('ok'); if (b.hasAttribute('data-ok')) A.good(b, {}); else { b.classList.add('no'); A.miss(b); } i++; A.after(b.hasAttribute('data-ok') ? 700 : 1300, next); }); next();
  } });

  /* ---- word chain ---- */
  K.add('chain', { how: ['اختر كلمة تبدأ بالحرف الذي انتهت به الكلمة السابقة، وابنِ أطول سلسلة. الهمزات تُعامل كالألف. لك ثلاث محاولات خاطئة.', 'Choose a word that starts with the last letter of the one before and build the longest chain. Hamza counts as alif. Three mistakes end the game.'], start: function (A) {
    var pl = A.shuffle(A.pool(400)).filter(function (x) { return !/\u0649[\u064B-\u0655\u0670]*$/.test(x.w); }), by = {}, cur, used = {}, n = 0, GOAL = A.by(8, 12, 16), lock; pl.forEach(function (x) { var b = W.bare(x.w); if (len(x.w) < 2) return; (by[b[0]] = by[b[0]] || []).push(x); });
    function ends(x) { var b = W.bare(x.w); return b[b.length - 1]; } function can(x) { return len(x.w) > 1 && (by[ends(x)] || []).some(function (y) { return !used[y.w] && y.w !== x.w; }); }
    cur = pl.filter(can)[0]; used[cur.w] = 1; A.lives(3);
    A.html('<div class="ch"><div class="ch-l" dir="rtl"></div><div class="cg n4 ch-o"></div></div>');
    function link(x) { var e = document.createElement('span'); e.className = 'gk-popin'; e.innerHTML = W.html(x.w, [W.clusters(x.w).length - 1]); var l = A.$('.ch-l'); l.appendChild(e); while (l.children.length > 5) l.firstChild.remove(); }
    function next() {
      lock = false; A.step(n, GOAL); if (n >= GOAL) return A.end({ wait: 400 }); var last = ends(cur), good = by[last].filter(function (x) { return !used[x.w]; }), best = good.filter(can); best = A.pick(best.length ? best : good); var o = [{ x: best, ok: 1 }], g0 = 0; while (o.length < A.by(3, 4, 4) && g0++ < 300) { var y = A.pick(pl), b = W.bare(y.w); if (b[0] !== last && !used[y.w] && o.every(function (q) { return q.x.w !== y.w; })) o.push({ x: y }); }
      A.ask(T('كلمة تبدأ بحرف ' + (W.NAME[last] || last), 'A word that starts with ' + last)); A.$('.ch-o').className = 'cg ch-o n' + o.length; A.$('.ch-o').innerHTML = A.shuffle(o).map(function (q, j) { return '<button type="button" class="gk-b" style="--i:' + j + '"' + (q.ok ? ' data-ok="1"' : '') + ' data-w="' + pl.indexOf(q.x) + '">' + W.letter(q.x.w) + '</button>'; }).join('');
    }
    A.click('[data-w]', function (b) { if (lock) return; var x = pl[+b.getAttribute('data-w')]; if (b.hasAttribute('data-ok')) { lock = true; b.classList.add('ok'); used[x.w] = 1; A.good(b, rec(x, 'read')); link(x); cur = x; n++; if (!can(cur)) { var z = pl.filter(function (q) { return !used[q.w] && can(q); })[0]; if (z && n < GOAL) { cur = z; used[z.w] = 1; A.after(500, function () { A.say(T('سلسلة جديدة', 'A new chain')); A.$('.ch-l').innerHTML = ''; link(z); }); } } A.after(620, next); } else { b.disabled = true; b.classList.add('no'); A.miss(b, rec(x, 'read')); A.lose(b); } });
    link(cur); next();
  } });

  /* ---- dot the letter ---- */
  var DT = [['ب', 'ٮ', 'd1', 'بتثن'], ['ت', 'ٮ', 'u2', 'بتثن'], ['ث', 'ٮ', 'u3', 'بتثن'], ['ن', 'ں', 'u1', ''], ['ي', 'ى', 'd2', ''], ['ج', 'ح', 'm1', ''], ['خ', 'ح', 'u1', ''], ['ذ', 'د', 'u1', ''], ['ز', 'ر', 'u1', ''], ['ش', 'س', 'u3', ''], ['ض', 'ص', 'u1', ''], ['ظ', 'ط', 'u1', ''], ['غ', 'ع', 'u1', ''], ['ف', 'ڡ', 'u1', ''], ['ق', 'ٯ', 'u2', ''], ['ح', 'ح', '0', ''], ['د', 'د', '0', ''], ['ر', 'ر', '0', ''], ['س', 'س', '0', ''], ['ص', 'ص', '0', ''], ['ط', 'ط', '0', ''], ['ع', 'ع', '0', '']], DN = { '0': ['بلا نقاط', 'No dots'], u1: ['نقطة فوقه', 'One above'], u2: ['نقطتان فوقه', 'Two above'], u3: ['ثلاث فوقه', 'Three above'], d1: ['نقطة تحته', 'One below'], d2: ['نقطتان تحته', 'Two below'], m1: ['نقطة في وسطه', 'One inside'] };
  function dots(k) {
    var n = +(k[1] || 0), y = k[0] === 'd' ? 52 : k[0] === 'm' ? 31 : 9, p = n === 1 ? [[30, y]] : n === 2 ? [[21, y], [39, y]] : n === 3 ? [[21, y + 5], [39, y + 5], [30, y - 6]] : [];
    return '<svg viewBox="0 0 60 62" width="58" height="60" aria-hidden="true"><rect x="8" y="' + (n === 3 ? 23 : 19) + '" width="44" height="24" rx="6" fill="#eef3f8" stroke="#7f97ae" stroke-width="2.500" stroke-dasharray="5 4"/>' + p.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5.500" fill="#c01f35"/>'; }).join('') + '</svg>';
  }
  K.add('dots', { how: ['يظهر رسم الحرف بلا نقاط، واسم الحرف المطلوب فوقه. اختر عدد النقاط ومكانها.', 'You see the letter without dots and the name of the letter you need. Choose how many dots and where.'], start: function (A) {
    var N = A.by(10, 14, 18), i = 0, q = [], lock; while (q.length < N) q = q.concat(A.shuffle(DT.slice(0, A.by(15, 22, 22)))); q = q.slice(0, N);
    function next() { var d = q[i]; if (!d) return A.end({ wait: 300 }); A.step(i, N); lock = false; var o = [d[2]]; A.shuffle(Object.keys(DN)).forEach(function (k) { if (o.length < A.by(4, 5, 6) && o.indexOf(k) < 0) o.push(k); }); A.ask(T('ضع نقاط حرف ' + W.NAME[d[0]], 'Dot the letter ' + W.NAME[d[0]])); A.html('<div class="sh"><div class="sh-b">' + L(d[1]) + '</div><div class="cg n' + o.length + '">' + A.shuffle(o).map(function (k, j) { return '<button type="button" class="gk-b dt" style="--i:' + j + '" data-d="' + k + '"' + (k === d[2] ? ' data-ok="1"' : '') + '>' + dots(k) + '<small>' + T(DN[k][0], DN[k][1]) + '</small></button>'; }).join('') + '</div></div>'); }
    A.click('[data-d]', function (b) { if (lock) return; lock = true; var d = q[i], ok = b.hasAttribute('data-ok'); A.$('[data-ok]').classList.add('ok'); A.$('.sh-b').innerHTML = '<span class="gk-popin" style="display:inline-block">' + L(d[0]) + '</span>'; if (ok) { A.snd('drop'); A.good(b, {}); } else { b.classList.add('no'); A.miss(b); } i++; A.after(ok ? 850 : 1500, next); }); next();
  } });

  /* ---- quick typist ---- */
  K.add('keys', { how: ['اكتب حروف الكلمة بترتيبها من لوحة المفاتيح أو من الشاشة، وأكمل أكبر عدد من الكلمات. تُكتب الهمزات ألفًا والتاء المربوطة هاءً.', 'Type the letters of the word in order on the screen or your keyboard and finish as many words as you can. Hamza is typed as alif and ta marbuta as ha.'], start: function (A) {
    var ws = A.words(60, function (w) { var k = len(w); return k >= A.by(2, 3, 4) && k <= A.by(4, 6, 9); }), i = 0, b, at; A.html('<div class="ky"><div class="ky-w"></div><div class="ky-l" dir="rtl"></div>' + kb() + '</div>');
    function load() { var x = ws[i % ws.length]; b = W.bare(x.w); at = 0; A.dbg = { word: b }; A.$('.ky-w').innerHTML = '<div class="gk-popin">' + W.html(x.w) + '</div>'; show(); }
    function show() { A.$('.ky-l').innerHTML = b.split('').map(function (c, k) { return '<span class="' + (k < at ? 'on' : k === at ? 'cur' : '') + '">' + L(c) + '</span>'; }).join(''); }
    function key(c) { if (A.over || A.paused || at >= b.length) return; var e = A.$('.kb [data-c="' + c + '"]'); if (c !== b[at]) { A.snd('wrong'); A.bad++; A.streak = 0; NBFx.shake(A.$('.ky-l')); return; } if (e) NBFx.pop(e); A.snd('tap'); at++; show(); if (at >= b.length) { var x = ws[i % ws.length]; A.good(A.$('.ky-w'), { skill: 'read', word: x.w, rec: x.rec, pts: 5 + b.length * 2 }); i++; A.after(260, load); } }
    A.click('.kb [data-c]', function (e) { key(e.getAttribute('data-c')); }); A.on(document, 'keydown', function (e) { var c = typed(e); if (c && c.length === 1 && !e.ctrlKey && !e.metaKey) { e.preventDefault(); key(c); } }); A.time(A.by(75, 65, 60), function () { A.end({ win: A.ok > 0, acc: A.ok >= 10 ? 100 : A.ok >= 5 ? 75 : A.ok ? 45 : 0 }); }); load();
  } });
})(window);
