/* LinguaCall — export / import JSON des données locales.
   L'export contient réglages, vocabulaire et historique.
   Il ne contient JAMAIS la clé API BYOK. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  LC.dataTransfer = {
    exportJson: function () {
      var snapshot = LC.storage.snapshot();
      var blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "linguacall-export.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    },

    /* Lit un fichier JSON choisi par l'utilisateur et restaure les données.
       `done(ok, message)` est appelé avec le résultat. */
    importFile: function (file, done) {
      if (!file) { done(false, "Aucun fichier sélectionné."); return; }
      var reader = new FileReader();
      reader.onload = function () {
        var data;
        try {
          data = JSON.parse(String(reader.result || ""));
        } catch (err) {
          done(false, "Fichier illisible : ce n'est pas du JSON valide.");
          return;
        }
        if (LC.storage.restore(data)) {
          done(true, "Import réussi : réglages, vocabulaire et historique restaurés.");
        } else {
          done(false, "Format non reconnu : ce fichier ne semble pas venir de LinguaCall.");
        }
      };
      reader.onerror = function () { done(false, "Impossible de lire le fichier."); };
      reader.readAsText(file);
    }
  };
})();
