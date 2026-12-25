/* LinguaCall — minuteur de session (démarrer / pause / réinitialiser). */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  LC.createTimer = function (options) {
    var totalSec = Math.max(1, Math.round(options.durationMin * 60));
    var remainingSec = totalSec;
    var intervalId = null;
    var startedAt = null;
    var accumulatedSec = 0;

    function emit() {
      options.onTick({
        totalSec: totalSec,
        remainingSec: remainingSec,
        elapsedSec: elapsed(),
        running: intervalId !== null
      });
    }

    function elapsed() {
      var extra = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;
      return Math.min(totalSec, accumulatedSec + extra);
    }

    function stopInterval() {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    }

    return {
      setDurationMin: function (min) {
        this.reset();
        totalSec = Math.max(1, Math.round(min * 60));
        remainingSec = totalSec;
        emit();
      },
      start: function () {
        if (intervalId !== null) { return; }
        if (remainingSec <= 0) { this.reset(); }
        startedAt = Date.now();
        intervalId = window.setInterval(function () {
          remainingSec = Math.max(0, totalSec - elapsed());
          emit();
          if (remainingSec <= 0) {
            accumulatedSec = totalSec;
            startedAt = null;
            stopInterval();
            emit();
            if (options.onFinish) { options.onFinish(); }
          }
        }, 250);
        emit();
      },
      pause: function () {
        if (intervalId === null) { return; }
        accumulatedSec = elapsed();
        startedAt = null;
        stopInterval();
        remainingSec = Math.max(0, totalSec - accumulatedSec);
        emit();
      },
      reset: function () {
        stopInterval();
        startedAt = null;
        accumulatedSec = 0;
        remainingSec = totalSec;
        emit();
      },
      elapsedSec: elapsed,
      isRunning: function () { return intervalId !== null; }
    };
  };

  LC.formatClock = function (totalSec) {
    var s = Math.max(0, Math.round(totalSec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  };
})();
