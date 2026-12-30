/* Nur Al-Bayan game center: question generators built from the lesson word bank, plus the game screens.
   Skills: haraka, missing, madd, build, memory, listen. Results are saved through StudentGames. */
(function (global) {
  'use strict';

  /* ---------- language ---------- */
  var S = {
    ar: {
      title: 'ألعاب نور البيان', sub: 'تدرّب على الحروف والحركات والمدود بألعاب قصيرة مبنية على دروس الكتاب.',
      home: 'الرئيسية', level: 'المستوى', content: 'المحتوى', all: 'كل الدروس', easy: 'سهل', medium: 'متوسط', hard: 'صعب',
      play: 'العب', best: 'أفضل نتيجة', plays: 'مرات اللعب', none: 'لم تُلعب بعد',
      daily: 'التحدي اليومي', dailyDesc: 'عشرة أسئلة جديدة كل يوم. نتيجة واحدة محفوظة لكل يوم.', dailyDone: 'أنجزت تحدي اليوم', streak: 'أيام متتالية',
      review: 'مراجعة الأخطاء', reviewDesc: 'أسئلة من كلمات أخطأت فيها، تعود إليك بعد مدة حتى تتقنها.', reviewDue: 'مستحقة الآن', reviewEmpty: 'لا توجد كلمات للمراجعة الآن. العب لتتدرب، وستظهر هنا الكلمات التي تحتاج مراجعة.',
      noStudent: 'اختر طالبًا ليتم حفظ النتائج والمراجعة. يمكنك اللعب دون حفظ.', pick: 'اختيار طالب', saving: 'تُحفظ النتائج باسم',
      back: 'رجوع', next: 'التالي', finish: 'إنهاء', again: 'العب مرة أخرى', toGames: 'كل الألعاب', pageLbl: 'صفحة', backLesson: 'رجوع إلى الدرس', fromPage: 'كل لعبة هنا تسأل من كلمات هذه الصفحة فقط', q: 'سؤال', score: 'النقاط', streakLbl: 'متتالية',
      correct: 'إجابة صحيحة', wrong: 'إجابة غير صحيحة', accuracy: 'الدقة', result: 'النتيجة', newBest: 'رقم قياسي جديد', notSaved: 'لم تُحفظ النتيجة لأنه لا يوجد طالب نشط.', saved: 'حُفظت النتيجة.',
      right: 'أحسنت', theAnswer: 'الجواب الصحيح', hint: 'تلميح', clear: 'مسح', check: 'تحقق', time: 'الوقت', moves: 'محاولات', pairs: 'الأزواج',
      unavailable: 'غير متاح على هذا الجهاز', speak: 'استمع', listenQ: 'استمع إلى الكلمة ثم اختر كتابتها',
      qHaraka: 'ما حركة الحرف الملوّن؟', qMissing: 'اختر الحرف الناقص في الكلمة', qMaddYN: 'هل في الكلمة حرف مدّ؟', qMaddN: 'كم حرف مدّ في الكلمة؟',
      qBuild: 'رتّب الحروف لتكوين الكلمة', yes: 'نعم', no: 'لا',
      fatha: 'فتحة', damma: 'ضمة', kasra: 'كسرة', sukun: 'سكون', tanween: 'تنوين',
      exMadd: 'حروف المدّ الملوّنة هنا', exNoMadd: 'لا يوجد حرف مدّ في هذه الكلمة', exHaraka: 'الحركة هي',
      ruleHelp: 'اربط اسم الحكم بالكلمة التي تحمله.', memHelp: 'اربط الكلمة المشكولة بنفس الكلمة بلا تشكيل.', raceEnd: 'انتهى الوقت', dailyAlready: 'أنجزت تحدي اليوم بنتيجة', practice: 'تدرّب مرة أخرى بلا حفظ',
      nextDue: 'سأعيد عليك هذه الكلمات لاحقًا', mastered: 'أتقنتها', stars: 'نجوم', words: 'كلمة', roundDone: 'انتهت الجولة', startReview: 'ابدأ المراجعة', skill: 'المهارة', learned: 'كلمات تحتاج مراجعة', record: 'سجل الطالب', teacher: 'إدارة المعلم', of: 'من', grpWords: 'ألعاب الحروف والكلمات', lockOpen: 'انفتح القفل: ٣٠ نقطة إضافية', grpComp: 'ألعاب المسابقة والمنافسة'
    },
    en: {
      title: 'Nur Al-Bayan Games', sub: 'Practise letters, vowels and madd with short games built from the book lessons.',
      home: 'Home', level: 'Level', content: 'Content', all: 'All lessons', easy: 'Easy', medium: 'Medium', hard: 'Hard',
      play: 'Play', best: 'Best score', plays: 'Plays', none: 'Not played yet',
      daily: 'Daily Challenge', dailyDesc: 'Ten new questions every day. One saved score per day.', dailyDone: "Today's challenge is done", streak: 'days in a row',
      review: 'Mistake Review', reviewDesc: 'Questions from words you got wrong. They come back after a while until you know them.', reviewDue: 'due now', reviewEmpty: 'Nothing to review right now. Play a game, and words that need review will appear here.',
      noStudent: 'Choose a student to save results and review. You can still play without saving.', pick: 'Choose a student', saving: 'Saving results for',
      back: 'Back', next: 'Next', finish: 'Finish', again: 'Play again', toGames: 'All games', pageLbl: 'Page', backLesson: 'Back to the lesson', fromPage: 'Every game here asks only from this page', q: 'Question', score: 'Score', streakLbl: 'Streak',
      correct: 'Correct', wrong: 'Wrong', accuracy: 'Accuracy', result: 'Result', newBest: 'New best score', notSaved: 'The result was not saved because no student is active.', saved: 'Result saved.',
      right: 'Well done', theAnswer: 'Correct answer', hint: 'Hint', clear: 'Clear', check: 'Check', time: 'Time', moves: 'Tries', pairs: 'Pairs',
      unavailable: 'Not available on this device', speak: 'Listen', listenQ: 'Listen to the word, then choose how it is written',
      qHaraka: 'What is the vowel mark on the coloured letter?', qMissing: 'Choose the missing letter', qMaddYN: 'Does the word have a madd letter?', qMaddN: 'How many madd letters are in the word?',
      qBuild: 'Put the letters in order to make the word', yes: 'Yes', no: 'No',
      fatha: 'Fatha', damma: 'Damma', kasra: 'Kasra', sukun: 'Sukoon', tanween: 'Tanween',
      exMadd: 'The madd letters are coloured', exNoMadd: 'This word has no madd letter', exHaraka: 'The mark is',
      ruleHelp: 'Match each rule name with the word that shows it.', memHelp: 'Match each vowelled word with the same word written without marks.', raceEnd: "Time's up", dailyAlready: "You finished today's challenge with", practice: 'Practise again without saving',
      nextDue: 'These words will come back later', mastered: 'Mastered', stars: 'stars', words: 'words', roundDone: 'Round complete', startReview: 'Start review', skill: 'Skill', learned: 'words to review', record: 'Student record', teacher: 'Teacher management', of: 'of', grpWords: 'Letter and word games', lockOpen: 'Lock opened: 30 bonus points', grpComp: 'Contest and competition games'
    }
  };
  function lang() { try { return (global.i18n && i18n.getLocale && i18n.getLocale() === 'en') ? 'en' : 'ar'; } catch (_) { return 'ar'; } }
  function t(k) { return (S[lang()] && S[lang()][k]) || S.ar[k] || k; }
  function num(n) { n = String(n); return lang() === 'ar' ? n.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Arabic text helpers ---------- */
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
    if (/[\u0653\u0654\u0655\u0670\u06D6-\u06DE\u06E3-\u06ED]/.test(core)) return null;
    if (core.length !== 1) return null;
    if (core === '\u064E') return 'fatha';
    if (core === '\u064F') return 'damma';
    if (core === '\u0650') return 'kasra';
    if (core === '\u0652' || core === '\u06E1') return 'sukun';
    if (/[\u064B\u064C\u064D]/.test(core)) return 'tanween';
    return null;
  }
  function shortVowels(w) { var n = 0; clusters(w).forEach(function (c) { if (/[\u064B-\u0650]/.test(c.m.replace(/\u0651/g, ''))) n++; }); return n; }
  function maddIdx(w) {
    var cs = clusters(w), out = [];
    cs.forEach(function (c, i) {
      if (c.m.indexOf('\u0670') >= 0 && c.m.indexOf('\u064B') < 0) { out.push(i); return; }
      if (i === 0) return;
      var pm = cs[i - 1].m.replace(/\u0651/g, '');
      var only = c.m === '';
      if (!only) return;
      if (c.b === '\u0627' && pm.indexOf('\u064E') >= 0) out.push(i);
      else if (c.b === '\u0648' && pm.indexOf('\u064F') >= 0 && !/[\u064E\u0650]/.test(pm)) out.push(i);
      else if (c.b === '\u064A' && pm.indexOf('\u0650') >= 0) out.push(i);
      else if (c.b === '\u0649' && (pm.indexOf('\u0650') >= 0 || pm.indexOf('\u064E') >= 0) && !/[\u064B]/.test(pm)) out.push(i);
    });
    return out;
  }
  function plain(w) { return w.replace(/[\u064B-\u0655\u0670\u06D6-\u06ED]/g, ''); }
  var ALPHA = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  var LOOK = ['بتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق', 'كل'];

  /* ---------- randomness ---------- */
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var r = Math.imul(seed ^ seed >>> 15, 1 | seed); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var RND = Math.random;
  function pick(a) { return a[Math.floor(RND() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(RND() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  /* ---------- word pool ---------- */
  var ALLSET = null;
  function pagesOf(scope) {
    if (state.page) return [state.page];
    var cat = global.NBCatalog, ks = Object.keys(global.NBWords || {}).map(Number);
    if (scope === 'all' || !cat) return ks;
    var u = (cat.units || cat.UNITS || []).filter(function (x) { return x.id === scope; })[0];
    if (!u || u.from === undefined) return ks;
    return ks.filter(function (p) { return p >= u.from && p <= u.to; });
  }
  function poolOf(scope) {
    var out = [];
    if (state.page && state.book === 'fath') {
      var F = global.FATH, pg = (F && F.pages) ? F.pages[state.page] : null;
      ((pg && pg.cards) || []).forEach(function (c) {
        if (!c || !c.t) return;
        var w = String(c.t).replace(/[\u06D6-\u06ED]/g, '').trim();
        if (w) out.push({ w: w, p: state.page });
      });
      if (out.length) return out;
    }
    pagesOf(scope).forEach(function (p) { (global.NBWords[p] || []).forEach(function (w) { out.push({ w: w, p: p }); }); });
    if (!ALLSET) { ALLSET = {}; Object.keys(global.NBWords).forEach(function (p) { global.NBWords[p].forEach(function (w) { ALLSET[w] = 1; }); }); }
    // A sparse page must not leave a game empty: fall back to the whole book's words.
    if (!out.length) {
      Object.keys(global.NBWords || {}).forEach(function (q) { (global.NBWords[q] || []).forEach(function (w) { out.push({ w: w, p: +q }); }); });
    }
    return out;
  }
  function ok(it) { return /^[\u0621-\u064A\u0671\u064B-\u0655\u0670\u06E1\u06E2]+$/.test(it.w); }
  function allPool() {
    var a = [];
    Object.keys(global.NBWords || {}).forEach(function (q) { (global.NBWords[q] || []).forEach(function (w) { a.push({ w: w, p: +q }); }); });
    return a.filter(ok);
  }

  /* ---------- rendering of a word with highlights ---------- */
  function wordHtml(w, hl, blank) {
    var cs = clusters(w), h = '';
    cs.forEach(function (c, i) {
      if (blank === i) h += '<span class="ar-blank" aria-label="?">......</span>';
      else if (hl && hl.indexOf(i) >= 0) h += '<span class="ar-hl">' + esc(c.c) + '</span>';
      else h += esc(c.c);
    });
    return '<span class="ar-word" dir="rtl" lang="ar">' + h + '</span>';
  }
  function letterHtml(c) { return '<span class="ar-word ar-choice" dir="rtl" lang="ar">' + esc(c) + '</span>'; }

  /* ---------- question generators ---------- */
  var LEVELS = { easy: 0, medium: 1, hard: 2 };
  function genHaraka(pool, lv, forced) {
    var kinds = lv === 0 ? ['fatha', 'damma', 'kasra'] : lv === 1 ? ['fatha', 'damma', 'kasra', 'sukun'] : ['fatha', 'damma', 'kasra', 'sukun', 'tanween'];
    for (var tries = 0; tries < 40; tries++) {
      var it = forced || pick(pool); var cs = clusters(it.w); if (cs.length < 2 || cs.length > (lv === 0 ? 5 : 8)) { if (forced) return null; continue; }
      var idxs = [];
      cs.forEach(function (c, i) {
        if (!/[\u0621-\u064A\u0671]/.test(c.b)) return;
        var k = kindOf(c.m); if (!k || k === 'none' || kinds.indexOf(k) < 0) return;
        if (lv < 2 && c.m.indexOf('\u0651') >= 0) return;
        idxs.push({ i: i, k: k });
      });
      if (!idxs.length) { if (forced) return null; continue; }
      var tg = pick(idxs);
      return {
        skill: 'haraka', word: it.w, page: it.p, prompt: t('qHaraka'), wordHtml: wordHtml(it.w, [tg.i]), layout: 'row',
        choices: kinds.map(function (k) { return { html: t(k), ok: k === tg.k, plainText: true }; }),
        explain: t('exHaraka') + ' ' + t(tg.k)
      };
    }
    return null;
  }
  function genMissing(pool, lv, forced) {
    for (var tries = 0; tries < 60; tries++) {
      var it = forced || pick(pool); var cs = clusters(it.w);
      if (cs.length < 3 || cs.length > (lv === 0 ? 5 : 9)) { if (forced) return null; continue; }
      var cand = []; cs.forEach(function (c, i) { if (/[\u0621-\u064A]/.test(c.b) && !/[\u0670\u0653]/.test(c.m)) cand.push(i); });
      if (!cand.length) { if (forced) return null; continue; }
      var i = pick(cand), c = cs[i], opts = [c.c], seen = {}; seen[c.b] = 1;
      var group = null; LOOK.forEach(function (g) { if (g.indexOf(c.b) >= 0) group = g; });
      var src = (lv === 2 && group) ? group.split('').concat(shuffle(ALPHA)) : shuffle(ALPHA);
      for (var j = 0; j < src.length && opts.length < (lv === 0 ? 3 : 4); j++) {
        var L = src[j]; if (seen[L]) continue;
        var alt = cs.map(function (x, k) { return k === i ? L + c.m : x.c; }).join('');
        if (ALLSET && ALLSET[alt]) continue;
        seen[L] = 1; opts.push(L + c.m);
      }
      if (opts.length < 3) { if (forced) return null; continue; }
      return {
        skill: 'missing', word: it.w, page: it.p, prompt: t('qMissing'), wordHtml: wordHtml(it.w, null, i), layout: 'row',
        choices: shuffle(opts).map(function (o) { return { html: letterHtml(o), ok: o === c.c }; }),
        explain: ''
      };
    }
    return null;
  }
  function genMadd(pool, lv, forced) {
    var wantMadd = RND() < 0.6;
    for (var tries = 0; tries < 80; tries++) {
      var it = forced || pick(pool); var cs = clusters(it.w); if (cs.length < 2 || cs.length > 8) { if (forced) return null; continue; }
      if (/[\u0653\u0654\u0655]/.test(it.w)) { if (forced) return null; continue; }
      var m = maddIdx(it.w);
      if (!forced && (m.length > 0) !== wantMadd) continue;
      var q;
      if (lv === 0) {
        q = { prompt: t('qMaddYN'), choices: [{ html: t('yes'), ok: m.length > 0, plainText: true }, { html: t('no'), ok: m.length === 0, plainText: true }] };
      } else {
        if (m.length > 3) { if (forced) return null; continue; }
        var opts = [0, 1, 2, 3].slice(0, lv === 1 ? 3 : 4); if (opts.indexOf(m.length) < 0) { if (forced) return null; continue; }
        q = { prompt: t('qMaddN'), choices: opts.map(function (x) { return { html: num(x), ok: x === m.length, plainText: true }; }) };
      }
      return {
        skill: 'madd', word: it.w, page: it.p, prompt: q.prompt, wordHtml: wordHtml(it.w), layout: 'row', choices: q.choices,
        explain: m.length ? t('exMadd') : t('exNoMadd'), revealHtml: wordHtml(it.w, m),
        maddLetters: cs.filter(function (c, k) { return m.indexOf(k) >= 0; }).map(function (c) { return c.b; })
      };
    }
    return null;
  }
  function voiceAr() {
    try { var vs = global.speechSynthesis ? global.speechSynthesis.getVoices() : []; return vs.filter(function (v) { return /^ar/i.test(v.lang); })[0] || null; } catch (_) { return null; }
  }
  function genListen(pool, lv, forced) {
    for (var tries = 0; tries < 60; tries++) {
      var it = forced || pick(pool); var cs = clusters(it.w); if (cs.length < 3 || cs.length > 7) { if (forced) return null; continue; }
      var near = pool.filter(function (x) { return x.w !== it.w && plain(x.w) !== plain(it.w) && Math.abs(clusters(x.w).length - cs.length) <= 1; });
      if (near.length < 3) { if (forced) return null; continue; }
      var opts = [it.w], seen = {}; seen[plain(it.w)] = 1;
      shuffle(near).forEach(function (x) { if (opts.length < (lv === 0 ? 3 : 4) && !seen[plain(x.w)]) { seen[plain(x.w)] = 1; opts.push(x.w); } });
      if (opts.length < 3) continue;
      return {
        skill: 'listen', word: it.w, page: it.p, prompt: t('listenQ'), speak: it.w, wordHtml: '', layout: 'col',
        choices: shuffle(opts).map(function (o) { return { html: letterHtml(o), ok: o === it.w }; }), explain: ''
      };
    }
    return null;
  }
  var GEN = { haraka: genHaraka, missing: genMissing, madd: genMadd, listen: genListen };
  function makeQ(skill, pool, lv, forced) {
    var f = GEN[skill]; var q = null;
    for (var i = 0; i < 8 && !q; i++) q = f(pool, lv, forced);
    return q;
  }
  function mixQ(pool, lv, skills) { var q = null; for (var i = 0; i < 10 && !q; i++) q = makeQ(pick(skills), pool, lv); return q; }

  /* ---------- state & helpers ---------- */
  var root, state = { level: 'easy', scope: 'all', page: 0, book: 'nur', game: '' }, run = null, timers = [];
  function readParams() {
    try {
      var q = new URLSearchParams(global.location.search);
      var p = parseInt(q.get('p') || '0', 10);
      state.page = (p > 0 && p < 300) ? p : 0;
      state.book = (q.get('book') === 'fath') ? 'fath' : 'nur';
      state.game = q.get('g') || '';
      var lv = q.get('level'); if (lv && ['easy', 'medium', 'hard'].indexOf(lv) >= 0) state.level = lv;
    } catch (_) {}
  }
  function later(fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; if (run && run.tick) { clearInterval(run.tick); run.tick = null; } if (run && run.qtick) { clearInterval(run.qtick); run.qtick = null; } }
  function snd(k) { try { if (global.Sound && Sound[k]) Sound[k](); } catch (_) {} }
  function studentName() { try { var s = studentManager.getActiveStudent(); return s ? s.name : ''; } catch (_) { return ''; } }
  function hasStudent() { try { return StudentGames.hasStudent(); } catch (_) { return false; } }
  function stars(acc) { return acc >= 90 ? 3 : acc >= 70 ? 2 : acc >= 40 ? 1 : 0; }
  function svg(inner) { return '<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  var N = '#0b3a6c', G = '#c9a15b', GR = '#0f7a4a', P = '#fffcf4';
  var ICON = {
    build: svg('<rect x="4" y="14" width="12" height="20" rx="4" fill="' + GR + '"/><rect x="18" y="14" width="12" height="20" rx="4" fill="' + G + '"/><rect x="32" y="14" width="12" height="20" rx="4" fill="' + N + '"/>'),
    haraka: svg('<circle cx="24" cy="24" r="19" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><path d="M14 17l20-5" stroke="' + GR + '" stroke-width="5" stroke-linecap="round"/><path d="M15 33h18" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>'),
    missing: svg('<rect x="5" y="12" width="14" height="24" rx="5" fill="' + N + '"/><rect x="29" y="12" width="14" height="24" rx="5" fill="' + GR + '"/><rect x="18" y="14" width="12" height="20" rx="5" fill="none" stroke="' + G + '" stroke-width="3" stroke-dasharray="4 4"/>'),
    madd: svg('<path d="M6 30c6-14 12-14 18 0s12 14 18 0" fill="none" stroke="' + GR + '" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="14" r="4" fill="' + G + '"/>'),
    memory: svg('<rect x="4" y="9" width="18" height="30" rx="5" fill="' + N + '"/><rect x="26" y="9" width="18" height="30" rx="5" fill="' + P + '" stroke="' + G + '" stroke-width="3"/><path d="M13 20a5 5 0 1 0 3 8 4 4 0 0 1-3-8z" fill="' + G + '"/>'),
    listen: svg('<path d="M8 18h8l10-8v28l-10-8H8z" fill="' + N + '"/><path d="M32 16c4 4 4 12 0 16M37 11c7 7 7 19 0 26" fill="none" stroke="' + GR + '" stroke-width="3.5" stroke-linecap="round"/>'),
    race: svg('<circle cx="24" cy="27" r="16" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><path d="M24 27V16M24 27l8 5" stroke="' + GR + '" stroke-width="4" stroke-linecap="round"/><rect x="19" y="4" width="10" height="5" rx="2" fill="' + N + '"/>'),
    daily: svg('<rect x="6" y="9" width="36" height="33" rx="8" fill="' + P + '" stroke="' + N + '" stroke-width="3"/><rect x="6" y="9" width="36" height="11" rx="6" fill="' + GR + '"/><circle cx="24" cy="31" r="6.5" fill="' + G + '"/>'),
    review: svg('<path d="M10 24a14 14 0 0 1 25-8.5" fill="none" stroke="' + GR + '" stroke-width="5" stroke-linecap="round"/><path d="M38 24a14 14 0 0 1-25 8.5" fill="none" stroke="' + N + '" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="' + G + '"/>')
  };
  var GAMES = [
    { id: 'build', ar: ['ركّب الكلمة', 'رتّب الحروف المبعثرة لتكوين الكلمة.'], en: ['Build the Word', 'Put scrambled letters in order to make the word.'], mode: 'build' },
    { id: 'haraka', ar: ['الحركة الصحيحة', 'اختر فتحة أو ضمة أو كسرة أو سكونًا للحرف الملوّن.'], en: ['Right Vowel Mark', 'Name the mark on the coloured letter.'], mode: 'quiz', skills: ['haraka'] },
    { id: 'missing', ar: ['الحرف الناقص', 'أكمل الكلمة باختيار الحرف المناسب.'], en: ['Missing Letter', 'Complete the word with the right letter.'], mode: 'quiz', skills: ['missing'] },
    { id: 'madd', ar: ['صيّاد المدّ', 'اكتشف حروف المدّ في الكلمات.'], en: ['Madd Spotter', 'Find the madd letters in words.'], mode: 'quiz', skills: ['madd'] },
    { id: 'memory', ar: ['ذاكرة الكلمات', 'اربط الكلمة المشكولة بنفسها بلا تشكيل.'], en: ['Word Memory', 'Match a vowelled word with its plain form.'], mode: 'memory' },
    { id: 'listen', ar: ['اسمع واختر', 'استمع إلى الكلمة ثم اختر كتابتها.'], en: ['Listen and Choose', 'Hear the word, then choose how it is written.'], mode: 'quiz', skills: ['listen'], needsVoice: true },
    { id: 'race', ar: ['سباق مع الوقت', 'أسئلة متنوعة بسرعة قبل أن ينتهي الوقت.'], en: ['Race the Clock', 'Mixed questions against the clock.'], mode: 'race' },
    { id: 'cards', ar: ['تحدي البطاقات', 'اقلب بطاقة تلو الأخرى بإجابة صحيحة.'], en: ['Card Challenge', 'Turn each card over with a correct answer.'], mode: 'scene', scene: 'cards', group: 'comp' },
    { id: 'wheel', ar: ['عجلة الحظ', 'أجب صحيحًا ثم أدِر العجلة لتربح نقاطًا إضافية.'], en: ['Wheel of Luck', 'Answer right, then spin the wheel for bonus points.'], mode: 'scene', scene: 'wheel', group: 'comp' },
    { id: 'chest', ar: ['افتح الصندوق', 'كل إجابة صحيحة تفتح صندوقًا من العشرة.'], en: ['Open the Chest', 'Each right answer opens one of ten chests.'], mode: 'scene', scene: 'chest', group: 'comp' },
    { id: 'balloons', ar: ['صيد البالونات', 'أصب بالإجابة الصحيحة لتفرقع بالونة.'], en: ['Balloon Pop', 'A right answer pops a balloon.'], mode: 'scene', scene: 'balloons', group: 'comp' },
    { id: 'timerace', ar: ['سباق الزمان', 'أجب عن أكبر عدد من الأسئلة قبل نفاد الوقت.'], en: ['Time Sprint', 'Answer as many as you can before time runs out.'], mode: 'scene', scene: 'timerace', group: 'comp' },
    { id: 'rules', ar: ['ذاكرة الأحكام', 'اربط اسم الحكم بكلمة تحمله.'], en: ['Rules Memory', 'Match each rule name with a word that shows it.'], mode: 'rules', scene: 'rules', group: 'comp' },
    { id: 'stairs', ar: ['سلم الإتقان', 'اصعد درجة مع كل إجابة صحيحة، وتنزل درجة عند الخطأ.'], en: ['Mastery Steps', 'Climb a step with each right answer. A wrong one costs a step.'], mode: 'scene', scene: 'stairs', group: 'comp' },
    { id: 'cars', ar: ['سباق السيارات', 'سيارتك تتقدم بالإجابات الصحيحة. هل تسبق المنافس؟'], en: ['Car Race', 'Your car moves with right answers. Can you beat the rival?'], mode: 'scene', scene: 'cars', group: 'comp' },
    { id: 'rocket', ar: ['صاروخ المعرفة', 'أطلق الصاروخ إلى الأعلى بإجاباتك الصحيحة.'], en: ['Knowledge Rocket', 'Launch the rocket higher with right answers.'], mode: 'scene', scene: 'rocket', group: 'comp' },
    { id: 'treasure', ar: ['كنز الأحكام', 'اجمع العملات حتى تفتح صندوق الكنز.'], en: ['Rules Treasure', 'Collect coins to open the treasure chest.'], mode: 'scene', scene: 'treasure', group: 'comp' },
    { id: 'lightning', ar: ['تحدي البرق', 'لكل سؤال وقت قصير جدًا، فكن سريعًا.'], en: ['Lightning Challenge', 'Each question has a very short timer.'], mode: 'scene', scene: 'lightning', group: 'comp' },
    { id: 'targets', ar: ['الأهداف المتحركة', 'أصب الهدف المتحرك بإجابة صحيحة.'], en: ['Moving Targets', 'Hit the moving targets with right answers.'], mode: 'scene', scene: 'targets', group: 'comp' },
    { id: 'bridge', ar: ['بناء الجسر', 'ضع لوحًا في الجسر مع كل إجابة صحيحة.'], en: ['Build the Bridge', 'Lay a plank with every right answer.'], mode: 'scene', scene: 'bridge', group: 'comp' },
    { id: 'lock', ar: ['فتح القفل', 'اجمع سبع إجابات صحيحة لتفتح القفل.'], en: ['Unlock It', 'Get seven right answers to open the lock.'], mode: 'scene', scene: 'lock', group: 'comp' },
    { id: 'bowling', ar: ['البولينج', 'كل إجابة صحيحة تُسقط قارورة.'], en: ['Bowling', 'Every right answer knocks a pin down.'], mode: 'scene', scene: 'bowling', group: 'comp' },
    { id: 'basket', ar: ['تسديد السلة', 'سدّد الكرة في السلة بإجابة صحيحة.'], en: ['Basket Shot', 'Sink the ball with a right answer.'], mode: 'scene', scene: 'basket', group: 'comp' },
    { id: 'penalty', ar: ['ركلات الترجيح', 'سجّل هدفًا بكل إجابة صحيحة.'], en: ['Penalty Kicks', 'Score a goal with every right answer.'], mode: 'scene', scene: 'penalty', group: 'comp' }
  ];
  function gname(g) { return g[lang()][0]; }
  function gdesc(g) { return g[lang()][1]; }
  function levelName(l) { return t(l); }

  /* ---------- hub ---------- */
  function unitOptions() {
    var cat = global.NBCatalog, h = '<option value="all">' + esc(t('all')) + '</option>';
    ((cat && (cat.units || cat.UNITS)) || []).forEach(function (u) { if (u.from !== undefined) h += '<option value="' + u.id + '"' + (state.scope === u.id ? ' selected' : '') + '>' + esc(lang() === 'ar' ? u.ar : u.en) + '</option>'; });
    return h;
  }
  function hub() {
    clearTimers(); run = null;
    var due = 0, total = 0, streak = 0, dDone = false, dBest = 0;
    try { due = StudentGames.dueReview(100).length; total = StudentGames.reviewCount(); streak = StudentGames.dailyStreak(); dDone = StudentGames.dailyDone(); var dg = StudentGames.gameStats('daily'); dBest = dg && dg.daily ? dg.daily[StudentGames.todayKey()] || 0 : 0; } catch (_) {}
    var h = '';
    h += '<section class="gx-banner">' + (hasStudent() ? '<span>' + esc(t('saving')) + ' <b>' + esc(studentName()) + '</b></span>' : '<span>' + esc(t('noStudent')) + '</span>') +
      '<span class="gx-bn-act">' + (hasStudent() ? '<a class="gx-btn gx-btn-light" style="display:inline-flex;align-items:center;text-decoration:none" href="profile.html">' + esc(t('record')) + '</a> ' : '') + '<a class="gx-btn gx-btn-light" style="display:inline-flex;align-items:center;text-decoration:none" href="teacher.html">' + esc(t('teacher')) + '</a> <button type="button" class="gx-btn gx-btn-light" data-act="roster">' + esc(t('pick')) + '</button></span></section>';
    if (state.page) {
      var bk = state.book === 'fath' ? 'fath-lesson.html?p=' + state.page : 'pages/' + state.page + '.html';
      var bt = '';
      try { bt = state.book === 'fath' ? (global.FATH && FATH.titles[state.page] ? FATH.titles[state.page][lang() === 'ar' ? 0 : 1] : '') : (global.NBCatalog ? NBCatalog.title(state.page, lang()) : ''); } catch (_) {}
      h += '<section class="gx-pgbar"><a class="gx-btn gx-btn-light" href="' + bk + '">' + esc(t('backLesson')) + '</a><span class="gx-pgt">' + esc(t('pageLbl')) + ' <b>' + num(state.page) + '</b>' + (bt ? ' · ' + esc(bt) : '') + '</span><span class="gx-pgn">' + esc(t('fromPage')) + '</span></section>';
    }
    h += '<section class="gx-filters"><div class="gx-seg" role="group" aria-label="' + esc(t('level')) + '">' +
      ['easy', 'medium', 'hard'].map(function (l) { return '<button type="button" data-level="' + l + '" class="' + (state.level === l ? 'on' : '') + '">' + esc(levelName(l)) + '</button>'; }).join('') + '</div>' +
      (state.page ? '' : '<label class="gx-sel"><span>' + esc(t('content')) + '</span><select id="gx-scope">' + unitOptions() + '</select></label>') + '</section>';
    h += '<section class="gx-feature">' +
      '<article class="gx-card gx-big"><div class="gx-ic">' + ICON.daily + '</div><div class="gx-body"><h3>' + esc(t('daily')) + '</h3><p>' + esc(dDone ? t('dailyAlready') + ' ' + num(dBest) : t('dailyDesc')) + '</p>' +
      (streak ? '<p class="gx-chip">' + num(streak) + ' ' + esc(t('streak')) + '</p>' : '') + '<button type="button" class="gx-btn" data-act="daily">' + esc(dDone ? t('practice') : t('play')) + '</button></div></article>' +
      '<article class="gx-card gx-big"><div class="gx-ic">' + ICON.review + '</div><div class="gx-body"><h3>' + esc(t('review')) + '</h3><p>' + esc(t('reviewDesc')) + '</p>' +
      '<p class="gx-chip">' + num(due) + ' ' + esc(t('reviewDue')) + (total > due ? ' · ' + num(total) + ' ' + esc(t('learned')) : '') + '</p><button type="button" class="gx-btn" data-act="review">' + esc(t('startReview')) + '</button></div></article></section>';
    ['words', 'comp'].forEach(function (grp) {
      h += '<h2 class="gx-grp">' + esc(t(grp === 'comp' ? 'grpComp' : 'grpWords')) + '</h2><section class="gx-grid">';
      GAMES.filter(function (g) { return (g.group === 'comp') === (grp === 'comp'); }).forEach(function (g) {
        var st = null; try { st = StudentGames.gameStats(g.id); } catch (_) {}
        var off = g.needsVoice && !voiceAr();
        var icon = g.group === 'comp' ? (global.NBScenes ? NBScenes.icon(g.id) : '') : ICON[g.mode === 'race' ? 'race' : g.id];
        h += '<article class="gx-card' + (off ? ' off' : '') + '"><div class="gx-ic">' + icon + '</div><div class="gx-body"><h3>' + esc(gname(g)) + '</h3><p>' + esc(gdesc(g)) + '</p>' +
          '<p class="gx-meta">' + (st ? esc(t('best')) + ': <b>' + num(st.best) + '</b> · ' + esc(t('plays')) + ': ' + num(st.plays) : esc(t('none'))) + '</p>' +
          '<button type="button" class="gx-btn" data-game="' + g.id + '"' + (off ? ' disabled' : '') + '>' + esc(off ? t('unavailable') : t('play')) + '</button></div></article>';
      });
      h += '</section>';
    });
    root.innerHTML = h;
  }

  /* ---------- quiz engine ---------- */
  function startQuiz(opts) {
    clearTimers();
    var lv = LEVELS[state.level], pool = poolOf(state.scope).filter(ok);
    var longer = pool.filter(function (x) { return clusters(x.w).length >= 3; }); if (longer.length >= 30) pool = longer;
    var qs = [];
    if (opts.items) qs = opts.items; else {
      for (var i = 0; i < (opts.count || 10); i++) { var q = mixQ(pool, lv, opts.skills); if (q) qs.push(q); }
    }
    run = { kind: opts.kind, gameId: opts.gameId, title: opts.title, qs: qs, i: 0, score: 0, streak: 0, best: 0, ok: 0, bad: 0, level: state.level, pool: pool, lv: lv, skills: opts.skills, endless: !!opts.endless, daily: !!opts.daily, noSave: !!opts.noSave, review: !!opts.review, wrongWords: [], scene: opts.scene || '', hist: [], spin: 0, spinPrev: 0, lastBonus: 0, fall: 0, rival: 0 };
    if (opts.endless) { run.time = ({ easy: 75, medium: 60, hard: 45 })[state.level]; run.left = run.time; run.tick = setInterval(tick, 250); run.t0 = Date.now(); }
    if (!qs.length && !opts.items) {
      var wide = allPool();
      for (var j = 0; j < (opts.count || 10); j++) { var q2 = mixQ(wide, lv, opts.skills); if (q2) qs.push(q2); }
      if (qs.length) pool = wide;
    }
    if (!qs.length) { root.innerHTML = '<p class="gx-empty">' + esc(t('reviewEmpty')) + '</p><p><button type="button" class="gx-btn" data-act="hub">' + esc(t('toGames')) + '</button></p>'; return; }
    renderQ();
  }
  function tick() {
    if (!run || !run.endless) return;
    run.left = Math.max(0, run.time - (Date.now() - run.t0) / 1000);
    var bar = root.querySelector('.gx-time i'); if (bar) bar.style.width = (100 * run.left / run.time) + '%';
    var tl = root.querySelector('[data-time]'); if (tl) tl.textContent = num(Math.ceil(run.left));
    if (run.left <= 0) { clearInterval(run.tick); run.tick = null; snd('success'); finishQuiz(true); }
  }
  function topbar(extra) {
    return '<div class="gx-top"><button type="button" class="gx-btn gx-btn-light" data-act="hub">' + esc(t('back')) + '</button><h2>' + esc(run.title) + '</h2><span class="gx-lvl">' + esc(levelName(run.level)) + '</span></div>' + (extra || '');
  }
  function sceneBlock() {
    if (!run || !run.scene || !global.NBScenes) return '';
    return '<div class="gx-scene" id="gx-scene">' + NBScenes.render(run) + '</div>' + (run.scene === 'lightning' ? '<div class="gx-qtime" aria-hidden="true"><i></i></div>' : '');
  }
  function startQTimer() {
    if (!run || run.scene !== 'lightning') return;
    if (run.qtick) clearInterval(run.qtick);
    var sec = ({ easy: 10, medium: 8, hard: 6 })[run.level] || 8, t0 = Date.now(), idx = run.i;
    run.qtick = setInterval(function () {
      if (!run || run.i !== idx) return;
      var left = Math.max(0, sec - (Date.now() - t0) / 1000), bar = root.querySelector('.gx-qtime i');
      if (bar) bar.style.width = (100 * left / sec) + '%';
      if (left <= 0) { clearInterval(run.qtick); run.qtick = null; answer(-1); }
    }, 100);
  }
  function sceneAfter(good) {
    if (run.hist) run.hist.push(good ? 1 : 0);
    if (run.scene === 'wheel') {
      if (good) { run.spinPrev = run.spin; run.spin += 720 + Math.floor(RND() * 360); var ix = Math.floor(((360 - (run.spin % 360)) % 360) / 45) % 8; run.lastBonus = NBScenes.wheelBonus[ix]; run.score += run.lastBonus; }
      else run.lastBonus = 0;
    }
    if (run.scene === 'cars') run.rival = Math.min(run.qs.length, run.rival + 0.45 + RND() * 0.75);
    if (run.scene === 'stairs' && !good && run.ok - run.fall > 0) run.fall++;
    var sc = root.querySelector('#gx-scene'); if (sc && global.NBScenes) sc.innerHTML = NBScenes.render(run, !!good);
  }
  function renderQ() {
    var q = run.qs[run.i]; if (!q) return finishQuiz();
    var prog = run.endless ? '<div class="gx-time" role="progressbar"><i style="width:' + (100 * (run.left || run.time) / run.time) + '%"></i></div>' :
      '<div class="gx-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + run.qs.length + '" aria-valuenow="' + run.i + '"><i style="width:' + (100 * run.i / run.qs.length) + '%"></i></div>';
    var h = topbar(prog);
    h += '<div class="gx-stats"><span>' + (run.endless ? esc(t('time')) + ' <b data-time>' + num(Math.ceil(run.left || run.time)) + '</b>' : esc(t('q')) + ' <b>' + num(run.i + 1) + '</b> ' + esc(t('of')) + ' <b>' + num(run.qs.length) + '</b>') + '</span><span>' + esc(t('score')) + ' <b>' + num(run.score) + '</b></span><span>' + esc(t('streakLbl')) + ' <b>' + num(run.streak) + '</b></span></div>';
    h += sceneBlock() + '<div class="gx-q"><p class="gx-prompt">' + esc(q.prompt) + '</p>';
    if (q.speak) h += '<button type="button" class="gx-btn gx-speak" data-act="speak">' + esc(t('speak')) + '</button>';
    else h += '<div class="gx-word" id="gx-word">' + q.wordHtml + '</div>';
    h += '<div class="gx-choices gx-' + q.layout + '" id="gx-choices">' + q.choices.map(function (c, i) { return '<button type="button" class="gx-choice" data-i="' + i + '">' + (c.plainText ? '<span class="gx-ctext">' + c.html + '</span>' : c.html) + '</button>'; }).join('') + '</div>';
    h += '<div class="gx-fb" id="gx-fb" aria-live="polite"></div><div class="gx-actions" id="gx-actions"></div></div>';
    root.innerHTML = h;
    startQTimer();
    if (q.speak) speak(q.speak);
  }
  function speak(w) {
    try {
      if (!global.speechSynthesis) return; var u = new SpeechSynthesisUtterance(w); var v = voiceAr(); u.lang = v ? v.lang : 'ar-SA'; if (v) u.voice = v; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) {}
  }
  function answer(i) {
    var q = run.qs[run.i]; if (!q || q.done) return; q.done = true;
    if (run.qtick) { clearInterval(run.qtick); run.qtick = null; }
    var c = q.choices[i] || {}, good = !!c.ok;
    var btns = root.querySelectorAll('.gx-choice');
    btns.forEach(function (b, k) { b.disabled = true; if (q.choices[k].ok) b.classList.add('good'); else if (k === i) b.classList.add('bad'); });
    if (good) { run.ok++; run.streak++; run.best = Math.max(run.best, run.streak); run.score += 10 + Math.min(10, (run.streak - 1) * 2); snd('correct'); }
    else { run.bad++; run.streak = 0; snd('wrong'); if (q.word) run.wrongWords.push(q.word); }
    try { StudentGames.recordAnswer({ skill: q.skill, word: q.word, page: q.page, ok: good }); } catch (_) {}
    sceneAfter(good);
    if (run.review) { try { var sid = studentManager.getActiveStudentId(); if (sid && q.word) studentManager.recordRemediationAttempt(sid, q.word, good); } catch (_) {} }
    var w = root.querySelector('#gx-word'); if (w && q.revealHtml) w.innerHTML = q.revealHtml;
    var fb = root.querySelector('#gx-fb');
    var ex = q.explain ? ' <span class="gx-ex">' + esc(q.explain) + '</span>' : '';
    fb.className = 'gx-fb ' + (good ? 'good' : 'bad'); fb.innerHTML = '<b>' + esc(good ? t('right') : t('wrong')) + '</b>' + ex;
    if (q.speak && !good) { fb.innerHTML += ' <span class="gx-ex">' + esc(t('theAnswer')) + ': </span>' + letterHtml(q.word); }
    var st = root.querySelector('.gx-stats'); if (st) st.innerHTML = st.innerHTML;
    var act = root.querySelector('#gx-actions');
    if (run.endless && good) { later(nextQ, 450); return; }
    act.innerHTML = '<button type="button" class="gx-btn" data-act="next">' + esc((run.i + 1 >= run.qs.length && !run.endless) ? t('finish') : t('next')) + '</button>';
    var nb = act.firstChild; if (nb) nb.focus();
  }
  function nextQ() {
    if (!run) return;
    run.i++;
    if (run.endless) { if (run.i >= run.qs.length - 2) { for (var k = 0; k < 6; k++) { var q = mixQ(run.pool, run.lv, run.skills); if (q) run.qs.push(q); } } renderQ(); return; }
    if (run.i >= run.qs.length) finishQuiz(); else renderQ();
  }
  function finishQuiz() {
    if (!run) return;
    clearTimers();
    var total = run.ok + run.bad, acc = total ? Math.round(100 * run.ok / total) : 0;
    var lockNote = ''; if (run.scene === 'lock' && run.ok >= NBScenes.lockNeed) { run.score += 30; lockNote = t('lockOpen'); }
    summary({ title: run.title, score: run.score, ok: run.ok, bad: run.bad, acc: acc, level: run.level, gameId: run.gameId, daily: run.daily, noSave: run.noSave, review: run.review, replay: replayRun, extra: (run.best ? esc(t('streakLbl')) + ': ' + num(run.best) : '') + (lockNote ? ' · ' + esc(lockNote) : '') });
  }
  var replayRun = null;

  function summary(r) {
    var saved = { saved: false, newBest: false };
    if (!r.noSave && r.gameId) { try { saved = StudentGames.recordGame({ game: r.gameId, level: r.level, score: r.score, correct: r.ok, wrong: r.bad, daily: r.daily }); } catch (_) {} }
    var n = stars(r.acc); if (r.score > 0 && saved.newBest) snd('success'); else if (n >= 2) snd('success');
    var starSvg = '';
    for (var i = 0; i < 3; i++) starSvg += '<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M12 2.8l2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.7 6.3 20l1.4-6.3L2.9 9.4l6.4-.7z" fill="' + (i < n ? G : '#e9e1cd') + '" stroke="' + (i < n ? N : '#cfc6ad') + '" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    var h = '<div class="gx-result"><h2>' + esc(r.title) + '</h2><div class="gx-stars" role="img" aria-label="' + num(n) + ' ' + esc(t('stars')) + '">' + starSvg + '</div>' +
      '<p class="gx-bigscore">' + num(r.score) + '</p><p class="gx-sub">' + esc(t('score')) + '</p>' +
      '<div class="gx-rgrid"><div><b>' + num(r.ok) + '</b><span>' + esc(t('correct')) + '</span></div><div><b>' + num(r.bad) + '</b><span>' + esc(t('wrong')) + '</span></div><div><b>' + num(r.acc) + '%</b><span>' + esc(t('accuracy')) + '</span></div></div>' +
      (r.extra ? '<p class="gx-sub">' + r.extra + '</p>' : '') +
      (saved.newBest ? '<p class="gx-chip gx-gold">' + esc(t('newBest')) + '</p>' : '') +
      '<p class="gx-sub">' + esc(r.noSave ? '' : (saved.saved ? t('saved') : t('notSaved'))) + '</p>' +
      '<div class="gx-actions"><button type="button" class="gx-btn" data-act="again">' + esc(t('again')) + '</button><button type="button" class="gx-btn gx-btn-light" data-act="hub">' + esc(t('toGames')) + '</button></div></div>';
    root.innerHTML = h;
    root.scrollIntoView && root.scrollIntoView({ block: 'start' });
  }

  /* ---------- build the word ---------- */
  function startBuild(opts) {
    clearTimers();
    var lv = LEVELS[state.level], pool = poolOf(state.scope).filter(ok).filter(function (x) { var n = clusters(x.w).length; return lv === 0 ? n >= 3 && n <= 4 : lv === 1 ? n >= 4 && n <= 5 : n >= 5 && n <= 8; });
    if (pool.length < 5) pool = poolOf(state.scope).filter(ok).filter(function (x) { return clusters(x.w).length >= 3; });
    var words = shuffle(pool).slice(0, 8);
    if (words.length < 4) {
      // this page is too thin for the word-building level: widen to the whole book
      var allW = [];
      Object.keys(global.NBWords || {}).forEach(function (q) { (global.NBWords[q] || []).forEach(function (w) { allW.push({ w: w, p: +q }); }); });
      words = shuffle(allW.filter(ok).filter(function (x) { return clusters(x.w).length >= 3; })).slice(0, 8);
    }
    if (words.length < 2) { root.innerHTML = '<p class="gx-empty">' + esc(t('reviewEmpty')) + '</p><p><button type="button" class="gx-btn" data-act="hub">' + esc(t('toGames')) + '</button></p>'; return; }
    run = { kind: 'build', gameId: 'build', title: gname(GAMES[0]), words: words, i: 0, score: 0, ok: 0, bad: 0, level: state.level, noSave: !!(opts && opts.noSave) };
    renderBuild();
  }
  function renderBuild() {
    var it = run.words[run.i]; if (!it) return finishBuild();
    var cs = clusters(it.w).map(function (c) { return c.c; });
    var tiles = shuffle(cs.map(function (c, i) { return { c: c, id: i }; })); var tries = 0;
    while (cs.length > 1 && tiles.every(function (x, i) { return x.c === cs[i]; }) && tries++ < 10) tiles = shuffle(tiles);
    run.cur = { word: it, cs: cs, tiles: tiles, slots: cs.map(function () { return null; }), wrong: 0, hint: false, done: false };
    drawBuild();
  }
  function drawBuild() {
    var cur = run.cur, used = {}; cur.slots.forEach(function (s) { if (s !== null) used[s] = 1; });
    var h = topbar('<div class="gx-prog"><i style="width:' + (100 * run.i / run.words.length) + '%"></i></div>');
    h += '<div class="gx-stats"><span>' + esc(t('q')) + ' <b>' + num(run.i + 1) + '/' + num(run.words.length) + '</b></span><span>' + esc(t('score')) + ' <b>' + num(run.score) + '</b></span></div>';
    h += '<div class="gx-q"><p class="gx-prompt">' + esc(t('qBuild')) + '</p><div class="gx-slots" dir="rtl">' +
      cur.slots.map(function (s, i) { return '<button type="button" class="gx-slot' + (s !== null ? ' full' : '') + (cur.done ? ' good' : '') + '" data-slot="' + i + '" aria-label="' + (i + 1) + '">' + (s !== null ? letterHtml(cur.tiles[s].c) : '') + '</button>'; }).join('') + '</div>' +
      '<div class="gx-tiles" dir="rtl">' + cur.tiles.map(function (x, i) { return '<button type="button" class="gx-tile" data-tile="' + i + '"' + (used[i] ? ' disabled' : '') + '>' + letterHtml(x.c) + '</button>'; }).join('') + '</div>' +
      '<div class="gx-fb" id="gx-fb" aria-live="polite"></div>' +
      '<div class="gx-actions"><button type="button" class="gx-btn gx-btn-light" data-act="bhint"' + (cur.done ? ' disabled' : '') + '>' + esc(t('hint')) + '</button><button type="button" class="gx-btn gx-btn-light" data-act="bclear"' + (cur.done ? ' disabled' : '') + '>' + esc(t('clear')) + '</button>' +
      (cur.done ? '<button type="button" class="gx-btn" data-act="bnext">' + esc(run.i + 1 >= run.words.length ? t('finish') : t('next')) + '</button>' : '') + '</div></div>';
    root.innerHTML = h;
  }
  function buildCheck() {
    var cur = run.cur; if (cur.slots.some(function (s) { return s === null; })) return;
    var made = cur.slots.map(function (s) { return cur.tiles[s].c; }), good = made.join('') === cur.cs.join('');
    var word = cur.word;
    if (good) {
      cur.done = true; run.ok++; var pts = cur.wrong ? 5 : cur.hint ? 7 : 10; run.score += pts; snd('correct');
      try { StudentGames.recordAnswer({ skill: 'build', word: word.w, page: word.p, ok: true }); } catch (_) {}
      drawBuild(); var fb = root.querySelector('#gx-fb'); fb.className = 'gx-fb good'; fb.innerHTML = '<b>' + esc(t('right')) + '</b>';
    } else {
      cur.wrong++; snd('wrong');
      if (cur.wrong === 1) { try { StudentGames.recordAnswer({ skill: 'build', word: word.w, page: word.p, ok: false }); } catch (_) {} run.bad++; }
      if (cur.wrong >= 3) { cur.done = true; cur.slots = fillAnswer(cur); drawBuild(); var f2 = root.querySelector('#gx-fb'); f2.className = 'gx-fb bad'; f2.innerHTML = '<b>' + esc(t('theAnswer')) + '</b>'; return; }
      var slots = root.querySelectorAll('.gx-slot'); slots.forEach(function (s) { s.classList.add('bad'); });
      later(function () { if (!run || !run.cur || run.cur.done) return; run.cur.slots = run.cur.slots.map(function () { return null; }); drawBuild(); var f = root.querySelector('#gx-fb'); f.className = 'gx-fb bad'; f.innerHTML = '<b>' + esc(t('wrong')) + '</b>'; }, 650);
    }
  }
  function fillAnswer(cur) {
    var taken = {}, out = [];
    cur.cs.forEach(function (c) { var k = -1; cur.tiles.forEach(function (tl, j) { if (k < 0 && tl.c === c && !taken[j]) k = j; }); taken[k] = 1; out.push(k); });
    return out;
  }
  function finishBuild() {
    clearTimers(); var total = run.ok + run.bad, acc = total ? Math.round(100 * run.ok / Math.max(total, run.words.length)) : 0;
    summary({ title: run.title, score: run.score, ok: run.ok, bad: run.bad, acc: acc, level: run.level, gameId: 'build', noSave: run.noSave });
  }

  /* ---------- memory ---------- */
  function startMemory(opts) {
    clearTimers();
    var lv = LEVELS[state.level], n = [4, 6, 8][lv];
    function fit(list) { return shuffle(list.filter(ok).filter(function (x) { var c = clusters(x.w).length; return c >= 3 && c <= 6; })); }
    function take(list, count) { var seen = {}, out = []; list.forEach(function (x) { var p = plain(x.w); if (out.length < count && !seen[p]) { seen[p] = 1; out.push(x); } }); return out; }
    var pick8 = take(fit(poolOf(state.scope)), n);
    if (pick8.length < 4) {
      // this page has too few words for a memory board: widen to the whole book instead of an empty board
      var allW = [];
      Object.keys(global.NBWords || {}).forEach(function (q) { (global.NBWords[q] || []).forEach(function (w) { allW.push({ w: w, p: +q }); }); });
      pick8 = take(fit(allW), n);
    }
    if (pick8.length < 4) { root.innerHTML = '<p class="gx-empty">' + esc(t('reviewEmpty')) + '</p><p><button type="button" class="gx-btn" data-act="hub">' + esc(t('toGames')) + '</button></p>'; return; }
    var cards = [];
    pick8.forEach(function (x, i) { cards.push({ pair: i, kind: 'v', w: x.w, p: x.p }); cards.push({ pair: i, kind: 'p', w: plain(x.w), p: x.p }); });
    run = { kind: 'memory', gameId: 'memory', title: gname(opts && opts.g ? opts.g : GAMES.filter(function (x) { return x.id === 'memory'; })[0]), cards: shuffle(cards), open: [], matched: 0, moves: 0, ok: 0, bad: 0, score: 0, level: state.level, n: pick8.length, t0: Date.now(), lock: false, noSave: !!(opts && opts.noSave) };
    drawMemory();
  }
  var RULES = [
    { id: 'shadda', ar: 'الشدّة', en: 'Shaddah', test: function (w) { return /\u0651/.test(w) && !/[\u064B-\u064D\u0652\u06E1]/.test(w) && !maddIdx(w).length; } },
    { id: 'tanween', ar: 'التنوين', en: 'Tanween', test: function (w) { return /[\u064B-\u064D]/.test(w) && !/\u0651/.test(w) && !maddIdx(w).length; } },
    { id: 'sukoon', ar: 'السكون', en: 'Sukoon', test: function (w) { return /[\u0652\u06E1]/.test(w) && !/\u0651/.test(w) && !/[\u064B-\u064D]/.test(w) && !maddIdx(w).length; } },
    { id: 'madd', ar: 'المدّ', en: 'Madd', test: function (w) { return maddIdx(w).length > 0 && !/\u0651/.test(w) && !/[\u064B-\u064D\u0652\u06E1]/.test(w); } }
  ];
  function startRules(opts) {
    clearTimers();
    var lv = LEVELS[state.level], n = [3, 4, 4][lv], L = lang();
    var pool = shuffle(poolOf(state.scope).filter(ok).filter(function (x) { var c = clusters(x.w).length; return c >= 2 && c <= 6; }));
    var rules = shuffle(RULES).slice(0, n), cards = [];
    rules.forEach(function (r, i) {
      var hit = pool.filter(function (x) { return r.test(x.w); })[0];
      if (hit) { cards.push({ pair: i, kind: 'r', w: r[L], p: hit.p }); cards.push({ pair: i, kind: 'v', w: hit.w, p: hit.p }); }
    });
    if (cards.length < 4) {
      // the current page may not show all four rules: widen to the whole book before giving up
      var allW = [];
      Object.keys(global.NBWords || {}).forEach(function (q) { (global.NBWords[q] || []).forEach(function (w) { allW.push({ w: w, p: +q }); }); });
      var pool2 = shuffle(allW.filter(ok).filter(function (x) { var c = clusters(x.w).length; return c >= 2 && c <= 6; }));
      cards = [];
      rules.forEach(function (r, i) { var hit = pool2.filter(function (x) { return r.test(x.w); })[0]; if (hit) { cards.push({ pair: i, kind: 'r', w: r[L], p: hit.p }); cards.push({ pair: i, kind: 'v', w: hit.w, p: hit.p }); } });
    }
    if (cards.length < 4) { root.innerHTML = '<p class="gx-empty">' + esc(t('reviewEmpty')) + '</p><p><button type="button" class="gx-btn" data-act="hub">' + esc(t('toGames')) + '</button></p>'; return; }
    run = { kind: 'memory', gameId: 'rules', title: gname(opts.g), cards: shuffle(cards), open: [], matched: 0, moves: 0, ok: 0, bad: 0, score: 0, level: state.level, n: cards.length / 2, t0: Date.now(), lock: false, noSave: !!(opts && opts.noSave) };
    drawMemory();
  }
  function drawMemory() {
    var h = topbar('') + '<div class="gx-stats"><span>' + esc(t('pairs')) + ' <b dir="ltr" style="unicode-bidi:isolate">' + num(run.matched) + '/' + num(run.n) + '</b></span><span>' + esc(t('moves')) + ' <b>' + num(run.moves) + '</b></span></div><p class="gx-help">' + esc(t(run.gameId === 'rules' ? 'ruleHelp' : 'memHelp')) + '</p><div class="gx-mem gx-mem-' + run.cards.length + '">';
    run.cards.forEach(function (c, i) {
      var shown = c.matched || run.open.indexOf(i) >= 0;
      h += '<button type="button" class="gx-mcard' + (shown ? ' open' : '') + (c.matched ? ' done' : '') + '" data-card="' + i + '"' + (shown ? ' disabled' : '') + ' aria-label="' + (shown ? '' : '?') + '"><span class="gx-mface">' + (shown ? letterHtml(c.w) : '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 15 7 7 0 0 1-5-15z" fill="#e2c07f"/></svg>') + '</span></button>';
    });
    root.innerHTML = h + '</div>';
  }
  function flip(i) {
    if (run.lock || run.open.indexOf(i) >= 0 || run.cards[i].matched) return;
    run.open.push(i); snd('click'); drawMemory();
    if (run.open.length === 2) {
      run.moves++; var a = run.cards[run.open[0]], b = run.cards[run.open[1]];
      if (a.pair === b.pair) {
        a.matched = b.matched = true; run.matched++; run.ok++; run.open = []; snd('correct');
        try { StudentGames.recordAnswer({ skill: 'memory', word: a.kind === 'v' ? a.w : b.w, page: a.p, ok: true }); } catch (_) {}
        later(function () { if (!run) return; drawMemory(); if (run.matched >= run.n) finishMemory(); }, 350);
      } else {
        run.bad++; run.lock = true; snd('wrong');
        try { StudentGames.recordAnswer({ skill: 'memory', word: (a.kind === 'v' ? a.w : plainToV(a)), page: a.p, ok: false }); } catch (_) {}
        later(function () { if (!run) return; run.open = []; run.lock = false; drawMemory(); }, 900);
      }
    }
  }
  function plainToV(c) { return c.w; }
  function finishMemory() {
    var gid = run.gameId || 'memory';
    var secs = Math.round((Date.now() - run.t0) / 1000), base = run.n * 20, pen = Math.max(0, run.moves - run.n) * 3 + Math.floor(secs / 10);
    var score = Math.max(10, base - pen), acc = Math.round(100 * run.n / Math.max(run.moves, run.n));
    summary({ title: run.title, score: score, ok: run.n, bad: run.bad, acc: acc, level: run.level, gameId: gid, noSave: run.noSave, extra: esc(t('time')) + ': ' + num(secs) + 's · ' + esc(t('moves')) + ': ' + num(run.moves) });
  }

  /* ---------- special modes ---------- */
  function startGame(id, noSave) {
    var g = GAMES.filter(function (x) { return x.id === id; })[0]; if (!g) return;
    replayRun = function () { startGame(id, noSave); };
    if (g.mode === 'build') return startBuild({ noSave: noSave });
    if (g.mode === 'memory') return startMemory({ noSave: noSave, g: g });
    if (g.mode === 'rules') return startRules({ noSave: noSave, g: g });
    if (g.mode === 'scene') return startQuiz({ kind: 'quiz', gameId: g.id, title: gname(g), skills: ['haraka', 'missing', 'madd'], count: 10, scene: g.scene, endless: g.scene === 'timerace', noSave: noSave });
    if (g.mode === 'race') return startQuiz({ kind: 'race', gameId: 'race', title: gname(g), skills: ['haraka', 'missing', 'madd'], endless: true, count: 12, noSave: noSave });
    startQuiz({ kind: 'quiz', gameId: g.id, title: gname(g), skills: g.skills, count: 10, noSave: noSave });
  }
  function startDaily() {
    var again = false; try { again = StudentGames.dailyDone(); } catch (_) {}
    replayRun = function () { startDaily(); };
    var seed = hashStr('nb-' + (StudentGames.todayKey ? StudentGames.todayKey() : 'x'));
    var saveRnd = RND; RND = mulberry(seed);
    var lv = 1, pool = poolOf(state.scope).filter(ok), qs = [], skills = ['haraka', 'missing', 'madd'];
    for (var i = 0; i < 10; i++) { var q = makeQ(skills[i % 4], pool, lv); if (q) qs.push(q); }
    RND = saveRnd;
    var keepLevel = state.level; state.level = 'medium';
    startQuiz({ kind: 'daily', gameId: 'daily', title: t('daily'), items: qs, daily: true, noSave: again });
    state.level = keepLevel;
  }
  function startReview() {
    var items = [];
    try { items = StudentGames.dueReview(10); } catch (_) {}
    var st = null; try { st = studentManager.getActiveStudent(); } catch (_) {}
    var words = items.map(function (r) { return { w: r.word, p: r.page || 0 }; });
    if (st && st.mistakeBank) st.mistakeBank.filter(function (m) { return !m.mastered; }).forEach(function (m) { if (words.length < 10 && /^[\u0621-\u064A\u0671\u064B-\u0655\u0670\u06E1\u06E2]+$/.test(m.word) && !words.some(function (x) { return x.w === m.word; })) words.push({ w: m.word, p: parseInt(m.lessonId, 10) || 0 }); });
    var pool = poolOf('all').filter(ok); if (!ALLSET) poolOf('all');
    var qs = [];
    words.forEach(function (it) {
      var order = shuffle(['missing', 'haraka', 'madd']), q = null;
      for (var i = 0; i < order.length && !q; i++) q = GEN[order[i]](pool, 1, it);
      if (q) qs.push(q);
    });
    replayRun = function () { startReview(); };
    startQuiz({ kind: 'review', gameId: 'review', title: t('review'), items: qs, review: true, noSave: !qs.length });
  }

  /* ---------- events ---------- */
  function onClick(e) {
    var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    var lv = b.getAttribute('data-level'); if (lv) { state.level = lv; hub(); return; }
    var g = b.getAttribute('data-game'); if (g) { startGame(g); return; }
    var a = b.getAttribute('data-act');
    if (a === 'hub') return hub();
    if (a === 'roster') { try { rosterManager.open(); } catch (_) {} return; }
    if (a === 'daily') return startDaily();
    if (a === 'review') return startReview();
    if (a === 'next') return nextQ();
    if (a === 'speak' && run) return speak(run.qs[run.i].speak);
    if (a === 'again') { if (replayRun) replayRun(); else hub(); return; }
    if (a === 'bclear' && run && run.cur) { run.cur.slots = run.cur.slots.map(function () { return null; }); return drawBuild(); }
    if (a === 'bhint' && run && run.cur) {
      var cur = run.cur, first = cur.slots.indexOf(null); if (first < 0) return;
      var want = cur.cs[first], k = -1; cur.tiles.forEach(function (tl, j) { if (k < 0 && tl.c === want && cur.slots.indexOf(j) < 0) k = j; });
      if (k >= 0) { cur.slots[first] = k; cur.hint = true; drawBuild(); buildCheck(); } return;
    }
    if (a === 'bnext' && run) { run.i++; return renderBuild(); }
    var ci = b.getAttribute('data-i'); if (ci !== null && run && run.qs) return answer(+ci);
    var tl = b.getAttribute('data-tile'); if (tl !== null && run && run.cur && !run.cur.done) { var s = run.cur.slots.indexOf(null); if (s >= 0) { run.cur.slots[s] = +tl; snd('click'); drawBuild(); buildCheck(); } return; }
    var sl = b.getAttribute('data-slot'); if (sl !== null && run && run.cur && !run.cur.done) { run.cur.slots[+sl] = null; var arr = run.cur.slots; var filled = arr.filter(function (x) { return x !== null; }); run.cur.slots = filled.concat(arr.filter(function (x) { return x === null; })); drawBuild(); return; }
    var cd = b.getAttribute('data-card'); if (cd !== null && run && run.cards) return flip(+cd);
  }
  function init(el) {
    root = el; root.addEventListener('click', onClick);
    root.addEventListener('change', function (e) { if (e.target.id === 'gx-scope') { state.scope = e.target.value; } });
    global.addEventListener('nb:student-progress-updated', function () { if (!run && root) hub(); });
    try { global.addEventListener('nb:student-changed', function () { if (!run) hub(); }); } catch (_) {}
    if (global.speechSynthesis) { try { speechSynthesis.onvoiceschanged = function () { if (!run) hub(); }; } catch (_) {} }
    global.addEventListener('nb:locale-changed', function () { if (!run) hub(); });
    readParams();
    hub();
    if (state.game) { var gid = state.game; state.game = ''; try { startGame(gid); } catch (_) {} }
  }
  function genTest(scope, n) { var pool = poolOf(scope).filter(ok), out = [], sk = ['haraka', 'missing', 'madd'], guard = 0; var longer = pool.filter(function (x) { return clusters(x.w).length >= 3; }); if (longer.length >= 30) pool = longer; while (out.length < n && guard++ < n * 12) { var q = mixQ(pool, 1, sk); if (q && !q.speak && out.every(function (o) { return o.word !== q.word; })) out.push(q); } return out; }
  global.NBArcade = { genTest: genTest, init: init, _t: { clusters: clusters, maddIdx: maddIdx, shortVowels: shortVowels, kindOf: kindOf, makeQ: makeQ, poolOf: poolOf, ok: ok, shuffle: shuffle, wordHtml: wordHtml, letterHtml: letterHtml, plain: plain, kinds: S }, hub: hub };
})(typeof globalThis !== 'undefined' ? globalThis : this);
