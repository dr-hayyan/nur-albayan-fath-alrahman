/* Floating "book page" button + viewer on lesson pages. Images are cropped scans of the printed book. */
(function () {
    'use strict';
    var AVAILABLE = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 39, 40, 41, 42, 43, 44, 45, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 62, 63, 64, 65, 66, 67, 68, 70, 71, 72, 73, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95];
    function ar() { return !window.i18n || i18n.getLocale() === 'ar'; }
    function label() { return ar() ? 'صفحة الكتاب' : 'Book page'; }
    function init() {
        var cfg = window.PAGE_CONFIG || {};
        var n = cfg.pageNumber;
        if (!n || AVAILABLE.indexOf(n) < 0) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'nb-book-btn';
        btn.setAttribute('style', 'position:fixed;inset-inline-start:62px;bottom:12px;z-index:40;font:inherit;font-weight:800;font-size:.78rem;color:#fff;background:#0b3a6c;border:2px solid #fff;border-radius:14px;padding:8px 11px;box-shadow:0 3px 0 #061f3a;cursor:pointer;max-width:44vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis');
        btn.textContent = '\uD83D\uDCD6 ' + label();
        var ov = document.createElement('div');
        ov.setAttribute('style', 'position:fixed;inset:0;z-index:100;background:rgba(11,58,108,.88);display:none;flex-direction:column;align-items:center');
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        var bar = document.createElement('div');
        bar.setAttribute('style', 'width:100%;display:flex;justify-content:space-between;align-items:center;padding:10px 14px;color:#fbf3df;font-weight:800');
        var ttl = document.createElement('span');
        var close = document.createElement('button');
        close.type = 'button';
        close.setAttribute('style', 'font:inherit;font-weight:800;color:#fff;background:#0f7a4a;border:0;border-radius:14px;padding:8px 18px;box-shadow:0 3px 0 #073a23;cursor:pointer');
        var wrap = document.createElement('div');
        wrap.setAttribute('style', 'flex:1;overflow:auto;width:100%;display:flex;justify-content:center;padding:0 8px 16px');
        var img = document.createElement('img');
        img.setAttribute('style', 'max-width:100%;height:auto;align-self:flex-start;border-radius:10px;background:#fffcf4');
        bar.appendChild(ttl); bar.appendChild(close); ov.appendChild(bar); ov.appendChild(wrap);
        function texts() {
            ttl.textContent = label() + ' \u00B7 ' + n;
            close.textContent = ar() ? 'إغلاق' : 'Close';
            img.alt = label() + ' ' + n;
            btn.textContent = '\uD83D\uDCD6 ' + label();
        }
        btn.onclick = function () { texts(); if (!img.parentNode) wrap.appendChild(img); img.src = '../book/nb/p' + n + '.webp'; ov.style.display = 'flex'; close.focus(); };
        close.onclick = function () { ov.style.display = 'none'; btn.focus(); };
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ov.style.display = 'none'; });
        document.body.classList.add('has-floatnav');
        var bb = document.getElementById('nb-bottombar');
        if (!bb) { bb = document.createElement('div'); bb.id = 'nb-bottombar'; document.body.appendChild(bb);document.body.classList.add('has-bottombar'); }
        btn.classList.add('nb-bar-btn');
        bb.appendChild(btn); document.body.appendChild(ov);
        texts();
        window.addEventListener('languagechange', texts);
        setInterval(function () { if (btn.textContent.indexOf(label()) < 0) texts(); }, 1000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
