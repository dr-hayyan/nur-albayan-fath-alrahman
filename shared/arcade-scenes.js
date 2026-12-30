/* Competition games: scene drawings for the quiz engine in arcade.js.
   Every scene is plain SVG (no people, no animals, no crossing lines, no plus shapes).
   NBScenes.render(run, just) returns the markup for the current state of a run. */
(function (global) {
  'use strict';
  var N = '#0b3a6c', G = '#c9a15b', GR = '#0f7a4a', P = '#fffcf4', SAND = '#f4e8c8', RED = '#d6455d', SKY = '#dff0f7', ORG = '#e98b2a';
  function lang() { try { return (global.i18n && i18n.getLocale && i18n.getLocale() === 'en') ? 'en' : 'ar'; } catch (_) { return 'ar'; } }
  function num(n) { n = String(n); return lang() === 'ar' ? n.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : n; }
  var TX = {
    ar: { of: 'من', goal: 'هدف!', miss: 'خارج المرمى', hit: 'أصبت', pop: 'فرقعة', bonus: 'زيادة', gap: 'ثغرة', open: 'انفتح القفل', locked: 'مقفل', pins: 'قوارير', strike: 'ضربة كاملة', basket: 'سلّة', coins: 'عملة', pts: 'نقطة', win: 'تقدّمت', lose: 'تأخرت', fly: 'الارتفاع', goals: 'الأهداف', rival: 'المنافس' },
    en: { of: 'of', goal: 'Goal!', miss: 'Off target', hit: 'Hit', pop: 'Pop', bonus: 'Bonus', gap: 'Gap', open: 'Lock opened', locked: 'Locked', pins: 'pins', strike: 'Strike', basket: 'Basket', coins: 'coins', pts: 'pts', win: 'Ahead', lose: 'Behind', fly: 'Height', goals: 'Goals', rival: 'Rival' }
  };
  function t(k) { return TX[lang()][k] || k; }
  function sv(inner, h, label) { return '<svg class="gx-sv" viewBox="0 0 320 ' + (h || 110) + '" role="img" aria-label="' + (label || '') + '" focusable="false">' + inner + '</svg>'; }
  function total(run) { return run.endless ? Math.max(10, run.i + 1) : run.qs.length; }
  function hist(run) { return run.hist || []; }
  function anim(just, cls) { return just === undefined ? '' : ' class="' + cls + '"'; }

  /* ---- 1. cards ---- */
  function cards(run, just) {
    var n = total(run), h = hist(run), x0 = 160 - n * 15, out = '';
    for (var i = 0; i < n; i++) {
      var s = h[i], fill = s === 1 ? GR : s === 0 ? RED : P, st = s === undefined ? G : (s === 1 ? '#073a23' : '#8d1f33');
      var last = (i === h.length - 1 && just !== undefined);
      out += '<g' + (last ? ' class="gx-flip"' : '') + ' transform="translate(' + (x0 + i * 30) + ' 30)"><rect width="24" height="44" rx="6" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4"/>' +
        (s === 1 ? '<path d="M6 23l5 5 8-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' : s === 0 ? '<path d="M7 24h10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' : '<circle cx="12" cy="22" r="5" fill="none" stroke="' + G + '" stroke-width="2.2"/>') + '</g>';
    }
    return sv(out, 110, 'cards');
  }
  /* ---- 2. wheel ---- */
  var WHEEL_BONUS = [0, 5, 10, 20, 5, 10, 0, 20];
  function wheel(run, just) {
    var cols = [GR, G, N, SAND, GR, G, N, SAND], out = '', i;
    for (i = 0; i < 8; i++) {
      var a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180, r = 46;
      out += '<path d="M0 0L' + (r * Math.cos(a0)).toFixed(2) + ' ' + (r * Math.sin(a0)).toFixed(2) + 'A' + r + ' ' + r + ' 0 0 1 ' + (r * Math.cos(a1)).toFixed(2) + ' ' + (r * Math.sin(a1)).toFixed(2) + 'Z" fill="' + cols[i] + '" stroke="' + P + '" stroke-width="2"/>';
    }
    var from = run.spinPrev || 0, to = run.spin || 0;
    var rot = just === true ? ' style="--from:' + from + 'deg;--to:' + to + 'deg;animation:gxspin 1.1s cubic-bezier(.15,.7,.2,1) forwards"' : ' style="transform:rotate(' + to + 'deg)"';
    var g = '<g transform="translate(130 56)"><g' + rot + '>' + out + '<circle r="7" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/></g></g><path d="M130 4l-8 14h16z" fill="' + RED + '" stroke="#8d1f33" stroke-width="1.6" stroke-linejoin="round"/>';
    var b = run.lastBonus ? '<text x="226" y="66" font-size="30" font-weight="800" fill="' + GR + '">' + num(run.lastBonus) + ' ' + t('pts') + '</text><text x="226" y="86" font-size="13" font-weight="700" fill="' + N + '">' + t('bonus') + '</text>' : '<text x="226" y="70" font-size="14" font-weight="700" fill="' + N + '">' + t('bonus') + '</text>';
    return sv(g + b, 112, 'wheel');
  }
  /* ---- 3. chests ---- */
  function chests(run, just) {
    var n = total(run), h = hist(run), w = 300 / n, out = '';
    for (var i = 0; i < n; i++) {
      var s = h[i], x = 10 + i * w, last = (i === h.length - 1 && just !== undefined), open = s === 1;
      out += '<g' + (last ? ' class="gx-pop"' : '') + ' transform="translate(' + x.toFixed(1) + ' 28)"><rect y="22" width="' + (w - 6).toFixed(1) + '" height="30" rx="5" fill="' + (s === 0 ? '#b8ad93' : '#a8742f') + '" stroke="#5d3e12" stroke-width="2"/>' +
        (open ? '<path d="M0 22q' + ((w - 6) / 2).toFixed(1) + ' -34 ' + (w - 6).toFixed(1) + ' 0" fill="none" stroke="#5d3e12" stroke-width="2" transform="translate(0 -12)"/><circle cx="' + ((w - 6) / 2).toFixed(1) + '" cy="16" r="6" fill="' + G + '" stroke="#8a6a2a" stroke-width="1.6"/>' : '<path d="M0 22q' + ((w - 6) / 2).toFixed(1) + ' -16 ' + (w - 6).toFixed(1) + ' 0z" fill="' + (s === 0 ? '#c9c0aa' : '#c58b3b') + '" stroke="#5d3e12" stroke-width="2"/>') +
        '<rect x="' + ((w - 6) / 2 - 3).toFixed(1) + '" y="30" width="6" height="9" rx="2" fill="' + (s === 0 ? RED : G) + '"/></g>';
    }
    return sv(out, 100, 'chests');
  }
  /* ---- 4. balloons ---- */
  var BC = [RED, ORG, GR, '#3a86c8', '#8a5bd0', G, '#2aa7a0', '#d96aa8', N, '#7bb243'];
  function balloons(run, just) {
    var n = total(run), h = hist(run), out = '', w = 300 / n;
    for (var i = 0; i < n; i++) {
      var s = h[i], cx = 15 + w * i + w / 2 - 5, last = (i === h.length - 1 && just !== undefined);
      if (s === 1) { if (last) out += '<g class="gx-burst" transform="translate(' + cx.toFixed(1) + ' 44)"><circle r="14" fill="none" stroke="' + BC[i % 10] + '" stroke-width="3" stroke-dasharray="4 6"/></g>'; continue; }
      out += '<g' + (s === 0 && last ? ' class="gx-sway"' : '') + '><ellipse cx="' + cx.toFixed(1) + '" cy="44" rx="' + (Math.min(13, w / 2.2)).toFixed(1) + '" ry="17" fill="' + BC[i % 10] + '" stroke="rgba(0,0,0,.25)" stroke-width="1.6"/><path d="M' + cx.toFixed(1) + ' 61q-4 12 0 22t0 18" fill="none" stroke="' + N + '" stroke-width="1.6"/></g>';
    }
    return sv(out, 104, 'balloons');
  }
  /* ---- 5. time race (stopwatch) ---- */
  function clock(run) {
    var ok = run.ok, a = ok * 18;
    var hand = '<g transform="translate(160 62) rotate(' + (a % 360) + ')"><path d="M0 4V-30" stroke="' + GR + '" stroke-width="4" stroke-linecap="round"/></g>';
    var ticks = '';
    for (var i = 0; i < 12; i++) { var an = i * 30 * Math.PI / 180; ticks += '<circle cx="' + (160 + 38 * Math.sin(an)).toFixed(1) + '" cy="' + (62 - 38 * Math.cos(an)).toFixed(1) + '" r="2.4" fill="' + (i < ok % 13 ? GR : G) + '"/>'; }
    return sv('<rect x="150" y="2" width="20" height="9" rx="3" fill="' + N + '"/><circle cx="160" cy="62" r="46" fill="' + P + '" stroke="' + N + '" stroke-width="4"/>' + ticks + hand + '<circle cx="160" cy="62" r="5" fill="' + N + '"/><text x="238" y="68" font-size="30" font-weight="800" fill="' + GR + '">' + num(ok) + '</text>', 112, 'clock');
  }
  /* ---- 7. stairs (mastery steps) ---- */
  function stairs(run, just) {
    var n = total(run), p = Math.max(0, Math.min(n, run.ok - (run.fall || 0))), out = '', sw = 280 / n, i;
    for (i = 0; i < n; i++) { out += '<rect x="' + (20 + i * sw).toFixed(1) + '" y="' + (92 - (i + 1) * 8).toFixed(1) + '" width="' + (sw + 0.6).toFixed(1) + '" height="' + (8 + (i + 1) * 8 - (i + 1) * 8 + 10 + (i + 1) * 8 - 10).toFixed(1) + '" fill="' + (i < p ? GR : SAND) + '" stroke="' + N + '" stroke-width="1.8"/>'; }
    var bx = 20 + (Math.max(p, 1) - 0.5) * sw, by = 92 - Math.max(p, 1) * 8 - 9;
    out += '<g' + (just === true ? ' class="gx-hop"' : '') + ' transform="translate(' + (p ? bx.toFixed(1) : (20 + sw * 0.0 - 6).toFixed(1)) + ' ' + (p ? by.toFixed(1) : 82) + ')"><circle r="8" fill="' + G + '" stroke="' + N + '" stroke-width="2.2"/></g>';
    return sv(out, 104, 'stairs');
  }
  /* ---- 8. cars ---- */
  function car(x, y, col) {
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y + ')"><path d="M2 20v-6q0-3 3-4l8-2 7-8h18l8 9 9 1q3 1 3 4v6z" fill="' + col + '" stroke="' + N + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 4h12l5 8H20z" fill="' + SKY + '" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="22" r="6" fill="' + N + '"/><circle cx="46" cy="22" r="6" fill="' + N + '"/><circle cx="16" cy="22" r="2.2" fill="' + P + '"/><circle cx="46" cy="22" r="2.2" fill="' + P + '"/></g>';
  }
  function cars(run, just) {
    var n = total(run), step = 220 / n, me = 12 + run.ok * step, rv = 12 + (run.rival || 0) * step;
    var out = '<rect x="0" y="12" width="320" height="38" fill="#e7e1cf"/><rect x="0" y="58" width="320" height="38" fill="#e7e1cf"/><path d="M0 54h320" stroke="' + G + '" stroke-width="2" stroke-dasharray="10 8"/><rect x="288" y="12" width="6" height="84" fill="' + G + '"/>';
    out += car(rv, 22, '#8a98a8') + car(me, 66 - 2, GR);
    out += '<text x="6" y="9" font-size="11" font-weight="700" fill="' + N + '">' + t('rival') + '</text>';
    return sv(out, 104, 'cars');
  }
  /* ---- 9. rocket ---- */
  function rocket(run, just) {
    var n = total(run), y = 76 - Math.min(run.ok, n) * (62 / n);
    var body = '<g' + (just === true ? ' class="gx-rise"' : '') + ' transform="translate(160 ' + y.toFixed(1) + ')"><path d="M0 -26q14 12 12 40h-24q-2 -28 12 -40z" fill="' + P + '" stroke="' + N + '" stroke-width="2.4" stroke-linejoin="round"/><circle cy="-4" r="5" fill="' + SKY + '" stroke="' + N + '" stroke-width="2"/><path d="M-12 8l-9 12 9-3zM12 8l9 12-9-3z" fill="' + RED + '" stroke="#8d1f33" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5 16q5 14 10 0z" fill="' + ORG + '"/></g>';
    var dots = '';
    [[30, 18], [70, 70], [250, 28], [290, 74], [220, 52], [96, 22]].forEach(function (d) { dots += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2.2" fill="' + G + '"/>'; });
    return sv('<rect width="320" height="104" rx="10" fill="#14325a"/>' + dots + '<path d="M270 8a9 9 0 1 0 10 11 7 7 0 0 1-10-11z" fill="' + G + '"/>' + body + '<text x="14" y="94" font-size="12" font-weight="700" fill="' + SAND + '">' + num(Math.round(100 * Math.min(run.ok, n) / n)) + (t('of') === 'of' ? '% ' : '٪ ') + t('fly') + '</text>', 104, 'rocket');
  }
  /* ---- 10. treasure trail ---- */
  function treasure(run, just) {
    var n = total(run), out = '', i, ok = run.ok;
    out += '<g transform="translate(14 28)"><rect y="22" width="46" height="32" rx="5" fill="#a8742f" stroke="#5d3e12" stroke-width="2.2"/>' + (ok >= n ? '<path d="M0 22q23 -30 46 0" fill="none" stroke="#5d3e12" stroke-width="2.2" transform="translate(0 -12)"/><circle cx="23" cy="14" r="9" fill="' + G + '" stroke="#8a6a2a" stroke-width="2"/>' : '<path d="M0 22q23 -18 46 0z" fill="#c58b3b" stroke="#5d3e12" stroke-width="2.2"/>') + '<rect x="19" y="32" width="8" height="10" rx="2" fill="' + G + '"/></g>';
    var sw = 232 / n;
    for (i = 0; i < n; i++) { var got = i < ok; out += '<g' + (got && i === ok - 1 && just === true ? ' class="gx-pop"' : '') + '><circle cx="' + (84 + i * sw + sw / 2).toFixed(1) + '" cy="58" r="' + Math.min(12, sw / 2.4).toFixed(1) + '" fill="' + (got ? G : P) + '" stroke="' + (got ? '#8a6a2a' : '#cfc6ad') + '" stroke-width="2.2"/>' + (got ? '<circle cx="' + (84 + i * sw + sw / 2).toFixed(1) + '" cy="58" r="' + (Math.min(12, sw / 2.4) - 5).toFixed(1) + '" fill="none" stroke="#8a6a2a" stroke-width="1.6"/>' : '') + '</g>'; }
    out += '<text x="84" y="22" font-size="14" font-weight="800" fill="' + N + '">' + num(ok) + ' ' + t('coins') + '</text>';
    return sv(out, 104, 'treasure');
  }
  /* ---- 11. lightning ---- */
  function lightning(run) {
    var bolt = '<path d="M168 4L132 58h26l-12 44 44-60h-28z" fill="' + G + '" stroke="' + N + '" stroke-width="3" stroke-linejoin="round"/>';
    return sv(bolt + '<text x="236" y="66" font-size="30" font-weight="800" fill="' + GR + '">' + num(run.ok) + '</text><text x="60" y="66" font-size="30" font-weight="800" fill="' + RED + '">' + num(run.bad) + '</text>', 106, 'lightning');
  }
  /* ---- 12. moving targets ---- */
  function targets(run, just) {
    var n = total(run), h = hist(run), out = '', k;
    var tg = function (cx, cy, r, d) { return '<g class="gx-slide" style="animation-delay:' + d + 's"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.64) + '" fill="' + RED + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.3) + '" fill="' + P + '"/></g>'; };
    out += tg(120, 34, 26, 0) + tg(210, 40, 20, -1.1) + tg(60, 36, 16, -2.2);
    var w = 280 / n;
    for (k = 0; k < n; k++) { var s = h[k]; out += '<circle cx="' + (20 + k * w + w / 2).toFixed(1) + '" cy="92" r="' + Math.min(7, w / 2.6).toFixed(1) + '" fill="' + (s === 1 ? GR : s === 0 ? RED : P) + '" stroke="' + N + '" stroke-width="1.8"/>'; }
    return sv(out, 104, 'targets');
  }
  /* ---- 13. bridge ---- */
  function bridge(run, just) {
    var n = total(run), h = hist(run), out = '<rect x="0" y="76" width="320" height="28" fill="#9fd0e6"/><path d="M0 84q20 -8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#fff" stroke-width="2"/><rect x="2" y="42" width="26" height="40" rx="4" fill="#8b7a59" stroke="#4d412b" stroke-width="2"/><rect x="292" y="42" width="26" height="40" rx="4" fill="#8b7a59" stroke="#4d412b" stroke-width="2"/>';
    var w = 258 / n, i;
    for (i = 0; i < n; i++) {
      var s = h[i], x = 32 + i * w, last = (i === h.length - 1 && just !== undefined);
      if (s === 1) out += '<rect' + (last ? ' class="gx-drop"' : '') + ' x="' + x.toFixed(1) + '" y="40" width="' + (w - 2).toFixed(1) + '" height="10" rx="2" fill="#b8814a" stroke="#5d3e12" stroke-width="1.8"/>';
      else if (s === 0) out += '<rect x="' + x.toFixed(1) + '" y="44" width="' + (w - 2).toFixed(1) + '" height="4" rx="2" fill="#c9c0aa" stroke-dasharray="3 3" stroke="#8b8672"/>';
      else out += '<rect x="' + x.toFixed(1) + '" y="40" width="' + (w - 2).toFixed(1) + '" height="10" rx="2" fill="none" stroke="' + G + '" stroke-width="1.6" stroke-dasharray="3 3"/>';
    }
    return sv(out, 104, 'bridge');
  }
  /* ---- 14. lock ---- */
  var LOCK_NEED = 7;
  function lock(run, just) {
    var open = run.ok >= LOCK_NEED, out = '', i;
    out += '<g transform="translate(40 14)"><path d="' + (open ? 'M14 36v-14a16 16 0 0 1 32 0' : 'M14 36v-14a16 16 0 0 1 32 0v14') + '" fill="none" stroke="' + N + '" stroke-width="7" stroke-linecap="round"' + (open ? ' class="gx-open"' : '') + '/><rect y="34" width="60" height="48" rx="10" fill="' + (open ? GR : G) + '" stroke="' + N + '" stroke-width="3.2"/><circle cx="30" cy="54" r="6" fill="' + N + '"/><path d="M30 58v10" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/></g>';
    for (i = 0; i < LOCK_NEED; i++) { out += '<circle cx="' + (140 + i * 24) + '" cy="58" r="9" fill="' + (i < run.ok ? GR : P) + '" stroke="' + N + '" stroke-width="2.2"/>'; }
    out += '<text x="140" y="38" font-size="13" font-weight="700" fill="' + N + '">' + (open ? t('open') : t('locked') + ': ' + num(Math.min(run.ok, LOCK_NEED)) + ' ' + t('of') + ' ' + num(LOCK_NEED)) + '</text>';
    return sv(out, 104, 'lock');
  }
  /* ---- 15. bowling ---- */
  function bowling(run, just) {
    var rows = [4, 3, 2, 1], idx = 0, out = '', r, c;
    for (r = 0; r < 4; r++) for (c = 0; c < rows[r]; c++) {
      var down = idx < run.ok, x = 160 + (c - (rows[r] - 1) / 2) * 26, y = 18 + r * 18;
      out += '<g' + (down && idx === run.ok - 1 && just === true ? ' class="gx-tip"' : '') + ' transform="translate(' + x + ' ' + y + ')"><rect x="-6" y="-9" width="12" height="20" rx="6" fill="' + (down ? SAND : P) + '" stroke="' + (down ? '#cfc6ad' : N) + '" stroke-width="2"' + (down ? ' transform="rotate(78) translate(0 4)" opacity=".55"' : '') + '/>' + (down ? '' : '<path d="M-5 -2h10" stroke="' + RED + '" stroke-width="2.4"/>') + '</g>';
      idx++;
    }
    var bx = just === false ? 70 : 160;
    out += '<circle cx="' + bx + '" cy="92" r="9" fill="' + N + '"/><circle cx="' + (bx - 3) + '" cy="89" r="1.6" fill="' + P + '"/><circle cx="' + (bx + 1) + '" cy="88" r="1.6" fill="' + P + '"/>';
    out += '</g><g text-anchor="middle" font-size="13" font-weight="700" fill="' + N + '"><text x="276" y="48">' + num(run.ok) + ' ' + t('of') + ' ' + num(10) + '</text><text x="276" y="66">' + t('pins') + '</text></g>';
    return sv('<g transform="translate(-40 0)"><rect x="60" y="6" width="200" height="92" rx="8" fill="#ecd9b0"/><rect x="48" y="6" width="12" height="92" fill="#8b7a59"/><rect x="260" y="6" width="12" height="92" fill="#8b7a59"/>' + out, 104, 'bowling');
  }
  /* ---- 16. basket ---- */
  function basket(run, just) {
    var out = '<rect x="226" y="10" width="8" height="70" rx="3" fill="#8b7a59"/><rect x="200" y="14" width="48" height="36" rx="5" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><ellipse cx="200" cy="58" rx="22" ry="6" fill="none" stroke="' + RED + '" stroke-width="5"/><path d="M180 60q10 22 20 22t20-22" fill="none" stroke="' + N + '" stroke-width="2"/>';
    var bx = 40, by = 78;
    if (just === true) out += '<circle class="gx-shoot" cx="200" cy="70" r="11" fill="' + ORG + '" stroke="#8a4a10" stroke-width="2.2"/>';
    else if (just === false) out += '<circle class="gx-bounce" cx="160" cy="36" r="11" fill="' + ORG + '" stroke="#8a4a10" stroke-width="2.2"/>';
    else out += '<circle cx="' + bx + '" cy="' + by + '" r="11" fill="' + ORG + '" stroke="#8a4a10" stroke-width="2.2"/>';
    out += '<text x="14" y="26" font-size="14" font-weight="800" fill="' + N + '">' + t('basket') + ' ' + num(run.ok) + '</text>';
    return sv(out, 104, 'basket');
  }
  /* ---- 17. penalty kicks (goal posts, no goalkeeper) ---- */
  function penalty(run, just) {
    var zones = [[100, 40], [160, 30], [220, 40]], z = zones[(run.ok + run.bad) % 3];
    var out = '<rect x="0" y="82" width="320" height="22" fill="#cde6c8"/><path d="M70 82V20h180v62" fill="none" stroke="' + N + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>';
    zones.forEach(function (q) { out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12" fill="none" stroke="' + G + '" stroke-width="2.4" stroke-dasharray="4 4"/>'; });
    if (just === true) out += '<circle class="gx-goal" cx="' + z[0] + '" cy="' + z[1] + '" r="9" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/><text x="132" y="70" font-size="18" font-weight="800" fill="' + GR + '">' + t('goal') + '</text>';
    else if (just === false) out += '<circle class="gx-miss" cx="280" cy="30" r="9" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/><text x="120" y="70" font-size="14" font-weight="700" fill="' + RED + '">' + t('miss') + '</text>';
    else out += '<circle cx="160" cy="92" r="9" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/>';
    out += '<text x="12" y="16" font-size="13" font-weight="800" fill="' + N + '">' + t('goals') + ' ' + num(run.ok) + '</text>';
    return sv(out, 106, 'penalty');
  }

  var MAP = { cards: cards, wheel: wheel, chest: chests, balloons: balloons, timerace: clock, stairs: stairs, cars: cars, rocket: rocket, treasure: treasure, lightning: lightning, targets: targets, bridge: bridge, lock: lock, bowling: bowling, basket: basket, penalty: penalty };

  /* small hub icons (48x48) */
  function ic(inner) { return '<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  var ICONS = {
    cards: ic('<rect x="6" y="10" width="14" height="26" rx="4" fill="' + GR + '"/><rect x="17" y="8" width="14" height="26" rx="4" fill="' + P + '" stroke="' + N + '" stroke-width="2.6"/><rect x="28" y="12" width="14" height="26" rx="4" fill="' + N + '"/>'),
    wheel: ic('<circle cx="24" cy="25" r="17" fill="' + G + '" stroke="' + N + '" stroke-width="3"/><circle cx="24" cy="25" r="10" fill="' + GR + '" stroke="' + N + '" stroke-width="2.4"/><circle cx="24" cy="25" r="3.5" fill="' + P + '"/><path d="M24 2l-5 8h10z" fill="' + RED + '"/>'),
    chest: ic('<rect x="6" y="22" width="36" height="20" rx="4" fill="#a8742f" stroke="#5d3e12" stroke-width="2.4"/><path d="M6 22q18 -20 36 0z" fill="#c58b3b" stroke="#5d3e12" stroke-width="2.4"/><rect x="20" y="26" width="8" height="9" rx="2" fill="' + G + '"/>'),
    balloons: ic('<ellipse cx="17" cy="17" rx="9" ry="11" fill="' + RED + '"/><ellipse cx="32" cy="20" rx="9" ry="11" fill="' + GR + '"/><path d="M17 28q3 8-2 16M32 31q-3 7 2 13" fill="none" stroke="' + N + '" stroke-width="2"/>'),
    timerace: ic('<rect x="19" y="3" width="10" height="5" rx="2" fill="' + N + '"/><circle cx="24" cy="27" r="16" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><path d="M24 27V16" stroke="' + GR + '" stroke-width="4" stroke-linecap="round"/>'),
    stairs: ic('<path d="M5 42V34h9v-8h9v-8h9v-8h11v32z" fill="' + GR + '" stroke="' + N + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="37" cy="7" r="4" fill="' + G + '"/>'),
    cars: ic('<path d="M4 32v-7q0-3 3-4l7-2 6-8h12l6 8 6 1q3 1 3 4v8z" fill="' + GR + '" stroke="' + N + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="14" cy="34" r="5" fill="' + N + '"/><circle cx="35" cy="34" r="5" fill="' + N + '"/>'),
    rocket: ic('<path d="M24 4q11 9 9 30H15Q13 13 24 4z" fill="' + P + '" stroke="' + N + '" stroke-width="2.8" stroke-linejoin="round"/><circle cx="24" cy="18" r="4.5" fill="' + SKY + '" stroke="' + N + '" stroke-width="2"/><path d="M15 26l-7 10 7-2zM33 26l7 10-7-2z" fill="' + RED + '"/><path d="M20 36q4 10 8 0z" fill="' + ORG + '"/>'),
    treasure: ic('<circle cx="16" cy="30" r="9" fill="' + G + '" stroke="#8a6a2a" stroke-width="2.4"/><circle cx="31" cy="30" r="9" fill="' + G + '" stroke="#8a6a2a" stroke-width="2.4"/><circle cx="24" cy="18" r="9" fill="' + G + '" stroke="#8a6a2a" stroke-width="2.4"/>'),
    lightning: ic('<path d="M28 3L11 27h11l-5 18 20-26H26z" fill="' + G + '" stroke="' + N + '" stroke-width="3" stroke-linejoin="round"/>'),
    targets: ic('<circle cx="24" cy="24" r="19" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><circle cx="24" cy="24" r="12" fill="' + RED + '"/><circle cx="24" cy="24" r="5" fill="' + P + '"/>'),
    bridge: ic('<rect x="2" y="26" width="8" height="16" rx="2" fill="#8b7a59"/><rect x="38" y="26" width="8" height="16" rx="2" fill="#8b7a59"/><rect x="11" y="24" width="6" height="5" fill="#b8814a"/><rect x="19" y="24" width="6" height="5" fill="#b8814a"/><rect x="27" y="24" width="6" height="5" fill="#b8814a"/><path d="M0 40q6-4 12 0t12 0 12 0 12 0" fill="none" stroke="#3a86c8" stroke-width="3"/>'),
    lock: ic('<path d="M13 22v-6a11 11 0 0 1 22 0v6" fill="none" stroke="' + N + '" stroke-width="5" stroke-linecap="round"/><rect x="8" y="22" width="32" height="22" rx="6" fill="' + G + '" stroke="' + N + '" stroke-width="2.8"/><circle cx="24" cy="32" r="4" fill="' + N + '"/>'),
    bowling: ic('<rect x="26" y="4" width="8" height="16" rx="4" fill="' + P + '" stroke="' + N + '" stroke-width="2.2"/><rect x="14" y="4" width="8" height="16" rx="4" fill="' + P + '" stroke="' + N + '" stroke-width="2.2"/><circle cx="20" cy="36" r="9" fill="' + N + '"/>'),
    basket: ic('<rect x="26" y="4" width="16" height="14" rx="3" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/><ellipse cx="26" cy="22" rx="10" ry="3" fill="none" stroke="' + RED + '" stroke-width="3.4"/><circle cx="12" cy="36" r="8" fill="' + ORG + '" stroke="#8a4a10" stroke-width="2.2"/>'),
    penalty: ic('<path d="M6 40V12h36v28" fill="none" stroke="' + N + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="34" r="6" fill="' + P + '" stroke="' + N + '" stroke-width="2.4"/>'),
    rules: ic('<rect x="5" y="9" width="17" height="30" rx="5" fill="' + N + '"/><rect x="26" y="9" width="17" height="30" rx="5" fill="' + P + '" stroke="' + G + '" stroke-width="3"/><path d="M30 24h9" stroke="' + GR + '" stroke-width="3.4" stroke-linecap="round"/>')
  };

  global.NBScenes = {
    render: function (run, just) { var f = MAP[run && run.scene]; return f ? f(run, just) : ''; },
    icon: function (id) { return ICONS[id] || ICONS.cards; },
    wheelBonus: WHEEL_BONUS,
    lockNeed: LOCK_NEED
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
