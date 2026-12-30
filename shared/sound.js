/**
 * Nur Al-Bayan Interactive Platform - Shared Audio & FX Engine
 * Refactored & Hardened (Zero Memory Leaks, Zero Frame Drops, Perceptual Volume, Mobile Unlock)
 */

const Sound = {
    ctx: null,
    masterGain: null,
    compressor: null,
    _unlocked: false,
    _unlockBound: false,

    // تهيئة السياق الصوتي وفك تعليقه بطريقة آمنة ومحصنة ضد أخطاء المتصفح وحالات المقاطعة
    getCtx() {
        if (typeof window === 'undefined') return null;
        try {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx) return null;
                this.ctx = new AudioCtx();
                this._initGraph();
            }
            if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
                this.ctx.resume().catch(() => {});
            } else if (this.ctx.state === 'closed') {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                this.ctx = AudioCtx ? new AudioCtx() : null;
                if (this.ctx) this._initGraph();
            }
        } catch (e) {
            console.warn('AudioContext initialization error:', e);
            this.ctx = null;
        }
        return this.ctx;
    },

    // بناء ناقل التحكم العام masterGain وعقدة الضاغط الديناميكي لمنع التشبع الصوتي
    _initGraph() {
        if (!this.ctx) return;
        try {
            this.compressor = this.ctx.createDynamicsCompressor();
            this.compressor.threshold.setValueAtTime(-24, this.ctx.currentTime);
            this.compressor.knee.setValueAtTime(30, this.ctx.currentTime);
            this.compressor.ratio.setValueAtTime(12, this.ctx.currentTime);
            this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
            this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

            this.masterGain = this.ctx.createGain();
            this.updateMasterVolume();

            // ربط السلسلة الصوتية: masterGain -> compressor -> destination
            this.masterGain.connect(this.compressor);
            this.compressor.connect(this.ctx.destination);
        } catch (e) {
            console.warn('Audio graph initialization error:', e);
        }
    },

    // تحديث مستوى الناقل العام فورياً عند تعديل الإعدادات
    updateMasterVolume() {
        const vol = this.getVol();
        if (this.masterGain && this.ctx) {
            try {
                this.masterGain.gain.setValueAtTime(vol, this.ctx.currentTime);
            } catch (_) {
                try {
                    this.masterGain.gain.value = vol;
                } catch (_) {}
            }
        }
    },

    // بث نبضة صامتة لفك قفل محركات WebKit/iOS (Silent Buffer Kickstart)
    _kickstartSilentBuffer(ctx) {
        if (!ctx) return;
        try {
            const buffer = ctx.createBuffer(1, 1, 22050);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.start(0);
        } catch (_) {}
    },

    // إزالة مستمعات فك القفل عند نجاح تشغيل المحرك الصوتي
    _removeUnlockListeners() {
        if (!this._unlockHandler || typeof window === 'undefined') return;
        window.removeEventListener('pointerdown', this._unlockHandler, { capture: true });
        window.removeEventListener('touchstart', this._unlockHandler, { capture: true });
        window.removeEventListener('touchend', this._unlockHandler, { capture: true });
        window.removeEventListener('keydown', this._unlockHandler, { capture: true });
        window.removeEventListener('click', this._unlockHandler, { capture: true });
        this._unlockBound = false;
    },

    // فك تعليق الصوت التلقائي عند أول تفاعل للمستخدم على شاشات اللمس
    setupUnlock() {
        if (this._unlocked || this._unlockBound || typeof window === 'undefined') return;

        const unlock = () => {
            try {
                const ctx = this.getCtx();
                if (ctx) {
                    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
                        ctx.resume().then(() => {
                            this._kickstartSilentBuffer(ctx);
                            if (ctx.state === 'running') {
                                this._unlocked = true;
                                this.updateMasterVolume();
                                this._removeUnlockListeners();
                            }
                        }).catch(() => {});
                    } else if (ctx.state === 'running') {
                        this._kickstartSilentBuffer(ctx);
                        this._unlocked = true;
                        this.updateMasterVolume();
                        this._removeUnlockListeners();
                    }
                }
            } catch (_) {}
        };

        this._unlockHandler = unlock;
        this._unlockBound = true;

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('pointerdown', unlock, { capture: true });
            window.addEventListener('touchstart', unlock, { capture: true });
            window.addEventListener('touchend', unlock, { capture: true });
            window.addEventListener('keydown', unlock, { capture: true });
            window.addEventListener('click', unlock, { capture: true });
        }
    },

    // استخراج شدة الصوت الحقيقية مع تصحيح علة الصفر الزائف وتطبيق المنحنى الإدراكي
    getVol() {
        if (typeof settingsManager !== 'undefined') {
            const s = settingsManager.get();
            if (!s || !s.soundEnabled) return 0;
            const rawVol = (typeof s.volume === 'number') ? s.volume : 80;
            if (rawVol <= 0) return 0;
            const normalized = Math.max(0, Math.min(100, rawVol)) / 100;
            return normalized * normalized; // منحنى تربيعي إدراكي مريح
        }
        return 0.64; // 0.8^2
    },

    // إرجاع نقطة الاتصال الصوتية المجمعة (الناقل العام أو المخرج المباشر)
    getDestination() {
        return this.masterGain || (this.ctx ? this.ctx.destination : null);
    },

    // تنظيف وفصل عقد الصوت فور انتهاء النغمة مع صمام أمان زمني لمنع تسريب الذاكرة في الخلفية
    _cleanup(osc, gainNode, durationSec = 0.5) {
        let cleaned = false;
        let timer = null;

        const doClean = () => {
            if (cleaned) return;
            cleaned = true;
            if (timer) clearTimeout(timer);
            if (osc) {
                osc.onended = null;
                try { osc.disconnect(); } catch (_) {}
            }
            if (gainNode) {
                try { gainNode.disconnect(); } catch (_) {}
            }
        };

        if (osc) {
            osc.onended = doClean;
        }

        // صمام أمان زمني (fallback timeout) لفصل العقد تلقائياً حتى لو لم ينطلق حدث onended في التبويب المعلق
        timer = setTimeout(doClean, Math.max(100, Math.round((durationSec + 0.15) * 1000)));
    },

    init() {
        this.getCtx();
        this.setupUnlock();
    },

    // UI cues only: one soft glide per cue, no melody, no rhythm. Every cue peaks at the same level.
    _cue(from, to, d, peak) {
        try {
            if (typeof document !== 'undefined' && document.hidden) return;
            const vol = this.getVol();
            if (vol <= 0) return;
            const ctx = this.getCtx();
            if (!ctx) return;
            this.updateMasterVolume();
            const dest = this.getDestination();
            if (!dest) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(from, now);
            if (to && to !== from) osc.frequency.exponentialRampToValueAtTime(to, now + d * 0.8);
            osc.connect(g); g.connect(dest);
            const p = peak || 0.16;
            g.gain.setValueAtTime(0.0001, now);
            g.gain.exponentialRampToValueAtTime(p, now + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + d);
            g.gain.setValueAtTime(0, now + d + 0.01);
            this._cleanup(osc, g, d + 0.02);
            osc.start(now);
            osc.stop(now + d + 0.02);
        } catch (e) { console.warn('Sound cue error:', e); }
    },
    /* ---- clear, distinct answer cues: a bright bell for right, a low buzz for wrong.
       Pure tones only: no music, no audio files. ---- */
    _note(freq, at, dur, peak, type) {
        try {
            if (typeof document !== 'undefined' && document.hidden) return;
            const vol = this.getVol(); if (vol <= 0) return;
            const ctx = this.getCtx(); if (!ctx) return;
            this.updateMasterVolume();
            const dest = this.getDestination(); if (!dest) return;
            const now = ctx.currentTime + (at || 0);
            const o = ctx.createOscillator(), h = ctx.createOscillator();
            const g = ctx.createGain(), hg = ctx.createGain();
            o.type = type || 'sine';
            o.frequency.setValueAtTime(freq, now);
            h.type = 'sine'; h.frequency.setValueAtTime(freq * 2, now);
            hg.gain.setValueAtTime(0.16, now);
            o.connect(g); h.connect(hg); hg.connect(g); g.connect(dest);
            const p = peak || 0.24;
            g.gain.setValueAtTime(0.0001, now);
            g.gain.exponentialRampToValueAtTime(p, now + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            this._cleanup(o, g, (at || 0) + dur + 0.05);
            this._cleanup(h, hg, (at || 0) + dur + 0.05);
            o.start(now); h.start(now);
            o.stop(now + dur + 0.03); h.stop(now + dur + 0.03);
        } catch (e) { console.warn('Sound note error:', e); }
    },
    rightCue() {
        this._note(1046.5, 0, 0.13, 0.26);
        this._note(1318.5, 0.085, 0.15, 0.28);
        this._note(1568.0, 0.18, 0.34, 0.30);
    },
    wrongCue() {
        try {
            if (typeof document !== 'undefined' && document.hidden) return;
            const vol = this.getVol(); if (vol <= 0) return;
            const ctx = this.getCtx(); if (!ctx) return;
            this.updateMasterVolume();
            const dest = this.getDestination(); if (!dest) return;
            const now = ctx.currentTime;
            const steps = [[196, 0], [155, 0.17]];
            steps.forEach((st) => {
                const at = st[1], f0 = st[0];
                const o = ctx.createOscillator(), g = ctx.createGain();
                o.type = 'sawtooth';
                o.frequency.setValueAtTime(f0, now + at);
                o.frequency.exponentialRampToValueAtTime(f0 * 0.68, now + at + 0.15);
                o.connect(g); g.connect(dest);
                g.gain.setValueAtTime(0.0001, now + at);
                g.gain.exponentialRampToValueAtTime(0.22, now + at + 0.012);
                g.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.16);
                this._cleanup(o, g, at + 0.2);
                o.start(now + at); o.stop(now + at + 0.18);
            });
        } catch (e) { console.warn('Sound wrong cue error:', e); }
    },
    correct() { this.rightCue(); },
    wrong() { this.wrongCue(); },
    success() { this._note(1046.5, 0, 0.12, 0.24); this._note(1568.0, 0.10, 0.34, 0.28); },
    transition() { this._cue(440, 494, 0.09); },
    click() {
        const t = Date.now();
        if (t - (this._lastClick || 0) < 90) return;
        this._lastClick = t;
        this._cue(660, 620, 0.045);
    },
    tone(freq, d = 0.2) { freq >= 400 ? this.correct() : this.wrong(); },
    playTone(freq) { freq >= 400 ? this.correct() : this.wrong(); },
    playChime() { this.success(); },
    danger() { this.wrong(); },
    fail() { this.wrong(); },
    stepUp() { this.correct(); },
    stepDown() { this.wrong(); }
};

