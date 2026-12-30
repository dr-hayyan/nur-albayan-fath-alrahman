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

    init() {
        this.getCtx();
        this.setupUnlock();
    },

    /* The cues themselves live in fx.js: short natural effects, no melody and no audio files. */
    _fx(name) { if (window.NBFx) window.NBFx.snd(name); },
    rightCue() { this._fx('right'); },
    wrongCue() { this._fx('wrong'); },
    correct() { this.rightCue(); },
    wrong() { this.wrongCue(); },
    success() { this._fx('right'); },
    transition() { this._fx('slide'); },
    click() {
        const t = Date.now();
        if (t - (this._lastClick || 0) < 90) return;
        this._lastClick = t;
        this._fx('tap');
    },
    tone(freq, d = 0.2) { freq >= 400 ? this.correct() : this.wrong(); },
    playTone() { NBFx.snd('flip'); },
    playChime() { NBFx.snd('glitter'); },
    danger() { NBFx.snd('stone'); },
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

const wordwallColors = ['#0f7a4a', '#0b3a6c', '#9a6a1f', '#12467d', '#0a5a37', '#7a5417', '#1d5a99', '#14764b', '#8a4b2a', '#2f5d50'];

if (typeof window !== 'undefined') {
    window.Sound = Sound;
    window.wordwallColors = wordwallColors;
}
