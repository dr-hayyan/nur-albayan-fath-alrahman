/* Teacher corner: printable worksheets from the words of both books, class games, and classroom activities. */
(function (g) {
  'use strict';
  var P = g.NBPage, W = g.NBW, T = P.T, esc = P.esc, num = P.num, icon = g.NBIcon, root, st = { book: 'nur', type: 'missing', unit: '', count: 10, level: 0, key: false }, sheet = [];
  var TYPES = {
    missing: ['الحرف الناقص', 'Missing letter', 'اختر الحرف الناقص من الحروف المعروضة، واكتبه في الفراغ لتكتمل الكلمة.', 'Choose the missing letter from the ones shown and write it in the blank.'],
    haraka: ['تسمية الحركة', 'Name the vowel mark', 'اكتب اسم حركة الحرف الذي تحته خط: فتحة أو ضمة أو كسرة أو سكون أو تنوين.', 'Write the name of the mark on the underlined letter: fatha, damma, kasra, sukoon or tanween.'],
    madd: ['حروف المدّ', 'Madd letters', 'اقرأ الكلمة، وضع دائرة حول كل حرف مدّ، ثم اكتب عدد حروف المدّ.', 'Read the word, circle each madd letter, then write how many there are.'],
    build: ['ترتيب حروف الكلمة', 'Order the letters', 'رتّب الحروف واكتب الكلمة صحيحة.', 'Put the letters in order and write the word correctly.'],
    split: ['تفكيك الكلمة', 'Split the word', 'اكتب حروف الكلمة منفصلة، كل حرف بحركته في مربع.', 'Write the letters of the word separately, one in each box with its mark.'],
    copy: ['كتابة الكلمة', 'Copy the word', 'اقرأ الكلمة، ثم اكتبها ثلاث مرات بخط واضح مع حركاتها.', 'Read the word, then write it three times clearly with its marks.']
  };
  var ACTS = [
    { id: 1, m: 10, ar: ['القراءة بالتناوب', 'تحسين الطلاقة والدقة في قراءة الكلمات المشكولة.', 'بطاقات كلمات أو صفحة الدرس', ['اعرض كلمة من الدرس على الشاشة أو البطاقة.', 'يقرأ الطالب الأول الكلمة بصوت واضح، ثم يعيدها الصف جماعيًا.', 'انتقل إلى طالب آخر لكلمة جديدة.', 'صحّح الخطأ بإعادة قراءة الكلمة صحيحة أمام الطالب مرة، ثم يعيدها هو.']],
      en: ['Turn-taking reading', 'Build fluency and accuracy reading vowelled words.', 'Word cards or the lesson page', ['Show a word from the lesson on screen or on a card.', 'The first student reads it aloud, then the class repeats it together.', 'Move to another student for a new word.', 'Correct a mistake by reading the word correctly once, then ask the student to repeat it.']] },
    { id: 2, m: 10, ar: ['صياد الحركات', 'التمييز بين الفتحة والضمة والكسرة والسكون.', 'سبورة وأقلام ملونة', ['اكتب خمس كلمات على السبورة بلا تلوين.', 'اطلب من كل طالب أن يأتي ويلوّن الحرف الذي عليه الحركة المحددة.', 'يسمّي الطالب الحركة بصوت مسموع.', 'يناقش الصف الإجابة قبل الانتقال للكلمة التالية.']],
      en: ['Mark hunter', 'Tell fatha, damma, kasra and sukoon apart.', 'Board and coloured markers', ['Write five words on the board without colour.', 'Ask each student to come up and colour the letter with the named mark.', 'The student says the name of the mark aloud.', 'The class checks the answer before the next word.']] },
    { id: 3, m: 8, ar: ['عدّ المقاطع بالتصفيق', 'تقسيم الكلمة إلى مقاطع وربطها بالحركات القصيرة.', 'بطاقات كلمات', ['اقرأ الكلمة ببطء وصفّق مع كل مقطع.', 'اطلب من الطلاب عدّ التصفيقات وكتابة الرقم.', 'اكشف الكلمة وأشر إلى كل حركة قصيرة وتنوين فيها.', 'كرر بكلمات أطول تدريجيًا.']],
      en: ['Clap the syllables', 'Split a word into syllables and link them to short vowels.', 'Word cards', ['Read the word slowly and clap once per syllable.', 'Ask students to count the claps and write the number.', 'Reveal the word and point to each short vowel and tanween in it.', 'Repeat with gradually longer words.']] },
    { id: 4, m: 10, ar: ['تلوين حروف المدّ', 'التعرف على حروف المدّ الثلاثة وما قبلها.', 'ورقة عمل «حروف المدّ» وأقلام ملونة', ['وزّع ورقة العمل من هذه الصفحة.', 'يضع الطلاب دائرة حول كل حرف مدّ.', 'اسأل: ما الحركة التي قبل حرف المدّ؟', 'راجع الإجابات مع مفتاح الإجابة.']],
      en: ['Circle the madd letters', 'Recognise the three madd letters and the mark before each.', 'The "Madd letters" worksheet and coloured pencils', ['Hand out the worksheet from this page.', 'Students circle each madd letter.', 'Ask: which mark comes before the madd letter?', 'Check answers with the answer key.']] },
    { id: 5, m: 12, ar: ['ذاكرة البطاقات الورقية', 'ربط الكلمة المشكولة بصورتها بلا تشكيل.', 'بطاقات مزدوجة (مشكولة وغير مشكولة)', ['اطبع أو اكتب كل كلمة على بطاقتين: بالتشكيل وبدونه.', 'اقلب البطاقات على الطاولة.', 'يقلب الطلاب بطاقتين بالتناوب ويقرؤون الكلمتين.', 'يحتفظ بالزوج من يطابقهما بشكل صحيح.']],
      en: ['Paper memory cards', 'Link a vowelled word with its plain form.', 'Paired cards (vowelled and plain)', ['Print or write each word on two cards: with and without marks.', 'Place the cards face down on the table.', 'Students turn over two cards in turn and read both words.', 'A student who matches them correctly keeps the pair.']] },
    { id: 6, m: 10, ar: ['ركّب الكلمة بالبطاقات', 'تركيب الكلمة من حروفها المفصولة بحركاتها.', 'بطاقات حروف مع حركاتها', ['اكتب حروف كل كلمة على بطاقات منفصلة وامزجها.', 'يرتب الطالب البطاقات ليكوّن الكلمة.', 'يقرأ الكلمة ويقارنها بالنموذج.', 'يزيد طول الكلمات كلما أتقن الطالب.']],
      en: ['Build the word with cards', 'Assemble a word from separate lettered cards with their marks.', 'Letter cards with marks', ['Write the letters of each word on separate cards and mix them.', 'The student arranges the cards to make the word.', 'They read the word and compare it with the model.', 'Increase word length as the student improves.']] },
    { id: 7, m: 8, ar: ['الحرف الناقص شفهيًا', 'تدريب الانتباه لشكل الحرف ونطقه.', 'سبورة', ['اكتب كلمة وأخفِ أحد حروفها بورقة صغيرة.', 'اطلب من الطلاب نطق الحرف الناقص.', 'اكشف الورقة للتأكد.', 'اطلب من الطلاب كلمات أخرى فيها الحرف نفسه.']],
      en: ['Missing letter, spoken', 'Train attention to letter shape and sound.', 'Board', ['Write a word and cover one letter with a small paper.', 'Ask students to say the missing letter.', 'Lift the paper to check.', 'Have students suggest other words with the same letter.']] },
    { id: 8, m: 15, ar: ['الإملاء المشكول', 'ربط السماع بالكتابة الصحيحة مع التشكيل.', 'دفاتر وأقلام', ['اقرأ ثماني كلمات من الدرس ببطء وبصوت واضح.', 'يكتب الطلاب كل كلمة مع حركاتها.', 'اعرض الكلمات الصحيحة على الشاشة.', 'يصحّح كل طالب ورقته ويعدّ الأخطاء.']],
      en: ['Vowelled dictation', 'Link hearing to correct writing with marks.', 'Notebooks and pens', ['Read eight words from the lesson slowly and clearly.', 'Students write each word with its marks.', 'Show the correct words on screen.', 'Each student checks their own page and counts mistakes.']] },
    { id: 9, m: 10, ar: ['مراجعة الكلمات المتعثرة', 'علاج الكلمات التي تكرر فيها الخطأ.', 'سجل الطالب في المنصة', ['افتح «سجل الطالب» وانظر قسم «الكلمات المتعثرة».', 'اقرأ الكلمات مع الطالب مرتين.', 'ثم يلعب الطالب لعبة «الكلمات المتعثرة» دقائق قليلة.', 'سجّل التحسن في الأسبوع التالي.']],
      en: ['Review of missed words', 'Work on words the student keeps getting wrong.', "The student's record in the platform", ['Open the student record and look at "Missed words".', 'Read the words with the student twice.', 'Then the student plays Missed Words for a few minutes.', 'Note the improvement the following week.']] },
    { id: 10, m: 6, ar: ['سباق القراءة', 'تنافس ودي على سرعة القراءة الصحيحة.', 'ساعة أو مؤقت وسبورة', ['قسّم الصف إلى فريقين.', 'تظهر كلمة، ويقرؤها أول فريق يرفع يده قراءة صحيحة.', 'تُحسب نقطة للقراءة الصحيحة فقط.', 'غيّر الأدوار كل خمس كلمات.']],
      en: ['Team race', 'A friendly contest on fast, correct reading.', 'Timer and board', ['Split the class into two teams.', 'A word appears, and the first team to raise a hand reads it correctly.', 'A point is given for correct reading only.', 'Swap turns every five words.']] },
    { id: 11, m: 10, ar: ['اسأل زميلك', 'تثبيت القاعدة بالشرح للآخرين.', 'بطاقات أسئلة من ورقة العمل', ['يعمل الطلاب في أزواج.', 'يسأل كل طالب زميله سؤالًا من ورقة العمل شفهيًا.', 'يشرح الإجابة بكلماته.', 'يتناوبان بعد كل سؤال.']],
      en: ['Ask your partner', 'Fix a rule by explaining it to someone else.', 'Question cards from the worksheet', ['Students work in pairs.', 'Each asks the partner a worksheet question aloud.', 'The partner explains the answer in their own words.', 'They swap after each question.']] },
    { id: 12, m: 5, ar: ['بطاقة الخروج', 'قياس ما تعلمه الطلاب في نهاية الحصة.', 'ورقة صغيرة', ['اكتب ثلاث كلمات من درس اليوم.', 'يكتب كل طالب الحركة أو عدد المقاطع المطلوب لكل كلمة.', 'اجمع الأوراق عند الخروج.', 'راجعها لاختيار نقطة البداية في الحصة القادمة.']],
      en: ['Exit ticket', 'Measure what students learned by the end of the lesson.', 'A small slip of paper', ['Write three words from today\'s lesson.', 'Each student writes the requested mark or syllable count for each word.', 'Collect the slips at the door.', 'Review them to choose where to start next lesson.']] }
  ];

  function book() { return NBBooks.get(st.book); }
  function make() {
    var sc = { book: st.book, unit: st.unit }, lv = st.level, max = [5, 6, 8][lv], min = lv ? 4 : 3; sheet = [];
    if (/build|split|copy/.test(st.type)) sheet = W.words(sc, st.count, function (w) { var n = W.clusters(w).length; return n >= min && n <= max; }).map(function (x) {
      var cs = W.clusters(x.w).map(function (c) { return c.c; }), sh = cs, n = 0; if (st.type === 'build') do sh = W.shuffle(cs); while (sh.join('') === x.w && n++ < 9); return { word: x.w, parts: sh };
    });
    else sheet = W.quiz(sc, st.count, lv, [st.type]).filter(function (q) { return q.skill === st.type; }).map(function (q) { return { word: q.word, q: q }; });
  }
  function rep(n, h) { return Array(n + 1).join(h); }
  function line(it) {
    if (st.type === 'build') return '<span class="ws-chips" dir="rtl">' + it.parts.map(function (p) { return '<span lang="ar">' + esc(p) + '</span>'; }).join('') + '</span><i class="ws-line full"></i>';
    if (st.type === 'split') return W.html(it.word) + '<span class="ws-boxes" dir="rtl">' + rep(it.parts.length, '<i></i>') + '</span>';
    if (st.type === 'copy') return W.html(it.word) + '<span class="ws-copy">' + rep(3, '<i class="ws-line"></i>') + '</span>';
    if (st.type === 'missing') return it.q.wordHtml + '<span class="ws-opts" dir="rtl">' + it.q.choices.map(function (c) { return c.html; }).join('') + '</span>';
    return it.q.wordHtml + '<i class="ws-line"></i>';
  }
  function answer(it) {
    if (st.type === 'build' || st.type === 'copy') return W.html(it.word); if (st.type === 'split') return '<span class="ws-chips" dir="rtl">' + it.parts.map(function (p) { return '<span lang="ar">' + esc(p) + '</span>'; }).join('') + '</span>';
    var c = it.q.choices.filter(function (o) { return o.ok; })[0]; if (st.type === 'missing') return it.q.revealHtml + '<b>' + c.html + '</b>'; if (st.type === 'haraka') return it.q.wordHtml + '<b>' + c.html + '</b>';
    return it.q.revealHtml + '<b>' + num(it.q.maddLetters.length) + '</b>';
  }
  function paper() {
    var t = TYPES[st.type], b = book(), u = b.unit(st.unit);
    if (!sheet.length) return '<p class="p-empty">' + T('لا توجد كلمات كافية لهذا الاختيار. جرّب وحدة أخرى أو مستوى آخر.', 'Not enough words for this choice. Try another unit or level.') + '</p>';
    return '<article class="wsh t-' + st.type + '"><header><img src="shared/vendor/logo-mark.png" alt="" width="52" height="48"><div><h2>' + T('ورقة عمل: ', 'Worksheet: ') + esc(T(t[0], t[1])) + '</h2><p>' + esc(b.name() + (u ? ': ' + T(u.ar, u.en) : '')) + '</p></div></header>' +
      '<p class="ws-meta"><span>' + T('الاسم', 'Name') + ' <i></i></span><span>' + T('التاريخ', 'Date') + ' <i></i></span><span class="sm">' + T('الدرجة', 'Score') + ' <i></i> ' + T('من ' + num(sheet.length), 'of ' + sheet.length) + '</span></p><p class="ws-ins">' + esc(T(t[2], t[3])) + '</p>' +
      '<ol>' + sheet.map(function (it, i) { return '<li><b class="n">' + num(i + 1) + '</b>' + line(it) + '</li>'; }).join('') + '</ol>' +
      (st.key ? '<section class="ws-key"><h3>' + T('مفتاح الإجابة', 'Answer key') + '</h3><ol>' + sheet.map(function (it, i) { return '<li><b class="n">' + num(i + 1) + '</b>' + answer(it) + '</li>'; }).join('') + '</ol></section>' : '') + '</article>';
  }
  function sel(id, label, list, v) { return '<label class="p-field">' + label + '<select id="' + id + '">' + list.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; }
  function acts() {
    return ACTS.map(function (a) { var d = P.en() ? a.en : a.ar; return '<details class="ac"><summary><b class="n">' + num(a.id) + '</b><span>' + esc(d[0]) + '<small>' + esc(d[1]) + '</small></span><em>' + T(num(a.m) + (a.m > 10 ? ' دقيقة' : ' دقائق'), a.m + ' min') + '</em></summary><div><p><b>' + T('الأدوات:', 'You need:') + '</b> ' + esc(d[2]) + '</p><ol>' + d[3].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div></details>'; }).join('');
  }
  function render() {
    if (!root) return; var b = book(), cls = NBGameList.all.filter(function (x) { return x.cat === 'class' && !x.go; }), open = Array.prototype.map.call(root.querySelectorAll('details'), function (d) { return d.open; });
    root.innerHTML = '<div class="pg-title no-print"><h1>' + T('ركن المعلم', 'Teacher corner') + '</h1><p>' + T('أوراق عمل جاهزة للطباعة، وألعاب للصف كله، وأنشطة سهلة التنفيذ.', 'Worksheets ready to print, games for the whole class, and simple activities.') + '</p></div>' +
      '<div class="tc-row no-print"><button type="button" class="p-btn l" data-do="students">' + icon('students', 20) + T('إدارة الطلاب', 'Manage students') + '</button><a class="p-btn l" href="profile.html">' + icon('report', 20) + T('سجل الطالب', 'Student record') + '</a><a class="p-btn l" href="test.html">' + icon('test', 20) + T('الاختبارات والشهادات', 'Tests and certificates') + '</a></div>' +
      '<section class="no-print"><h2 class="pg-h2">' + T('أوراق العمل', 'Worksheets') + '</h2><div class="p-card"><div class="tc-form">' +
      sel('w-book', T('الكتاب', 'Book'), NBBooks.list.map(function (x) { return [x.id, x.name()]; }), st.book) + sel('w-unit', T('الوحدة', 'Unit'), [['', T('كل الكتاب', 'The whole book')]].concat(b.units.map(function (u) { return [u.id, T(u.ar, u.en)]; })), st.unit) + sel('w-type', T('نوع التمرين', 'Exercise'), Object.keys(TYPES).map(function (k) { return [k, T(TYPES[k][0], TYPES[k][1])]; }), st.type) +
      sel('w-count', T('عدد الأسئلة', 'Questions'), [8, 10, 12, 16, 20].map(function (n) { return [n, num(n)]; }), st.count) + sel('w-level', T('المستوى', 'Level'), [[0, T('سهل', 'Easy')], [1, T('متوسط', 'Medium')], [2, T('صعب', 'Hard')]], st.level) +
      '<label class="tc-key"><input type="checkbox" id="w-key"' + (st.key ? ' checked' : '') + '><span>' + T('أضف مفتاح الإجابة', 'Add the answer key') + '</span></label></div><div class="tc-btns"><button type="button" class="p-btn" data-a="new">' + icon('again', 20) + T('أنشئ ورقة جديدة', 'Make a new sheet') + '</button><button type="button" class="p-btn n" data-a="print">' + icon('print', 20) + T('اطبع أو احفظ PDF', 'Print or save as PDF') + '</button></div></div></section><div id="ws">' + paper() + '</div>' +
      '<section class="no-print"><h2 class="pg-h2">' + T('ألعاب للصف كله', 'Games for the whole class') + '</h2><div class="gc-grid">' + cls.map(function (x) { return '<a class="gc" href="games.html?book=' + st.book + '&g=' + x.id + '"><span class="gc-ic gk-class" aria-hidden="true">' + icon(x.icon, 34) + '</span><span class="gc-tx"><b>' + esc(NBGameList.name(x)) + '</b><small>' + esc(NBGameList.line(x)) + '</small></span></a>'; }).join('') + '</div></section>' +
      '<section class="no-print"><h2 class="pg-h2">' + T('أنشطة صفية', 'Classroom activities') + '</h2><div class="ac-list">' + acts() + '</div></section>';
    root.querySelectorAll('details').forEach(function (d, i) { d.open = !!open[i]; });
  }
  P.start(render);
  document.addEventListener('DOMContentLoaded', function () {
    st.book = NBBooks.get(P.query('book') || P.get('nb_gx_book', 'nur')).id; make(); root = document.getElementById('tc-root');
    root.addEventListener('change', function (e) {
      var id = e.target.id, v = e.target.value; if (!/^w-/.test(id)) return;
      if (id === 'w-key') { st.key = e.target.checked; document.getElementById('ws').innerHTML = paper(); return; }
      if (id === 'w-book') { st.book = v; st.unit = ''; P.set('nb_gx_book', v); } else if (id === 'w-unit') st.unit = v; else if (id === 'w-type') st.type = v; else if (id === 'w-count') st.count = +v; else st.level = +v;
      make(); if (id === 'w-book') { render(); document.getElementById(id).focus(); } else document.getElementById('ws').innerHTML = paper();
    });
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.getAttribute('data-a') === 'print') g.print(); else { make(); document.getElementById('ws').innerHTML = paper(); NBFx.snd('flip'); document.getElementById('ws').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); } });
    render();
  });
})(window);
