/* One list of every game on the platform, used by the games bar on the lesson pages.
   The arcade games open in games.html with the page number, so their questions come from that page.
   Keep the ids in step with the GAMES list in arcade.js. */
(function (g) {
  'use strict';
  var ROOM = [
    { id: 'box', icon: '🎁', ar: 'الصناديق', en: 'Boxes' },
    { id: 'curtain', icon: '🎭', ar: 'الستار', en: 'Curtain' },
    { id: 'ladder', icon: '🪜', ar: 'سلم الارتقاء', en: 'Ladder' },
    { id: 'wheel', icon: '🎡', ar: 'العجلة الدوارة', en: 'Spinning Wheel' },
    { id: 'cards', icon: '🃏', ar: 'البطاقات المتقلبة', en: 'Flip Cards' },
    { id: 'tiles', icon: '🀄', ar: 'بطاقات الكشف', en: 'Reveal Tiles' },
    { id: 'honeycomb', icon: '⬡', ar: 'خلية النحل', en: 'Honeycomb' }
  ];
  var ARCADE = [
    { id: 'build', icon: '🔤', ar: 'ركّب الكلمة', en: 'Build the Word' },
    { id: 'haraka', icon: '✏️', ar: 'الحركة الصحيحة', en: 'Right Vowel Mark' },
    { id: 'missing', icon: '🔍', ar: 'الحرف الناقص', en: 'Missing Letter' },
    { id: 'madd', icon: '〰️', ar: 'صيّاد المدّ', en: 'Madd Spotter' },
    { id: 'memory', icon: '🧩', ar: 'ذاكرة الكلمات', en: 'Word Memory' },
    { id: 'listen', icon: '🔊', ar: 'اسمع واختر', en: 'Listen and Choose' },
    { id: 'race', icon: '⏱️', ar: 'سباق مع الوقت', en: 'Race the Clock' },
    { id: 'cards2', icon: '🃏', ar: 'تحدي البطاقات', en: 'Card Challenge' },
    { id: 'wheel2', icon: '🎯', ar: 'عجلة الحظ', en: 'Wheel of Luck' },
    { id: 'chest', icon: '🧰', ar: 'افتح الصندوق', en: 'Open the Chest' },
    { id: 'balloons', icon: '🎈', ar: 'صيد البالونات', en: 'Balloon Pop' },
    { id: 'timerace', icon: '⏳', ar: 'سباق الزمان', en: 'Time Sprint' },
    { id: 'rules', icon: '📜', ar: 'ذاكرة الأحكام', en: 'Rules Memory' },
    { id: 'stairs', icon: '🪜', ar: 'سلم الإتقان', en: 'Mastery Steps' },
    { id: 'cars', icon: '🚗', ar: 'سباق السيارات', en: 'Car Race' },
    { id: 'rocket', icon: '🚀', ar: 'صاروخ المعرفة', en: 'Knowledge Rocket' },
    { id: 'treasure', icon: '💰', ar: 'كنز الأحكام', en: 'Rules Treasure' },
    { id: 'lightning', icon: '⚡', ar: 'تحدي البرق', en: 'Lightning Challenge' },
    { id: 'targets', icon: '🎯', ar: 'الأهداف المتحركة', en: 'Moving Targets' },
    { id: 'bridge', icon: '🌉', ar: 'بناء الجسر', en: 'Build the Bridge' },
    { id: 'lock', icon: '🔒', ar: 'فتح القفل', en: 'Unlock It' },
    { id: 'bowling', icon: '🎳', ar: 'البولينج', en: 'Bowling' },
    { id: 'basket', icon: '🏀', ar: 'تسديد السلة', en: 'Basket Shot' },
    { id: 'penalty', icon: '⚽', ar: 'ركلات الترجيح', en: 'Penalty Kicks' }
  ];
  // cards2 / wheel2 are the arcade ids for the same idea as the room games; map them back.
  ARCADE.forEach(function (x) { if (x.id === 'cards2') x.id = 'cards'; if (x.id === 'wheel2') x.id = 'wheel'; });
  g.NBGameList = { room: ROOM, arcade: ARCADE, all: ROOM.concat(ARCADE) };

  /* Path helper: lesson pages live in /pages/, so links to root pages need ../ there. */
  g.NBPath = function (rel) { try { return (location.pathname.indexOf('/pages/') === 0 ? '../' : '') + rel; } catch (_) { return rel; } };

  g.NBGamesBar = {
    scroll: function (btn, dir) {
      var nav = btn.closest('.ww-allbar'); if (!nav) return;
      var row = nav.querySelector('.ww-allbar-row'); if (!row) return;
      var rtl = (document.documentElement.getAttribute('dir') === 'rtl');
      var amt = Math.max(160, row.clientWidth * 0.85) * (dir === 'next' ? 1 : -1) * (rtl ? -1 : 1);
      try { row.scrollBy({ left: amt, behavior: 'smooth' }); } catch (_) { row.scrollLeft += amt; }
    },
    html: function (items, hrefOf, title, note) {
      var nm = g.NBGameName || function (x) { return x.ar; };
      var chips = items.map(function (x) {
        return '<a class="ww-gchip" href="' + hrefOf(x) + '"><span aria-hidden="true">' + x.icon + '</span><span>' + nm(x) + '</span></a>';
      }).join('');
      return '<nav class="ww-allbar" aria-label="' + title + '">' +
        '<div class="ww-allbar-head"><p class="ww-allbar-t"><span aria-hidden="true">🎮</span> <span>' + title + '</span></p>' +
        '<div class="ww-allbar-nav"><button type="button" class="ww-arrow" onclick="NBGamesBar.scroll(this,\'prev\')" aria-label="السابق">\u2039</button>' +
        '<button type="button" class="ww-arrow" onclick="NBGamesBar.scroll(this,\'next\')" aria-label="التالي">\u203A</button></div></div>' +
        '<div class="ww-allbar-row">' + chips + '</div>' +
        (note ? '<p class="ww-allbar-n">' + note + '</p>' : '') + '</nav>';
    }
  };
  g.NBGameName = function (it) { try { return (g.i18n && i18n.getLocale && i18n.getLocale() === 'en') ? it.en : it.ar; } catch (_) { return it.ar; } };
})(window);
