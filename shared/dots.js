/* Draws avatar/badge symbols as inline SVG and colored circles as CSS dots, so they look the same on every device. */
(function () {
  var N = '#0b3a6c', G = '#c9a15b', GR = '#0f7a4a';
  function svg(inner) {
    return '<svg class="nb-ic" viewBox="0 0 24 24" width="1.3em" height="1.3em" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  var ST = ' fill="none" stroke="' + N + '" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
  var STAR = '<path d="M12 2.8l2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.7 6.3 20l1.4-6.3L2.9 9.4l6.4-.7z" fill="' + G + '" stroke="' + N + '" stroke-width="1.5" stroke-linejoin="round"/>';
  var ICONS = {
    '\u2B05\uFE0F': svg('<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    '\u27A1\uFE0F': svg('<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    '\u2B05': svg('<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    '\u27A1': svg('<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    '\uD83D\uDCD6': svg('<path d="M3 5.5c3-1.3 6-1 9 .8v13c-3-1.8-6-2.1-9-.8z" fill="#fffcf4" stroke="' + N + '" stroke-width="1.7" stroke-linejoin="round"/><path d="M21 5.5c-3-1.3-6-1-9 .8v13c3-1.8 6-2.1 9-.8z" fill="' + G + '" fill-opacity=".35" stroke="' + N + '" stroke-width="1.7" stroke-linejoin="round"/>'),
    '\uD83C\uDF19': svg('<path d="M15.5 3.5a8.5 8.5 0 1 0 5 15 7 7 0 0 1-5-15z" fill="' + G + '" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/>'),
    '\uD83C\uDF1F': svg(STAR),
    '\u2B50': svg(STAR),
    '\uD83C\uDF3F': svg('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" fill="' + GR + '" fill-opacity=".85" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 19c3-4 6-7 10-9"' + ST + '/>'),
    '\uD83C\uDF33': svg('<circle cx="12" cy="9" r="6.2" fill="' + GR + '" fill-opacity=".85" stroke="' + N + '" stroke-width="1.6"/><path d="M12 15v6M9.5 21h5"' + ST + '/>'),
    '\uD83D\uDC51': svg('<path d="M3.5 18.5l-1-11 5.3 4.2L12 5l4.2 6.7 5.3-4.2-1 11z" fill="' + G + '" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/>'),
    '\uD83D\uDE80': svg('<path d="M12 2.5c4 2.5 5.5 7 4.5 12h-9c-1-5 .5-9.5 4.5-12z" fill="#fffcf4" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="1.8" fill="' + GR + '"/><path d="M7.5 14.5L5 18l3.5-.5zM16.5 14.5L19 18l-3.5-.5zM10.5 17.5c.4 2 .8 3 1.5 3.7.7-.7 1.1-1.7 1.5-3.7" fill="' + G + '" stroke="' + N + '" stroke-width="1.4" stroke-linejoin="round"/>'),
    '\uD83C\uDFAF': svg('<circle cx="12" cy="12" r="9" fill="#fffcf4" stroke="' + N + '" stroke-width="1.7"/><circle cx="12" cy="12" r="5.2" fill="' + G + '" fill-opacity=".5" stroke="' + N + '" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="' + GR + '"/>'),
    '\uD83E\uDDED': svg('<circle cx="12" cy="12" r="9" fill="#fffcf4" stroke="' + N + '" stroke-width="1.7"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="' + G + '" stroke="' + N + '" stroke-width="1.4" stroke-linejoin="round"/>'),
    '\uD83D\uDD2D': svg('<circle cx="12" cy="12" r="9" fill="#fffcf4" stroke="' + N + '" stroke-width="1.7"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="' + G + '" stroke="' + N + '" stroke-width="1.4" stroke-linejoin="round"/>'),
    '\uD83C\uDFC6': svg('<path d="M7 3.5h10v5.5a5 5 0 0 1-10 0z" fill="' + G + '" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 5.5H4.5c0 3 1 4.5 3 5M17 5.5h2.5c0 3-1 4.5-3 5" fill="none" stroke="' + N + '" stroke-width="1.5" stroke-linecap="round"/><path d="M12 14v4M8.5 20.5h7" fill="none" stroke="' + N + '" stroke-width="1.7" stroke-linecap="round"/>'),
    '\uD83C\uDF38': svg('<g fill="' + G + '" fill-opacity=".55" stroke="' + N + '" stroke-width="1.3"><circle cx="12" cy="6.2" r="3.4"/><circle cx="17.5" cy="10.3" r="3.4"/><circle cx="15.4" cy="16.8" r="3.4"/><circle cx="8.6" cy="16.8" r="3.4"/><circle cx="6.5" cy="10.3" r="3.4"/></g><circle cx="12" cy="12" r="2.6" fill="' + GR + '" stroke="' + N + '" stroke-width="1.3"/>'),
    '\uD83D\uDCA1': svg('<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="' + G + '" fill-opacity=".55" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.8 18.5h4.4M10.5 21h3" fill="none" stroke="' + N + '" stroke-width="1.6" stroke-linecap="round"/>'),
    '\uD83D\uDD4C': svg('<path d="M5 20v-7a7 7 0 0 1 14 0v7z" fill="' + G + '" fill-opacity=".5" stroke="' + N + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 3v3" fill="none" stroke="' + N + '" stroke-width="1.6" stroke-linecap="round"/>')
  };
  var DOT = { '\uD83D\uDD34': 'r', '\uD83D\uDFE1': 'y', '\uD83D\uDD35': 'b', '\uD83D\uDFE2': 'g' };
  var SPLIT = /(\uD83D[\uDD34\uDFE1\uDD35\uDFE2])/;
  function isIconOnly(t) { return ICONS[t] !== undefined; }
  function fix(n) {
    if (n.nodeType === 3) {
      var v = n.nodeValue, t = v.trim();
      if (!t || !n.parentNode) return;
      if (isIconOnly(t)) {
        var s = document.createElement('span');
        s.className = 'nb-ic-wrap'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICONS[t];
        n.parentNode.replaceChild(s, n); return;
      }
      if (!/\uD83D[\uDD34\uDFE1\uDD35\uDFE2]/.test(v)) return;
      var f = document.createDocumentFragment();
      v.split(SPLIT).forEach(function (p) {
        if (DOT[p]) { var d = document.createElement('span'); d.className = 'nb-dot ' + DOT[p]; d.setAttribute('aria-hidden', 'true'); f.appendChild(d); }
        else if (p) f.appendChild(document.createTextNode(p));
      });
      n.parentNode.replaceChild(f, n);
    } else if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE' && !n.classList.contains('nb-ic-wrap')) {
      Array.prototype.slice.call(n.childNodes).forEach(fix);
    }
  }
  function start() {
    fix(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') fix(m.target);
        m.addedNodes.forEach(fix);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
