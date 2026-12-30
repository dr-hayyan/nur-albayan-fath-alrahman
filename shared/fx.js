/* Visual and sound effects shared by every lesson, game and test.
   - Pictures: gold and green eight-pointed stars, paper strips and leaves on one light canvas.
   - Sounds: short natural effects (water drop, wood knock, paper, wind, splash) made in the browser.
     No audio files, no melody and no instruments. The mute switch and the volume setting are respected. */
(function (g) {
  'use strict';
  var COLORS = ['#c9a15b', '#e2c07f', '#0f7a4a', '#4cc58c', '#0b3a6c', '#f6d98a'];
  var calm = false;
  try { var mq = g.matchMedia('(prefers-reduced-motion: reduce)'); calm = mq.matches; (mq.addEventListener ? mq.addEventListener('change', function (e) { calm = e.matches; }) : 0); } catch (e) {}

  /* ---------- pictures ---------- */
  var cv = null, cx = null, parts = [], raf = 0, last = 0, W = 0, H = 0, D = 1;
  function size() { if (!cv) return; D = Math.min(2, g.devicePixelRatio || 1); W = g.innerWidth; H = g.innerHeight; cv.width = W * D; cv.height = H * D; }
  function canvas() {
    if (cv) return true;
    if (!document.body) return false;
    cv = document.createElement('canvas'); cv.id = 'nb-fx'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9600';
    document.body.appendChild(cv); cx = cv.getContext('2d'); size();
    g.addEventListener('resize', size); return true;
  }
  function star(c, r, n) {
    n = n || 8; c.beginPath();
    for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n, q = i % 2 ? r * .62 : r; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    c.closePath();
  }
  function frame(t) {
    var dt = Math.min(.04, (t - last) / 1000 || .016); last = t;
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    parts = parts.filter(function (p) { p.age += dt; return p.age < p.life && p.y < H + 60; });
    parts.forEach(function (p) {
      if (p.age < 0) return;
      p.vy += p.g * dt; p.vx *= p.drag; p.vy *= p.drag; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      var k = p.age / p.life, a = k > .7 ? (1 - k) / .3 : 1;
      cx.save(); cx.globalAlpha = Math.max(0, a); cx.translate(p.x, p.y);
      if (p.kind === 'text') {
        cx.font = '800 ' + p.s + 'px Tajawal,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.lineWidth = 5; cx.strokeStyle = '#fffcf4'; cx.lineJoin = 'round'; cx.strokeText(p.txt, 0, 0); cx.fillStyle = p.c; cx.fillText(p.txt, 0, 0);
      } else if (p.kind === 'ring') {
        cx.rotate(p.rot); cx.lineWidth = 3 * (1 - k) + .5; cx.strokeStyle = p.c; star(cx, p.s * (.25 + k)); cx.stroke();
      } else {
        cx.rotate(p.rot); cx.fillStyle = p.c;
        if (p.kind === 'star') { star(cx, p.s); cx.fill(); }
        else if (p.kind === 'leaf') { cx.beginPath(); cx.moveTo(-p.s, 0); cx.quadraticCurveTo(0, -p.s * .8, p.s, 0); cx.quadraticCurveTo(0, p.s * .8, -p.s, 0); cx.fill(); }
        else { cx.scale(1, Math.cos(p.age * p.flip)); cx.fillRect(-p.s, -p.s * .45, p.s * 2, p.s * .9); }
      }
      cx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(frame); else { raf = 0; cx.clearRect(0, 0, W, H); }
  }
  function add(p) {
    if (calm && p.kind !== 'text') return;
    if (parts.length > 260) return;
    if (!canvas()) return;
    parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: .985, rot: Math.random() * 6, vr: (Math.random() - .5) * 8, age: 0, life: 1, s: 7, c: COLORS[0], kind: 'star', flip: 8 }, p));
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function spot(el) {
    if (!el) return { x: g.innerWidth / 2, y: g.innerHeight * .4 };
    if (typeof el.clientX === 'number') return { x: el.clientX, y: el.clientY };
    if (typeof el.x === 'number' && !el.getBoundingClientRect) return el;
    var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  function burst(el, o) {
    o = o || {}; var p = spot(el), n = o.n || 18, pow = o.power || 260, i;
    add({ kind: 'ring', x: p.x, y: p.y, s: o.ring || 46, c: '#c9a15b', life: .5, vr: 1.5, drag: 1 });
    for (i = 0; i < n; i++) {
      var a = rnd(0, Math.PI * 2), v = rnd(pow * .35, pow);
      add({ kind: o.kind || (i % 3 ? 'star' : 'strip'), x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 520, s: rnd(4, 9), c: (o.colors || COLORS)[i % (o.colors || COLORS).length], life: rnd(.6, 1.15) });
    }
  }
  function rain(o) {
    o = o || {}; var n = o.n || 90;
    for (var i = 0; i < n; i++) add({ kind: i % 3 === 0 ? 'star' : (i % 3 === 1 ? 'strip' : 'leaf'), x: rnd(0, g.innerWidth), y: rnd(-g.innerHeight * .5, -10), vx: rnd(-30, 30), vy: rnd(120, 260), g: 60, drag: .998, s: rnd(5, 10), c: COLORS[i % COLORS.length], life: rnd(2.2, 3.6), flip: rnd(4, 10) });
  }
  function text(el, str, c) { var p = spot(el); add({ kind: 'text', txt: str, x: p.x, y: p.y - 14, vy: -90, drag: .96, rot: 0, vr: 0, s: 24, c: c || '#0f7a4a', life: 1 }); }
  function cls(el, name, ms) { if (!el || !el.classList) return; el.classList.remove(name); void el.offsetWidth; el.classList.add(name); setTimeout(function () { el.classList.remove(name); }, ms || 500); }

  /* ---------- sounds ---------- */
  function out() {
    if (g.SFX && g.SFX.muted && g.SFX.muted()) return null;
    if (document.hidden) return null;
    var S = g.Sound; if (!S || !S.getVol || S.getVol() <= 0) return null;
    var c = S.getCtx(); if (!c) return null;
    try { S.updateMasterVolume(); } catch (e) {}
    var d = S.getDestination(); return d ? { c: c, d: d } : null;
  }
  var nb = null;
  function noiseBuf(c) {
    if (nb && nb.sampleRate === c.sampleRate) return nb;
    nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var a = nb.getChannelData(0); for (var i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; return nb;
  }
  function env(c, t, peak, dur, att) { var v = c.createGain(); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(peak, t + (att || .006)); v.gain.exponentialRampToValueAtTime(.0001, t + dur); return v; }
  function hiss(o, at, dur, type, f0, f1, peak, q, att) {
    var c = o.c, t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), v = env(c, t, peak, dur, att);
    s.buffer = noiseBuf(c); s.loop = true; f.type = type; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    s.connect(f); f.connect(v); v.connect(o.d); s.start(t, Math.random() * .6); s.stop(t + dur + .03); s.onended = function () { try { s.disconnect(); f.disconnect(); v.disconnect(); } catch (e) {} };
  }
  function glide(o, at, f0, f1, dur, peak, type) {
    var c = o.c, t = c.currentTime + at, s = c.createOscillator(), v = env(c, t, peak, dur);
    s.type = type || 'sine'; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + dur * .8);
    s.connect(v); v.connect(o.d); s.start(t); s.stop(t + dur + .03); s.onended = function () { try { s.disconnect(); v.disconnect(); } catch (e) {} };
  }
  var SND = {
    tap: function (o) { hiss(o, 0, .04, 'bandpass', 1900, 1400, .5, 2); },
    tick: function (o) { hiss(o, 0, .02, 'bandpass', 3000, 2600, .5, 5); },
    drop: function (o) { glide(o, 0, 420, 1250, .11, .3); },
    pop: function (o) { glide(o, 0, 260, 760, .07, .32); hiss(o, 0, .03, 'highpass', 2500, 3500, .12); },
    wood: function (o) { hiss(o, 0, .07, 'bandpass', 900, 500, .9, 3); glide(o, 0, 240, 150, .08, .25); },
    stone: function (o) { hiss(o, 0, .1, 'lowpass', 700, 200, .8); glide(o, 0, 130, 70, .14, .4); },
    flip: function (o) { hiss(o, 0, .09, 'highpass', 1800, 4200, .22, 1, .02); },
    slide: function (o) { hiss(o, 0, .13, 'bandpass', 700, 1500, .3, 1.5, .03); },
    whoosh: function (o) { hiss(o, 0, .32, 'bandpass', 380, 2100, .45, 1.2, .1); },
    fall: function (o) { hiss(o, 0, .35, 'bandpass', 1500, 260, .4, 1.2, .05); },
    splash: function (o) { hiss(o, 0, .4, 'lowpass', 3200, 400, .5, .7, .01); glide(o, .04, 700, 260, .12, .15); },
    crack: function (o) { [0, .035, .08].forEach(function (a) { hiss(o, a, .035, 'bandpass', 1500 + a * 9000, 900, .8, 1.5); }); },
    arrow: function (o) { hiss(o, 0, .18, 'bandpass', 2600, 900, .35, 2, .01); },
    hit: function (o) { hiss(o, 0, .06, 'bandpass', 600, 300, 1, 1.6); glide(o, 0, 180, 70, .16, .5); },
    engine: function (o) { hiss(o, 0, .5, 'lowpass', 240, 900, .5, 1, .1); },
    glitter: function (o) { for (var i = 0; i < 9; i++) hiss(o, i * .045 + Math.random() * .02, .035, 'bandpass', 5200 + Math.random() * 3000, 5200, .3, 6); },
    right: function (o) { glide(o, 0, 480, 1150, .1, .3); glide(o, .09, 620, 1500, .13, .3); hiss(o, .1, .12, 'highpass', 5000, 8000, .06, 1, .03); },
    wrong: function (o) { glide(o, 0, 190, 110, .16, .5, 'triangle'); hiss(o, 0, .06, 'lowpass', 500, 200, .5); glide(o, .15, 150, 80, .2, .5, 'triangle'); },
    win: function (o) { hiss(o, 0, .5, 'bandpass', 400, 3200, .4, 1, .2); [.25, .36, .47, .6].forEach(function (a) { glide(o, a, 420 + Math.random() * 120, 1300, .1, .26); }); for (var i = 0; i < 14; i++) hiss(o, .45 + i * .05, .04, 'bandpass', 5000 + Math.random() * 3500, 5000, .3, 6); },
    lose: function (o) { hiss(o, 0, .45, 'bandpass', 1300, 220, .35, 1, .06); glide(o, .25, 170, 70, .3, .45, 'triangle'); }
  };
  function snd(name) { var o = out(); if (!o || !SND[name]) return; try { SND[name](o); } catch (e) {} }

  g.NBFx = {
    burst: burst, rain: rain, text: text, snd: snd, star: star, colors: COLORS, calm: function () { return calm; },
    shake: function (el) { cls(el, 'fx-shake', 420); }, pop: function (el) { cls(el, 'fx-pop', 380); }, glow: function (el) { cls(el, 'fx-glow', 900); },
    good: function (el, t) { snd('right'); burst(el, { n: 14 }); if (t) text(el, t, '#0f7a4a'); },
    bad: function (el) { snd('wrong'); cls(el, 'fx-shake', 420); },
    win: function () { snd('win'); rain(); },
    clear: function () { parts = []; }
  };
  /* the older lesson code calls these two names */
  g.fireCelebration = function () { rain({ n: 70 }); };
  g.confetti = function () { rain({ n: 12 }); };
})(window);
