/* Fath Al-Rahman: chapter map, page titles (printed page numbers 5 to 82) and transcribed lesson content.
   Printed page N is the image book/fr/f(N+1).webp. Pages without a "cards" entry open the book page itself. */
(function (g) {
  'use strict';
  var Z = '\u200d';
  var CHAPTERS = [
    { id: 'fath', ar: 'الحروف والكلمات بالفتح', en: 'Letters and Words With Fatha', from: 5, to: 14 },
    { id: 'kasr', ar: 'الكسرة', en: 'Kasra', from: 15, to: 18 },
    { id: 'damm', ar: 'الضمة', en: 'Damma', from: 19, to: 22 },
    { id: 'madd', ar: 'المدود', en: 'Madd (Vowel Lengthening)', from: 23, to: 39 },
    { id: 'tanw', ar: 'التنوين', en: 'Tanween', from: 40, to: 51 },
    { id: 'sukn', ar: 'السكون', en: 'Sukoon', from: 52, to: 58 },
    { id: 'shad', ar: 'التشديد', en: 'Shaddah', from: 59, to: 74 },
    { id: 'read', ar: 'القراءة المباشرة', en: 'Direct Reading', from: 75, to: 82 }
  ];
  var TITLES = {
    5: ['حروف الهجاء', 'The Hijaa Letters'], 6: ['أشكال الحروف', 'Letter Shapes'], 7: ['الحروف المتشابهة نطقًا وكتابةً', 'Letters That Sound or Look Alike'],
    8: ['الحروف بالفتح', 'Letters With Fatha'], 9: ['تدريبات على تجميع حرفين (المجموعة ١)', 'Joining Two Letters: Group 1'], 10: ['تدريبات على تجميع حرفين (المجموعتان ٢ و٣)', 'Joining Two Letters: Groups 2 and 3'],
    11: ['تدريبات على الحروف المرققة مع الحروف المفخمة', 'Light Letters With Heavy Letters'], 12: ['بداية تعليم الكلمات', 'Starting to Learn Words'],
    13: ['كلمات بالفتح: تدريب (١)', 'Words With Fatha: Exercise 1'], 14: ['كلمات بالفتح: تدريب (٢)', 'Words With Fatha: Exercise 2'],
    15: ['الحروف بالكسر', 'Letters With Kasra'], 16: ['مجموعات الحروف بالكسر', 'Groups of Letters With Kasra'], 17: ['كلمات بالكسر: تدريب (١)', 'Words With Kasra: Exercise 1'], 18: ['كلمات بالكسر: تدريب (٢)', 'Words With Kasra: Exercise 2'],
    19: ['الحروف بالضم', 'Letters With Damma'], 20: ['الحروف بالضم (المجموعات)', 'Letters With Damma: Groups'], 21: ['كلمات بالضم: تدريب (١)', 'Words With Damma: Exercise 1'], 22: ['كلمات بالضم: تدريب (٢)', 'Words With Damma: Exercise 2'],
    23: ['المد بالألف', 'Madd With Alif'], 24: ['مجموعات حروف المد بالألف', 'Groups of Alif Madd Letters'], 25: ['كلمات المد بالألف: تدريب (١)', 'Alif Madd Words: Exercise 1'], 26: ['كلمات المد بالألف: تدريب (٢)', 'Alif Madd Words: Exercise 2'],
    27: ['المد بالياء', 'Madd With Yaa'], 28: ['مجموعات حروف المد بالياء', 'Groups of Yaa Madd Letters'], 29: ['كلمات المد بالياء: تدريب (١)', 'Yaa Madd Words: Exercise 1'], 30: ['كلمات المد بالياء: تدريب (٢)', 'Yaa Madd Words: Exercise 2'],
    31: ['المد بالواو', 'Madd With Waw'], 32: ['مجموعات حروف المد بالواو', 'Groups of Waw Madd Letters'], 33: ['كلمات المد بالواو: تدريب (١)', 'Waw Madd Words: Exercise 1'], 34: ['كلمات المد بالواو: تدريب (٢)', 'Waw Madd Words: Exercise 2'],
    35: ['تدريبات قرآنية', 'Quranic Exercises'], 36: ['المد بسبب الهمزة: المد البدل', 'Madd Caused by Hamza: Madd Al-Badal'], 37: ['المد المتصل', 'Connected Madd'], 38: ['المد المنفصل', 'Separated Madd'], 39: ['تدريبات قرآنية', 'Quranic Exercises'],
    40: ['التنوين بالفتح', 'Tanween With Fatha'], 41: ['مجموعات التنوين بالفتح', 'Groups of Fatha Tanween'], 42: ['كلمات التنوين بالفتح: تدريب (١)', 'Fatha Tanween Words: Exercise 1'], 43: ['كلمات التنوين بالفتح: تدريب (٢)', 'Fatha Tanween Words: Exercise 2'],
    44: ['التنوين بالكسر', 'Tanween With Kasra'], 45: ['مجموعات التنوين بالكسر', 'Groups of Kasra Tanween'], 46: ['كلمات التنوين بالكسر: تدريب (١)', 'Kasra Tanween Words: Exercise 1'], 47: ['كلمات التنوين بالكسر: تدريب (٢)', 'Kasra Tanween Words: Exercise 2'],
    48: ['التنوين بالضم', 'Tanween With Damma'], 49: ['مجموعات التنوين بالضم', 'Groups of Damma Tanween'], 50: ['كلمات التنوين بالضم: تدريب (١)', 'Damma Tanween Words: Exercise 1'], 51: ['كلمات التنوين بالضم: تدريب (٢)', 'Damma Tanween Words: Exercise 2'],
    52: ['السكون', 'Sukoon'], 53: ['مجموعات الحروف الساكنة', 'Groups of Silent Letters'], 54: ['السكون: تدريب (١)', 'Sukoon: Exercise 1'], 55: ['السكون: تدريب (٢)', 'Sukoon: Exercise 2'], 56: ['اللام القمرية', 'The Moon Lam'],
    57: ['تدريبات على التهجي وقفًا', 'Spelling Drills When Stopping'], 58: ['تدريبات على التهجي وقفًا', 'Spelling Drills When Stopping'],
    59: ['التشديد بالفتح والتشديد بالفتح مع المد بالألف', 'Shaddah With Fatha, and With Alif Madd'], 60: ['كلمات التشديد بالفتح: تدريب (١)', 'Fatha Shaddah Words: Exercise 1'], 61: ['كلمات التشديد بالفتح: تدريب (٢)', 'Fatha Shaddah Words: Exercise 2'],
    62: ['التشديد بالكسر والتشديد بالكسر مع المد بالياء', 'Shaddah With Kasra, and With Yaa Madd'], 63: ['كلمات التشديد بالكسر: تدريب (١)', 'Kasra Shaddah Words: Exercise 1'], 64: ['كلمات التشديد بالكسر: تدريب (٢)', 'Kasra Shaddah Words: Exercise 2'],
    65: ['التشديد بالضم والتشديد بالضم مع المد', 'Shaddah With Damma, and With Madd'], 66: ['كلمات التشديد بالضم: تدريب (١)', 'Damma Shaddah Words: Exercise 1'], 67: ['كلمات التشديد بالضم: تدريب (٢)', 'Damma Shaddah Words: Exercise 2'],
    68: ['اللام الشمسية', 'The Sun Lam'], 69: ['المد اللازم', 'Obligatory Madd'], 70: ['تدريبات قرآنية', 'Quranic Exercises'], 71: ['التشديد مع التنوين', 'Shaddah With Tanween'],
    72: ['كلمات التشديد مع التنوين: تدريب (١)', 'Shaddah With Tanween Words: Exercise 1'], 73: ['كلمات التشديد مع التنوين: تدريب (٢)', 'Shaddah With Tanween Words: Exercise 2'], 74: ['المشدد الموقوف عليه', 'A Shaddah Letter Stopped On'],
    75: ['تدريبات للقراءة المباشرة', 'Direct Reading Drills'], 76: ['همزتا الوصل والقطع', 'Hamzat Al-Wasl and Al-Qat'],
    77: ['كلمات للقراءة المباشرة: تدريب (١)', 'Direct Reading Words: Exercise 1'], 78: ['كلمات للقراءة المباشرة: تدريب (٢)', 'Direct Reading Words: Exercise 2'], 79: ['كلمات للقراءة المباشرة: تدريب (٣)', 'Direct Reading Words: Exercise 3'], 80: ['كلمات للقراءة المباشرة: تدريب (٤)', 'Direct Reading Words: Exercise 4'],
    81: ['تدريبات قرآنية', 'Quranic Exercises'], 82: ['تدريبات قرآنية', 'Quranic Exercises']
  };
  /* ----- page 6: shapes generated from joining rules (isolated, initial, medial, final) ----- */
  var NOJOIN = 'ادذرزو';
  function forms(L) { var nj = NOJOIN.indexOf(L) >= 0; return nj ? [L, Z + L] : [L, L + Z, Z + L + Z, Z + L]; }
  var SHAPES = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  var shapeCards = SHAPES.map(function (L) { return { t: forms(L).join('  '), s: L }; });
  function pairs(a) { return a.map(function (x) { return { t: x }; }); }
  var NAMES5 = [['ا', 'ألف'], ['ء', 'همزة'], ['ب', 'باء'], ['ت', 'تاء'], ['ث', 'ثاء'], ['ج', 'جيم'], ['ح', 'حاء'], ['خ', 'خاء'], ['د', 'دال'], ['ذ', 'ذال'], ['ر', 'راء'], ['ز', 'زاي'], ['س', 'سين'], ['ش', 'شين'], ['ص', 'صاد'], ['ض', 'ضاد'], ['ط', 'طاء'], ['ظ', 'ظاء'], ['ع', 'عين'], ['غ', 'غين'], ['ف', 'فاء'], ['ق', 'قاف'], ['ك', 'كاف'], ['ل', 'لام'], ['م', 'ميم'], ['ن', 'نون'], ['ه', 'هاء'], ['و', 'واو'], ['ي', 'ياء'], ['ى', 'ياء']];
  var FT = '\u064E', TW = '\u0640';
  var P = {};
  P[5] = { note: ['يُكتب حرف الألف بدون همزة، وإذا كُتبت الهمزة فوقه تُسمّى همزة.', 'The letter alif is written without a hamza. When a hamza is written above it, it is called a hamza.'], cards: NAMES5.map(function (x) { return { t: x[0], s: x[1] }; }) };
  P[6] = { note: ['لكل حرف أربعة أشكال: منفرد، وأول الكلمة، ووسطها، وآخرها. الحروف ا د ذ ر ز و لا تتصل بما بعدها.', 'Each letter has up to four shapes: alone, at the start, in the middle and at the end. The letters ا د ذ ر ز و do not join to the letter after them.'], cards: shapeCards };
  P[7] = { note: ['اقرأ كل مجموعة وانتبه للفرق بين الحروف.', 'Read each set and notice the difference between the letters.'], secs: [
    { h: ['الحروف المتشابهة نطقًا', 'Letters that sound alike'], cards: pairs(['ت - ط - د', 'د - ض', 'و - ف', 'ء - ع', 'ث - س - ص', 'ق - ك', 'ض - ظ', 'ل - ر', 'ز - س', 'ذ - ظ - ز', 'ف - ث', 'ه - ح', 'خ - غ']) },
    { h: ['الحروف المتشابهة كتابةً', 'Letters that look alike'], cards: pairs(['ب - ت - ث', 'ر - ز', 'ط - ظ', 'ج - ح - خ', 'س - ش', 'ع - غ', 'د - ذ - ن', 'ص - ض', 'ف - ق', 'ة - ه - ـة - ـه', 'غـ - فـ']) }] };
  var R8 = [['أَ', 'بَـ', 'تَـ', 'ثَـ'], ['جَـ', 'حَـ', 'خَـ', 'دَ'], ['ذَ', 'رَ', 'زَ', 'سَـ'], ['شَـ', 'صَـ', 'ضَـ', 'طَـ'], ['ظَـ', 'عَـ', 'غَـ', 'فَـ'], ['قَـ', 'كَـ', 'لَـ', 'مَـ'], ['نَـ', 'هَـ', 'وَ', 'يَـ']];
  P[8] = { note: ['الفتحة شرطة مائلة توضع فوق الحرف، ويتم فتح الفم عند النطق بها. تُنطق الحروف مباشرة دون تركيز على اسم الحرف، مع مراعاة عدم مد الحركة. يُراعى نطق الحروف المفخمة: خَـ، صَـ، ضَـ، طَـ، ظَـ، غَـ، قَـ. ويُراعى تفخيم الراء لأنها مفتوحة، ومخرج ثَـ، ذَ، ظَـ.', 'The fatha is a slanted stroke above the letter, and the mouth opens when saying it. Say each letter directly without stressing its name, and do not stretch the vowel. Keep the heavy letters heavy. The raa is heavy because it has a fatha. Mind the articulation point of ثَـ، ذَ، ظَـ.'],
    cards: [].concat.apply([], R8).map(function (x) { return { t: x }; }) };
  var W12 = [['أَ', 'حَـ', 'أَحَـ', 'دَ', 'أَحَدَ'], ['أَ', 'خَـ', 'أَخَـ', 'ذَ', 'أَخَذَ'], ['ذَ', 'رَ', 'ذَرَ', 'أَ', 'ذَرَأَ'], ['حَـ', 'ذَ', 'حَذَ', 'رَ', 'حَذَرَ'], ['حَـ', 'سَـ', 'حَسَـ', 'دَ', 'حَسَدَ'], ['شَـ', 'جَـ', 'شَجَـ', 'رَ', 'شَجَرَ'], ['صَـ', 'بَـ', 'صَبَـ', 'رَ', 'صَبَرَ']];
  P[12] = { note: ['عند تهجي الكلمات: انطق الحرف الأول بمفرده، ثم الثاني بمفرده، ثم اجمع الحرفين معًا، ثم انطق الحرف الثالث بمفرده، ثم اجمع الأحرف الثلاثة. ويُفضَّل قراءة الكلمات مباشرة.', 'When spelling words: say the first letter alone, then the second alone, then join the two, then say the third letter alone, then join all three. Reading the words directly is preferred.'],
    cards: W12.map(function (r) { return { t: r[4], steps: r.slice(0, 4) }; }) };
  function words(s) { return s.split(' ').map(function (w) { return { t: w }; }); }
  P[13] = { cards: words('وَجَدَ وَعَدَ وَلَدَ عَدَدَ كَتَبَ كَسَبَ كَذَبَ ذَهَبَ نَزَلَ سَأَلَ حَمَلَ عَمَلَ كَتَمَ عَزَمَ سَلَفَ كَشَفَ زَعَمَ نَبَذَ أَمَرَ مَكَرَ بَلَغَ نَزَغَ غَضَبَ سَبَقَ وَرَدَ بَسَطَ خَتَمَ ظَلَمَ') };
  P[14] = { cards: words('تَرَكَ سَرَقَ فَصَلَ رَفَثَ مَرَجَ صَرَفَ شَرَحَ صَلَحَ وَقَعَ طَبَعَ شَرَعَ رَفَعَ وَسَلَكَ وَقَعَدَ وَزَهَقَ وَوَضَعَ فَمَكَثَ فَخَرَجَ فَحَشَرَ وَذَكَرَ').concat([{ t: 'أَحَدَ عَشَرَ' }, { t: 'عَبَسَ وَبَسَرَ' }, { t: 'صَبَرَ وَغَفَرَ' }, { t: 'جَعَلَ لَكَ' }]) };
  /* ----- batch 2: kasra and damma (pages 15 to 22) ----- */
  function rows(a) { return [].concat.apply([], a).map(function (x) { return { t: x }; }); }
  function steps(a) { return a.map(function (r) { return { t: r[4], steps: r.slice(0, 4) }; }); }
  P[15] = { note: ['الكسرة خط صغير مائل يوضع تحت الحرف. اضبط مقدار الحركة حتى لا يتولد منها حرف مد.', 'The kasra is a small slanted line under the letter. Keep the vowel short so that it does not turn into a madd letter.'],
    cards: rows([['إِ', 'بِـ', 'تِـ', 'ثِـ'], ['جِـ', 'حِـ', 'خِـ', 'دِ'], ['ذِ', 'رِ', 'زِ', 'سِـ'], ['شِـ', 'صِـ', 'ضِـ', 'طِـ'], ['ظِـ', 'عِـ', 'غِـ', 'فِـ'], ['قِـ', 'كِـ', 'لِـ', 'مِـ'], ['نِـ', 'هِـ', 'وِ', 'يِـ']]) };
  P[16] = { secs: [
    { h: ['المجموعة ١', 'Group 1'], cards: steps([['إِ', 'رَ', 'إِرَ', 'مَ', 'إِرَمَ'], ['حَـ', 'بِـ', 'حَبِـ', 'طَ', 'حَبِطَ'], ['خَ', 'لَـ', 'خَلَـ', 'تِ', 'خَلَتِ'], ['أَ', 'جِـ', 'أَجِـ', 'دَ', 'أَجِدَ']]) },
    { h: ['المجموعة ٢', 'Group 2'], cards: steps([['رَ', 'حِـ', 'رَحِـ', 'مَ', 'رَحِمَ'], ['سَـ', 'خِـ', 'سَخِـ', 'طَ', 'سَخِطَ'], ['رَ', 'دِ', 'رَدِ', 'فَ', 'رَدِفَ'], ['أَ', 'ذِ', 'أَذِ', 'نَ', 'أَذِنَ']]) }] };
  P[17] = { cards: words('فَرِحَ كَرِهَ لَبِثَ خَسِرَ غَضِبَ شَرِبَ وَسِعَ سَخِرَ يَئِسَ نَسِيَ شَهِدَ سَفِهَ شِيَةَ قِبَلَ عِوَجَ شِيَعِ يَشَاءِ أَثَرِ خَلَتِ بَدَتِ عَمِلَ بَخِلَ تَجِدَ غَسَقِ') };
  P[18] = { note: ['يُراعى نطق الكلمات (فَلِمَ، فَبِمَ، وَلِيَ، وَمِنَ) حيث إن الحرف الأول في كل منها زائد.', 'Mind the words (فَلِمَ، فَبِمَ، وَلِيَ، وَمِنَ): the first letter in each of them is an added letter.'],
    cards: words('فَلِمَ فَبِمَ وَلِيَ وَمِنَ وَقَعَتِ بَلَغَتِ وَعَنَتِ كَمَثَلِ قِبَلَكَ تَبِعَكَ بِبَدَنِكَ لِخَزَنَةِ عَشَرَةِ أَزِفَتِ بِعِصَمِ لَنَفِدَ').concat([{ t: 'جَهَرَ بِهِ' }, { t: 'وَجَعَلَ كَلِمَةَ' }, { t: 'لِأَهَبَ لَكِ' }, { t: 'نَزَلَ بِهِ' }]) };
  P[19] = { note: ['الضمة واو صغيرة توضع فوق الحرف. ضُمَّ الشفتين عند نطق الحرف المضموم. راجع الفتح والكسر أثناء دروس الضم.', 'The damma is a small waw above the letter. Round the lips when you say a letter with damma. Review fatha and kasra while studying damma.'],
    cards: rows([['أُ', 'بُـ', 'تُـ', 'ثُـ'], ['جُـ', 'حُـ', 'خُـ', 'دُ'], ['ذُ', 'رُ', 'زُ', 'سُـ'], ['شُـ', 'صُـ', 'ضُـ', 'طُـ'], ['ظُـ', 'عُـ', 'غُـ', 'فُـ'], ['قُـ', 'كُـ', 'لُـ', 'مُـ'], ['نُـ', 'هُـ', 'وُ', 'يُـ']]) };
  P[20] = { secs: [
    { h: ['المجموعة ١', 'Group 1'], cards: steps([['أُ', 'ذِ', 'أُذِ', 'نَ', 'أُذِنَ'], ['خَ', 'بُـ', 'خَبُ', 'ثَ', 'خَبُثَ'], ['تُ', 'طِ', 'تُطِ', 'عِ', 'تُطِعِ'], ['يَ', 'رِ', 'يَرِ', 'ثُ', 'يَرِثُ']]) },
    { h: ['المجموعة ٢', 'Group 2'], cards: steps([['جُ', 'عِـ', 'جُعِـ', 'لَ', 'جُعِلَ'], ['حُ', 'شِـ', 'حُشِـ', 'رَ', 'حُشِرَ'], ['خُ', 'لِـ', 'خُلِـ', 'قَ', 'خُلِقَ'], ['تَـ', 'جِـ', 'تَجِـ', 'دُ', 'تَجِدُ']]) }] };
  P[21] = { cards: words('هُدِيَ نُقِرَ أُفِكَ سُقِطَ سُئِلَ قُرِئَ ذُبِحَ تَصِفُ رُسُلُ تَصِلُ مَثَلُ حَصَبُ يَكُنِ كَبُرَ سُبُلَ يُهِنِ وَجُمِعَ وَنُرِيَ وُضِعَ لَقُضِيَ وَنَذَرُ وَنَضَعُ وَيَهَبُ وَحَسُنَ') };
  P[22] = { cards: words('وَمَثَلُ ءَأَلِدُ فَطُبِعَ فَبُهِتَ جَعَلَهُ لَعَلِمَهُ فَأَخَذَهُ فَأَكَلَهُ كَلِمَتُ وَفُتِحَتِ لَأَجِدُ أَحَدَهُمْ عَضُدَكَ فَبَصَرُكَ عَمَلُكَ أَعِظُكَ').concat([{ t: 'فَغَفَرَ لَهُ' }, { t: 'أَذِنَ لَهُ' }, { t: 'فَهُوَ يَصِلُ' }, { t: 'وَدَخَلَ مَعَهُ' }, { t: 'وَجَعَلَ كَلِمَةَ' }, { t: 'حَضَرَ أَحَدَكُمُ' }]) };
  /* ----- batch 3: the madd chapter (pages 23 to 38) ----- */
  function phr(s) { return s.split('|').map(function (w) { return { t: w }; }); }
  P[23] = { note: ['المد بالألف: ألف ساكنة قبلها حرف مفتوح، تُمدّ حركتين. الألف تتبع الحرف الذي قبلها: تُفخَّم بعد حروف التفخيم وتُرقَّق بعد حروف الترقيق. طريقة التهجي: (ـَا = ألف مد طبيعي حركتان). وبعد الهمزة فقط يسمى مد بدل.', 'Alif madd: a silent alif after a letter with fatha, held for two counts. The alif follows the letter before it: heavy after heavy letters, light after light ones. Spelling: (ـَا = alif madd, two counts). After a hamza only it is called madd badal.'],
    cards: rows([['بَا', 'تَا', 'ثَا', 'جَا'], ['حَا', 'خَا', 'دَا', 'ذَا'], ['رَا', 'زَا', 'سَا', 'شَا'], ['صَا', 'ضَا', 'طَا', 'ظَا'], ['عَا', 'غَا', 'فَا', 'قَا'], ['كَا', 'لَا', 'مَا', 'نَا'], ['هَا', 'وَا', 'يَا']]) };
  P[24] = { note: ['بعد تمكين حروف كل مجموعة تُقرأ كلماتها، ثم تُقرأ الكلمات مباشرة في نهاية الدرس. ركّز على تهجي حكم المد الطبيعي.', 'Once the letters of each group are secure, read its words, then read the words directly at the end of the lesson. Focus on spelling the natural madd.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'ثَا - تَا - بَا' }].concat(words('ثَانِي أَنَا يَبْلَغُ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'خَا - حَا - جَا' }].concat(words('فَخَافَ يَخَافُ يَجْدَلُ')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'ذَا - دَا - زَا - رَا' }].concat(words('أَزَاغَ صِرَاطَ عَذَابُ جِدَالًا')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سَا - شَا - صَا - ضَا' }].concat(words('عِشَارُ أَصَابَ')) }] };
  P[25] = { note: ['تدريب (١): اقرأ الكلمات مع مد الألف حركتين، وانتبه إلى تفخيم الحروف المفخمة وترقيق المرققة.', 'Exercise 1: read the words holding the alif madd for two counts, and watch the heavy and the light letters.'],
    cards: words('تَابَ طَابَ خَابَ خَافَ قَالَ زَانَ نَارٌ ذَاتَ مَالَ مَلِكُ فَاطِرُ نَافِعَةٌ نَكَالَ مَنْفَعُ أَبَانَا دُعَاءَنَا جَحِيمُ مِحْرَابُ جَوَابُ ثَلَاث خَلَاق مُقَام خُطُوط فَلَهَا بَدَنَهَا جَلَبَهَا وَضَعَهَا') };
  P[27] = { note: ['المد بالياء: ياء ساكنة قبلها حرف مكسور، مع خفض الفك السفلي لتحقيق الكسرة والمد بالياء. طريقة التهجي: (ـِي = ياء مد طبيعي حركتان). وبعد الهمزة فقط يسمى مد بدل.', 'Yaa madd: a silent yaa after a letter with kasra, keeping the lower jaw down to make the kasra and the yaa madd. Spelling: (ـِي = yaa madd, two counts). After a hamza only it is called madd badal.'],
    cards: rows([['بِي', 'تِي', 'ثِي', 'جِي'], ['حِي', 'خِي', 'دِي', 'ذِي'], ['رِي', 'زِي', 'سِي', 'شِي'], ['صِي', 'ضِي', 'طِي', 'ظِي'], ['عِي', 'غِي', 'فِي', 'قِي'], ['كِي', 'لِي', 'مِي', 'نِي'], ['هِي', 'وِي', 'يِي']]) };
  P[28] = { note: ['بعد تمكين كلمات كل مجموعة تُقرأ مباشرة في نهاية الدرس.', 'Once the words of each group are secure, read them directly at the end of the lesson.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بِي - تِي - ثِي' }].concat(words('سَبِيل تَشْرَبُ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جِي - حِي - خِي' }].concat(words('يَجِيبُ')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'ذِي - دِي - زِي - رِي' }].concat(words('شَدِيدُ نَذِير يَزِيغُ')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سِي - شِي - صِي - ضِي' }].concat(words('بَشِيرُ بَصِيرُ يَضِيقُ')) }] };
  P[29] = { note: ['تدريب (١): اقرأ الكلمات مع مد الياء حركتين، مع خفض الفك السفلي.', 'Exercise 1: read the words holding the yaa madd for two counts, with the lower jaw kept down.'],
    cards: words('يُنِيبُ حَدِيثُ بَلِيغُ وَفِي وَعِيدُ يَهِيجُ يَضِيقُ تَمِيدُ وَأَكِيدُ وَقِيلَ وَسِيقَ وَغِيضَ عَمِينَ فَكِيهِينَ مُنِيبِينَ وَتِينِ يُغِيظُ صَرِيخُ وَنَمِيرُ خَالِدِينَ عَاكِفِينَ سَاجِدِينَ فَاعِلِينَ كَاظِمِينَ سَافِلِينَ جَنَّتَيْنِ') };
  P[31] = { note: ['المد بالواو: واو ساكنة قبلها حرف مضموم، مع ضم الشفتين لتحقيق المد بالواو. طريقة التهجي: (ـُو = واو مد طبيعي حركتان). وبعد الهمزة فقط يسمى مد بدل.', 'Waw madd: a silent waw after a letter with damma, rounding the lips to make the waw madd. Spelling: (ـُو = waw madd, two counts). After a hamza only it is called madd badal.'],
    cards: rows([['بُو', 'تُو', 'ثُو', 'جُو'], ['حُو', 'خُو', 'دُو', 'ذُو'], ['رُو', 'زُو', 'سُو', 'شُو'], ['صُو', 'ضُو', 'طُو', 'ظُو'], ['عُو', 'غُو', 'فُو', 'قُو'], ['كُو', 'لُو', 'مُو', 'نُو'], ['هُو', 'وُو', 'يُو', 'ءُو']]) };
  P[36] = { note: ['المد البدل: إذا سبق حرف المد (ا - و - ي) همزة، ولم يكن بعده همزة أو سكون، يسمى مد بدل ومقداره حركتان. مثال: آمَنَ - آمَنُوا، أُوتِيَ - أُوتُوا، إِيمَانًا.', 'Madd badal: when a madd letter (alif, waw, yaa) comes after a hamza and no hamza or sukoon follows it, it is called madd badal and is held two counts. Example: آمَنَ - آمَنُوا، أُوتِيَ - أُوتُوا، إِيمَانًا.'],
    cards: words('آزَرَ آمَنَ آدَمَ إِيمَانًا أُوتِيَ أُوحَى مَآبِ أُوفِ') };
  P[37] = { note: ['المد المتصل: إذا جاءت الهمزة بعد حرف المد (ا - و - ي) في كلمة واحدة، يسمى مدًّا متصلًا، وحكمه واجب، ومقداره ٤ أو ٥ حركات. مثال: وَلَاءَ، سُوءٍ، جَاءَ.', 'Connected madd: when a hamza comes after a madd letter (alif, waw, yaa) inside one word, it is called madd muttasil. It is obligatory and held four or five counts. Example: وَلَاءَ، سُوءٍ، جَاءَ. الشاهد: فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدّ ۞ فِي كِلْمَةٍ وَذَا بِمُتَّصِلٍ يُعَدّ.'],
    cards: words('وَرَاءَ شَاءَ جَزَاءَ حُنَفَاءَ شُهَدَاءَ فُقَرَاءَ سَوَاءَ يَبْتَغُوا هَاؤُمُ سِيءَ يَسْأَلُونَكَ خَلَائِفَ بَصَائِرُ') };
  P[38] = { note: ['المد المنفصل: إذا جاء حرف المد (ا - و - ي) في آخر كلمة، وجاءت الهمزة في أول الكلمة التالية، يسمى مدًّا منفصلًا، وحكمه جائز، ومقداره ٢ أو ٤ أو ٥ حركات. مثال: يَا أَيُّهَا، بِمَا أُنْزِلَ.', 'Separated madd: when a madd letter ends a word and a hamza starts the next word, it is called madd munfasil. It is permissible and held two, four or five counts. Example: يَا أَيُّهَا، بِمَا أُنْزِلَ. الشاهد: وَإِنْ بَيْنَ كَلِمَتَيْنِ انْفَصَلْ ۞ فَوَاجِبٌ مَدُّ وَقَصْرٌ إِنْ فُصِلْ.'],
    cards: phr('وَمَا أُرِيدُ|وَمَا أَصَابَكَ|مَاذَا أَرَادَ|فِي آيَاتِنَا|يَبَنِي آدَمَ|وَمَا أَنْزَلْنَا|قَالُوا أَسَاطِيرُ|وَقَالُوا أَئِذَا|قَالُوا أُوذِينَا|هَؤُلَاءِ') };
  P[26] = { note: ['تدريب (٢): اقرأ الكلمات مع مد الألف حركتين، ثم اقرأ العبارات كاملة.', 'Exercise 2: read the words with the alif madd held two counts, then read the phrases in full.'],
    cards: words('غَافِر وَقَابِيل عِبَاد وَالِدِه شَانِئُك تُدْعُوهَا وَذَرْعَك فَذَلِكَ نَادَنَا هُدْنَاهُم وَكَوَاعِب وَتَجَاوَزُ فَعَسَى وَفَعَلْنَ وَعَسَى').concat(phr('تَابَ مَعَكَ|قَالَ لِفِتْيَتِهِ|قَالَ هِيَ عَصَايَ|فَحَشَرَ فَنَادَى|قَالَ فَاهْبِطْ|هُدْنَا سَبِيلَنَا')) };
  P[30] = { note: ['تدريب (٢) على المد بالياء: اقرأ الكلمات بمد الياء حركتين، ثم اقرأ العبارات كاملة.', 'Exercise 2 on the yaa madd: read the words with the yaa madd held two counts, then read the phrases in full.'],
    cards: words('سَنِينَ وَعِيدٍ سَبِيلٍ فَرِحِينَ جِيدِهَا مَقْعَدِ أَبَابِيلَ سَرَابِيلَ مُتَّكِئِينَ مَقَالِيدُ ظَاهِرِينَ مُعَاجِزِينَ خَاسِرِينَ نَصِيرِينَ').concat(phr('فَإِذَا لَقِيتُمُ|أُصِيبَ بِهِ|قَالَ يُوسُفُ لِأَبِيهِ|وَجَعَلَ فِيهَا رَوَاسِي|فِيهَا مَنَافِعُ وَمَشَارِبُ')) };
  P[32] = { note: ['مجموعات حروف المد بالواو: تُقرأ الحروف مع الواو (ـُو) واو مد طبيعي حركتان، ثم كلمات كل مجموعة. ووضع دائرة خالية الوسط فوق الحرف يدل على زيادته، فلا يُنطق وصلاً ولا وقفًا.', 'Waw madd letter groups: read each letter with the waw (ـُو) as a natural waw madd of two counts, then the words of each group. An empty circle above a letter marks it as extra: it is not pronounced in continuation or in pause.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بُو - تُو - ثُو' }].concat(words('بُورِكَ يَتُوبُ يَرْثُونَ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جُو - حُو - خُو' }] },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'دُو - ذُو - رُو - زُو' }].concat(words('صُدُورِ يَذُوقُوا بُرُوجَ بَرَزُوا')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سُو - شُو - صُو - ضُو' }].concat(words('رَسُولُ نَشُورُ خَلَصُوا رَضُوا')) }] };
  P[33] = { note: ['تدريب (١) على المد بالواو: اقرأ كل كلمة بمد الواو حركتين مع ضم الشفتين، ثم أعد قراءتها مباشرة.', 'Exercise 1 on the waw madd: read each word holding the waw madd two counts with the lips rounded, then read them again directly.'],
    cards: words('يَوْمَ يَقُولُ تَكُونُ أَعُوذُ بُيُوتِ ثَمُودُ أَقُولُ رَسُولُ يُوصَلَ مَلَكُوتُ يَدِينُونَ لُحُومُهَا') };
  P[34] = { note: ['تدريب (٢) على المد بالواو: كلمات وعبارات قرآنية، تُقرأ بمد الواو حركتين مع ضم الشفتين.', 'Exercise 2 on the waw madd: Quranic words and phrases read with the waw madd held two counts and the lips rounded.'],
    cards: words('يَدِينُونَ يُفْضُونَ يَدْعُونَ يَدْخُلُونَ بَرَزُوا مَكَرُوا كَفَرُوا مَرَدُوا ظَلَمُوا خَلَصُوا خَلَطُوا قَنَطُوا').concat(phr('فَرِحُوا بِهَا|وَقَاتَلُوا وَقُتِلُوا|سَبِيلَ مُوسَى|دَخَلُوا عَلَى يُوسُفَ')) };
  P[35] = { note: ['تدريبات قرآنية على المدود: تُقرأ العبارة كلمةً كلمة ثم تُجمع، مع ملاحظة المد بالواو فيها.', 'Quranic drills on the madd: read each phrase word by word, then join it, noticing the waw madd in it.'],
    cards: phr('وَقَتَلَ دَاوُودُ جَالُوتَ|وَكَانُوا لَنَا خَاشِعِينَ|لَا تَقُولُوا رَاعِنَا|وَلَا يُوثِقُ وَثَاقَهُ|وَصَابِرُوا وَرَابِطُوا|كَمَا سُئِلَ مُوسَى|فَذُوقُوا عَذَابِي وَنُذُرِ|نُودِيَ يَا مُوسَى|وَمَكَرُوا وَمَكَرَ اللَّهُ|وَحَبِطَ مَا صَنَعُوا فِيهَا|فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ') };
  P[40] = { note: ['التنوين بالفتح: فتحتان فوق الحرف، ويُرسم بعدهما ألف مد عوضًا مع جميع الحروف ما عدا الهمزة والتاء المربوطة. وعند الوقف على المنوَّن بالفتح يُنطق مد عوض حركتان، ما عدا التاء المربوطة فتكون هاءً ساكنة عند الوقف. التهجي: (باء تنوين بالفتح بًا – تاء تنوين بالفتح تًا – ثاء تنوين بالفتح ثًا ... وهكذا).', 'Fathatan: two fathas above the letter, followed by a written alif madd with every letter except the hamza and the taa marbuta. In pause, the fathatan is held as a two-count compensating madd, except the taa marbuta, which becomes a silent haa. Spelling: (baa + fathatan = baa, taa + fathatan = taa, and so on).'],
    cards: rows([['بًا', 'تًا', 'ثًا', 'جًا'], ['حًا', 'خًا', 'دًا', 'ذًا'], ['رًا', 'زًا', 'سًا', 'شًا'], ['صًا', 'ضًا', 'طًا', 'ظًا'], ['عًا', 'غًا', 'فًا', 'قًا'], ['كًا', 'لًا', 'مًا', 'نًا'], ['هًا', 'وًا', 'ءًا', 'يًا']]) };
  P[41] = { note: ['مجموعات التنوين بالفتح: تُقرأ الحروف بالتنوين أولًا، ثم كلمات كل مجموعة. التهجي: (عَـ - جَـ - عَجَـ - باء تنوين بالفتح عَجَبًا). ويُفضَّل القراءة المباشرة مع الأطفال دون تهجٍّ.', 'Fathatan letter groups: read the letters with the fathatan first, then the words of each group. Spelling: (a - ja - aja - baa with fathatan = ajaban). Direct reading with the children, without spelling, is preferred.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بًا - تًا - ثًا' }].concat(words('عَجَبًا فُرَاتًا')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جًا - حًا - خًا' }].concat(words('سِرَاجًا صَالِحًا شَيْخًا')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'دًا - ذًا - رًا - زًا' }].concat(words('أَمَدًا إِذًا فِرَارًا مَفَازًا')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سًا - شًا - صًا - ضًا' }].concat(words('بَاسِطًا مَعَاشًا خَالِصًا خَوْضًا')) }] };
  P[42] = { note: ['كلمات التنوين بالفتح: يُطلب من المتعلم القراءة المباشرة، فإن لم يستطع بدأ بالتهجي وانتهى بالقراءة المباشرة. مع مراعاة ترقيق الهاء في (هَرَبًا) وترقيق الواو في (صَوَابًا).', 'Fathatan words: the learner reads directly; if they cannot, they start with spelling and finish with direct reading. Note the light haa in (haraban) and the light waw in (sawaban).'],
    cards: words('عَذَابًا صَوَابًا سَمَاءً فُرَاتًا سَوَاءً لَبَاسًا بِسَاطًا عَظَامًا أَبَدًا صَعَدًا حَرَضًا هَرَبًا وَبِيلًا وَكِيلًا ثَقِيلًا سَبِيلًا كَذِبًا صُحُفًا كُفُوًا شَطَطًا أَمَدًا رَهَقًا غَدَقًا') };
  P[43] = { note: ['كلمات التنوين بالفتح: تدريب (٢). تُقرأ الكلمات والتراكيب قراءة مباشرة، ومن لم يستطع بدأ بالتهجي ثم انتهى بالقراءة المباشرة. وإذا جاءت الهمزة منونة بالفتح بعد ألف المد لم تُرسم بعدها ألف العوض، لأن الهمزة لا تقع بين ألفين في اللغة العربية، مثل: (دُعَاءً) و(نِسَاءً). وعند الوقف يُنطق التنوين مد عوض حركتين.', 'Fathatan words: exercise 2. Read the words and phrases directly; if the learner cannot, they spell first and finish with direct reading. When a hamza carries fathatan after an alif madd, no compensating alif is written after it, because a hamza cannot stand between two alifs in Arabic, as in (duAAan) and (nisaan). In pause the fathatan is held as a two-count compensating madd.'],
    secs: [
      { h: ['كلمات التنوين بالفتح', 'Fathatan words'], cards: words('فَاجِرًا نَاصِرًا شُكُورًا وَنَهَارًا جَدِيدًا بَيِّنًا وَأَصِيلًا جَاثِيَةً حَامِيَةً وَدَانِيَةً سُوًى طُوًى دُعَاءً بِنَاءً سَوَاءً وَنِسَاءً') },
      { h: ['تراكيب قرأنية', 'Quranic phrases'], cards: phr('سَمِعُوا لَهَا شَهِيقًا|خَالِدِينَ فِيهَا أَبَدًا|أَخَاهُ هَارُونَ وَزِيرًا|وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا|تَابَ وَءَامَنَ وَعَمِلَ صَالِحًا|وَوَجَدُوا مَا عَمِلُوا حَاضِرًا') }] };
  P[44] = { note: ['التنوين بالكسر: كسرتان تحت الحرف، وهو خطًّا عبارة عن كسرتين ولفظًا عبارة عن نون ساكنة، ويثبت وصلًا فقط. التهجي: (باء تنوين بالكسر بٍ – تاء تنوين بالكسر تٍ – ثاء تنوين بالكسر ثٍ ... وهكذا).', 'Kasratan: two kasras under the letter. In writing it is two kasras; in speech it is a silent noon, and it is pronounced only when reciting continuously. Spelling: (baa with kasratan, taa with kasratan, thaa with kasratan, and so on).'],
    cards: rows([['بٍ', 'تٍ', 'ثٍ', 'جٍ'], ['حٍ', 'خٍ', 'دٍ', 'ذٍ'], ['رٍ', 'زٍ', 'سٍ', 'شٍ'], ['صٍ', 'ضٍ', 'طٍ', 'ظٍ'], ['عٍ', 'غٍ', 'فٍ', 'قٍ'], ['كٍ', 'لٍ', 'مٍ', 'نٍ'], ['هٍ', 'وٍ', 'ءٍ', 'يٍ']]) };
  P[45] = { note: ['مجموعات التنوين بالكسر: تُقرأ الحروف بالتنوين أولًا، ثم كلمات كل مجموعة. التهجي: (شُـ - عَـ - شُعَـ - باء تنوين بالكسر شُعَبٍ).', 'Kasratan letter groups: read the letters with kasratan first, then the words of each group. Spelling: (shu - a - shua - baa with kasratan = shuaban).'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بٍ - تٍ - ثٍ' }].concat(words('شُعَبٍ عَابِدَاتٍ حَدِيثٍ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جٍ - حٍ - خٍ' }].concat(words('بُرُوجٍ نُوحٍ بِأَخٍ')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'دٍ - ذٍ - رٍ - زٍ' }].concat(words('وَشَاهِدٍ حِينَئِذٍ قَرَارٍ عَزِيزٍ')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سٍ - شٍ - صٍ - ضٍ' }].concat(words('قَبَسٍ وَفُرُشٍ مَحِيصٍ عَرِيضٍ')) }] };
  P[46] = { note: ['كلمات التنوين بالكسر: تدريب (١). إذا لم يستطع المتعلم القراءة المباشرة يبدأ بالتهجي وينتهي بالقراءة المباشرة. مع مراعاة ترقيق الباء في (بَرَرَةٍ).', 'Kasratan words: exercise 1. If the learner cannot read directly, they start with spelling and finish with direct reading. Note the light baa in (bararatin).'],
    cards: words('نَبَإٍ كَبَدٍ فَلَكٍ صُحُفٍ خُلُقٍ نُسُكٍ لُوطٍ جُوعٍ بَاغٍ عَادٍ سَاقٍ عَذَابٍ لَيَالٍ دَافِعٍ حِسَابٍ غُرُورٍ رَقَبَةٍ وَنُفُورٍ وَعُيُونٍ فُرُوجٍ وَاقِعٍ إِمَامٍ عِيشَةٍ عَالِيَةٍ') };
  P[47] = { note: ['كلمات التنوين بالكسر: تدريب (٢). تُقرأ الكلمات والتراكيب قراءة مباشرة، فإن لم يستطع المتعلم بدأ بالتهجي وانتهى بالقراءة المباشرة.', 'Kasratan words: exercise 2. Read the words and phrases directly; if the learner cannot, they start with spelling and finish with direct reading.'],
    cards: words('فَرِيقٍ ظَلِيلٍ نَعِيمٍ عَظِيمٍ حَمِيمٍ جَحِيمٍ بِنَمِيمٍ بِضَنِينٍ أَمِينٍ ضَرِيعٍ بِشَرَرٍ دَرَجَاتٍ مُهَاجِرَاتٍ عَابِدَاتٍ قَانِتَاتٍ شَامِخَاتٍ').concat(phr('أَمَرَ بِصَدَقَةٍ|فِي مَقَامٍ أَمِينٍ|حَاسِدٍ إِذَا حَسَدَ|وَأُوحِيَ إِلَى نُوحٍ|لَعَلَىٰ خُلُقٍ عَظِيمٍ|فَذُو دُعَاءٍ عَرِيضٍ')) };
  P[48] = { note: ['التنوين بالضم: يوضع فوق الحرف، وهو خطًّا عبارة عن ضمتين ولفظًا عبارة عن نون ساكنة، ويثبت وصلًا فقط، وعند الوقف يسكن الحرف. التهجي: (باء تنوين بالضم بٌ – تاء تنوين بالضم تٌ – ثاء تنوين بالضم ثٌ ... وهكذا).', 'Dammatan: placed above the letter. In writing it is two dammas; in speech it is a silent noon, and it is pronounced only when reciting continuously. When stopping, the letter takes sukun. Spelling: (baa with dammatan, taa with dammatan, thaa with dammatan, and so on).'],
    cards: rows([['بٌ','تٌ','ثٌ','جٌ'],['حٌ','خٌ','دٌ','ذٌ'],['رٌ','زٌ','سٌ','شٌ'],['صٌ','ضٌ','طٌ','ظٌ'],['عٌ','غٌ','فٌ','قٌ'],['كٌ','لٌ','مٌ','نٌ'],['هٌ','وٌ','ءٌ','يٌ']]) };
  P[49] = { note: ['مجموعات التنوين بالضم: تُقرأ الحروف بالتنوين أولًا، ثم كلمات كل مجموعة. التهجي: (كُـ - تُـ - كُتُـ - باء تنوين بالضم كُتُبٌ)، ويفضل القراءة المباشرة للأطفال.', 'Dammatan letter groups: read the letters with dammatan first, then the words of each group. Spelling: (ku - tu - kutu - baa with dammatan = kutubun). Direct reading is preferred for children.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بٌ - تٌ - ثٌ' }].concat(words('كُتُبٌ ءَايَٰتٌ حَسَنَةٌ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جٌ - حٌ - خٌ' }].concat(words('حَرَجٌ نَاصِحٌ أَخٌ')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'دٌ - رٌ - زٌ' }].concat(words('أَحَدٌ شَاكِرٌ عَزِيزٌ')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سٌ - صٌ - ضٌ' }].concat(words('لِبَاسٌ حَرِيصٌ فَارِضٌ')) }] };
  P[50] = { note: ['كلمات التنوين بالضم: تدريب (١). إذا لم يستطع المتعلم القراءة المباشرة يبدأ بالتهجي وينتهي بالقراءة المباشرة. مع مراعاة ترقيق الميم في (ظَمَأٌ) والحاء في (حَرَجٌ) والنون في (نَفَرٌ) والتاء في (قَتَرٌ).', 'Dammatan words: exercise 1. If the learner cannot read directly, they start with spelling and finish with direct reading. Note the light letters: meem in (zamaun), haa in (harajun), noon in (nafarun) and taa in (qatarun).'],
    cards: words('وَلَدٌ نَفَرٌ زَبَدٌ ظَمَأٌ قَتَرٌ غَضَبٌ فِئَةٌ لَعِبٌ سُنَنٌ أُمَمٌ أُذُنٌ رُسُلٌ رَجُلٌ وَابِلٌ كَاتِبٌ فَاعِلٌ هَالِكٌ ظَالِمٌ زَاهِقٌ بَلَٰغٌ صِرَاطٌ شَاهِدٌ صَاحِبَةٌ مُبَارَكٌ') };
  P[51] = { note: ['كلمات التنوين بالضم: تدريب (٢). تُقرأ الكلمات والتراكيب قراءة مباشرة، فإن لم يستطع المتعلم بدأ بالتهجي وانتهى بالقراءة المباشرة.', 'Dammatan words: exercise 2. Read the words and phrases directly; if the learner cannot, they start with spelling and finish with direct reading.'],
    cards: words('صَاحِبَةٌ خَافِيَةٌ خَالِصَةٌ وَزِيَادَةٌ غَالِبٌ قَادِرٌ غَفُورٌ عَلِيمٌ وَبِيَعٌ وَأَجَلٌ فَنُزُلٌ لَقَسَمٌ فَنَظِرَةٌ كَاذِبَةٌ ضَلَٰلَةٌ كِتَٰبٌ').concat(phr('وَشَهِدَ شَاهِدٌ|عَزِيزٌ حَكِيمٌ|نَاصِحٌ أَمِينٌ|وَذَٰلِكَ عَلَى ٱللَّهِ يَسِيرٌ|وَهِيَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا|قَالَ ٱللَّهُ عَلَىٰ مَا نَقُولُ وَكِيلٌ')) };
  P[52] = { note: ['حروف القلقلة مجموعة في (قطب جد)، وحروف الهمس مجموعة في (فحثه شخص سكت). ١. عند نطق الحرف الساكن لا بد من إدخال حرف متحرك قبله، ويراعى تغيير الحرف المتحرك. ٢. رسم السكون في المصحف (ـْـ) يختلف عن الرسم الإملائي (٥). ٣. التهجي: (أَ – باء ساكنة مقلقلة – أَبْ)، (أَ – تاء ساكنة – أَتْ)، (فَـ – حاء ساكنة – فَحْ).', 'The qalqalah letters are gathered in (qutbu jadd), and the hamas letters in (fahathahu shakhsun sakat). 1. To pronounce a silent letter, a voweled letter must come before it; the vowel changes with the letter. 2. The shape of sukun in the Mushaf differs from the spelling-book shape. 3. Spelling: (a – silent baa with qalqalah – ab), (a – silent taa – at), (fa – silent haa – fah).'],
    cards: rows([['أَبْ','أَتْ','أَثْ','أَجْ'],['فَحْ','فَخْ','فَدْ','فَذْ'],['إِرْ','إِزْ','إِسْ','إِشْ'],['حَصْ','حَضْ','حَطْ','حَظْ'],['رَعْ','رَغْ','رَفْ','رَقْ'],['بَكْ','بَلْ','بَمْ','بَنْ'],['تَهْ','تَوْ','تَأْ','تَيْ']]) };
  P[53] = { note: ['مجموعات الحروف الساكنة: تُقرأ الحروف الساكنة أولًا، ثم كلمات كل مجموعة.', 'Groups of silent letters: read the silent letters first, then the words of each group.'],
    secs: [
      { h: ['المجموعة ١', 'Group 1'], cards: [{ t: 'بْ - تْ - ثْ' }].concat(words('أَبْوَابَا مِتْنَا أَثْمَرَ')) },
      { h: ['المجموعة ٢', 'Group 2'], cards: [{ t: 'جْ - حْ - خْ' }].concat(words('أَجْرُ يَحْسَبُ يَخْلُقُ')) },
      { h: ['المجموعة ٣', 'Group 3'], cards: [{ t: 'دْ - ذْ - رْ - زْ' }].concat(words('صَدْرَكَ أَذْهَبَ مِرْيَةٍ أَزْوَاجَا')) },
      { h: ['المجموعة ٤', 'Group 4'], cards: [{ t: 'سْ - شْ - صْ - ضْ' }].concat(words('نَسْيَا أَشْهُرُ عُصْبَةٌ تَضْلِيلٍ')) }] };
  P[54] = { note: ['السكون: تدريب (١). إذا لم يستطع المتعلم القراءة المباشرة يبدأ بالتهجي وينتهي بالقراءة المباشرة.', 'Sukoon: exercise 1. If the learner cannot read directly, they start with spelling and finish with direct reading.'],
    cards: words('مِثْقَالَ تَبْصِرَةً أَبْصِرْ كَأْسٍ ذِكْرَكَ وَأَرْسِلْ بِإِذْنِ تَدْعُونَ يَفْتَرِي يُوَسْوِسُ تَجْرِي مَرْيَمَ بِأَصْحَٰبِ نَفْعًا نَقْعًا سَقْفًا فَرَغْتَ بِنِعْمَةِ يَعْدِلُونَ فَلْيَدْعُ يُعْطِيكَ مُرْدَفِينَ قِرْطَاسٍ أَزْوَٰجٍ مَمْنُونٍ وَيَمْنَعُونَ يَفْعَلُونَ دَعْوَتُكُمَا') };
  P[55] = { note: ['السكون: تدريب (٢). تُقرأ الكلمات والتراكيب قراءة مباشرة، فإن لم يستطع المتعلم بدأ بالتهجي وانتهى بالقراءة المباشرة.', 'Sukoon: exercise 2. Read the words and phrases directly; if the learner cannot, they start with spelling and finish with direct reading.'],
    cards: words('تَقْوِيمٍ تَقْهَرْ يَقْدِرَ مَقْرَبَةٍ وَتَقْوَىٰهَا عُقْبَٰهَا أَشْرَكْتَ فَلْيَكْتُبْ').concat(phr('فَسَيَكْفِيكَهُمُ|أَنُلْزِمُكُمُوهَا|فَأَسْقَيْنَٰكُمُوهُ|لَمْ يَلِدْ وَلَمْ يُولَدْ|وَلَسَوْفَ يَرْضَىٰ|وَلَا يَخَافُ عُقْبَٰهَا|وَرَفَعْنَا لَكَ ذِكْرَكَ|لَكُمْ دِينُكُمْ وَلِيَ دِينِ|وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا|هَلْ أَتَاكَ حَدِيثُ مُوسَىٰ|وَأَغْطَشَ لَيْلَهَا وَأَخْرَجَ ضُحَىٰهَا|أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ')) };
  P[56] = { note: ['اللام القمرية هي لام تكتب وتنطق، ويرسم عليها السكون، وتسبق بهمزة وصل، وتتبع بأحد حروف (إبغ حجك وخف عقيمه). همزة وصل تسقط وصلًا (نبدأ بها أَ) + لام قمرية مظهرة. ١. همزة الوصل التي تسبق اللام القمرية تسقط وصلًا ويُبدأ بها أَ، إلا إذا سبقت بحرف واحد مثل: (واو - فاء - باء - تاء - كاف)، فلا يُبدأ بها مثل: (وَٱلْعَصْرِ، فَٱلْمُغِيرَٰتِ، بِٱلْغَيْبِ، كَٱلْعِهْنِ). وتسقط خطًّا ولفظًا إذا دخل عليها حرف اللام مثل: (لَلْهُدَىٰ، وَلَلْءَاخِرَةُ). ٢. التهجي: (همزة وصل تسقط وصلًا نبدأ بها أَ - لام قمرية مظهرة أَلْ - ألْأَ - راء ساكنة مفخمة - أَلْأَرْ - ضَ - ٱلْأَرْضَ). وكذلك: (لَـ - لام قمرية مظهرة لَلْ - هُـ - لَلْهُـ - دَ - لَلْهُدَ - ألف مد طبيعي حركتان لَلْهُدَىٰ).', 'The moon lam is a lam that is written and pronounced, and carries a sukun. It comes after a connecting hamza and is followed by one of the letters in the phrase (ibgh hajjak wa khaf aqimah). The connecting hamza drops when joined (we start with it as a), and the lam is fully pronounced. 1. The connecting hamza before the moon lam drops when joined and is started with a, unless it follows a single letter such as waw, faa, baa, taa or kaaf, in which case it is not started with, as in (wal-asr, fal-mugheerat, bil-ghayb, kal-ihn). It drops in writing and speech when the letter lam enters it, as in (lal-huda, wa lal-akhirah). 2. Spelling: (a connecting hamza that drops when joined, we start with it as a; a pronounced moon lam al; then al-a; a heavy silent raa; then al-ar; then da; al-ard). Likewise: (la; a pronounced moon lam lal; hu; lal-hu; da; lal-huda; a natural madd alif for two counts, lal-huda).'],
    cards: words('ٱلْأَرْضَ ٱلْبَٰطِلَ ٱلْغَيْبَ ٱلْحَكِيمُ ٱلْجَوَارِ ٱلْكَيْلَ ٱلْوَسْوَاسِ ٱلْخَوْفِ ٱلْفَلَقِ ٱلْعُمُرِ لَلْهُدَىٰ وَلَلْءَاخِرَةُ وَٱلْقَمَرِ فَٱلْمُغِيرَٰتِ كَٱلْحِجَارَةِ بِٱلْيَمِينِ') };
  P[57] = { note: ['تدريبات على التهجي وقفًا: إذا وقفنا على سكون أصلي لا يتغير التهجي. وإذا سكن حرف متحرك للوقف نقول: (... ساكنة عند الوقف). وعند الوقف على تاء مربوطة نقول: (هاء ساكنة عند الوقف).', 'Spelling drills when stopping: if we stop on an original sukun, the spelling does not change. If a voweled letter becomes silent because of stopping, we say (... silent when stopping). When stopping on a round taa, we say (silent haa when stopping).'],
    secs: [
      { h: ['الوقف على سكون أصلي', 'Stopping on an original sukun'], cards: phr('لَقُضِيَ ٱلْأَمْرُ بَيْنِي وَبَيْنَكُمْ|ذَاقُوا۟ وَبَالَ أَمْرِهِمْ|فَطُبِعَ عَلَىٰ قُلُوبِهِمْ|وَمَآ أَدْرَىٰكَ مَا هِيَهْ') },
      { h: ['الوقف على حرف متحرك', 'Stopping on a voweled letter'], cards: phr('أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ|وَمَآ أَدْرَىٰكَ مَا لَيْلَةُ ٱلْقَدْرِ|وَمَآ أَدْرَىٰكَ مَا يَوْمُ ٱلْفَصْلِ|يُؤْفَكُ عَنْهُ مَنْ أُفِكَ') },
      { h: ['الوقف على تاء مربوطة', 'Stopping on a round taa'], cards: phr('وَلَقَدْ ءَاتَيْنَا لُقْمَنَ ٱلْحِكْمَةَ|نَحْنُ جَعَلْنَٰهَا تَذْكِرَةً|وَنَضَعُ ٱلْمَوَٰزِينَ ٱلْقِسْطَ لِيَوْمِ ٱلْقِيَٰمَةِ|لَقَدْ كَانَ لَكُمْ فِيهِمْ أُسْوَةٌ حَسَنَةٌ') }] };
  P[58] = { note: ['تدريبات على التهجي وقفًا. الشاهد: (وَمِثْلُ ذَا إِنْ عَرَضَ ٱلسُّكُونُ وَقْفًا كَتَعْلَمُونَ، نَسْتَعِينُ).', 'Spelling drills when stopping. The line of verse: (and likewise, if the sukun is incidental when stopping, as in ta lamoon and nastaeen).'],
    secs: [
      { h: ['الوقف على حرف من حروف القلقلة (قطب جد): نقول ... ساكنة مقلقلة عند الوقف', 'Stopping on a qalqalah letter (qutb jad): we say ... silent with qalqalah when stopping'], cards: phr('قُلْ هُوَ ٱللَّهُ أَحَدٌ|إِذْ هُمْ عَلَيْهَا قُعُودٌ|وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ|بَطَآئِنُهَا مِنْ إِسْتَبْرَقٍ') },
      { h: ['الوقف على التنوين بالفتح: نقول ... فتحة ألف مد عوض حركتان عند الوقف', 'Stopping on fatha tanween: we say ... fatha, an alif madd as a replacement, two counts when stopping'], cards: phr('ذَرْنِى وَمَنْ خَلَقْتُ وَحِيدًا|أَلَمْ نَجْعَلِ ٱلْأَرْضَ كِفَاتًا|وَكَانَ عَٰقِبَةُ أَمْرِهَا خُسْرًا|وَلَا تُطِعْ مِنْهُمْ ءَاثِمًا أَوْ كَفُورًا') },
      { h: ['الوقف على حرف متحرك: نقف بالسكون العارض ويتحول حرف المد قبله إلى مد عارض للسكون (ألف - ياء - واو): مد عارض للسكون اثنان أو أربع أو ست حركات ... ساكنة عند الوقف', 'Stopping on a voweled letter: we stop with an incidental sukun, and the madd letter before it becomes an incidental madd (alif, yaa, waw): two, four or six counts ... silent when stopping'], cards: phr('قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ|تِلْكَ ءَايَٰتُ ٱلْكِتَٰبِ ٱلْحَكِيمِ|فَأَغْشَيْنَٰهُمْ فَهُمْ لَا يُبْصِرُونَ|أَلَيْسَ ٱللَّهُ بِأَحْكَمِ ٱلْحَٰكِمِينَ') }] };
  P[59] = { note: ['١. الحرف المشدد عبارة عن حرفين: الأول ساكن والثاني متحرك، ولا يمكن البدء بحرف مشدد فيُسبق بمتحرك. ٢. التهجي: (رَ - باء شدة فتحة رَبَّ - مِـ - تاء شدة فتحة مِتَّ) وهكذا، ثم المقارنة بين التشديد بالفتح والتشديد بالفتح مع المد بالألف بالقراءة المباشرة فقط مثل: (رَبَّ - رَبَّا) (مِتَّ - مِتَّا) وهكذا. ٣. مراعاة الغنة الكاملة (بمقدار حركتين) مع الميم والنون المشددتين: (عَـ - ميم حرف غنة مشدد بالفتح - عَمَّ).', '1. A doubled letter is two letters: the first silent and the second voweled; a doubled letter cannot start a word, so a voweled letter comes before it. 2. Spelling: (ra - baa with shaddah and fatha, rabba - mi - taa with shaddah and fatha, mittta), and so on; then compare the plain shaddah with the shaddah plus alif madd by direct reading only, such as (rabba - rabbaa), (mittta - mitttaa). 3. Give the full ghunnah (two counts) on the doubled meem and noon: (a - meem with ghunnah, shaddah and fatha, amma).'],
    cards: words('رَبَّ رَبَّا مَتَّ مَتَّا بَيَّ بَيَّا حَجَّ حَجَّا شَحَّ شَحَّا سَحَّ سَحَّا قَدَّ قَدَّا يَدَّ يَدَّا شَرَّ شَرَّا عَزَّ عَزَّا مَسَّ مَسَّا هَشَّ هَشَّا وَصَّ وَصَّا حَضَّ حَضَّا حَطَّ حَطَّا حَظَّ حَظَّا دَعَّ دَعَّا أَعَّ أَعَّا صَفَّ صَفَّا حَقَّ حَقَّا شَكَّ شَكَّا كُلَّ كُلَّا عَمَّ عَمَّا ظَنَّ ظَنَّا وَمَّ وَمَّا قَوَّ قَوَّا حَيَّ حَيَّا') };
  P[60] = { note: ['تدريب (١) على كلمات التشديد بالفتح: يُنطق الحرف المشدد مرتين، الأولى ساكنة والثانية متحركة، مع بيان الحرف المشدد في كل كلمة قبل قراءتها.', 'Drill 1 on words with shaddah and fatha: say the doubled letter twice, first silent then voweled, naming the doubled letter in each word before reading it.'],
    cards: rows([['رَبَّنَا','سَبَّحَ','فَصَبَّ','رُجَّتِ'],['نَفَرُّ','وَبُشِّرَ','نَطَّلِعُ','نَذَرُّ'],['قَدَّرَ','أَعَدَّ','وَكَذَّبَ','وَخَفَّتْ'],['فَضْلَهُ','عِزَّتُهُ','زَرْعَةٌ','كَرَّةٌ'],['وَبُسَّتِ','يَتَقَدَّمُ','يَتَأَخَّرُ','حَمَّالَةٌ'],['عَلَّمَ','فَعَّالٌ','سَكَّارَةٌ','وَعَشَّاقٌ'],['سَحَّارٌ','أَقَاوِيلُ','خَيَّارٌ','حَلَّافٍ']]) };
  P[61] = { note: ['تدريب (٢) على كلمات التشديد بالفتح: كلمات ثم آيات. يُنطق الحرف المشدد مرتين، ويُراعى المد الطبيعي قبله وبعده، ويُقرأ النص مباشرة في آخر الدرس.', 'Drill 2 on words with shaddah and fatha: words, then verses. Say the doubled letter twice, keep the natural madd around it, and read the text directly at the end of the lesson.'],
    cards: rows([['دَيَّارًا','وَهَّاجًا','ثَجَّاجًا','زَرَّاعَةً'],['لَوَّاحَةٌ','سَيَّارَةٌ','لَغَفَّارٌ','وَجَنَّاتٍ'],['سَوَّيْنَاهَا','تَعَدَّيْهَا','إِيَّاكَ','نَضَّاخَتَانِ'],['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ'],['ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ'],['إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا'],['كَيْ تَقَرَّ عَيْنُهَا وَلَا تَحْزَنَ'],['وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ'],['فَبَشِّرْنَاهُ بِغُلَامٍ حَلِيمٍ'],['وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا'],['وَسَخَّرْنَا مَعَ دَاوُدَ الْجِبَالَ']]) };
  P[62] = { note: ['١. في الرسم القرآني توضع الشدة فوق الحرف، وتوضع الكسرة تحت الحرف. ٢. التهجي: (ز – بَاء شدة كسرة رَبِّ) (م – تَاء شدة كسرة مَتِّ) وهكذا، ثم المقارنة بين التشديد بالكسر والتشديد بالكسر مع المد بالياء بالقراءة المباشرة فقط. ٣. مراعاة الغنة مع الميم والنون المشددتين: (ظَـ – نون شدة كسرة بغنة حركتين – ظَنِّ).', '1. In Quranic script the shaddah sits above the letter and the kasra below it. 2. Spelling: (za - baa with shaddah and kasra, rabbi) (mi - taa with shaddah and kasra, mitti), and so on; then compare the plain shaddah with the shaddah plus yaa madd by direct reading only. 3. Give the ghunnah on the doubled meem and noon: (dha - noon with shaddah and kasra, two counts of ghunnah, dzanni).'],
    cards: words('رَبِّ رَبِّي مَتِّ مَتِّي بَيِّ بَيِّي حَجِّ حَجِّي شَحِّ شَحِّي سَحِّ سَحِّي قَدِّ قَدِّي يَدِّ يَدِّي شَرِّ شَرِّي عَزِّ عَزِّي مَسِّ مَسِّي هَشِّ هَشِّي وَصِّ وَصِّي حَضِّ حَضِّي حَطِّ حَطِّي حَظِّ حَظِّي دَعِّ دَعِّي أَعِّ أَعِّي صَفِّ صَفِّي حَقِّ حَقِّي شَكِّ شَكِّي كُلِّ كُلِّي عَمِّ عَمِّي ظَنِّ ظَنِّي وَمِّ وَمِّي قَوِّ قَوِّي حَيِّ حَيِّي') };
  P[63] = { note: ['تدريب (١) على كلمات التشديد بالكسر، وكلها من القرآن الكريم. يُنطق الحرف المشدد مرتين، الأولى ساكنة والثانية مكسورة، وتُقرأ الكلمة قراءة مباشرة.', 'Drill 1 on words with shaddah and kasra, all from the Quran. Say the doubled letter twice, first silent then with kasra, and read each word directly.'],
    cards: words('زُوِّجَتْ كُوِّرَتْ فُجِّرَتْ سُجِّرَتْ تُحَرِّكْ نُصَرِّفُ وَيُحَرِّمُ وَقَرِّي تُحَدِّثُ فَسَبِّحْ فَصَلِّ فَمَهِّلِ وَبُرِّزَتْ وَحُصِّلَ قَيِّمَةٌ بُشِّرَ عُطِّلَتْ أُقِّتَتْ سُيِّرَتْ سُعِّرَتْ كَصَيِّبٍ نُوَلِّي صِدِّيقَا قُصِّيهِ سِتِّينَ عِلِّيِّينَ سِجِّيلٍ سِجِّينٍ') };
  P[64] = { note: ['تدريب (٢) على كلمات التشديد بالكسر: كلمات ثم آيات. يُنطق الحرف المشدد مرتين، ويُراعى المد بالياء بعد المشدد المكسور.', 'Drill 2 on words with shaddah and kasra: words, then verses. Say the doubled letter twice, and keep the yaa madd after a kasra shaddah letter.'],
    cards: words('وَيُمَنِّيهِمْ رَبَّانِيِّينَ ٱلْأُمِّيِّينَ لَيَأْتِيَنِّي نُنَجِّيكَ مُتَوَفِّيكَ مُوَلِّيهَا قُصِّيهِ نُسَوِّيكُم يُغَشِّيكُمُ فَيُوَفِّيهِمْ وَيُزَكِّيهِمْ').concat(phr('ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ|قُلْ أَمَرَ رَبِّى بِٱلْقِسْطِ|وَأُمِرْنَا لِنُسْلِمَ لِرَبِّ ٱلْعَٰلَمِينَ|إِنَّ ٱللَّهَ بِكُلِّ شَىْءٍ عَلِيمٌ|وَيُحَرِّمُ عَلَيْهِمُ ٱلْخَبَٰٓئِثَ|فَسَبِّحْ بِحَمْدِ رَبِّكَ|لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا|وَمَا كَانَ ٱللَّهُ مُعَذِّبَهُمْ وَهُمْ يَسْتَغْفِرُونَ')) };
  P[65] = { note: ['١. التهجي: (رَ – باء شدة ضمة رَبُّ) وهكذا. ٢. المقارنة بين التشديد بالضم والتشديد بالضم مع المد بالواو بالقراءة المباشرة فقط. ٣. مراعاة الغنة مع الميم والنون المشددتين: (ظَـ – نون حرف غنة مشدد بالضم – ظَنُّ).', 'Shaddah with damma, and shaddah with damma plus waw madd: say the doubled letter twice, first silent then with damma, then compare the word with its waw-madd form by direct reading only, and give two counts of ghunnah on the doubled meem and noon. 1. Spelling: (ra - baa with shaddah and damma, rabbu) and so on. 2. Compare the plain damma shaddah with the damma shaddah plus waw madd by direct reading only. 3. Give the ghunnah on the doubled meem and noon: (dha - noon with ghunnah, shaddah and damma - dzannu).'],
    cards: rows([['رَبُّ','مَتُّ','بَتُّ','حَجُّ','شُحُّ','سَحُّ','قُلُّ'],['رَبُّو','مَتُّو','بَتُّو','حَجُّو','شُحُّو','سَحُّو','قُلُّو'],['يَدُّ','شَرُّ','عِزُّ','مَسُّ','هَشُّ','وَصُّ','حَضُّ'],['يَدُّو','شَرُّو','عِزُّو','مَسُّو','هَشُّو','وَصُّو','حَضُّو'],['حَطُّ','حَظُّ','دَعُّ','أَعُّ','صَفُّ','حَقُّ','شَكُّ'],['حَطُّو','حَظُّو','دَعُّو','أَعُّو','صَفُّو','حَقُّو','شَكُّو'],['كُلُّ','عَمُّ','ظَنُّ','قَوُّ','حَيُّ'],['كُلُّو','عَمُّو','ظَنُّو','قَوُّو','حَيُّو']]) };
  var Q66 = [
    ['يُحِبُّ', 'البقرة: ١٩٠'], ['يَبُثُّ', 'الجاثية: ٤'], ['يَعَضُّ', 'الفرقان: ٢٧'], ['يَدُعُّ', 'الماعون: ٢'],
    ['يُرَدُّ', 'الأنعام: ١٤٧'], ['أَشَدُّ', 'البقرة: ٧٤'], ['نَقُصُّ', 'الأعراف: ١٠١'], ['يَذَّكَّرُ', 'البقرة: ٢٦٩'],
    ['أَضَلُّ', 'الأعراف: ١٧٩'], ['وَأَقَلُّ', 'الجن: ٢٤'], ['وَيُحِلُّ', 'الأعراف: ١٥٧'], ['وَأَهُشُّ', 'طه: ١٨'],
    ['وَيُحِقُّ', 'يونس: ٨٢'], ['وَرَبُّكَ', 'المائدة: ٢٤'], ['عَنِتُّم', 'التوبة: ١٢٨'], ['وَلِيُّنَا', 'سبأ: ٤١'],
    ['رِبِّيُّونَ', 'آل عمران: ١٤٦'], ['عِلِّيُّونَ', 'المطففين: ١٩'], ['وَيُحِبُّونَ', 'آل عمران: ١٨٨'], ['يَقُصُّونَ', 'الأعراف: ٣٥'],
    ['تُحِبُّونَ', 'القيامة: ٢٠'], ['يُوَلُّونَ', 'الأحزاب: ١٥'], ['يَصُدُّونَ', 'المنافقون: ٥'], ['يَخِرُّونَ', 'الإسراء: ١٠٧'],
    ['مُحَمَّدٌ', 'الفتح: ٢٩'], ['يَظُنُّ', 'الحج: ١٥'], ['يَمُنُّونَ', 'الحجرات: ١٧'], ['وَهَمُّوا', 'التوبة: ١٣']
  ];
  P[66] = { cards: Q66.map(function (x) { return { t: x[0], r: x[1] }; }) };
  var Q67 = [
    ['وَصَمُّوا', 'المائدة: ٧١', 'g'],
    ['أَضَلُّوا', 'نوح: ٢٤'],
    ['لَمُوفُّوهُمْ', 'هود: ١٠٩'],
    ['تَحُسُّونَهُمْ', 'آل عمران: ١٥٢'],
    ['فَحَيُّوا', 'النساء: ٨٦'],
    ['تَسُبُّوا', 'الأنعام: ١٠٨'],
    ['صَلُّوا', 'الأحزاب: ٥٦'],
    ['وَأَصَرُّوا', 'نوح: ٧'],
    ['أُمِّيُّونَ', 'البقرة: ٧٨', 'rg'],
    ['لَيُولُّنَّ', 'الحشر: ١٢'],
    ['يَصُدُّنَّكَ', 'القصص: ٨٧'],
    ['وَتَظُنُّونَ', 'الأحزاب: ١٠']
  ];
  P[67] = { cards: Q67.map(function (x) { return { t: x[0], r: x[1], c: x[2] }; }).concat([
    { t: 'وَكَانَ رَبُّكَ بَصِيرًا' },
    { t: 'نَحنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ' },
    { t: 'يَومَ يَفِرُّ المَرْءُ مِنْ أَخِيهِ' },
    { t: 'إِنَّ اللَّهَ يُحِبُّ المُتَّقِينَ' },
    { t: 'فَذَلِكَ الَّذِي يَدُعُّ الْيَتِيمَ' },
    { t: 'وَرَبُّكَ يَعْلَمُ مَا تُكِنُّ صُدُورَهُمْ' },
    { t: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ' },
    { t: 'وَاللَّهُ يَعْلَمُ مَا تُسِرُّونَ وَمَا تُعْلِنُونَ' }
  ]) };

  var Q68 = [
    ['الطَّيِّبَتُ', 'المائدة: ٤'], ['الثَّمَرَتِ', 'البقرة: ٢٢'], ['الصِّرَاطَ', 'الفاتحة: ٦'], ['الْأَرْبِعَاءُ', 'النساء: ١٢'],
    ['الْأَلْوَانُ', 'البقرة: ٣٧'], ['الْحَصَادِ', 'الأنعام: ١٤٣'], ['الذِّكْرُ', 'الحجر: ٦'], ['النُّورُ', 'الحديد: ٩'],
    ['الْأَئِمَّةَ', 'البقرة: ٣٠'], ['السَّلَامُ', 'النساء: ٩٤'], ['التَّطْعَمِتُ', 'المائدة: ١٦'], ['الزَّرْعَ', 'الأنعام: ١٤١'],
    ['الشَّمْسُ', 'يس: ٤٠'], ['الَّذِينَ', 'البقرة: ١٥٩'], ['الطَّيِّبَتُ', 'النور: ٢٦'], ['الصَّلَوَةَ', 'الجمعة: ٩'],
    ['وَالنَّهَارِ', 'الشمس: ٣'], ['فَالسَّابِقَاتِ', 'النازعات: ٤'], ['يَأَيُّهَا الَّذِينَ', 'الماعون: ١'], ['كَالذِّهَانِ', 'الرحمن: ٣٧']
  ];
  P[68] = { note: ['اللام الشمسية: لام تُكتب ولا تُنطق لأنها تُدغم في الحرف الذي بعدها فيُشدَّد وتُرسم عارية. همزة وصل تسقط وصلًا ويُبدأ بها إلَّا إذا سبقت بحرف واحد مثل: (واو - فاء - باء - تاء - كاف)، فلا يُبدأ بها مثل: (وَالنَّهَارِ، فَالسَّابِقَاتِ، يَأَيُّهَا الَّذِينَ، كَالذِّهَانِ)، وتسقط خطًّا ولفظًا إذا دخل عليها حرف اللام مثل: (لِلصَّلَوَةِ، لِلطَّيِّبَتِ). حروف اللام الشمسية: ط - ث - ص - ر - ت - ض - ذ - ن - د - س - ظ - ز - ش - ل.', 'The solar lam is written but not pronounced: it merges into the letter after it, which then carries a shaddah. The hamzat wasl before it drops in connected speech and is only used to start, unless a single letter precedes it (waw, fa, ba, ta, kaf), in which case it is not used to start, as in (وَالنَّهَارِ، فَالسَّابِقَاتِ، يَأَيُّهَا الَّذِينَ، كَالذِّهَانِ); it also drops in writing and speech when the lam particle comes before it, as in (لِلصَّلَوَةِ، لِلطَّيِّبَتِ). Solar letters: ط ث ص ر ت ض ذ ن د س ظ ز ش ل.'],
    cards: Q68.map(function (x) { return { t: x[0], r: x[1] }; }) };

  P[39] = { note: ['تدريبات قرآنية على المدود. طريقة التهجي: الكلمة الأولى بمفردها، ثم الثانية بمفردها، ثم نجمع الكلمتين، ثم الكلمة الثالثة، ثم نجمع الثلاث، وهكذا حتى ننتهي بالقراءة المباشرة. ويُفضل قراءة الآيات قراءة مباشرة مع الأطفال وسؤالهم عن الأحكام في الآية.', 'Quranic drills on the madd. Spelling method: the first word alone, then the second alone, then join the two, then the third word, then join all three, and so on until direct reading. Reading the verses directly with the children, and asking them about the rules in the verse, is preferred.'],
    cards: phr('فَرِحِينَ بِمَا آتَاهُمُ|يَحُوضُونَ فِي آيَاتِنَا|إِذَا جَاءُوكَ يُجَادِلُونَكَ|وَجَاءُوا وَعَلَى قَمِيصِهِ|يُجَادِلُونَكَ فِي آيَاتِ اللَّهِ|وَكَانُوا بِآيَاتِنَا يُوقِنُونَ|وَقَالَ يَا أَسَفَى عَلَى يُوسُفَ|وَأُوذُوا فِي سَبِيلِي وَقَاتَلُوا وَقُتِلُوا|لَا إِلَى هَؤُلَاءِ وَلَا إِلَى هَؤُلَاءِ') };
  g.FATH = { chapters: CHAPTERS, titles: TITLES, pages: P, first: 5, last: 82 };
})(window);
