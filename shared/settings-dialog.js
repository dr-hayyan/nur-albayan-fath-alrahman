/* The settings window. settings.js owns the values; this file draws the window and reads it. */
(function (g) {
  'use strict';
  var num = function (n) { return g.NBBooks ? NBBooks.num(n) : String(n); };
  var pct = function (n) { return num(n) + (g.i18n && i18n.getLocale() === 'en' ? '%' : '٪'); };

  /* [field id, setting name, kind] */
  var FIELDS = [
    ['cfg-sound-enabled', 'soundEnabled', 'bool'], ['cfg-volume', 'volume', 'int'],
    ['cfg-game-breaks', 'gameBreaksEnabled', 'bool'], ['cfg-game-mode', 'defaultGameMode'], ['cfg-game-diff', 'defaultDifficulty'],
    ['cfg-timer-duration', 'timerDuration', 'int'], ['cfg-font-scale', 'fontScale'], ['cfg-font-pref', 'fontPreference'],
    ['cfg-shuffle-cards', 'shuffleCards', 'bool'], ['cfg-no-penalty', 'noPenaltyMode', 'bool'], ['cfg-manual-advance', 'manualAdvance', 'bool'],
    ['cfg-remediation-drill-mode', 'remediationDrillMode'], ['nb-opt-repeat-policy', 'repeatGradingPolicy']
  ];

  var SettingsDialog = {
    getModalHTML: function () {
      var t = this._t.bind(this);
      var tx = function (tag, k, cls) { return '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-i18n="' + k + '">' + t(k, k) + '</' + tag + '>'; };
      var sec = function (icon, k, body) { return '<section class="nd-sec"><h3>' + NBIcon(icon, 22) + tx('span', k) + '</h3>' + body + '</section>'; };
      var row = function (id, k, d) { return '<label class="nd-row" for="' + id + '"><span>' + tx('b', k) + (d ? tx('small', d) : '') + '</span><input type="checkbox" class="nd-sw" role="switch" id="' + id + '"></label>'; };
      var sel = function (id, k, list, d) {
        return '<div class="nd-f"><label for="' + id + '" data-i18n="' + k + '">' + t(k, k) + '</label><select id="' + id + '" class="nb-sel">' +
          list.map(function (o) { return '<option value="' + o[0] + '" data-i18n="' + o[1] + '">' + t(o[1], o[1]) + '</option>'; }).join('') + '</select>' + (d ? tx('small', d) : '') + '</div>';
      };
      return '<div id="nb-settings-modal" class="nd hidden" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title"><div class="nd-box">' +
        '<header class="nd-head">' + NBIcon('gear', 30) + '<div>' + '<h2 id="settings-modal-title" data-i18n="settings_modal_title">' + t('settings_modal_title', 'الإعدادات') + '</h2>' + tx('p', 'settings_saved_notice') + '</div>' +
        '<button type="button" class="nd-x" id="nb-settings-close-btn" data-i18n-aria="close" aria-label="' + t('close', 'إغلاق') + '">' + NBIcon('x', 24) + '</button></header>' +
        '<div class="nd-body">' +
        sec('listen', 'audio_effects', row('cfg-sound-enabled', 'sound_toggle_label') +
          '<div class="nd-f"><div class="nd-lv"><label for="cfg-volume" data-i18n="volume_level">' + t('volume_level', 'مستوى الصوت') + '</label><output id="cfg-volume-val" for="cfg-volume"></output></div><input type="range" class="nd-range" id="cfg-volume" min="0" max="100" step="5"></div>') +
        sec('clock', 'section_timer_font_eval', '<div class="nd-two">' +
          sel('cfg-timer-duration', 'timer_duration_label', [['5', 'timer_5s'], ['10', 'timer_10s'], ['15', 'timer_15s']]) +
          sel('cfg-font-scale', 'font_scale_label', [['normal', 'font_normal'], ['large', 'font_large'], ['xlarge', 'font_xlarge']]) + '</div>' +
          sel('cfg-font-pref', 'font_pref_label', [['auto', 'font_opt_auto'], ['kfgqpc', 'font_opt_kfgqpc'], ['noto', 'font_opt_noto'], ['amiri', 'font_opt_amiri']]) +
          row('cfg-shuffle-cards', 'shuffle_cards_label', 'shuffle_cards_desc') + row('cfg-no-penalty', 'no_penalty_label', 'no_penalty_desc') + row('cfg-manual-advance', 'manual_advance_label', 'manual_advance_desc') +
          sel('cfg-remediation-drill-mode', 'remediation_drill_mode_label', [['loop', 'drill_mode_loop'], ['single_pass', 'drill_mode_single_pass'], ['instant_repeat', 'drill_mode_instant_repeat']])) +
        sec('game', 'enable_game_breaks', row('cfg-game-breaks', 'game_breaks_toggle_label') + '<div class="nd-two">' +
          sel('cfg-game-mode', 'default_game_mode', [['computer', 'mode_vs_computer'], ['teacher', 'mode_vs_teacher']]) +
          sel('cfg-game-diff', 'ai_difficulty_label', [['easy', 'diff_easy'], ['smart', 'diff_smart']]) + '</div>') +
        sec('report', 'section_repeat_policy', sel('nb-opt-repeat-policy', 'repeat_policy_label', [['best', 'policy_best'], ['latest', 'policy_latest'], ['cumulative', 'policy_cumulative']], 'repeat_policy_desc')) +
        '</div><footer class="nd-foot"><button type="button" class="nd-b2" data-do="reset">' + NBIcon('again', 20) + tx('span', 'settings_reset_btn') + '</button><button type="button" class="nd-b" data-do="close">' + NBIcon('check', 20) + tx('span', 'save_and_close') + '</button></footer></div></div>';
    },

    ensureModalExists: function () {
      if (document.getElementById('nb-settings-modal')) return;
      document.body.insertAdjacentHTML('beforeend', this.getModalHTML());
      var self = this, m = document.getElementById('nb-settings-modal');
      m.addEventListener('change', function (e) {
        var f = FIELDS.filter(function (x) { return x[0] === e.target.id; })[0], v = {};
        if (!f) return;
        v[f[1]] = f[2] === 'bool' ? e.target.checked : f[2] === 'int' ? parseInt(e.target.value, 10) : e.target.value;
        self.save(v, { silent: true });
        if (f[1] === 'volume' && g.NBFx) NBFx.snd('ok');
      });
      m.addEventListener('input', function (e) { if (e.target.id === 'cfg-volume') SettingsDialog._volume(+e.target.value); });
      m.addEventListener('click', function (e) {
        var b = e.target.closest('[data-do]');
        if (e.target === m || e.target.closest('.nd-x') || (b && b.dataset.do === 'close')) self.close();
        else if (b) self.reset();
      });
      m.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); self.close(); return; }
        if (e.key !== 'Tab') return;
        var all = m.querySelectorAll('button,input,select'), a = all[0], z = all[all.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      });
    },

    _volume: function (v) {
      var o = document.getElementById('cfg-volume-val'), r = document.getElementById('cfg-volume');
      if (o) o.textContent = pct(v);
      if (r) r.style.setProperty('--v', v + '%');
    },

    syncFormWithSettings: function (s) {
      FIELDS.forEach(function (f) {
        var el = document.getElementById(f[0]);
        if (!el || s[f[1]] === undefined) return;
        if (f[2] === 'bool') el.checked = !!s[f[1]]; else el.value = s[f[1]];
      });
      SettingsDialog._volume(+s.volume || 0);
    },

    open: function () {
      this._lastFocusedElement = document.activeElement;
      this.ensureModalExists();
      var m = document.getElementById('nb-settings-modal');
      m.dir = g.i18n && i18n.getActiveMeta ? i18n.getActiveMeta().dir : 'rtl';
      if (g.i18n && i18n.translateDOM) i18n.translateDOM(m);
      this.syncFormWithSettings(this.get());
      m.classList.remove('hidden');
      m.querySelector('.nd-body').scrollTop = 0;
      document.body.style.overflow = 'hidden';
      document.getElementById('nb-settings-close-btn').focus({ preventScroll: true });
    },

    close: function () {
      var m = document.getElementById('nb-settings-modal'), f = this._lastFocusedElement;
      if (!m) return;
      m.classList.add('hidden'); document.body.style.overflow = '';
      if (f && f.focus && document.body.contains(f)) f.focus();
      this._lastFocusedElement = null;
    },

    showToast: function (msg) { NBToast(msg); }
  };

  g.SettingsDialog = SettingsDialog;
})(window);
