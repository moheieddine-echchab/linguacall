/* LinguaCall — historique des sessions et statistiques locales. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  LC.history = {
    add: function (session) {
      var list = LC.storage.loadHistory();
      list.unshift(session);
      LC.storage.saveHistory(list);
      return list;
    },
    remove: function (id) {
      var list = LC.storage.loadHistory().filter(function (s) { return s.id !== id; });
      LC.storage.saveHistory(list);
      return list;
    },
    clear: function () { LC.storage.saveHistory([]); },

    stats: function (list, vocabCount) {
      var totalMin = 0;
      var ratings = [];
      list.forEach(function (s) {
        totalMin += Number(s.durationMin) || 0;
        if (Number(s.rating) > 0) { ratings.push(Number(s.rating)); }
      });
      var avg = ratings.length
        ? (ratings.reduce(function (a, b) { return a + b; }, 0) / ratings.length).toFixed(1)
        : "—";
      return [
        { value: String(list.length), label: "Sessions" },
        { value: String(Math.round(totalMin)), label: "Minutes pratiquées" },
        { value: String(vocabCount), label: "Mots au carnet" },
        { value: String(avg) + (avg === "—" ? "" : " / 5"), label: "Fluidité moyenne" }
      ];
    },

    /* Minutes par jour sur les 7 derniers jours (du plus ancien au plus récent). */
    last7Days: function (list) {
      var days = [];
      var now = new Date();
      for (var i = 6; i >= 0; i--) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        days.push({ date: d, minutes: 0 });
      }
      list.forEach(function (s) {
        var when = new Date(s.date);
        days.forEach(function (day) {
          if (when.getFullYear() === day.date.getFullYear() &&
              when.getMonth() === day.date.getMonth() &&
              when.getDate() === day.date.getDate()) {
            day.minutes += Number(s.durationMin) || 0;
          }
        });
      });
      return days;
    },

    render: function (els) {
      var list = LC.storage.loadHistory();
      var vocabCount = LC.storage.loadVocab().length;
      els.statsGrid.innerHTML = LC.history.stats(list, vocabCount).map(function (s) {
        return "<div class=\"stat\"><span class=\"value\">" + LC.escapeHtml(s.value) +
          "</span><span class=\"label\">" + LC.escapeHtml(s.label) + "</span></div>";
      }).join("");

      var days = LC.history.last7Days(list);
      var max = Math.max(1, Math.max.apply(null, days.map(function (d) { return d.minutes; })));
      var dayNames = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
      els.weekChart.innerHTML = days.map(function (d) {
        var h = Math.round((d.minutes / max) * 100);
        return "<div class=\"chart-col\" title=\"" + Math.round(d.minutes) + " min\">" +
          "<div class=\"chart-bar\" style=\"height:" + h + "%\"></div>" +
          "<span class=\"chart-day\">" + dayNames[d.date.getDay()] + "</span></div>";
      }).join("");

      els.emptyEl.style.display = list.length === 0 ? "" : "none";
      els.listEl.innerHTML = list.slice(0, 50).map(function (s) {
        var date = new Date(s.date);
        var when = isNaN(date.getTime()) ? s.date : date.toLocaleString("fr-FR");
        var meta = [
          LC.labelOf(LC.LANGUAGES, s.language),
          s.level,
          LC.labelOf(LC.TOPICS, s.topic),
          Math.round(Number(s.durationMin) || 0) + " min",
          Number(s.rating) > 0 ? "fluidité " + s.rating + "/5" : ""
        ].filter(Boolean).join(" · ");
        return "<li class=\"history-item\"><div>" +
          "<strong>" + LC.escapeHtml(s.scenarioTitle || "Session libre") + "</strong>" +
          "<div class=\"meta\">" + LC.escapeHtml(when) + " — " + LC.escapeHtml(meta) + "</div>" +
          (s.notes ? "<div class=\"meta\">« " + LC.escapeHtml(s.notes) + " »</div>" : "") +
          "</div><button type=\"button\" class=\"icon-btn\" data-remove=\"" +
          LC.escapeHtml(s.id) + "\" aria-label=\"Supprimer cette session\">✕</button></li>";
      }).join("");
      els.listEl.querySelectorAll("[data-remove]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          LC.history.remove(btn.getAttribute("data-remove"));
          LC.history.render(els);
        });
      });
    }
  };
})();
