/* Works without a connection: the site is saved on the device after the first visit.
   Pages, styles and scripts always come from the network when there is one, so an update shows at once.
   Fonts and pictures come from the device first. When you change a font or a picture, raise the number in CACHE. */
const CACHE = 'nb-shahrayn-v2';
const LESSONS = [...Array(90)].map((_, i) => `pages/${i + 6}.html`).concat('pages/remediation.html');
const FILES = [
  "./",
  "book.html",
  "fath-lesson.html",
  "fath.html",
  "games.html",
  "index.html",
  "nur.html",
  "profile.html",
  "teacher.html",
  "team.html",
  "test.html",
  "manifest.json",
  "shared/app.js",
  "shared/arcade-scenes.js",
  "shared/ask.js",
  "shared/books.js",
  "shared/catalog.js",
  "shared/contracts.js",
  "shared/core.css",
  "shared/core.js",
  "shared/css/animations.css",
  "shared/css/base.css",
  "shared/css/cards.css",
  "shared/css/components.css",
  "shared/css/design.css",
  "shared/css/dialogs.css",
  "shared/css/games-board.css",
  "shared/css/games-wordwall.css",
  "shared/css/games.css",
  "shared/css/pages.css",
  "shared/css/shahrayn.css",
  "shared/css/site.css",
  "shared/css/tokens.css",
  "shared/css/typography.css",
  "shared/css/utilities/borders.css",
  "shared/css/utilities/buttons.css",
  "shared/css/utilities/colors.css",
  "shared/css/utilities/effects.css",
  "shared/css/utilities/layout.css",
  "shared/css/utilities/responsive.css",
  "shared/css/utilities/spacing.css",
  "shared/css/utilities/text.css",
  "shared/dots.js",
  "shared/exam.js",
  "shared/fath-data.js",
  "shared/fath-lesson.js",
  "shared/fx.js",
  "shared/game-ai.js",
  "shared/games-board.js",
  "shared/games-extra.js",
  "shared/games-list.js",
  "shared/games-wordwall.js",
  "shared/games/hub.js",
  "shared/games/kit.js",
  "shared/games/memory.js",
  "shared/games/puzzles.js",
  "shared/games/quiz.js",
  "shared/games/speed.js",
  "shared/games/teams.js",
  "shared/games/words.js",
  "shared/home.js",
  "shared/i18n.js",
  "shared/icons.js",
  "shared/known.js",
  "shared/lesson-session.js",
  "shared/lesson-summary.js",
  "shared/lesson-template.js",
  "shared/library.js",
  "shared/locales/ar.js",
  "shared/locales/en.js",
  "shared/mistake-bank.js",
  "shared/modal-accessibility.js",
  "shared/page.js",
  "shared/profile.js",
  "shared/remediation-session.js",
  "shared/roster-manager.js",
  "shared/roster-views.js",
  "shared/rule-manager.js",
  "shared/rules-data.js",
  "shared/section.js",
  "shared/settings-dialog.js",
  "shared/settings-values.js",
  "shared/settings.js",
  "shared/sfx.js",
  "shared/sound.js",
  "shared/store.js",
  "shared/student-backup.js",
  "shared/student-games.js",
  "shared/student-manager.js",
  "shared/student-progress.js",
  "shared/student-report.js",
  "shared/student-repository.js",
  "shared/teacher.js",
  "shared/ui-template.js",
  "shared/vendor/fonts/amiri-bold.woff2",
  "shared/vendor/fonts/amiri-regular.woff2",
  "shared/vendor/fonts/kfgqpc-uthmanic-hafs.woff2",
  "shared/vendor/fonts/nb-emoji.woff",
  "shared/vendor/fonts/noto-naskh-bold.woff2",
  "shared/vendor/fonts/noto-naskh-regular.woff2",
  "shared/vendor/fonts/tajawal-bold.woff2",
  "shared/vendor/fonts/tajawal-extrabold.woff2",
  "shared/vendor/fonts/tajawal-medium.woff2",
  "shared/vendor/fonts/tajawal-regular.woff2",
  "shared/vendor/icon-192.png",
  "shared/vendor/icon-maskable.png",
  "shared/vendor/icon.png",
  "shared/vendor/logo-mark.png",
  "shared/vendor/logo.png",
  "shared/vendor/seal-shahrayn.png",
  "shared/word-renderer.js",
  "shared/wordbank.js",
  "shared/words.js"
];

const keep = async (list) => {
  const cache = await caches.open(CACHE);
  for (let i = 0; i < list.length; i += 8) await Promise.all(list.slice(i, i + 8).map(f => cache.add(new Request(f, { cache: 'reload' })).catch(() => {})));
};

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(keep(FILES).then(() => keep(LESSONS))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith('nb-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

/* the saved copy; games.html?book=fath is the same file as games.html */
const saved = async (req) => (await caches.open(CACHE)).match(req, { ignoreSearch: true });

async function answer(req) {
  const url = new URL(req.url), still = /\.(woff2?|png|svg)$/.test(url.pathname);
  const old = await saved(req);
  if (still && old) return old;
  const net = fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(), key = url.origin + url.pathname; caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  });
  try {
    if (!old) return await net;
    net.catch(() => {});
    const slow = new Promise(done => setTimeout(done, 4000, old));
    return await Promise.race([net, slow]);
  } catch (err) {
    if (old) return old;
    if (req.mode === 'navigate') return Response.redirect(new URL('index.html', self.registration.scope).href);
    return Response.error();
  }
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(answer(e.request));
});
