(function (global) {
    'use strict';

    const LessonSummary = {
    finish() {
        this.hideAll();
        const summary = document.getElementById('summary-screen'); if (summary) summary.classList.remove('hidden');
        const finalScore = document.getElementById('final-score'); if (finalScore) finalScore.innerText = NBBooks.num(this.score);
        const reviewBtn = document.getElementById('btn-review-mistakes');
        if (reviewBtn) {
            const hasMistakes = (this.mistakeIndices && this.mistakeIndices.length > 0);
            const hasHistory = (this.sessionMistakesHistory && this.sessionMistakesHistory.length > 0);
            const isAr = (typeof i18n !== 'undefined' && i18n.getLocale() === 'ar');
            if (hasMistakes || hasHistory) {
                reviewBtn.classList.remove('hidden');
                reviewBtn.onclick = () => {
                    if (this.mistakeIndices.length === 0 && this.sessionMistakesHistory.length > 0) {
                        this.mistakeIndices = [...this.sessionMistakesHistory];
                    }
                    this.startSessionDrill();
                };
                reviewBtn.innerHTML = `${NBIcon('heal', 24)}<span>${i18n.t('btn_repeat_drill')}</span>`;
            } else {
                reviewBtn.classList.add('hidden');
            }
        }

        // استدعاء إتمام الدرس وحفظ النتائج للطالب النشط
        if (typeof studentManager !== 'undefined' && studentManager.hasActiveStudent()) {
            const lessonId = this.getLessonId();
            const total = this.stats.ok + this.stats.err;
            const accuracy = total > 0 ? Math.round((this.stats.ok / total) * 100) : 0;
            const stars = accuracy >= 90 ? 3 : (accuracy >= 70 ? 2 : 1);
            studentManager.recordLessonCompletion(lessonId, this.score, accuracy, stars);
        }

        const cfg = window.PAGE_CONFIG || {}, book = NBBooks.current();
        if (book.has(cfg.pageNumber) && this.stats.ok + this.stats.err > 0) NBBooks.markDone(book, cfg.pageNumber);
        if (this.stats.ok && this.stats.ok >= this.stats.err && window.NBFx) NBFx.win();
        this.drawChart();
    },

    // استخلاص معرف أو رقم الدرس من PAGE_CONFIG أو مسار الصفحة
    drawChart() {
        const isAr = (typeof i18n !== 'undefined' && i18n.getLocale() === 'ar');
        const textSummary = document.getElementById('summary-chart-text');
        if (textSummary) {
            textSummary.textContent = (typeof i18n !== 'undefined' && i18n.t)
                ? i18n.t('summary_numeric_text', null, { correct: this.stats.ok, incorrect: this.stats.err })
                : `${this.stats.ok} correct, ${this.stats.err} incorrect`;
        }
        const ring = document.getElementById('summary-ring'); if (!ring) return;
        const total = this.stats.ok + this.stats.err, pct = total ? Math.round(this.stats.ok / total * 100) : 0, len = 2 * Math.PI * 42;
        ring.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="${total ? '#eccdd1' : '#ecdcb5'}" stroke-width="11"/><circle cx="50" cy="50" r="42" fill="none" stroke="#0f7a4a" stroke-width="11" stroke-linecap="${pct ? 'round' : 'butt'}" stroke-dasharray="${len * pct / 100} ${len}" transform="rotate(-90 50 50)"/></svg><b>${NBBooks.num(pct)}${isAr ? '٪' : '%'}</b>`;
    },

    // تابع تنظيف شامل للمؤقتات والألعاب والرسم البياني
    };

    global.LessonSummary = LessonSummary;
})(typeof window !== 'undefined' ? window : globalThis);
