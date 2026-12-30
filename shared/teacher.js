/* Teacher page: printable worksheets from the lesson words, and classroom activities. */
(function () {
  'use strict';
  var X = {
    ar: {
      title: 'إدارة المعلم', lead: 'أوراق عمل قابلة للطباعة من كلمات الدروس، مع مفتاح الإجابة، وأنشطة صفية جاهزة.', home: 'الرئيسية', lang: 'English', gamesNav: 'الألعاب', maddList: 'حروف المدّ', noMadd: 'لا يوجد حرف مدّ',
      ws: 'مولّد أوراق العمل', type: 'نوع التمرين', unit: 'المحتوى', all: 'كل الدروس', count: 'عدد الأسئلة', level: 'المستوى', gen: 'إنشاء ورقة جديدة', print: 'طباعة', key: 'إظهار مفتاح الإجابة',
      easy: 'سهل', medium: 'متوسط', hard: 'صعب', name: 'الاسم', date: 'التاريخ', score: 'الدرجة',
      types: { missing: 'الحرف الناقص', haraka: 'تسمية الحركة', syllables: 'عدّ المقاطع', madd: 'حروف المدّ', build: 'ترتيب حروف الكلمة' },
      ins: {
        missing: 'اكتب الحرف الناقص في المكان الفارغ ليكتمل الكلمة. اختر من بين الحروف المعروضة.',
        haraka: 'اكتب اسم الحركة (فتحة أو ضمة أو كسرة أو سكون أو تنوين) على الحرف المسطّر.',
        syllables: 'اقرأ الكلمة، ثم اكتب عدد مقاطعها.',
        madd: 'اقرأ الكلمة، ثم اكتب عدد حروف المدّ فيها، وضع دائرة حول كل حرف مدّ.',
        build: 'رتّب الحروف المفصولة وأعد كتابة الكلمة صحيحة.'
      },
      answerKey: 'مفتاح الإجابة', acts: 'أنشطة صفية', mins: 'دقيقة', goal: 'الهدف', how: 'الخطوات', mats: 'الأدوات',
      worksheetTitle: 'ورقة عمل'
    },
    en: {
      title: 'Teacher Management', lead: 'Printable worksheets built from the lesson words, with an answer key, plus ready classroom activities.', home: 'Home', lang: 'العربية', gamesNav: 'Games', maddList: 'Madd letters', noMadd: 'No madd letters',
      ws: 'Worksheet Generator', type: 'Exercise type', unit: 'Content', all: 'All lessons', count: 'Questions', level: 'Level', gen: 'New worksheet', print: 'Print', key: 'Show answer key',
      easy: 'Easy', medium: 'Medium', hard: 'Hard', name: 'Name', date: 'Date', score: 'Score',
      types: { missing: 'Missing letter', haraka: 'Name the vowel mark', syllables: 'Count the syllables', madd: 'Madd letters', build: 'Order the letters' },
      ins: {
        missing: 'Write the missing letter in the blank to complete the word. Choose from the letters shown.',
        haraka: 'Write the name of the mark (fatha, damma, kasra, sukoon or tanween) on the underlined letter.',
        syllables: 'Read the word, then write how many syllables it has.',
        madd: 'Read the word, then write how many madd letters it has, and circle each one.',
        build: 'Put the separated letters in order and write the word correctly.'
      },
      answerKey: 'Answer key', acts: 'Classroom Activities', mins: 'min', goal: 'Goal', how: 'Steps', mats: 'Materials',
      worksheetTitle: 'Worksheet'
    }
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
    { id: 7, m: 8, ar: ['الحرف الناقص شفهيًا', 'تدريب الانتباه لشكل الحرف ونطقه.', 'سبورة', ['اكتب كلمة وأخفِ أحد حروفها بورقة صغيرة.', 'اطلب من الطلاب نطق الحرف الناقص.', 'اكشف الورقة للتأكد.', 'اجعل الطلاب يقترحون كلمات بنفس الحرف.']],
      en: ['Missing letter, spoken', 'Train attention to letter shape and sound.', 'Board', ['Write a word and cover one letter with a small paper.', 'Ask students to say the missing letter.', 'Lift the paper to check.', 'Have students suggest other words with the same letter.']] },
    { id: 8, m: 15, ar: ['الإملاء المشكول', 'ربط السماع بالكتابة الصحيحة مع التشكيل.', 'دفاتر وأقلام', ['اقرأ ثماني كلمات من الدرس ببطء وبصوت واضح.', 'يكتب الطلاب كل كلمة مع حركاتها.', 'اعرض الكلمات الصحيحة على الشاشة.', 'يصحّح كل طالب ورقته ويعدّ الأخطاء.']],
      en: ['Vowelled dictation', 'Link hearing to correct writing with marks.', 'Notebooks and pens', ['Read eight words from the lesson slowly and clearly.', 'Students write each word with its marks.', 'Show the correct words on screen.', 'Each student checks their own page and counts mistakes.']] },
    { id: 9, m: 10, ar: ['مراجعة العثرات', 'علاج الكلمات التي تكرر فيها الخطأ.', 'سجل الطالب في المنصة', ['افتح «سجل الطالب» وانظر قسم «كلمات تحتاج مراجعة».', 'اقرأ الكلمات مع الطالب مرتين.', 'ثم يلعب الطالب «مراجعة الأخطاء» دقائق قليلة.', 'سجّل التحسن في الأسبوع التالي.']],
      en: ['Mistake review', 'Work on words the student keeps getting wrong.', "The student's record in the platform", ['Open the student record and look at "Words to review".', 'Read the words with the student twice.', 'Then the student plays Mistake Review for a few minutes.', 'Note the improvement the following week.']] },
    { id: 10, m: 6, ar: ['سباق الفرق', 'تنافس ودي على سرعة القراءة الصحيحة.', 'ساعة أو مؤقت وسبورة', ['قسّم الصف إلى فريقين.', 'تظهر كلمة، ويقرؤها أول فريق يرفع يده قراءة صحيحة.', 'تُحسب نقطة للقراءة الصحيحة فقط.', 'غيّر الأدوار كل خمس كلمات.']],
      en: ['Team race', 'A friendly contest on fast, correct reading.', 'Timer and board', ['Split the class into two teams.', 'A word appears, and the first team to raise a hand reads it correctly.', 'A point is given for correct reading only.', 'Swap turns every five words.']] },
    { id: 11, m: 10, ar: ['اسأل زميلك', 'تثبيت القاعدة بالشرح للآخرين.', 'بطاقات أسئلة من ورقة العمل', ['يعمل الطلاب في أزواج.', 'يسأل كل طالب زميله سؤالًا من ورقة العمل شفهيًا.', 'يشرح الإجابة بكلماته.', 'يتناوبان بعد كل سؤال.']],
      en: ['Ask your partner', 'Fix a rule by explaining it to someone else.', 'Question cards from the worksheet', ['Students work in pairs.', 'Each asks the partner a worksheet question aloud.', 'The partner explains the answer in their own words.', 'They swap after each question.']] },
    { id: 12, m: 5, ar: ['بطاقة الخروج', 'قياس ما تعلمه الطلاب في نهاية الحصة.', 'ورقة صغيرة', ['اكتب ثلاث كلمات من درس اليوم.', 'يكتب كل طالب الحركة أو عدد المقاطع المطلوب لكل كلمة.', 'اجمع الأوراق عند الخروج.', 'راجعها لاختيار نقطة البداية في الحصة القادمة.']],
      en: ['Exit ticket', 'Measure what students learned by the end of the lesson.', 'A small slip of paper', ['Write three words from today\'s lesson.', 'Each student writes the requested mark or syllable count for each word.', 'Collect the slips at the door.', 'Review them to choose where to start next lesson.']] }
  ];
  var st = { type: 'missing', scope: 'all', count: 10, level: 'easy', key: false, ws: null };
  function lang() { try { return i18n.getLocale() === 'en' ? 'en' : 'ar'; } catch (_) { return 'ar'; } }
  function T() { return X[lang()]; }
  function num(n) { n = String(n); return lang() === 'ar' ? n.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function generate() {
    var A = NBArcade._t, lv = { easy: 0, medium: 1, hard: 2 }[st.level];
    var pool = A.poolOf(st.scope).filter(A.ok);
    var longer = pool.filter(function (x) { return A.clusters(x.w).length >= 3; }); if (longer.length >= 30) pool = longer;
    var items = [], used = {};
    for (var i = 0; i < st.count * 4 && items.length < st.count; i++) {
      var q;
      if (st.type === 'build') {
        var it = pool[Math.floor(Math.random() * pool.length)], cs = A.clusters(it.w);
        if (used[it.w] || cs.length < (lv === 0 ? 3 : 4) || cs.length > (lv === 0 ? 4 : lv === 1 ? 5 : 8)) continue;
        var sh = A.shuffle(cs.map(function (c) { return c.c; })), n = 0; while (sh.join('') === cs.map(function (c) { return c.c; }).join('') && n++ < 8) sh = A.shuffle(sh);
        used[it.w] = 1; items.push({ type: 'build', word: it.w, parts: sh }); continue;
      }
      q = A.makeQ(st.type, pool, lv); if (!q || used[q.word]) continue; used[q.word] = 1; items.push({ type: st.type, q: q });
    }
    st.ws = items;
  }
  function wsHtml() {
    var t = T(), h = '';
    if (!st.ws) return '<p class="pf-empty">' + esc(t.gen) + '</p>';
    h += '<div class="ws-sheet"><div class="ws-head"><h3>' + esc(t.worksheetTitle) + ': ' + esc(t.types[st.type]) + '</h3><div class="ws-meta"><span>' + esc(t.name) + ': ________________</span><span>' + esc(t.date) + ': ____________</span><span>' + esc(t.score) + ': ____ / ' + num(st.ws.length) + '</span></div></div><p class="ws-ins">' + esc(t.ins[st.type]) + '</p><ol class="ws-list">';
    st.ws.forEach(function (it, i) {
      var A = NBArcade._t, line = '';
      if (it.type === 'build') line = '<span class="ws-chips">' + it.parts.map(function (p) { return '<span class="ws-chip" dir="rtl" lang="ar">' + esc(p) + '</span>'; }).join('') + '</span><span class="ws-line"></span>';
      else if (it.type === 'missing') line = it.q.wordHtml + '<span class="ws-opts">' + it.q.choices.map(function (c) { return c.html; }).join('') + '</span>';
      else if (it.type === 'haraka') line = it.q.wordHtml.replace(/ar-hl/g, 'ar-hl ws-u') + '<span class="ws-line"></span>';
      else line = it.q.wordHtml + '<span class="ws-line"></span>';
      h += '<li' + (it.type === 'build' ? ' class="ws-li-build"' : '') + '>' + line + '</li>';
    });
    h += '</ol>';
    if (st.key) {
      h += '<div class="ws-key"><h4>' + esc(t.answerKey) + '</h4><ol>' + st.ws.map(function (it) {
        if (it.type === 'build') return '<li><span class="ar-word" dir="rtl">' + esc(it.word) + '</span></li>';
        var ans = it.q.choices.filter(function (c) { return c.ok; })[0];
        var txt = it.type === 'madd' ? (it.q.revealHtml || it.q.wordHtml) + ' <span class="ws-knote">' + esc(it.q.maddLetters && it.q.maddLetters.length ? t.maddList + ': ' + it.q.maddLetters.join(' ') : t.noMadd) + '</span>'
          : it.type === 'haraka' ? '<span class="ws-knote">' + esc(String(it.q.explain).split(/\s+/).pop()) + '</span> ' + esc(it.q.word)
          : it.type === 'missing' ? (ans ? ans.html : '') + ' <span class="ws-knote">' + esc(it.q.word) + '</span>'
          : ans ? ans.html : '';
        return '<li>' + txt + '</li>';
      }).join('') + '</ol></div>';
    }
    return h + '</div>';
  }
  function actsHtml() {
    var t = T(), l = lang();
    return ACTS.map(function (a) {
      var d = a[l];
      return '<article class="ac-card"><h3>' + num(a.id) + '. ' + esc(d[0]) + '</h3><p class="ac-m">' + num(a.m) + ' ' + esc(t.mins) + '</p><p><b>' + esc(t.goal) + ':</b> ' + esc(d[1]) + '</p><p><b>' + esc(t.mats) + ':</b> ' + esc(d[2]) + '</p><p><b>' + esc(t.how) + ':</b></p><ol>' + d[3].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></article>';
    }).join('');
  }
  function units() {
    var t = T(), h = '<option value="all">' + esc(t.all) + '</option>';
    NBCatalog.units.forEach(function (u) { if (u.from !== undefined) h += '<option value="' + u.id + '"' + (st.scope === u.id ? ' selected' : '') + '>' + esc(lang() === 'ar' ? u.ar : u.en) + '</option>'; });
    return h;
  }
  function render() {
    var t = T(), root = document.getElementById('tc-root');
    document.title = t.title; document.documentElement.lang = lang();
    document.getElementById('tc-home').textContent = t.home; document.getElementById('tc-lang').textContent = t.lang;
    var gm=document.getElementById('tc-games'); if(gm) gm.textContent = t.gamesNav;
    var types = ['missing', 'haraka', 'madd', 'build'];
    var h = '<h1>' + esc(t.title) + '</h1><p class="gx-lead">' + esc(t.lead) + '</p><section class="pf-card ws-ctl"><h2>' + esc(t.ws) + '</h2><div class="ws-form">' +
      '<label>' + esc(t.type) + '<select id="tc-type">' + types.map(function (k) { return '<option value="' + k + '"' + (st.type === k ? ' selected' : '') + '>' + esc(t.types[k]) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + esc(t.unit) + '<select id="tc-scope">' + units() + '</select></label>' +
      '<label>' + esc(t.count) + '<select id="tc-count">' + [8, 10, 15, 20].map(function (n) { return '<option value="' + n + '"' + (st.count === n ? ' selected' : '') + '>' + num(n) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + esc(t.level) + '<select id="tc-level">' + ['easy', 'medium', 'hard'].map(function (k) { return '<option value="' + k + '"' + (st.level === k ? ' selected' : '') + '>' + esc(t[k]) + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="ws-btns"><button type="button" class="gx-btn" id="tc-gen">' + esc(t.gen) + '</button><button type="button" class="gx-btn gx-btn-light" id="tc-print">' + esc(t.print) + '</button><label class="ws-chk"><input type="checkbox" id="tc-key"' + (st.key ? ' checked' : '') + '> ' + esc(t.key) + '</label></div></section>' +
      '<div id="tc-sheet">' + wsHtml() + '</div><h2 class="ac-h">' + esc(t.acts) + '</h2><div class="ac-grid">' + actsHtml() + '</div>';
    root.innerHTML = h;
  }
  function init() {
    var root = document.getElementById('tc-root');
    root.addEventListener('change', function (e) {
      var id = e.target.id;
      if (id === 'tc-type') st.type = e.target.value; else if (id === 'tc-scope') st.scope = e.target.value; else if (id === 'tc-count') st.count = +e.target.value; else if (id === 'tc-level') st.level = e.target.value;
      else if (id === 'tc-key') { st.key = e.target.checked; document.getElementById('tc-sheet').innerHTML = wsHtml(); return; }
      generate(); render();
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'tc-gen') { generate(); render(); } else if (b.id === 'tc-print') window.print();
    });
    generate(); render(); window.addEventListener('nb:locale-changed', render);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var n = 0, iv = setInterval(function () { if ((window.NBArcade && window.NBWords && window.NBCatalog && window.i18n) || ++n > 100) { clearInterval(iv); init(); } }, 40);
  });
})();
