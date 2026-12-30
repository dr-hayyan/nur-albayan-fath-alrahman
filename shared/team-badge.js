/* سطر الدعاء تحت عنوان الدرس + لينك «وفريق العمل الباذلين معه» — هوية نور البيان */
(function () {
  'use strict';
  if (/team\.html$/.test(location.pathname)) return;

  var BASE = /\/pages\//.test(location.pathname) ? '../' : '';
  var BEFORE = 'لا تنسوا الدعاء للشيخ جهاد الصياد ووالديه وإخوانه ';
  var LINK_TEXT = 'وفريق العمل الباذلين معه';
  var AFTER = '.';

  var CSS = ''
    + '.team-dua-line{font-family:"Tajawal","Segoe UI",system-ui,sans-serif;font-size:13px;'
    + 'line-height:1.9;font-weight:700;color:#5b7186;text-align:center;margin:2px auto 8px;'
    + 'max-width:34rem;padding:0 6px}'
    + '.team-dua-line a{color:#0b3a6c;font-weight:800;text-decoration:underline;'
    + 'text-decoration-color:#c9a15b;text-decoration-thickness:2px;text-underline-offset:3px;'
    + 'display:inline-block;padding:3px 2px;border-radius:6px;transition:background .15s ease,color .15s ease}'
    + '.team-dua-line a:hover,.team-dua-line a:focus-visible{background:rgba(201,161,91,.18);color:#0f7a4a}'
    + '.team-dua-line a:active{color:#0b3a6c}';

  function addStyle() {
    if (document.getElementById('team-dua-style')) return;
    var s = document.createElement('style');
    s.id = 'team-dua-style';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function makeLine() {
    var p = document.createElement('p');
    p.className = 'team-dua-line';
    p.appendChild(document.createTextNode(BEFORE));
    var a = document.createElement('a');
    a.href = BASE + 'team.html';
    a.textContent = LINK_TEXT;
    a.setAttribute('aria-label', 'فريق العمل: صفحة التعريف بفريق التطوير والمراجعة');
    p.appendChild(a);
    p.appendChild(document.createTextNode(AFTER));
    return p;
  }

  function place() {
    if (document.querySelector('.team-dua-line')) return true;
    var sub = document.getElementById('lesson-subtitle');
    if (sub && sub.parentNode) { sub.parentNode.insertBefore(makeLine(), sub); return true; }
    var h1 = document.getElementById('hero-title') || document.querySelector('header h1') || document.querySelector('h1');
    if (h1 && h1.parentNode) { h1.parentNode.insertBefore(makeLine(), h1.nextSibling); return true; }
    var main = document.querySelector('main');
    if (main && main.parentNode) { main.parentNode.insertBefore(makeLine(), main); return true; }
    return false;
  }

  function run() {
    addStyle();
    if (place()) return;
    var tries = 0;
    var t = setInterval(function () {
      if (place() || ++tries > 40) clearInterval(t);
    }, 150);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
