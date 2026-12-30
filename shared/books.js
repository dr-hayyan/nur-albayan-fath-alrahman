/* The two books of the platform, described once.
   Every page, lesson, game, test and report asks this file for names, titles, units and links,
   so both sections always look and behave the same way. */
(function (g) {
  'use strict';
  var me = document.currentScript;
  var ROOT = (me && me.src) ? me.src.replace(/shared\/books\.js.*$/, '') : (/\/pages\//.test(location.pathname) ? '../' : '');
  /* Link to any file of the site from any page, whatever folder the site is served from. */
  g.NBPath = function (rel) { return ROOT + String(rel || '').replace(/^\/+/, ''); };

  function loc(l) { return l || ((g.i18n && g.i18n.getLocale && g.i18n.getLocale()) || 'ar'); }
  function pick(o, l) { return loc(l) === 'en' ? o.en : o.ar; }
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function num(n, l) { return loc(l) === 'en' ? String(n) : String(n).replace(/\d/g, function (d) { return AD[d]; }); }

  function Book(o) { for (var k in o) this[k] = o[k]; }
  Book.prototype = {
    name: function (l) { return pick(this, l); },
    has: function (n) { n = +n; return n >= this.first && n <= this.last; },
    pages: function () { var a = []; for (var n = this.first; n <= this.last; n++) a.push(n); return a; },
    unitOf: function (n) { var u = this.units; n = +n; for (var i = 0; i < u.length; i++) if (n >= u[i].from && n <= u[i].to) return u[i]; return u[0]; },
    unit: function (id) { return this.units.filter(function (u) { return u.id === id; })[0] || null; },
    title: function (n, l) { return this._title(+n, loc(l)) || (loc(l) === 'en' ? 'Page ' + n : 'صفحة ' + num(n, l)); },
    href: function (n, q) { return g.NBPath(this._href(n)) + (q ? (this._href(n).indexOf('?') < 0 ? '?' : '&') + q : ''); },
    index: function () { return g.NBPath(this.home); },
    record: function (n) { return this.prefix + n; }
  };

  var NUR = new Book({
    id: 'nur', prefix: '', ar: 'نور البيان', en: 'Nur Al-Bayan', full: ['كتاب نور البيان', 'Nur Al-Bayan Book'], home: 'nur.html', first: 6, last: 95,
    units: ((g.NBCatalog && g.NBCatalog.units) || []).filter(function (u) { return u.id !== 'remediation'; }),
    _title: function (n, l) { return g.NBCatalog ? g.NBCatalog.title(n, l) : ''; },
    _href: function (n) { return 'pages/' + n + '.html'; },
    lastKey: 'nb_nur_last', doneKey: 'nb_nur_done'
  });

  var FCH = [
    { id: 'fath', ar: 'الحروف والكلمات بالفتح', en: 'Letters and Words With Fatha', from: 5, to: 14 },
    { id: 'kasr', ar: 'الكسرة', en: 'Kasra', from: 15, to: 18 },
    { id: 'damm', ar: 'الضمة', en: 'Damma', from: 19, to: 22 },
    { id: 'madd', ar: 'المدود', en: 'Madd (Vowel Lengthening)', from: 23, to: 39 },
    { id: 'tanw', ar: 'التنوين', en: 'Tanween', from: 40, to: 51 },
    { id: 'sukn', ar: 'السكون', en: 'Sukoon', from: 52, to: 58 },
    { id: 'shad', ar: 'التشديد', en: 'Shaddah', from: 59, to: 74 },
    { id: 'read', ar: 'القراءة المباشرة', en: 'Direct Reading', from: 75, to: 82 }
  ];
  var FATH = new Book({
    id: 'fath', prefix: 'f', ar: 'فتح الرحمن', en: 'Fath Al-Rahman', full: ['كتاب فتح الرحمن', 'Fath Al-Rahman Book'], home: 'fath.html', first: 5, last: 82,
    units: FCH,
    _title: function (n, l) { return g.NBCatalog ? g.NBCatalog.fathTitle(n, l) : ''; },
    _href: function (n) { return 'fath-lesson.html?p=' + n; },
    lastKey: 'nb_fath_last', doneKey: 'nb_fath_done'
  });

  g.NBBooks = {
    list: [NUR, FATH], nur: NUR, fath: FATH,
    get: function (id) { return id === 'fath' || id === 'fr' ? FATH : NUR; },
    /* the book of the lesson that is open now */
    current: function () { return this.get(g.PAGE_CONFIG && g.PAGE_CONFIG.book); },
    /* "12" is page 12 of Nur Al-Bayan and "f12" is page 12 of Fath Al-Rahman */
    parse: function (rec) {
      var m = /^(f?)(\d+)$/.exec(String(rec));
      return m ? { book: m[1] ? FATH : NUR, page: +m[2] } : null;
    },
    label: function (rec, l) {
      var p = this.parse(rec), en = loc(l) === 'en';
      if (!p) return rec === 'remediation' ? (en ? 'Review of missed words' : 'مراجعة الكلمات المتعثرة') : (en ? 'General practice' : 'تدريب عام');
      return p.book.name(l) + (en ? ', page ' : '، صفحة ') + num(p.page, l);
    },
    num: num,
    visit: function (book, n) { try { localStorage.setItem(book.lastKey, String(n)); } catch (e) {} },
    lastPage: function (book) { var v = 0; try { v = +(localStorage.getItem(book.lastKey) || 0); } catch (e) {} return book.has(v) ? v : 0; },
    done: function (book) { try { return JSON.parse(localStorage.getItem(book.doneKey) || '{}') || {}; } catch (e) { return {}; } },
    /* finished pages of a book: {page: {stars, score}} for the active student, or for this device when no student is chosen */
    progress: function (book) {
      var out = {}, st = null, self = this;
      try { st = g.studentManager && g.studentManager.getActiveStudent(); } catch (e) {}
      if (st) {
        var c = st.completedLessons || {};
        Object.keys(c).forEach(function (rec) {
          var p = self.parse(rec), r = c[rec];
          if (p && p.book === book && r && r.attempts > 0) out[p.page] = { stars: Math.max(0, Math.min(3, +r.stars || 0)), score: +(r.score !== undefined ? r.score : r.bestScore) || 0 };
        });
      } else { var d = this.done(book); Object.keys(d).forEach(function (n) { if (book.has(n)) out[n] = { stars: 0, score: 0 }; }); }
      return out;
    },
    markDone: function (book, n) { var d = this.done(book); d[n] = 1; try { localStorage.setItem(book.doneKey, JSON.stringify(d)); } catch (e) {} }
  };
})(window);
