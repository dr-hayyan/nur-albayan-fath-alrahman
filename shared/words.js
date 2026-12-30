/* Word tools shared by the games, the tests and the worksheets of both books:
   splitting words into letters with their marks, finding madd letters, word pools and question makers. */
(function (g) {
  'use strict';
  function en() { return !!(g.i18n && g.i18n.getLocale && g.i18n.getLocale() === 'en'); }
  function T(ar, e) { return en() ? e : ar; }
  function num(n) { return g.NBBooks ? g.NBBooks.num(n) : String(n); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- randomness (a seed gives every student the same daily challenge) ---------- */
  var RND = Math.random;
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var r = Math.imul(seed ^ seed >>> 15, 1 | seed); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(str, fn) { var keep = RND; RND = mulberry(hash(str)); try { return fn(); } finally { RND = keep; } }
  function ri(a, b) { return a + Math.floor(RND() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(RND() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(RND() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  /* ---------- letters and marks ---------- */
  var MARK = /[\u064B-\u0655\u0670\u06D6-\u06ED]/;
  function clusters(w) {
    var out = [];
    Array.from(w).forEach(function (ch) {
      if (MARK.test(ch) && out.length) { out[out.length - 1].m += ch; out[out.length - 1].c += ch; }
      else out.push({ b: ch, m: '', c: ch });
    });
    return out;
  }
  function kindOf(m) {
    var core = m.replace(/\u0651/g, '');
    if (!core) return 'none';
    if (core.length !== 1) return null;
    return { '\u064E': 'fatha', '\u064F': 'damma', '\u0650': 'kasra', '\u0652': 'sukun', '\u06E1': 'sukun', '\u064B': 'tanween', '\u064C': 'tanween', '\u064D': 'tanween' }[core] || null;
  }
  function maddIdx(w) {
    var cs = clusters(w), out = [];
    cs.forEach(function (c, i) {
      if (c.m.indexOf('\u0670') >= 0 && c.m.indexOf('\u064B') < 0) { out.push(i); return; }
      if (i === 0 || c.m !== '') return;
      var pm = cs[i - 1].m.replace(/\u0651/g, '');
      if (c.b === '\u0627' && pm.indexOf('\u064E') >= 0) out.push(i);
      else if (c.b === '\u0648' && pm.indexOf('\u064F') >= 0 && !/[\u064E\u0650]/.test(pm)) out.push(i);
      else if (c.b === '\u064A' && pm.indexOf('\u0650') >= 0) out.push(i);
      else if (c.b === '\u0649' && (pm.indexOf('\u0650') >= 0 || pm.indexOf('\u064E') >= 0) && !/\u064B/.test(pm)) out.push(i);
    });
    return out;
  }
  function plain(w) { return w.replace(/[\u064B-\u0655\u0670\u06D6-\u06ED\u0640]/g, '').replace(/\u0671/g, '\u0627'); }
  /* one letter per box: hamza forms count as their carrier letter so on-screen keyboards stay simple */
  function bare(w) { return plain(w).replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A'); }
  var ALPHA = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  var LOOK = ['بتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق', 'كل', 'من', 'هة', 'وز'];
  var NAME = { 'ا': 'ألف', 'ب': 'باء', 'ت': 'تاء', 'ث': 'ثاء', 'ج': 'جيم', 'ح': 'حاء', 'خ': 'خاء', 'د': 'دال', 'ذ': 'ذال', 'ر': 'راء', 'ز': 'زاي', 'س': 'سين', 'ش': 'شين', 'ص': 'صاد', 'ض': 'ضاد', 'ط': 'طاء', 'ظ': 'ظاء', 'ع': 'عين', 'غ': 'غين', 'ف': 'فاء', 'ق': 'قاف', 'ك': 'كاف', 'ل': 'لام', 'م': 'ميم', 'ن': 'نون', 'ه': 'هاء', 'و': 'واو', 'ي': 'ياء' };
  var DUAL = 'بتثجحخسشصضطظعغفقكلمنهيئ';
  /* the shape a letter takes at the start, middle or end of a word */
  function shape(l, pos) { var Z = '\u200D', d = DUAL.indexOf(l) >= 0; return pos === 0 ? l + (d ? Z : '') : pos === 1 ? Z + l + (d ? Z : '') : Z + l; }

  var RULES = [
    { id: 'shadda', ar: 'شدّة', en: 'Shaddah', test: function (w) { return /\u0651/.test(w); } },
    { id: 'tanween', ar: 'تنوين', en: 'Tanween', test: function (w) { return /[\u064B-\u064D]/.test(w); } },
    { id: 'sukun', ar: 'سكون', en: 'Sukoon', test: function (w) { return /[\u0652\u06E1]/.test(w); } },
    { id: 'madd', ar: 'مدّ', en: 'Madd', test: function (w) { return maddIdx(w).length > 0 || /[\u0622\u0653]/.test(w); } },
    { id: 'damma', ar: 'ضمّة', en: 'Damma', test: function (w) { return /\u064F/.test(w); } },
    { id: 'kasra', ar: 'كسرة', en: 'Kasra', test: function (w) { return /\u0650/.test(w); } }
  ];

  /* ---------- word pools ---------- */
  function okWord(w) { return /^[\u0621-\u063A\u0641-\u064A\u0671\u064B-\u0655\u0670\u06E1\u06E2]+$/.test(w); }
  var cache = {};
  function pageWords(book, p) {
    var key = book + p; if (cache[key]) return cache[key];
    var raw = [];
    if (book === 'fath') {
      var pg = g.FATH && g.FATH.pages[p], cards = [];
      if (pg) { cards = (pg.cards || []).slice(); (pg.secs || []).forEach(function (s) { cards = cards.concat(s.cards || []); }); }
      cards.forEach(function (c) { if (c && c.t) String(c.t).replace(/[\u06D6-\u06E0\u06E3-\u06ED\u06DF]/g, '').split(/[\s\u060C.]+/).forEach(function (w) { raw.push(w); }); });
    } else raw = (g.NBWords && g.NBWords[p]) || [];
    var seen = {}, out = [];
    raw.forEach(function (w) { if (w && okWord(w) && !seen[w] && clusters(w).length >= 2) { seen[w] = 1; out.push({ w: w, p: p, rec: (book === 'fath' ? 'f' : '') + p }); } });
    return (cache[key] = out);
  }
  function range(book, a, b) { var o = []; for (var n = a; n <= b; n++) o = o.concat(pageWords(book, n)); return o; }
  /* scope {book, page, unit}: the page words first, then the unit, then the whole book when more are needed */
  function levels(sc) {
    var B = g.NBBooks.get(sc.book), out = [], u = sc.page ? B.unitOf(sc.page) : (sc.unit ? B.unit(sc.unit) : null);
    if (sc.page) out.push(pageWords(B.id, sc.page));
    if (u) out.push(range(B.id, u.from, u.to));
    out.push(range(B.id, B.first, B.last));
    return out;
  }
  function uniq(list) { var s = {}, o = []; list.forEach(function (x) { if (!s[x.w]) { s[x.w] = 1; o.push(x); } }); return o; }
  /* n words that pass the filter, taken from the chosen page or unit first */
  function words(sc, n, filter) {
    var out = [], used = {}, seen = {};
    levels(sc).forEach(function (l) {
      if (out.length >= n) return;
      shuffle(l).forEach(function (x) { var k = plain(x.w); if (out.length < n && !seen[k] && (!filter || filter(x.w, x))) { seen[k] = 1; used[x.w] = 1; out.push(x); } });
    });
    return out;
  }
  function pool(sc, min) { var ls = levels(sc), o = []; for (var i = 0; i < ls.length; i++) { o = uniq(o.concat(ls[i])); if (o.length >= (min || 12)) break; } return o; }
  var all = null;
  function exists(w) {
    if (!all) { all = {}; ['nur', 'fath'].forEach(function (b) { var B = g.NBBooks.get(b); range(b, B.first, B.last).forEach(function (x) { all[x.w] = 1; }); }); }
    return !!all[w];
  }

  /* would this spelling be read as another real word, alone or with a joined letter before or after it? */
  var known = null;
  function real(w) {
    if (!known) { known = {}; for (var i = 0, t = g.NBKnown || ''; i < t.length; i += 3) known[t.substr(i, 3)] = 1; }
    var b = bare(w); return !!(known[b] || b.length === 4 && (/^[\u0648\u0641\u0628\u0644\u0643\u0633\u064A\u062A\u0646\u0627]/.test(b) && known[b.slice(1)] || /[\u0647\u0627\u062A\u0646\u0643\u064A\u0648]$/.test(b) && known[b.slice(0, 3)]));
  }

  /* ---------- showing words ---------- */
  function html(w, hl, blank) {
    var h = clusters(w).map(function (c, i) {
      if (blank === i) return '<span class="ar-blank" role="img" aria-label="' + T('حرف ناقص', 'missing letter') + '"></span>';
      return hl && hl.indexOf(i) >= 0 ? '<span class="ar-hl">' + esc(c.c) + '</span>' : esc(c.c);
    });
    if (blank === undefined && !hl) return '<span class="ar-word" dir="rtl" lang="ar">' + esc(w) + '</span>';
    var s = '<span class="ar-word" dir="rtl" lang="ar">' + h.join('') + '</span>';
    return g.WordRenderer && g.WordRenderer.join ? g.WordRenderer.join(s) : s;
  }
  function letter(c, cls) { return '<span class="ar-word ar-choice' + (cls ? ' ' + cls : '') + '" dir="rtl" lang="ar">' + esc(c) + '</span>'; }

  /* ---------- question makers ---------- */
  var KIND = { fatha: ['فتحة', 'Fatha'], damma: ['ضمة', 'Damma'], kasra: ['كسرة', 'Kasra'], sukun: ['سكون', 'Sukoon'], tanween: ['تنوين', 'Tanween'] };
  function kindName(k) { return KIND[k][en() ? 1 : 0]; }
  function qHaraka(pl, lv, forced) {
    var kinds = ['fatha', 'damma', 'kasra', 'sukun', 'tanween'].slice(0, 3 + lv);
    for (var n = 0; n < 40; n++) {
      var it = forced || pick(pl), cs = clusters(it.w), idx = [];
      if (cs.length >= 2 && cs.length <= (lv ? 9 : 6)) cs.forEach(function (c, i) {
        var k = kindOf(c.m); if (!k || k === 'none' || kinds.indexOf(k) < 0 || (lv < 2 && c.m.indexOf('\u0651') >= 0)) return; idx.push({ i: i, k: k });
      });
      if (!idx.length) { if (forced) return null; continue; }
      var tg = pick(idx);
      return { skill: 'haraka', word: it.w, rec: it.rec, prompt: T('ما حركة الحرف الملوّن؟', 'What is the vowel mark on the coloured letter?'), wordHtml: html(it.w, [tg.i]), row: 1,
        choices: kinds.map(function (k) { return { html: kindName(k), ok: k === tg.k, text: 1 }; }), explain: T('الحركة', 'The mark is') + ' ' + kindName(tg.k) };
    }
    return null;
  }
  function qMissing(pl, lv, forced) {
    for (var n = 0; n < 60; n++) {
      var it = forced || pick(pl), cs = clusters(it.w), cand = [];
      if (cs.length >= 3 && cs.length <= (lv ? 9 : 6)) cs.forEach(function (c, i) { if (/[\u0621-\u064A]/.test(c.b) && !/[\u0670\u0653]/.test(c.m)) cand.push(i); });
      if (!cand.length) { if (forced) return null; continue; }
      var i = pick(cand), c = cs[i], opts = [c.c], seen = {}, grp = LOOK.filter(function (x) { return x.indexOf(c.b) >= 0; })[0];
      seen[c.b] = 1; if (/[اأإآى]/.test(c.b)) seen['ا'] = 1;
      var L1 = (lv === 2 && grp ? grp.split('').concat(shuffle(ALPHA)) : shuffle(ALPHA));
      [0, 1].forEach(function (loose) { L1.forEach(function (L) {
        if (opts.length >= (lv ? 4 : 3) || seen[L] || L === 'ا' && c.m) return;
        var w = cs.map(function (x, k) { return k === i ? L + c.m : x.c; }).join(''); if (exists(w) || !loose && real(w)) return;
        seen[L] = 1; opts.push(L + c.m);
      }); });
      return { skill: 'missing', word: it.w, rec: it.rec, prompt: T('اختر الحرف الناقص في الكلمة', 'Choose the missing letter'), wordHtml: html(it.w, null, i), revealHtml: html(it.w, [i]), row: 1,
        choices: shuffle(opts).map(function (o) { return { html: letter(o), ok: o === c.c }; }), explain: '' };
    }
    return null;
  }
  function qMadd(pl, lv, forced) {
    var want = RND() < .6;
    for (var n = 0; n < 80; n++) {
      var it = forced || pick(pl), cs = clusters(it.w), bad = cs.length < 2 || cs.length > 9 || /[\u0622\u0653-\u0655]/.test(it.w), m = maddIdx(it.w);
      if (!bad && lv && m.length > (lv === 1 ? 2 : 3)) bad = true;
      if (bad || (!forced && (m.length > 0) !== want)) { if (forced) return null; continue; }
      var q = lv === 0 ? { prompt: T('هل في الكلمة حرف مدّ؟', 'Does the word have a madd letter?'), choices: [{ html: T('نعم', 'Yes'), ok: m.length > 0, text: 1 }, { html: T('لا', 'No'), ok: !m.length, text: 1 }] }
        : { prompt: T('كم حرف مدّ في الكلمة؟', 'How many madd letters are in the word?'), choices: [0, 1, 2, 3].slice(0, lv + 2).map(function (x) { return { html: '<span class="qz-n">' + num(x) + '</span>', ok: x === m.length, text: 1 }; }) };
      return { skill: 'madd', word: it.w, rec: it.rec, prompt: q.prompt, wordHtml: html(it.w), row: 1, choices: q.choices, explain: m.length ? T('حروف المدّ ملوّنة', 'The madd letters are coloured') : T('لا يوجد حرف مدّ في هذه الكلمة', 'This word has no madd letter'),
        revealHtml: html(it.w, m), maddLetters: m.map(function (k) { return cs[k].b; }) };
    }
    return null;
  }
  function voice() { try { var vs = g.speechSynthesis ? g.speechSynthesis.getVoices() : []; return vs.filter(function (v) { return /^ar/i.test(v.lang); })[0] || null; } catch (e) { return null; } }
  function speak(w) { try { var u = new SpeechSynthesisUtterance(w), v = voice(); u.lang = v ? v.lang : 'ar-SA'; if (v) u.voice = v; u.rate = .8; g.speechSynthesis.cancel(); g.speechSynthesis.speak(u); } catch (e) {} }
  function similar(it, pl, n) {
    var L = clusters(it.w).length, seen = {}, out = []; seen[plain(it.w)] = 1;
    shuffle(pl).sort(function (a, b) { return Math.abs(clusters(a.w).length - L) - Math.abs(clusters(b.w).length - L); }).forEach(function (x) { var k = plain(x.w); if (out.length < n && !seen[k]) { seen[k] = 1; out.push(x.w); } });
    return out;
  }
  function qListen(pl, lv, forced) {
    var it = forced || pick(pl), o = similar(it, pl, lv ? 3 : 2); if (o.length < 2) return null;
    return { skill: 'listen', word: it.w, rec: it.rec, prompt: T('استمع إلى الكلمة ثم اختر كتابتها', 'Listen to the word, then choose how it is written'), speak: it.w, wordHtml: '', row: 0,
      choices: shuffle([it.w].concat(o)).map(function (w) { return { html: letter(w), ok: w === it.w }; }), explain: '' };
  }
  function qLetters(pl, lv, forced) {
    /* put together: which word do these separate letters make? */
    var it = forced || pick(pl), cs = clusters(it.w), o = similar(it, pl, lv ? 3 : 2); if (o.length < 2 || cs.length < 3 || cs.length > 8) return null;
    return { skill: 'build', word: it.w, rec: it.rec, prompt: T('أي كلمة تتكوّن من هذه الحروف؟', 'Which word do these letters make?'), row: 0,
      wordHtml: '<span class="ar-word ar-split" dir="rtl" lang="ar">' + cs.map(function (c) { return '<span>' + esc(c.c) + '</span>'; }).join('') + '</span>',
      choices: shuffle([it.w].concat(o)).map(function (w) { return { html: letter(w), ok: w === it.w }; }), explain: '' };
  }
  var MAKE = { haraka: qHaraka, missing: qMissing, madd: qMadd, listen: qListen, letters: qLetters };
  function makeQ(skill, pl, lv, forced) { var q = null; for (var i = 0; i < 8 && !q; i++) q = MAKE[skill](pl, lv, forced); return q; }
  function mixQ(pl, lv, skills) { var q = null; for (var i = 0; i < 12 && !q; i++) q = makeQ(pick(skills), pl, lv); return q; }
  /* a list of different questions for a scope */
  function quiz(sc, n, lv, skills) {
    var pl = pool(sc, 20), out = [], seen = {}, guard = 0, big = pl.filter(function (x) { return clusters(x.w).length >= 3; }); if (big.length >= 16) pl = big;
    while (out.length < n && guard++ < n * 14) { var q = makeQ(skills[out.length % skills.length], pl, lv) || mixQ(pl, lv, skills); if (q && !seen[q.word + q.skill]) { seen[q.word + q.skill] = 1; out.push(q); } }
    return shuffle(out);
  }

  g.NBW = { en: en, T: T, num: num, esc: esc, rnd: function () { return RND(); }, seeded: seeded, ri: ri, pick: pick, shuffle: shuffle, clusters: clusters, kindOf: kindOf, kindName: kindName, maddIdx: maddIdx, plain: plain, bare: bare,
    ALPHA: ALPHA, LOOK: LOOK, NAME: NAME, shape: shape, RULES: RULES, pageWords: pageWords, words: words, pool: pool, exists: exists, html: html, letter: letter, similar: similar, makeQ: makeQ, mixQ: mixQ, quiz: quiz, voice: voice, speak: speak };
})(window);
