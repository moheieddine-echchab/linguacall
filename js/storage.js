/* LinguaCall — stockage local (localStorage) : réglages, vocabulaire, historique.
   Aucune donnée ne quitte le navigateur. La clé API BYOK est gérée à part
   dans js/byok.js et n'est jamais incluse dans les exports. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  var KEYS = {
    settings: "linguacall.settings.v1",
    vocab: "linguacall.vocab.v1",
    history: "linguacall.history.v1"
  };
  LC.STORAGE_KEYS = KEYS;

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) { return fallback; }
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  LC.storage = {
    loadSettings: function () {
      var s = read(KEYS.settings, {});
      return {
        language: s.language || "en",
        level: s.level || "A2",
        topic: s.topic || "daily",
        durationMin: Number(s.durationMin) || 5
      };
    },
    saveSettings: function (settings) { return write(KEYS.settings, settings); },

    loadVocab: function () {
      var list = read(KEYS.vocab, []);
      return Array.isArray(list) ? list : [];
    },
    saveVocab: function (list) { return write(KEYS.vocab, list); },

    loadHistory: function () {
      var list = read(KEYS.history, []);
      return Array.isArray(list) ? list : [];
    },
    saveHistory: function (list) { return write(KEYS.history, list); },

    /* Instantané exportable : réglages + vocabulaire + historique.
       Volontairement SANS la clé API. */
    snapshot: function () {
      return {
        app: "LinguaCall",
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: LC.storage.loadSettings(),
        vocab: LC.storage.loadVocab(),
        history: LC.storage.loadHistory()
      };
    },

    /* Restaure un instantané validé. Renvoie true si l'import a réussi. */
    restore: function (data) {
      if (!data || typeof data !== "object") { return false; }
      if (data.app !== "LinguaCall") { return false; }
      if (!Array.isArray(data.vocab) || !Array.isArray(data.history)) { return false; }
      var settings = data.settings && typeof data.settings === "object" ? data.settings : {};
      LC.storage.saveSettings({
        language: String(settings.language || "en"),
        level: String(settings.level || "A2"),
        topic: String(settings.topic || "daily"),
        durationMin: Number(settings.durationMin) || 5
      });
      LC.storage.saveVocab(data.vocab.filter(isVocabEntry));
      LC.storage.saveHistory(data.history.filter(isHistoryEntry));
      return true;
    }
  };

  function isVocabEntry(e) {
    return e && typeof e === "object" && typeof e.word === "string" && e.word.trim() !== "";
  }
  function isHistoryEntry(e) {
    return e && typeof e === "object" && typeof e.date === "string";
  }

  LC.newId = function () {
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
  };
})();
