/**
 * Shared feedback layer: answer sounds (correct / wrong) + bubbles on correct,
 * one visible mute switch, and a single place that every game and quiz shares.
 * Pure Web Audio tones from sound.js. No audio files, no music.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.SFX) return;

  var KEY = 'nb_sfx_muted';
  var overlay = null;

  function isMuted() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function setMuted(v) {
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {}
    syncBtn();
  }

  /* ---- gate every existing Sound.* call behind the mute switch ---- */
  var GATED = ['correct', 'wrong', 'success', 'click', 'tone', 'playTone', 'playChime', 'danger', 'fail', 'stepUp', 'stepDown'];
  function patchSound() {
    var S = window.Sound;
    if (!S || S.__sfxPatched) return;
    GATED.forEach(function (name) {
      var orig = S[name];
      if (typeof orig !== 'function') return;
      S[name] = function () {
        if (isMuted()) return;
        return orig.apply(this, arguments);
      };
    });
    S.__sfxPatched = true;
  }

  /* ---- bubbles removed on request: no circular elements are drawn over the content ---- */
  function bubbles(anchor, n) { return; }
  /* ---- one hook for every game/quiz feedback element ---- */
  function handleFeedback(el, good) {
    if (el.dataset.sfxDone === '1') return;
    el.dataset.sfxDone = '1';
    if (good) {
      if (!cueRecent() && window.Sound && Sound.correct) Sound.correct();
      bubblesOnce(el, 14);
    } else {
      if (!cueRecent() && window.Sound && Sound.wrong) Sound.wrong();
    }
  }
  function judge(el) {
    if (!el || el.nodeType !== 1) return;
    var c = el.classList;
    if (!c) return;
    var fb = c.contains('gx-fb') || c.contains('quiz-fb') || c.contains('lesson-fb') || c.contains('ex-fb') || c.contains('rs-fb');
    if (!fb) return;
    if (c.contains('good') || c.contains('right') || c.contains('correct') || c.contains('ok')) handleFeedback(el, true);
    else if (c.contains('bad') || c.contains('wrong') || c.contains('incorrect') || c.contains('err')) handleFeedback(el, false);
  }
  function watch() {
    if (!document.body) return;
    var mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'attributes') { judge(m.target); continue; }
        if (m.addedNodes) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n.nodeType !== 1) continue;
            judge(n);
            if (n.querySelectorAll) {
              var inner = n.querySelectorAll('.gx-fb,.quiz-fb,.lesson-fb,.ex-fb,.rs-fb');
              for (var k = 0; k < inner.length; k++) judge(inner[k]);
            }
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  /* ---- mute switch ---- */
  var btn = null;
  function syncBtn() {
    if (!btn) return;
    var m = isMuted();
    btn.textContent = m ? '🔇' : '🔊';
    btn.setAttribute('aria-pressed', m ? 'true' : 'false');
    btn.setAttribute('aria-label', m ? 'تشغيل الصوت' : 'كتم الصوت');
    btn.title = m ? 'تشغيل الصوت' : 'كتم الصوت';
  }
  function mountBtn() {
    if (btn || !document.body) return;
    /* صفحة الفهرس: حسام طلب إزالة زر الصوت العايم نهائيًا لأنه كان يغطي آخر سطر في القائمة */
    if (document.body.hasAttribute('data-no-sfx-toggle')) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sfx-toggle';
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var next = !isMuted();
      setMuted(next);
      if (!next && window.Sound && Sound.click) Sound.click();
    });
    var bb = document.getElementById('nb-bottombar');
    if (!bb) { bb = document.createElement('div'); bb.id = 'nb-bottombar'; document.body.appendChild(bb);document.body.classList.add('has-bottombar'); }
    btn.classList.add('nb-bar-btn');
    bb.appendChild(btn);
    syncBtn();
  }

  /* ---- remember the element the learner last touched, so bubbles start there ---- */
  var lastEl = null;
  function remember(e) {
    var el = e.target;
    try { el = el.closest('button,[role=button],a,.gx-choice,.gx-tile,.hex-cell,.tile-face,.ww-tile,li,div') || el; } catch (_) {}
    lastEl = el;
  }
  if (document.addEventListener) document.addEventListener('pointerdown', remember, true);
  function anchor() {
    var a = lastEl;
    if (a && a.isConnected) return a;
    return document.getElementById('giant-arabic-word') || document.getElementById('word-overlay') || null;
  }
  var lastBubble = 0;
  var lastCueAt = 0;
  function markCue() { lastCueAt = Date.now(); }
  function cueRecent() { return Date.now() - lastCueAt < 220; }
  function bubblesOnce(el, n) {
    var now = Date.now();
    if (now - lastBubble < 150) return;
    lastBubble = now;
    bubbles(el, n);
  }
  /* ---- every positive cue gets bubbles, every negative cue gets the wrong buzz ---- */
  var POS = ['correct', 'success', 'playChime', 'stepUp'];
  var NEG = ['wrong', 'fail', 'danger', 'stepDown'];
  function wrapCues() {
    var S = window.Sound;
    if (!S || S.__sfxWrapped) return;
    POS.forEach(function (name) {
      var orig = S[name]; if (typeof orig !== 'function') return;
      S[name] = function () { var r = orig.apply(this, arguments); markCue(); if (!isMuted()) bubblesOnce(anchor(), 14); return r; };
    });
    NEG.forEach(function (name) {
      var orig = S[name]; if (typeof orig !== 'function') return;
      S[name] = function () { markCue(); return orig.apply(this, arguments); };
    });
    S.__sfxWrapped = true;
  }
  function patchApp() {
    var A = window.app;
    if (!A || typeof A.triggerFeedback !== 'function' || A.__sfxPatched) return !!A;
    var orig = A.triggerFeedback;
    A.triggerFeedback = function (txt, color, playSound) {
      var r = orig.apply(this, arguments);
      try {
        var good = !/f43f5e|e11d48|dc2626|be123c|rose|red/i.test(String(color || ''));
        if (!good && window.Sound && Sound.wrong) Sound.wrong();
      } catch (_) {}
      return r;
    };
    A.__sfxPatched = true;
    return true;
  }
  var appTries = 0;
  function waitApp() {
    if (patchApp() || appTries++ > 40) return;
    setTimeout(waitApp, 250);
  }
  function boot() {
    patchSound();
    wrapCues();
    waitApp();
    mountBtn();
    watch();
    if (window.Sound && Sound.setupUnlock) { try { Sound.setupUnlock(); } catch (e) {} }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.SFX = {
    right: function (el) { if (window.Sound && Sound.correct) Sound.correct(); bubbles(el, 14); },
    wrong: function () { if (window.Sound && Sound.wrong) Sound.wrong(); },
    bubbles: bubbles,
    muted: isMuted,
    setMuted: setMuted,
    toggle: function () { setMuted(!isMuted()); }
  };
})();
