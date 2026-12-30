# منصة شهرين: نور البيان وفتح الرحمن

موقع ثابت (HTML وCSS وJavaScript) لتعليم القراءة من كتابي «نور البيان» و«فتح الرحمن»، منشور على Vercel:

https://nur-albayan-fath-alrahman.vercel.app/

لا توجد خطوة بناء ولا أدوات مطلوبة. الملفات في هذا المجلد هي الموقع نفسه.

## تشغيله على جهازك

من داخل المجلد:

```bash
python3 -m http.server 8000
```

ثم افتح http://localhost:8000/ في المتصفح.

## الملفات

```
index.html            الصفحة الرئيسية
nur.html, fath.html   فهرس كل كتاب: الوحدات والدروس والتقدم
pages/6.html … 95.html   دروس «نور البيان»
fath-lesson.html?p=5 … 82   دروس «فتح الرحمن»
pages/remediation.html   مراجعة الكلمات المتعثرة
games.html            الألعاب، وهي واحدة للكتابين
test.html             الاختبارات والشهادة
teacher.html          أوراق العمل والأنشطة الصفية
profile.html          سجل الطالب
book.html             مكتبة صفحات الكتابين
team.html             فريق العمل
manifest.json, sw.js  تثبيت الموقع كتطبيق، والعمل بلا اتصال
vercel.json           رؤوس الأمان والتخزين المؤقت

shared/
  core.js             يحمّل ملفات كل صفحة بحسب نوعها
  core.css            يجمع ملفات css/
  css/design.css      الألوان والمقاسات والظلال (الهوية البصرية)
  css/site.css        شاشات الدرس وما يشترك فيه الكتابان
  css/pages.css       الصفحات العامة
  css/games.css       الألعاب
  css/dialogs.css     نوافذ الإعدادات والطلاب والأسئلة
  locales/ar.js, en.js   نصوص الواجهة
  books.js            الكتابان: صفحات كل كتاب وروابطه وأسماء سجلاته
  catalog.js, rules-data.js, wordbank.js   دروس «نور البيان» وأحكامه وكلماته
  fath-data.js        دروس «فتح الرحمن»
  words.js            يبني الأسئلة من كلمات الدروس
  games-list.js       قائمة الألعاب: الاسم والوصف والقسم
  games/              الألعاب نفسها، و games/kit.js هو الهيكل المشترك
  icons.js            الأيقونات
  fx.js, sound.js, sfx.js   المؤثرات الصوتية والبصرية، تُولَّد في المتصفح بلا موسيقى
  student-*.js, roster-*.js   سجلات الطلاب
  vendor/             الخطوط والشعارات
```

## التعديل

- **نص في الواجهة:** `shared/locales/ar.js` و`shared/locales/en.js`.
- **كلمات درس من «نور البيان»:** ملف الصفحة في `pages/`. **ومن «فتح الرحمن»:** `shared/fath-data.js`.
- **لون أو مقاس:** المتغيرات في أول `shared/css/design.css`.
- **لعبة جديدة:** سطر في `shared/games-list.js`، ثم `K.add('id', { … })` في أحد ملفات `shared/games/`. تظهر اللعبة في الكتابين معًا.
- **خط أو صورة:** ضع الملف في `shared/vendor/`، ثم زد الرقم في `CACHE` في أول `sw.js`.

## النشر

المستودع: https://github.com/dr-hayyan/nur-albayan-fath-alrahman

المشروع مربوط بـ Vercel، وكل رفع إلى فرع `main` يُنشر تلقائيًا على الرابط نفسه.

## البيانات

لا خادم ولا قاعدة بيانات. تُحفظ سجلات الطلاب في متصفح الجهاز وحده، ويمكن تنزيل نسخة احتياطية منها واستعادتها من نافذة «الطلاب».
