/* The game kit: opening screen, timer, lives, score, help, results and saving for every game.
   A game file only describes its own play:
     NBKit.add('id', { how: ['شرح', 'How to play'], start: function (A) { ... } })
   A (the game's toolbox) cleans its own timers, listeners and animation when the game closes. */
(function (g) {
  'use strict';
  var P = g.NBPage, W = g.NBW, T = W.T, num = W.num, esc = W.esc, L = g.NBGameList, defs = {}, run = null, root = null;
  var LV = [['easy', 'سهل', 'Easy'], ['medium', 'متوسط', 'Medium'], ['hard', 'صعب', 'Hard']];
  var st = { book: 'nur', page: 0, unit: '', level: 0 };

  function stars(acc) { return acc >= 90 ? 3 : acc >= 65 ? 2 : acc > 0 ? 1 : 0; }
  function starRow(n, size) { var h = ''; for (var i = 0; i < 3; i++) h += '<i class="' + (i < n ? 'on' : '') + '" style="--i:' + i + '">' + NBIcon('star', size) + '</i>'; return '<div class="gk-stars" role="img" aria-label="' + T(num(n) + ' من ' + num(3) + ' نجوم', n + ' of 3 stars') + '">' + h + '</div>'; }
  function scope() { return { book: st.book, page: st.page, unit: st.unit }; }
  function levelName(i) { return T(LV[i][1], LV[i][2]); }

  /* ---------- the toolbox given to each game ---------- */
  function Tool(id, def, opts) {
    var A = this, el = root.querySelector('.gk-stage');
    A.id = id; A.el = el; A.lv = st.level; A.sc = scope(); A.opts = opts || {}; A.score = 0; A.ok = 0; A.bad = 0; A.streak = 0; A.top = 0; A.over = false; A.paused = false; A.t0 = 0; A.played = 0;
    A._off = []; A._timers = []; A._loop = null;
    A.T = T; A.num = num; A.esc = esc; A.W = W; A.ri = W.ri; A.pick = W.pick; A.shuffle = W.shuffle;
  }
  Tool.prototype = {
    by: function (a, b, c) { return [a, b, c][this.lv]; },
    words: function (n, f) { return W.words(this.sc, n, f); },
    pool: function (n) { return W.pool(this.sc, n); },
    snd: function (n) { if (g.NBFx) NBFx.snd(n); },
    fx: g.NBFx,
    /* timers that stop while the game is paused */
    after: function (ms, fn) { var o = { left: ms, fn: fn }; this._timers.push(o); return o; },
    every: function (ms, fn) { var o = { left: ms, every: ms, fn: fn }; this._timers.push(o); return o; },
    stop: function (o) { this._timers = this._timers.filter(function (x) { return x !== o; }); },
    loop: function (fn) { this._loop = fn; },
    on: function (t, ev, fn, o) { t.addEventListener(ev, fn, o); this._off.push(function () { t.removeEventListener(ev, fn, o); }); },
    /* click on any element matching sel inside the stage */
    click: function (sel, fn) { var A = this; this.on(this.el, 'click', function (e) { var b = e.target.closest(sel); if (b && A.el.contains(b) && !b.disabled && !A.over && !A.paused) fn(b, e); }); },
    /* arrow keys, swipes and on-screen arrows call fn('up' | 'down' | 'left' | 'right') */
    arrows: function (fn, area) {
      var A = this, K = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }, s = null, z = area || this.el;
      this.on(document, 'keydown', function (e) { if (K[e.key] && !A.paused && !A.over && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); fn(K[e.key]); } });
      z.style.touchAction = 'none';
      this.on(z, 'pointerdown', function (e) { s = { x: e.clientX, y: e.clientY }; });
      this.on(z, 'pointermove', function (e) { if (!s || A.over || A.paused) return; var dx = e.clientX - s.x, dy = e.clientY - s.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); s = null; });
      this.on(document, 'pointerup', function () { s = null; }); this.on(document, 'pointercancel', function () { s = null; });
    },
    pad: function (fn) { /* on-screen arrows for phones */
      var A = this, d = document.createElement('div'); d.className = 'gk-pad'; d.dir = 'ltr';
      d.innerHTML = [['up', 'أعلى', 'Up'], ['left', 'يسار', 'Left'], ['down', 'أسفل', 'Down'], ['right', 'يمين', 'Right']].map(function (x) { return '<button type="button" class="pd-' + x[0] + '" data-dir="' + x[0] + '" aria-label="' + T(x[1], x[2]) + '">' + NBIcon(x[0], 26) + '</button>'; }).join('');
      root.querySelector('.gk').appendChild(d);
      this.on(d, 'pointerdown', function (e) { var b = e.target.closest('[data-dir]'); if (b && !A.over && !A.paused) { e.preventDefault(); fn(b.getAttribute('data-dir')); } });
      this.on(d, 'click', function (e) { var b = e.target.closest('[data-dir]'); if (b && e.detail === 0 && !A.over && !A.paused) fn(b.getAttribute('data-dir')); });
    },
    html: function (h) { this.el.innerHTML = h; },
    $: function (s) { return this.el.querySelector(s); },
    $$: function (s) { return Array.prototype.slice.call(this.el.querySelectorAll(s)); },
    /* small line under the title: what to do now */
    ask: function (t, isHtml) { var e = root.querySelector('.gk-ask'); if (!e) return; e[isHtml ? 'innerHTML' : 'textContent'] = t || ''; e.hidden = !t; },
    say: function (t, kind) { var e = root.querySelector('.gk-say'); if (!e) return; e.textContent = t || ''; e.className = 'gk-say' + (t ? ' on ' : ' ') + (kind || ''); },
    /* chips in the top line */
    info: function (key, label, value, icon) {
      var box = root.querySelector('.gk-hud'); if (!box) return; var e = box.querySelector('[data-k="' + key + '"]');
      if (value === null) { if (e) e.remove(); return; }
      if (!e) { e = document.createElement('span'); e.className = 'gk-chip'; e.setAttribute('data-k', key); box.appendChild(e); }
      e.innerHTML = (icon ? NBIcon(icon, 18) : '') + (label ? '<small>' + esc(label) + '</small>' : '') + '<b>' + esc(typeof value === 'number' ? num(value) : value) + '</b>';
    },
    add: function (n, el) { this.score = Math.max(0, this.score + n); this.info('score', T('النقاط', 'Score'), this.score, 'star'); if (el && n && g.NBFx) NBFx.text(el, (n > 0 ? '' : '−') + num(Math.abs(n)), n > 0 ? '#0f7a4a' : '#a82339'); },
    lives: function (n) { this.left = n; this.info('lives', '', '♥'.repeat(Math.max(0, n)) || num(0)); var e = root.querySelector('[data-k=lives]'); if (e) { e.classList.add('gk-lives'); e.setAttribute('aria-label', T('المحاولات الباقية: ', 'Lives left: ') + num(n)); } },
    lose: function (el) { this.lives(this.left - 1); if (this.left <= 0) { this.end({ win: false }); return true; } return false; },
    step: function (i, n) { var b = root.querySelector('.gk-bar'); b.hidden = false; b.firstElementChild.style.width = Math.max(0, Math.min(100, 100 * i / n)) + '%'; this.info('step', '', num(Math.min(i + 1, n)) + ' / ' + num(n)); },
    /* countdown bar */
    time: function (sec, done) { var A = this; this.clock = { all: sec, left: sec, done: done, shown: -1 }; root.querySelector('.gk-bar').hidden = false; root.querySelector('.gk-bar').classList.add('is-time'); A._tick(0); },
    more: function (sec) { if (this.clock) this.clock.left = Math.min(this.clock.all, this.clock.left + sec); },
    _tick: function (dt) {
      var c = this.clock; if (!c) return; c.left = Math.max(0, c.left - dt); var s = Math.ceil(c.left);
      root.querySelector('.gk-bar i').style.width = (100 * c.left / c.all) + '%';
      if (s !== c.shown) { c.shown = s; this.info('time', '', num(s), 'clock'); root.querySelector('.gk-bar').classList.toggle('low', s <= 5); if (s <= 5 && s > 0) this.snd('tick'); }
      if (c.left <= 0) { this.clock = null; if (c.done) c.done(); else this.end({ win: this.ok > 0 }); }
    },
    /* results of one answer. o: {skill, word, rec, pts, quiet} */
    good: function (el, o) { o = o || {}; this.ok++; this.streak++; this.top = Math.max(this.top, this.streak); var p = o.pts === undefined ? 10 + Math.min(10, (this.streak - 1) * 2) : o.pts; if (!o.quiet && g.NBFx) NBFx.good(el); this.add(p, el); this._rec(o, true); },
    miss: function (el, o) { o = o || {}; this.bad++; this.streak = 0; if (!o.quiet && g.NBFx) NBFx.bad(el && el.nodeType ? el : null); this._rec(o, false); },
    _rec: function (o, ok) { if (!o.skill || this.opts.noSave) return; try { StudentGames.recordAnswer({ skill: o.skill, word: o.word || '', page: o.rec || '', ok: ok }); } catch (e) {} },
    /* a canvas that fills the stage. Returns {el, x, w, h}; draw in CSS pixels */
    canvas: function (o) {
      o = o || {}; var A = this, c = document.createElement('canvas'), k = { el: c, x: c.getContext('2d'), w: 0, h: 0 };
      A.el.classList.add('gk-full'); A.el.innerHTML = ''; A.el.appendChild(c); c.className = 'gk-cv'; c.style.touchAction = 'none'; if (o.label) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', o.label); }
      function size() { var r = A.el.getBoundingClientRect(), d = Math.min(2, g.devicePixelRatio || 1), w = Math.max(240, Math.round(r.width)), h = Math.max(240, Math.round(r.height)); if (w === k.w && h === k.h) return; var ow = k.w, oh = k.h; k.w = w; k.h = h; c.width = w * d; c.height = h * d; k.x.setTransform(d, 0, 0, d, 0, 0); if (ow && o.resize) o.resize(w / ow, h / oh); }
      size(); if (g.ResizeObserver) { var ro = new ResizeObserver(size); ro.observe(A.el); A._off.push(function () { ro.disconnect(); }); } else A.on(g, 'resize', size);
      k.at = function (e) { var r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      k.screen = function (x, y) { var r = c.getBoundingClientRect(); return { x: r.left + x, y: r.top + y }; };
      return k;
    },
    /* buttons under the board; hint(fn) does one right step and lowers the final stars a little */
    tool: function (icon, ar, en, fn) {
      var A = this, z = root.querySelector('.gk-tools'), b = document.createElement('button'); z.hidden = false; b.type = 'button'; b.className = 'p-btn l s'; b.innerHTML = NBIcon(icon, 20) + '<span>' + T(ar, en) + '</span>'; z.appendChild(b);
      b.addEventListener('click', function () { if (!A.over && !A.paused) fn(b); }); return b;
    },
    hint: function (fn) { var A = this; A.hints = 0; A.auto = fn; A.tool('bulb', 'تلميح', 'Hint', function () { if (fn() !== false) { A.hints++; A.snd('glitter'); } }); },
    /* a finished puzzle: points by level, fewer with hints or extra moves */
    win: function (o) { o = o || {}; var a = Math.max(35, Math.min(100, (o.acc === undefined ? 100 : o.acc) - (this.hints || 0) * (o.cost || 12))); this.add(Math.round((this.lv + 2) * a / 2)); this.end({ acc: a, wait: o.wait === undefined ? 1000 : o.wait, extra: o.extra }); },
    font: function (px, w) { return (w || 700) + ' ' + Math.round(px) + 'px "Noto Naskh Arabic","Amiri",serif'; },
    end: function (r) {
      if (this.over) return; this.over = true; r = r || {}; var A = this;
      if (g.NBFx) { if (r.win === false) NBFx.snd('lose'); }
      setTimeout(function () { if (run === A) finish(A, r); }, r.wait === undefined ? 850 : r.wait);
    },
    _step: function (dt) {
      this.played += dt; if (!this.over && this.clock) this._tick(dt);
      var due = [], ms = dt * 1000; this._timers = this._timers.filter(function (o) { o.left -= ms; if (o.left > 0) return true; due.push(o); if (o.every) { o.left += o.every; return true; } return false; });
      var A = this; due.forEach(function (o) { if (run === A) o.fn(); });
      if (this._loop && !this.over && run === this) this._loop(dt, this.played);
    },
    _close: function () { this.over = true; this._off.forEach(function (f) { try { f(); } catch (e) {} }); this._off = []; this._timers = []; this._loop = null; this.clock = null; }
  };

  /* one clock for everything: stops when the page is hidden or the help is open */
  var last = 0;
  function frame(t) {
    if (!run) return; var dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    if (!run.paused && !document.hidden) { try { run._step(dt); } catch (e) { console.error(e); } }
    requestAnimationFrame(frame);
  }

  /* ---------- screens ---------- */
  function playing(on) { document.body.classList.toggle('gx-playing', !!on); }
  function best(id) { try { var s = StudentGames.gameStats(id); return s ? s.best : 0; } catch (e) { return 0; } }
  function head(x) { return '<span class="gk-big gk-' + x.cat + '" aria-hidden="true">' + NBIcon(x.icon, 46) + '</span>'; }
  function closeRun() { if (run) { run._close(); run = null; } if (g.NBFx) NBFx.clear(); }

  function intro(id, opts) {
    closeRun(); playing(false); var x = L.get(id), d = defs[id]; if (!x || !d) return g.NBHub.show();
    if (opts && opts.now) return play(id, opts);
    var b = best(id), how = d.how ? T(d.how[0], d.how[1]) : '';
    root.innerHTML = '<section class="gk-intro">' + head(x) + '<h1 tabindex="-1">' + esc(L.name(x)) + '</h1><p class="gk-line">' + esc(L.line(x)) + '</p>' + (how ? '<p class="gk-how">' + esc(how) + '</p>' : '') +
      '<div class="p-seg" role="group" aria-label="' + T('المستوى', 'Level') + '">' + LV.map(function (l, i) { return '<button type="button" data-lv="' + i + '" aria-pressed="' + (i === st.level) + '">' + T(l[1], l[2]) + '</button>'; }).join('') + '</div>' +
      '<p class="gk-from">' + esc(g.NBHub ? g.NBHub.scopeName() : '') + (b ? ' · ' + T('أفضل نتيجة: ', 'Best score: ') + num(b) : '') + '</p>' +
      '<div class="gk-acts"><button type="button" class="p-btn gk-start" data-gk="start">' + NBIcon('play', 22) + T('ابدأ اللعب', 'Start') + '</button><button type="button" class="p-btn l" data-gk="hub">' + T('كل الألعاب', 'All games') + '</button></div></section>';
    root.setAttribute('data-game', id); g.scrollTo(0, 0); var h = root.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  }
  function play(id, opts) {
    closeRun(); var x = L.get(id), d = defs[id]; opts = opts || {}; playing(true); root.setAttribute('data-game', id);
    root.innerHTML = '<section class="gk gk-g-' + id + '"><header class="gk-top"><button type="button" class="nb-hi" data-gk="' + (opts.back || 'intro') + '" aria-label="' + T('خروج من اللعبة', 'Leave the game') + '">' + NBIcon('x', 20) + '</button><h1>' + esc(opts.title || L.name(x)) + '</h1><div class="gk-hud"></div><span class="p-tag">' + levelName(st.level) + '</span>' +
      (d.how ? '<button type="button" class="nb-hi" data-gk="help" aria-label="' + T('طريقة اللعب', 'How to play') + '">' + NBIcon('help', 20) + '</button>' : '') + '<button type="button" class="nb-hi" data-gk="again" aria-label="' + T('إعادة اللعبة', 'Restart') + '">' + NBIcon('again', 20) + '</button><button type="button" class="nb-hi" data-sfx-toggle></button></header>' +
      '<div class="gk-bar" hidden><i></i></div><p class="gk-ask" hidden></p><div class="gk-stage"></div><div class="gk-tools" hidden></div><p class="gk-say" role="status" aria-live="polite"></p></section>';
    if (g.SFX) SFX.sync(); g.scrollTo(0, 0);
    var A = new Tool(id, d, opts); run = A; A.add(0); if (g.NBFx) NBFx.snd('whoosh');
    replay = function () { play(id, opts); };
    last = performance.now(); requestAnimationFrame(frame);
    try { d.start(A); } catch (e) { console.error(e); root.innerHTML = '<p class="p-empty">' + T('تعذّر فتح هذه اللعبة. جرّب لعبة أخرى.', 'This game could not open. Try another one.') + '</p><p class="gk-acts"><button type="button" class="p-btn" data-gk="hub">' + T('كل الألعاب', 'All games') + '</button></p>'; closeRun(); playing(false); }
  }
  var replay = null;
  function finish(A, r) {
    var x = L.get(A.id), total = A.ok + A.bad, acc = r.acc !== undefined ? r.acc : (total ? Math.round(100 * A.ok / total) : (r.win === false ? 0 : 100)), n = r.stars !== undefined ? r.stars : stars(acc);
    if (r.win === false) n = Math.min(n, r.keep ? 2 : 1); var secs = Math.round(A.played), saved = { saved: false, newBest: false }, noSave = A.opts.noSave || r.noSave;
    if (!noSave) { try { saved = StudentGames.recordGame({ game: A.opts.saveAs || A.id, level: LV[A.lv][0], score: A.score, correct: A.ok, wrong: A.bad, daily: A.opts.daily }); } catch (e) {} }
    var title = r.title || (n === 3 ? T('ما شاء الله، أداء رائع!', 'Masha Allah, wonderful!') : n === 2 ? T('أحسنت، نتيجة جيدة', 'Well done, a good result') : r.win === false ? T('محاولة طيبة، أعد الكرّة', 'Good try, have another go') : T('أكملت اللعبة، واصل التدريب', 'Finished. Keep practising'));
    closeRun(); playing(false);
    var box = [];
    if (total) box.push([num(A.ok), T('صحيح', 'Right')], [num(A.bad), T('خطأ', 'Wrong')]);
    box.push([num(Math.floor(secs / 60)) + ':' + num(('0' + secs % 60).slice(-2)), T('الوقت', 'Time')]);
    if (A.top > 2) box.push([num(A.top), T('أطول تتابع', 'Best streak')]);
    (r.box || []).forEach(function (b) { box.push(b); });
    root.innerHTML = '<section class="gk-res">' + (r.nostars ? head(x) : starRow(n, 54)) + '<h1 tabindex="-1">' + esc(title) + '</h1><p class="gk-line">' + esc(A.opts.title || L.name(x)) + (A.opts.fixed ? '' : ' · ' + levelName(A.lv)) + '</p>' + (r.extra ? '<div class="gk-extra">' + r.extra + '</div>' : '') +
      (r.nostars ? '' : '<p class="gk-pts"><b data-to="' + A.score + '">' + num(0) + '</b> ' + '<span>' + i18n.count(A.score, ['نقطة', 'نقطتان', 'نقاط'], ['point', 'points']).replace(/^[\d\u0660-\u0669]+ /, '') + '</span></p>') + (saved.newBest && A.score ? '<p class="p-tag gk-new">' + T('رقم قياسي جديد', 'New best score') + '</p>' : '') +
      '<div class="gk-box">' + box.map(function (b) { return '<div><b dir="ltr">' + b[0] + '</b><span>' + esc(b[1]) + '</span></div>'; }).join('') + '</div>' +
      '<p class="gk-from">' + (noSave ? '' : saved.saved ? T('حُفظت النتيجة في سجل الطالب.', 'Saved to the student record.') : T('اختر طالبًا من أعلى الصفحة لتُحفظ النتائج.', 'Choose a student at the top to save results.')) + '</p>' +
      '<div class="gk-acts"><button type="button" class="p-btn" data-gk="again">' + NBIcon('again', 20) + T('العب مرة أخرى', 'Play again') + '</button>' + (n >= 2 && A.lv < 2 && !A.opts.fixed && !r.nostars ? '<button type="button" class="p-btn n" data-gk="next">' + T('المستوى التالي', 'Next level') + '</button>' : '') + '<button type="button" class="p-btn l" data-gk="hub">' + T('كل الألعاب', 'All games') + '</button></div></section>';
    g.scrollTo(0, 0); var h = root.querySelector('h1'); if (h) h.focus({ preventScroll: true });
    if (g.NBFx) { if (n >= 2 || r.nostars) NBFx.win(); else NBFx.snd('drop'); }
    var e = root.querySelector('.gk-pts b'), to = A.score, t0 = performance.now();
    if (e && matchMedia('(prefers-reduced-motion: reduce)').matches) e.textContent = num(to); else if (e) (function up(t) { var k = Math.min(1, Math.max(0, (t - t0) / 700)); if (e.isConnected) { e.textContent = num(Math.round(to * k)); if (k < 1) requestAnimationFrame(up); } })(t0);
  }

  function help() {
    if (!run || run.over) return; var A = run, d = defs[A.id]; A.paused = true;
    var m = document.createElement('div'); m.className = 'gk-pop'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', T('طريقة اللعب', 'How to play'));
    m.innerHTML = '<div><h2>' + T('طريقة اللعب', 'How to play') + '</h2><p>' + esc(T(d.how[0], d.how[1])) + '</p><button type="button" class="p-btn">' + T('متابعة اللعب', 'Keep playing') + '</button></div>';
    root.appendChild(m); var b = m.querySelector('button'); b.focus();
    function shut() { m.remove(); A.paused = false; document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') shut(); if (e.key === 'Tab') { e.preventDefault(); b.focus(); } }
    b.onclick = shut; m.onclick = function (e) { if (e.target === m) shut(); }; document.addEventListener('keydown', key);
  }

  function init(el) {
    root = el;
    root.addEventListener('click', function (e) {
      var lv = e.target.closest('[data-lv]');
      if (lv && root.querySelector('.gk-intro')) { st.level = +lv.getAttribute('data-lv'); P.set('nb_gx_level', st.level); lv.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === lv); }); if (g.NBFx) NBFx.snd('tap'); return; }
      var b = e.target.closest('[data-gk]'); if (!b) return; var a = b.getAttribute('data-gk'), id = root.getAttribute('data-game');
      if (a === 'start') play(id); else if (a === 'intro') { if (g.NBHub) NBHub.open(id, true); } else if (a === 'hub') NBHub.show(); else if (a === 'help') help();
      else if (a === 'again') { if (replay) replay(); } else if (a === 'next') { st.level = Math.min(2, st.level + 1); P.set('nb_gx_level', st.level); replay(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && run && !run.paused && !document.querySelector('[role=dialog]:not(.hidden)')) { var b = root.querySelector('.gk-top [data-gk]'); if (b) b.click(); } });
  }
  g.NBKit = { add: function (id, d) { defs[id] = d; }, has: function (id) { return !!defs[id]; }, ids: function () { return Object.keys(defs); }, state: st, scope: scope, intro: intro, play: play, close: function () { closeRun(); playing(false); }, init: init, starRow: starRow, stars: stars, best: best, get run() { return run; } };
})(window);
