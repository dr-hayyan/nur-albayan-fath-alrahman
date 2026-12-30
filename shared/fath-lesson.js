/* Builds a Fath Al-Rahman lesson from fath-data.js, in the same form as the Nur Al-Bayan lesson pages.
   core.js then opens it with the same screens, games and records as every other lesson. */
(function (g) {
  'use strict';
  var F = g.FATH, n = parseInt(new URLSearchParams(location.search).get('p'), 10);
  if (!(n >= 5 && n <= 82)) { try { n = +(localStorage.getItem('nb_fath_last') || 0); } catch (e) { n = 0; } }
  if (!(n >= 5 && n <= 82)) n = 5;
  var P = F.pages[n] || { cards: [] };
  /* first page of each unit, as in books.js */
  var unit = [[75, 'read'], [59, 'shad'], [52, 'sukn'], [40, 'tanw'], [23, 'madd'], [19, 'damm'], [15, 'kasr'], [5, 'fath']].filter(function (u) { return n >= u[0]; })[0][1];

  /* letters with their marks */
  function clusters(w) { return w.match(/[^\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200d][\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200d]*/g) || [w]; }
  function base(c) { return c.charAt(0); }
  function has(c, re) { return re.test(c); }
  /* Which letters carry the rule of the chapter: these are drawn in red, as in the printed book */
  function marks(cl) {
    return cl.map(function (c, i) {
      var prev = i ? cl[i - 1] : '';
      switch (unit) {
        case 'kasr': return has(c, /\u0650/);
        case 'damm': return has(c, /\u064F/);
        case 'tanw': return has(c, /[\u064B-\u064D\u08F0-\u08F2]/) || (/[اى]/.test(base(c)) && has(prev, /[\u064B\u08F0]/));
        case 'sukn': return has(c, /[\u0652\u06E1]/);
        case 'shad': return has(c, /\u0651/);
        case 'madd':
          if (has(c, /[\u0670\u0653\u06E5\u06E6]/) || base(c) === 'آ') return true;
          if (/[اى]/.test(base(c))) return has(prev, /\u064E/);
          if (base(c) === 'و') return !has(c, /[\u064B-\u0650\u0651]/) && has(prev, /\u064F/);
          if (/[يى]/.test(base(c))) return !has(c, /[\u064B-\u0651]/) && has(prev, /\u0650/);
          return false;
        default: return false;
      }
    });
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function paint(t) {
    if (/ - |\u200d| {2}/.test(t)) return "<span class='c-black'>" + esc(t) + '</span>';
    return t.split(' ').map(function (w) {
      var cl = clusters(w), m = marks(cl), out = '', run = '', cls = '';
      /* the first chapter has one vowel only, so its letters alternate in colour to show each one */
      var many = unit === 'fath' && cl.length > 1;
      cl.forEach(function (c, i) {
        var k = many ? ['c-red', 'c-blue', 'c-black'][i % 3] : (m[i] ? 'c-red' : 'c-black');
        if (k !== cls && run) { out += "<span class='" + cls + "'>" + esc(run) + '</span>'; run = ''; }
        cls = k; run += c;
      });
      return out + "<span class='" + cls + "'>" + esc(run) + '</span>';
    }).join(' ');
  }

  var THEMES = ['pink', 'green', 'yellow', 'blue'], list = [];
  function add(c, h) {
    var i = list.length;
    var o = {
      w: paint(c.t), plain: c.t, theme: THEMES[Math.floor(i / 4) % 4],
      t: i % 11 === 10 ? 'danger' : (i % 9 === 7 ? 'speed' : (i % 7 === 5 ? 'golden' : 'normal'))
    };
    if (h) o.h = h;
    if (c.s && c.s !== c.t.charAt(0)) o.s = c.s;
    if (c.steps) o.steps = c.steps;
    if (c.r) o.r = c.r;
    list.push(o);
  }
  (P.cards || []).forEach(function (c) { add(c); });
  (P.secs || []).forEach(function (s) { s.cards.forEach(function (c) { add(c, s.h); }); });

  g.PAGE_CONFIG = {
    book: 'fath', lessonId: 'f' + n, pageNumber: n,
    fontType: 'dictation', game3: n % 2 ? 'riddles' : 'memory', note: P.note || null,
    rules: P.note ? [{ page: n, desc: P.note }] : []
  };
  g.dataset = list;
})(window);
