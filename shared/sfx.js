/* Sound switch shared by every page. Any element with [data-sfx-toggle] becomes the mute button.
   All sounds are natural effects made in fx.js: no audio files and no music. */
(function (g) {
  'use strict';
  if (g.SFX) return;
  var KEY = 'nb_sfx_muted';
  var SPK = '<path d="M4 9.5v5h3.5L12 18.500V5.500L7.5 9.500z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>';
  var ON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + SPK + '<path d="M15.2 9a4.2 4.2 0 0 1 0 6M17.8 6.500a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var OFF = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + SPK + '<path d="M16 9.500l5 5M21 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function muted() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return !!g.__nbMuted; } }
  function label(m) { var k = m ? 'snd_off' : 'snd_on'; return g.i18n && i18n.t ? i18n.t(k) : ''; }
  function sync() {
    var m = muted();
    document.querySelectorAll('[data-sfx-toggle]').forEach(function (b) {
      b.innerHTML = m ? OFF : ON;
      b.setAttribute('aria-pressed', m ? 'true' : 'false');
      b.setAttribute('aria-label', label(m)); b.title = label(m);
      b.classList.toggle('is-off', m);
    });
  }
  function setMuted(v) { g.__nbMuted = !!v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} sync(); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sfx-toggle]');
    if (!b) return;
    setMuted(!muted());
    if (!muted() && g.NBFx) NBFx.snd('tap');
  });
  g.addEventListener('nb:locale-changed', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else sync();

  g.SFX = {
    right: function (el) { if (g.NBFx) NBFx.good(el); },
    wrong: function (el) { if (g.NBFx) NBFx.bad(el); },
    muted: muted, setMuted: setMuted, sync: sync,
    toggle: function () { setMuted(!muted()); }
  };
})(window);
