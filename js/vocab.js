/* LinguaCall — carnet de vocabulaire (ajout, recherche, suppression, écoute). */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  LC.escapeHtml = escapeHtml;

  LC.vocab = {
    add: function (entry) {
      var list = LC.storage.loadVocab();
      list.unshift({
        id: LC.newId(),
        word: String(entry.word || "").trim(),
        translation: String(entry.translation || "").trim(),
        example: String(entry.example || "").trim(),
        language: String(entry.language || ""),
        createdAt: new Date().toISOString()
      });
      LC.storage.saveVocab(list);
      return list;
    },
    remove: function (id) {
      var list = LC.storage.loadVocab().filter(function (e) { return e.id !== id; });
      LC.storage.saveVocab(list);
      return list;
    },
    filter: function (list, query) {
      var q = String(query || "").trim().toLowerCase();
      if (!q) { return list; }
      return list.filter(function (e) {
        return [e.word, e.translation, e.example].join(" ").toLowerCase().indexOf(q) !== -1;
      });
    },
    render: function (listEl, emptyEl, countEl, query, locale) {
      var all = LC.storage.loadVocab();
      var shown = LC.vocab.filter(all, query);
      countEl.textContent = all.length + (all.length > 1 ? " mots" : " mot");
      emptyEl.style.display = shown.length === 0 ? "" : "none";
      emptyEl.textContent = all.length === 0
        ? "Aucun mot pour le moment. Ajoutez votre premier mot ci-dessus."
        : "Aucun résultat pour cette recherche.";
      listEl.innerHTML = shown.map(function (e) {
        var meta = [e.translation, e.example].filter(Boolean).map(escapeHtml).join(" — ");
        return "<li class=\"vocab-item\">" +
          "<div><span class=\"word\">" + escapeHtml(e.word) + "</span>" +
          (meta ? "<div class=\"meta\">" + meta + "</div>" : "") + "</div>" +
          "<div>" +
          "<button type=\"button\" class=\"icon-btn\" data-speak=\"" + escapeHtml(e.word) + "\" aria-label=\"Écouter\">🔊</button> " +
          "<button type=\"button\" class=\"icon-btn\" data-remove=\"" + escapeHtml(e.id) + "\" aria-label=\"Supprimer\">✕</button>" +
          "</div></li>";
      }).join("");
      listEl.querySelectorAll("[data-speak]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          LC.speech.speak(btn.getAttribute("data-speak"), locale);
        });
      });
      listEl.querySelectorAll("[data-remove]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          LC.vocab.remove(btn.getAttribute("data-remove"));
          LC.vocab.render(listEl, emptyEl, countEl, query, locale);
        });
      });
    }
  };
})();
