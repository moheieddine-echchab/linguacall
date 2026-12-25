/* LinguaCall — BYOK (« bring your own key ») : clé API personnelle optionnelle.
 *
 * Règles de sécurité de cette version :
 *  - Aucune clé n'est codée en dur dans le code source.
 *  - La clé saisie par l'utilisateur est stockée UNIQUEMENT dans le
 *    localStorage de son navigateur, sous la clé ci-dessous.
 *  - Cette version statique n'envoie la clé à AUCUN serveur et ne fait
 *    aucun appel réseau : l'application fonctionne sans clé, en mode
 *    entraînement par consignes (« prompt-practice »).
 *  - La clé n'est jamais incluse dans l'export JSON (voir export-import.js).
 *  - Point d'extension : un fork qui brancherait un fournisseur d'IA doit
 *    lire la clé via LC.byok.getKey() au moment de l'appel, l'envoyer
 *    uniquement au fournisseur choisi par l'utilisateur, en HTTPS, et
 *    documenter ce flux. Voir docs/byok-security.md. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  var KEY = "linguacall.byok.apiKey.v1";

  LC.byok = {
    save: function (value) {
      var key = String(value || "").trim();
      if (!key) { return false; }
      try {
        window.localStorage.setItem(KEY, key);
        return true;
      } catch (err) {
        return false;
      }
    },
    getKey: function () {
      try { return window.localStorage.getItem(KEY) || ""; }
      catch (err) { return ""; }
    },
    hasKey: function () { return LC.byok.getKey() !== ""; },
    clear: function () {
      try { window.localStorage.removeItem(KEY); } catch (err) { /* ignoré */ }
    },
    /* Aperçu masqué pour l'interface, ex. « ••••ab12 » (jamais la clé entière). */
    maskedPreview: function () {
      var key = LC.byok.getKey();
      if (!key) { return ""; }
      return "••••" + key.slice(-4);
    }
  };
})();
