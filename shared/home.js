/* Home page: active student, the two books, quick tiles and the Ramadan countdown. */
(function (g) {
  'use strict';
  var P = NBPage, T = P.T, esc = P.esc, num = P.num;

  function studentCard() {
    var s = P.student(), h;
    if (s) {
      var rw = NBRewards.counts(), em = { star: '⭐', heart: '❤️', crown: '👑', trophy: '🏆' }, nm = { star: ['نجوم', 'Stars'], heart: ['قلوب', 'Hearts'], crown: ['تيجان', 'Crowns'], trophy: ['كؤوس', 'Trophies'] };
      h = '<section class="hm-st"><span class="hm-av" aria-hidden="true">' + esc(s.avatar || '📖') + '</span><div class="hm-sn"><b>' + T('مرحبًا', 'Welcome') + ' ' + esc(s.name) + '</b><small>' + T('مجموع النقاط', 'Total points') + ': ' + num(s.totalScore || 0) + '</small></div><div class="hm-rw">' +
        NBRewards.KINDS.map(function (k) { return '<span class="p-chip" title="' + T(nm[k][0], nm[k][1]) + '"><i aria-hidden="true">' + em[k] + '</i><b>' + num(rw[k]) + '</b><span class="sr-only">' + T(nm[k][0], nm[k][1]) + '</span></span>'; }).join('') +
        '</div><a class="p-btn l" href="profile.html">' + NBIcon('report', 20) + T('سجل الطالب', 'Student record') + '</a></section>';
    } else {
      h = '<section class="hm-st"><span class="hm-av" aria-hidden="true">' + NBIcon('student', 28) + '</span><div class="hm-sn"><b>' + T('اختر طالبًا لحفظ تقدّمه', 'Choose a student to save progress') + '</b><small>' + T('تُحفظ النقاط والدروس والألعاب باسمه على هذا الجهاز.', 'Points, lessons and games are saved under their name on this device.') + '</small></div><button type="button" class="p-btn" data-do="students">' + NBIcon('students', 20) + T('اختيار طالب', 'Choose a student') + '</button></section>';
    }
    document.getElementById('hm-student').innerHTML = h;
  }
  function tiles() {
    var count = NBGameList.all.length;
    var L = [
      ['games.html', 'game', 'الألعاب', 'Games', num(count) + ' لعبة للكتابين', count + ' games for both books'],
      ['test.html', 'test', 'اختبر نفسك', 'Test yourself', 'اختبار وشهادة فورية', 'A test and an instant certificate'],
      ['book.html', 'library', 'المكتبة', 'Library', 'صفحات الكتابين كاملة', 'Whole pages of both books'],
      ['pages/remediation.html', 'heal', 'الكلمات المتعثرة', 'Missed words', 'تدريب على ما أخطأت فيه', 'Practise the words you missed'],
      ['teacher.html', 'teacher', 'ركن المعلم', 'Teacher corner', 'أوراق عمل وأنشطة صفية', 'Worksheets and class activities'],
      ['#students', 'students', 'إدارة الطلاب', 'Students', 'إضافة ومتابعة ونسخ احتياطي', 'Add, follow and back up'],
      ['profile.html', 'report', 'سجل الطالب', 'Student record', 'النتائج والمستوى', 'Results and level'],
      ['#settings', 'gear', 'الإعدادات', 'Settings', 'الصوت والخط والدرس', 'Sound, font and lesson']
    ];
    document.getElementById('hm-tiles').innerHTML = L.map(function (x) {
      var in_ = '<span class="ls-ti" aria-hidden="true">' + NBIcon(x[1], 26) + '</span><span class="ls-tt"><b>' + T(x[2], x[3]) + '</b><small>' + T(x[4], x[5]) + '</small></span>';
      return x[0].charAt(0) === '#' ? '<button type="button" class="ls-tile" data-do="' + x[0].slice(1) + '">' + in_ + '</button>' : '<a class="ls-tile" href="' + x[0] + '">' + in_ + '</a>';
    }).join('');
  }

  /* ---- Ramadan: found from the Umm al-Qura calendar, so it stays right every year ---- */
  function hijri(d) {
    var o = {}; new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d).forEach(function (p) { o[p.type] = parseInt(p.value, 10); }); return o;
  }
  var ram = null;
  function findRamadan() {
    try {
      var d = new Date(); d.setHours(0, 0, 0, 0); var h = hijri(d);
      if (h.month === 9) return { now: true, day: h.day, year: h.year };
      for (var i = 1; i < 370; i++) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i), k = hijri(x); if (k.month === 9 && k.day === 1) return { at: x, year: k.year }; }
    } catch (e) {}
    return null;
  }
  function ramadan() {
    ram = ram || findRamadan(); if (!ram) return;
    document.getElementById('hm-ram').hidden = false;
    var h = document.getElementById('rm-title'), p = document.getElementById('rm-text'), c = document.getElementById('rm-clock');
    if (ram.now) {
      h.textContent = T('رمضان مبارك، تقبّل الله منا ومنكم', 'Ramadan Mubarak, may Allah accept from us and from you');
      p.textContent = T('اليوم ' + num(ram.day) + ' من رمضان ' + num(ram.year) + ' هـ، فاجعل لك وردًا من القرآن كل يوم.', 'Day ' + ram.day + ' of Ramadan ' + ram.year + ' AH. Keep a daily portion of the Quran.'); c.innerHTML = ''; return;
    }
    var s = Math.max(0, Math.floor((ram.at - Date.now()) / 1000)), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60], n = [T('يوم', 'days'), T('ساعة', 'hours'), T('دقيقة', 'min'), T('ثانية', 'sec')];
    h.textContent = T('اللهم بلّغنا رمضان ' + num(ram.year) + ' هـ', 'O Allah, let us reach Ramadan ' + ram.year + ' AH');
    p.textContent = T('الوقت الباقي على شهر رمضان المبارك بحسب تقويم أم القرى، فاستعدّ بالقرآن والتجويد.', 'Time left until the blessed month by the Umm al-Qura calendar. Get ready with the Quran and tajweed.');
    c.innerHTML = v.map(function (x, i) { return '<div><b>' + num(x) + '</b><span>' + n[i] + '</span></div>'; }).join('');
    if (!s) ram = null;
  }

  P.start(function () {
    studentCard(); tiles(); ramadan();
    document.getElementById('hm-books').innerHTML = NBBooks.list.map(function (b) { return NBBookCard(b, true); }).join('');
  });
  setInterval(function () { if (!document.hidden) ramadan(); }, 1000);
})(window);
