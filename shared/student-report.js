/* One printable page: the student's lessons and the words to review. It opens in its own tab, ready to print or to save as PDF. */
(function (g) {
  'use strict';
  function css(end) {
    var font = function (name, file, w) { return "@font-face{font-family:'" + name + "';font-weight:" + w + ";src:url('" + NBPath('shared/vendor/fonts/' + file) + "') format('woff2')}"; };
    return font('Tajawal', 'tajawal-medium.woff2', 500) + font('Tajawal', 'tajawal-extrabold.woff2', 800) + font('Amiri', 'amiri-bold.woff2', 700) +
      '@page{size:A4;margin:12mm}*{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}' +
      "body{margin:0 auto;padding:16px;max-width:820px;background:#fff;color:#0b3a6c;font:500 15px/1.6 'Tajawal',Tahoma,sans-serif}" +
      'main{border:2px solid #c9a15b;outline:1px solid #ecdcb5;outline-offset:4px;border-radius:20px;padding:24px}b,h1,h2,th{font-weight:800}' +
      'header{display:flex;align-items:center;gap:16px;padding-bottom:14px;border-bottom:3px solid #0b3a6c}header img{width:84px;height:auto}h1{margin:0;font-size:24px;line-height:1.4}header p{margin:0;color:#4f6279}' +
      '.who{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 20px;margin:18px 0;padding:14px 18px;border-radius:16px;background:#eaf6ee;border:1.5px solid #cfe9db}.who b{font-size:22px}.who span{color:#4f6279}' +
      '.sum{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.sum div{padding:12px;border-radius:16px;background:#fbf3df;border:1.5px solid #ecdcb5;text-align:center}.sum b{display:block;font-size:26px;line-height:1.3;color:#0f7a4a}' +
      'h2{margin:22px 0 8px;font-size:18px;color:#0f7a4a}table{width:100%;border-collapse:collapse}th{background:#0b3a6c;color:#fff}th,td{padding:8px 12px;text-align:center;border:1px solid #ecdcb5}th:first-child,td:first-child{text-align:start}tr{break-inside:avoid}tbody tr:nth-child(even){background:#fffaf0}' +
      '.st{color:#a87416;letter-spacing:2px}.st i{color:#d8ccaa;font-style:normal}.ws{display:flex;flex-wrap:wrap;gap:10px}.ws div{min-width:118px;padding:8px 12px;border:1.5px solid #ecdcb5;border-radius:14px;text-align:center;break-inside:avoid}.ws b{display:block;font:700 28px/1.8 Amiri,serif;color:#8f1d2f}.ws small{font-size:12.5px;color:#4f6279}' +
      'footer{display:flex;justify-content:space-between;gap:20px;margin-top:36px}footer span{flex:1;border-top:1.5px solid #8a93a0;padding-top:6px;text-align:center}@media print{body{padding:0;max-width:none}main{outline:0}}' + (end || '');
  }

  g.StudentReport = {
    html: function (s) {
      var en = i18n.getLocale() === 'en', T = function (a, e) { return en ? e : a; }, num = function (n) { return NBBooks.num(n); }, E = function (v) { return rosterManager._escapeHTML(v); };
      var done = s.completedLessons || {}, keys = Object.keys(done), miss = s.mistakeBank || [], whole = function (v) { return Math.max(0, Math.floor(Number(v) || 0)); };
      var rank = function (k) { var p = NBBooks.parse(k); return p ? (p.book === NBBooks.fath ? 1000 : 0) + p.page : 5000; };
      keys.sort(function (a, b) { return rank(a) - rank(b); });
      var box = function (n, a, e) { return '<div><b>' + num(n) + '</b>' + T(a, e) + '</div>'; };
      return '<!DOCTYPE html><html lang="' + (en ? 'en' : 'ar') + '" dir="' + T('rtl', 'ltr') + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + T('تقرير الطالب ', 'Student report: ') + E(s.name) + '</title><style>' + css() + '</style></head><body><main>' +
        '<header><img src="' + NBPath('shared/vendor/logo.png') + '" alt=""><div><h1>' + T('تقرير الطالب', 'Student report') + '</h1><p>' + E(i18n.t('platform_name')) + '</p></div></header>' +
        '<div class="who"><b>' + E(s.name) + '</b><span>' + new Date().toLocaleDateString(en ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }) + '</span></div>' +
        '<div class="sum">' + box(whole(s.totalScore), 'مجموع النقاط', 'total points') + box(keys.length, 'دروس مكتملة', 'lessons done') + box(miss.length, 'كلمات للمراجعة', 'words to review') + '</div>' +
        '<h2>' + T('الدروس', 'Lessons') + '</h2>' + (keys.length ? '<table><thead><tr><th>' + T('الدرس', 'Lesson') + '</th><th>' + T('النقاط', 'Points') + '</th><th>' + T('الدقة', 'Accuracy') + '</th><th>' + T('النجوم', 'Stars') + '</th></tr></thead><tbody>' +
          keys.map(function (k) { var r = done[k] || {}, st = Math.min(3, whole(r.stars)); return '<tr><td>' + E(NBBooks.label(k)) + '</td><td>' + num(whole(r.score || r.bestScore)) + '</td><td>' + num(Math.min(100, whole(r.accuracy))) + T('٪', '%') + '</td><td class="st">' + '★'.repeat(st) + '<i>' + '★'.repeat(3 - st) + '</i></td></tr>'; }).join('') + '</tbody></table>' : '<p>' + T('لا توجد دروس مكتملة بعد.', 'No lessons done yet.') + '</p>') +
        (miss.length ? '<h2>' + T('كلمات للمراجعة', 'Words to review') + '</h2><div class="ws">' + miss.map(function (m) { return '<div><b dir="rtl" lang="ar">' + E(m.word) + '</b><small>' + E(NBBooks.label(m.lessonId)) + '</small></div>'; }).join('') + '</div>' : '') +
        '<footer><span>' + T('توقيع المعلم', "Teacher's signature") + '</span><span>' + T('توقيع ولي الأمر', "Parent's signature") + '</span></footer></main></body></html>';
    },
    print: function (id) {
      var s = studentManager.getStudent(id); if (!s) return;
      var w = g.open('', '_blank');
      if (!w) { NBToast(i18n.t('toast_popup_blocked'), 'bad'); return; }
      w.document.write(this.html(s)); w.document.close();
      var go = function () { w.focus(); w.print(); };
      if (w.document.fonts && w.document.fonts.ready) w.document.fonts.ready.then(function () { setTimeout(go, 250); }); else setTimeout(go, 600);
    }
  };
})(window);
