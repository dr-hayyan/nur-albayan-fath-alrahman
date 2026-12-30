/* Messages inside the site itself, in place of the browser's own alert and confirm boxes.
   NBAsk(message, {yes, no, danger}) returns a Promise of true or false.
   NBToast(message, 'ok' | 'bad') shows a short line at the bottom of the screen. */
(function (g) {
  'use strict';
  var T = function (a, e) { return g.i18n && i18n.getLocale && i18n.getLocale() === 'en' ? e : a; };

  g.NBAsk = function (msg, opt) {
    opt = opt || {};
    return new Promise(function (done) {
      var from = document.activeElement, en = T(false, true);
      var m = document.createElement('div');
      m.className = 'nd nd-ask'; m.setAttribute('role', 'alertdialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'nd-ask-tx'); m.dir = en ? 'ltr' : 'rtl';
      m.innerHTML = '<div class="nd-box nd-small"><span class="nd-badge' + (opt.danger ? ' bad' : '') + '" aria-hidden="true">' + NBIcon(opt.icon || (opt.danger ? 'trash' : 'help'), 28) + '</span><p id="nd-ask-tx"></p><div class="nd-foot"><button type="button" class="nd-b2" data-a="0"></button><button type="button" class="' + (opt.danger ? 'nd-b nd-red' : 'nd-b') + '" data-a="1"></button></div></div>';
      m.querySelector('#nd-ask-tx').textContent = msg;
      var no = m.querySelector('[data-a="0"]'), yes = m.querySelector('[data-a="1"]');
      no.textContent = opt.no || T('إلغاء', 'Cancel'); yes.textContent = opt.yes || T('نعم', 'Yes');
      function end(v) { document.removeEventListener('keydown', key, true); m.remove(); if (from && from.focus && document.body.contains(from)) from.focus(); done(v); }
      function key(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); end(false); }
        else if (e.key === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); (document.activeElement === yes ? no : yes).focus(); }
      }
      m.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) end(b.dataset.a === '1'); else if (e.target === m) end(false); });
      document.addEventListener('keydown', key, true);
      document.body.appendChild(m); (opt.danger ? no : yes).focus();
    });
  };

  var timer = 0;
  g.NBToast = function (msg, kind) {
    var t = document.getElementById('nb-toast');
    if (!t) { t = document.createElement('div'); t.id = 'nb-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.className = kind === 'bad' ? 'bad' : ''; t.dir = T('rtl', 'ltr');
    t.innerHTML = '<span aria-hidden="true">' + NBIcon(kind === 'bad' ? 'help' : 'check', 20) + '</span><span></span>';
    t.lastChild.textContent = msg; void t.offsetWidth; t.classList.add('on');
    clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('on'); }, 2800);
  };
})(window);
