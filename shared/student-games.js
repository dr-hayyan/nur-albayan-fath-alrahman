/* Game results, skill stats, daily activity and spaced review for the active student.
   Extends studentManager. Data lives on the student record: games, skills, activity, reviewItems. */
(function (global) {
  'use strict';
  var DAY = 86400000;
  var BOX_DAYS = [0, 1, 3, 7, 14];
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function sm() { return global.studentManager; }
  function active() {
    var m = sm(); if (!m) return null;
    m.init();
    return m._state.students.find(function (s) { return s.id === m._state.activeStudentId; }) || null;
  }
  function commit(fn) {
    var m = sm(); var st = active();
    if (!st) return false;
    var prev = m._snapshotState();
    fn(st);
    st.lastActive = Date.now();
    if (!m._persistOrRollback(prev)) return false;
    try { m._dispatchEvent(NBContracts.EVENTS.STUDENT_PROGRESS_UPDATED, { studentId: st.id }); } catch (_) {}
    return true;
  }
  var API = {
    todayKey: today,
    hasStudent: function () { return !!active(); },
    /* One answered question. info: {skill, word, page, ok} */
    recordAnswer: function (info) {
      return commit(function (st) {
        st.skills = st.skills || {}; st.activity = st.activity || []; st.reviewItems = st.reviewItems || [];
        var k = info.skill || 'other';
        var sk = st.skills[k] || (st.skills[k] = { ok: 0, wrong: 0 });
        if (info.ok) sk.ok++; else sk.wrong++;
        var d = today(); var a = st.activity[st.activity.length - 1];
        if (!a || a.d !== d) { a = { d: d, n: 0, ok: 0 }; st.activity.push(a); if (st.activity.length > 90) st.activity.shift(); }
        a.n++; if (info.ok) a.ok++;
        if (info.word) {
          var it = st.reviewItems.find(function (r) { return r.word === info.word && r.skill === k; });
          var now = Date.now();
          if (!info.ok) {
            if (!it) { it = { word: info.word, page: info.page || 0, skill: k, box: 0, wrong: 0, due: now, last: now }; st.reviewItems.unshift(it); }
            it.wrong++; it.box = 0; it.due = now; it.last = now;
            if (st.reviewItems.length > 400) st.reviewItems.length = 400;
          } else if (it) {
            it.box = Math.min(4, it.box + 1); it.last = now; it.due = now + BOX_DAYS[it.box] * DAY;
            if (it.box >= 4) st.reviewItems = st.reviewItems.filter(function (r) { return r !== it; });
          }
        }
      });
    },
    /* A word answered right in the review session counts for every skill it was missed in. */
    recordReview: function (word, askedSkill) {
      return commit(function (st) {
        var now = Date.now();
        st.reviewItems = (st.reviewItems || []).filter(function (r) {
          if (r.word !== word || r.skill === askedSkill || r.due > now) return true;
          r.box = Math.min(4, r.box + 1); r.last = now; r.due = now + BOX_DAYS[r.box] * DAY; return r.box < 4;
        });
      });
    },
    /* End of a game round. res: {game, level, score, correct, wrong} */
    recordGame: function (res) {
      var prevBest = 0;
      var ok = commit(function (st) {
        st.games = st.games || {};
        var g = st.games[res.game] || (st.games[res.game] = { plays: 0, best: 0, bestByLevel: {}, correct: 0, wrong: 0, last: 0 });
        prevBest = g.best || 0;
        g.plays++; g.correct += res.correct || 0; g.wrong += res.wrong || 0; g.last = Date.now();
        g.best = Math.max(g.best || 0, res.score || 0);
        var lv = res.level || 'easy';
        g.bestByLevel[lv] = Math.max(g.bestByLevel[lv] || 0, res.score || 0);
        if (res.daily) { g.daily = g.daily || {}; g.daily[today()] = res.score || 0; }
      });
      return { saved: ok, newBest: ok && (res.score || 0) > prevBest };
    },
    gameStats: function (id) { var st = active(); return st && st.games ? st.games[id] || null : null; },
    dailyDone: function () { var st = active(); var g = st && st.games && st.games.daily; return !!(g && g.daily && g.daily[today()] !== undefined); },
    dailyStreak: function () {
      var st = active(); if (!st || !st.games || !st.games.daily || !st.games.daily.daily) return 0;
      var n = 0, t = new Date();
      for (var i = 0; i < 400; i++) {
        var d = new Date(t.getTime() - i * DAY);
        var k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
        if (st.games.daily.daily[k] !== undefined) n++; else if (i > 0) break;
      }
      return n;
    },
    dueReview: function (limit) {
      var st = active(); if (!st || !st.reviewItems) return [];
      var now = Date.now();
      return st.reviewItems.filter(function (r) { return r.due <= now; }).slice(0, limit || 20);
    },
    reviewCount: function () { var st = active(); return st && st.reviewItems ? st.reviewItems.length : 0; }
  };
  global.StudentGames = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