// تهيئة مستمعات اللمس وتحديث الصوت تلقائياً
if (typeof window !== 'undefined') {
    Sound.setupUnlock();
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('button,[role=button],a.btn')) Sound.click(); }, true);
    if (typeof window.addEventListener === 'function') {
        window.addEventListener('storage', () => {
            if (Sound.ctx && Sound.masterGain) Sound.updateMasterVolume();
        });
    }
}

/**
 * دالة الاحتفال المطورة والمحمية من تجميد الإطارات (Throttled & Allocated-Hoisted)
 */
const _CELEBRATION_COLORS = ['#3b82f6', '#1aa267', '#fb7185', '#facc15'];
const _CONF_LEFT = { particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: _CELEBRATION_COLORS };
const _CONF_RIGHT = { particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: _CELEBRATION_COLORS };

let _celebrationActive = false;
let _celebrationTimer = null;

function fireCelebration() {
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof confetti !== 'function') {
        if (typeof VendorLoader !== 'undefined') {
            VendorLoader.loadConfetti()
                .then(() => fireCelebration())
                .catch(error => console.warn('Celebration effect could not be loaded:', error));
        }
        return;
    }
    if (_celebrationActive) return; // حماية ضد الاستدعاء المتزامن المتكرر

    _celebrationActive = true;
    const duration = 2400;
    const intervalMs = 120; // إطلاق دفعات منتظمة كل 120ms بدلاً من كل إطار rAF
    const endTime = Date.now() + duration;

    _celebrationTimer = setInterval(() => {
        if (Date.now() > endTime) {
            clearInterval(_celebrationTimer);
            _celebrationTimer = null;
            _celebrationActive = false;
            return;
        }
        confetti(_CONF_LEFT);
        confetti(_CONF_RIGHT);
    }, intervalMs);
}

const wordwallColors = ['#e11d48', '#3b82f6', '#1aa267', '#d9b46d', '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1', '#06b6d4', '#f97316', '#84cc16', '#a855f7', '#6b7a8c', '#12905a', '#c9a15b'];

if (typeof window !== 'undefined') {
    window.Sound = Sound;
    window.fireCelebration = fireCelebration;
    window.wordwallColors = wordwallColors;
}
