/* LinguaCall — point d'entrée : relie l'interface aux modules.
   Mode par défaut : entraînement par consignes, sans clé API. */
(function () {
  "use strict";
  var LC = window.LC;

  function $(id) { return document.getElementById(id); }

  var els = {
    language: $("languageSelect"), level: $("levelSelect"), topic: $("topicSelect"),
    duration: $("durationSelect"), modeBadge: $("modeBadge"),
    scenarioMeta: $("scenarioMeta"), scenarioTitle: $("scenarioTitle"),
    scenarioPrompt: $("scenarioPrompt"), starters: $("scenarioStarters"),
    notes: $("notesInput"), timerDisplay: $("timerDisplay"),
    timerProgress: $("timerProgress"), timerProgressWrap: $("timerProgressWrap"),
    rating: $("selfRating"), feedback: $("sessionFeedback"),
    vocabForm: $("vocabForm"), vocabWord: $("vocabWord"),
    vocabTranslation: $("vocabTranslation"), vocabExample: $("vocabExample"),
    vocabSearch: $("vocabSearch"), vocabList: $("vocabList"),
    vocabEmpty: $("vocabEmpty"), vocabCount: $("vocabCount"),
    statsGrid: $("statsGrid"), weekChart: $("weekChart"),
    historyList: $("historyList"), historyEmpty: $("historyEmpty"),
    apiKeyInput: $("apiKeyInput"), keyStatus: $("keyStatus"),
    importInput: $("importInput"), importFeedback: $("importFeedback")
  };

  var currentScenario = null;
  var lastScenarioId = null;

  function fillSelect(select, items, value) {
    select.innerHTML = items.map(function (item) {
      return "<option value=\"" + LC.escapeHtml(item.code) + "\">" +
        LC.escapeHtml(item.label) + "</option>";
    }).join("");
    select.value = value;
  }

  function settings() {
    return {
      language: els.language.value,
      level: els.level.value,
      topic: els.topic.value,
      durationMin: Number(els.duration.value) || 5
    };
  }

  function saveSettings() { LC.storage.saveSettings(settings()); }

  function renderScenario(scenario) {
    currentScenario = scenario;
    lastScenarioId = scenario.id;
    var s = settings();
    els.scenarioMeta.textContent = "Scénario · " + LC.labelOf(LC.LANGUAGES, s.language) +
      " · " + s.level + " · " + LC.labelOf(LC.TOPICS, scenario.topic);
    els.scenarioTitle.textContent = scenario.title;
    els.scenarioPrompt.textContent = scenario.prompt +
      " Répondez à voix haute dans la langue cible.";
    els.starters.innerHTML = scenario.starters.map(function (starter) {
      return "<span class=\"starter-chip\">" + LC.escapeHtml(starter) + "</span>";
    }).join("");
  }

  function pickScenario(randomTopic) {
    var s = settings();
    var topic = s.topic;
    if (randomTopic) {
      topic = LC.TOPICS[Math.floor(Math.random() * LC.TOPICS.length)].code;
      els.topic.value = topic;
      saveSettings();
    }
    var pool = LC.scenariosFor(topic, s.level);
    var choices = pool.filter(function (sc) { return sc.id !== lastScenarioId; });
    if (choices.length === 0) { choices = pool; }
    renderScenario(choices[Math.floor(Math.random() * choices.length)]);
    els.feedback.textContent = "";
  }

  /* --- Minuteur --- */
  var timer = LC.createTimer({
    durationMin: 5,
    onTick: function (state) {
      els.timerDisplay.textContent = LC.formatClock(state.remainingSec);
      var pct = state.totalSec ? Math.round((state.elapsedSec / state.totalSec) * 100) : 0;
      els.timerProgress.style.width = pct + "%";
      els.timerProgressWrap.setAttribute("aria-valuenow", String(pct));
    },
    onFinish: function () {
      els.feedback.textContent = "Temps écoulé. Bravo ! Enregistrez la session quand vous êtes prêt.";
      LC.speech.speak("Temps écoulé.", "fr-FR");
    }
  });

  /* --- Historique / vocabulaire --- */
  function renderHistory() {
    LC.history.render({
      statsGrid: els.statsGrid, weekChart: els.weekChart,
      listEl: els.historyList, emptyEl: els.historyEmpty
    });
  }
  function renderVocab() {
    LC.vocab.render(els.vocabList, els.vocabEmpty, els.vocabCount,
      els.vocabSearch.value, LC.localeOf(els.language.value));
  }

  /* --- BYOK --- */
  function renderKeyStatus() {
    if (LC.byok.hasKey()) {
      els.keyStatus.textContent = "Clé enregistrée localement (" + LC.byok.maskedPreview() +
        "). Elle reste dans ce navigateur et n'est envoyée nulle part par cette version.";
      els.modeBadge.textContent = "Clé personnelle enregistrée";
    } else {
      els.keyStatus.textContent = "Aucune clé enregistrée : mode sans clé actif.";
      els.modeBadge.textContent = "Mode sans clé";
    }
  }

  /* --- Initialisation --- */
  var saved = LC.storage.loadSettings();
  fillSelect(els.language, LC.LANGUAGES, saved.language);
  fillSelect(els.level, LC.LEVELS, saved.level);
  fillSelect(els.topic, LC.TOPICS, saved.topic);
  els.duration.value = String(saved.durationMin);
  timer.setDurationMin(saved.durationMin);
  pickScenario(false);
  renderVocab();
  renderHistory();
  renderKeyStatus();
  if (!LC.speech.supported()) {
    $("speechHint").textContent = "Synthèse vocale non disponible dans ce navigateur : lisez la consigne à voix haute vous-même.";
  }

  /* --- Événements : réglages et scénario --- */
  [els.language, els.level, els.topic].forEach(function (select) {
    select.addEventListener("change", function () { saveSettings(); pickScenario(false); renderVocab(); });
  });
  els.duration.addEventListener("change", function () {
    saveSettings();
    timer.setDurationMin(Number(els.duration.value) || 5);
  });
  $("newScenarioBtn").addEventListener("click", function () { pickScenario(false); });
  $("randomScenarioBtn").addEventListener("click", function () { pickScenario(true); });
  $("speakBtn").addEventListener("click", function () {
    var ok = LC.speech.speak(els.scenarioPrompt.textContent, LC.localeOf(els.language.value));
    if (!ok) { els.feedback.textContent = "Synthèse vocale indisponible dans ce navigateur."; }
  });
  $("stopSpeakBtn").addEventListener("click", function () { LC.speech.stop(); });

  /* --- Événements : minuteur et fin de session --- */
  $("timerStartBtn").addEventListener("click", function () { timer.start(); });
  $("timerPauseBtn").addEventListener("click", function () { timer.pause(); });
  $("timerResetBtn").addEventListener("click", function () { timer.reset(); });
  $("finishSessionBtn").addEventListener("click", function () {
    var s = settings();
    var elapsedMin = Math.max(0.1, Math.round((timer.elapsedSec() / 60) * 10) / 10);
    LC.history.add({
      id: LC.newId(),
      date: new Date().toISOString(),
      language: s.language,
      level: s.level,
      topic: currentScenario ? currentScenario.topic : s.topic,
      scenarioTitle: currentScenario ? currentScenario.title : "Session libre",
      durationMin: elapsedMin,
      rating: Number(els.rating.value) || 0,
      notes: els.notes.value.trim()
    });
    timer.pause();
    timer.reset();
    els.notes.value = "";
    els.rating.value = "";
    els.feedback.textContent = "Session enregistrée (" + elapsedMin + " min). À la prochaine !";
    renderHistory();
  });

  /* --- Événements : vocabulaire --- */
  els.vocabForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!els.vocabWord.value.trim()) { return; }
    LC.vocab.add({
      word: els.vocabWord.value,
      translation: els.vocabTranslation.value,
      example: els.vocabExample.value,
      language: els.language.value
    });
    els.vocabForm.reset();
    els.vocabWord.focus();
    renderVocab();
    renderHistory();
  });
  els.vocabSearch.addEventListener("input", renderVocab);

  /* --- Événements : historique --- */
  $("clearHistoryBtn").addEventListener("click", function () {
    if (window.confirm("Effacer tout l'historique des sessions ?")) {
      LC.history.clear();
      renderHistory();
    }
  });

  /* --- Événements : BYOK --- */
  $("saveKeyBtn").addEventListener("click", function () {
    if (LC.byok.save(els.apiKeyInput.value)) {
      els.apiKeyInput.value = "";
      renderKeyStatus();
    } else {
      els.keyStatus.textContent = "Collez d'abord une clé, ou continuez sans clé : l'application fonctionne très bien ainsi.";
    }
  });
  $("clearKeyBtn").addEventListener("click", function () {
    LC.byok.clear();
    els.apiKeyInput.value = "";
    renderKeyStatus();
  });

  /* --- Événements : export / import --- */
  $("exportBtn").addEventListener("click", function () { LC.dataTransfer.exportJson(); });
  els.importInput.addEventListener("change", function () {
    LC.dataTransfer.importFile(els.importInput.files[0], function (ok, message) {
      els.importFeedback.textContent = message;
      if (ok) {
        var restored = LC.storage.loadSettings();
        els.language.value = restored.language;
        els.level.value = restored.level;
        els.topic.value = restored.topic;
        els.duration.value = String(restored.durationMin);
        timer.setDurationMin(restored.durationMin);
        pickScenario(false);
        renderVocab();
        renderHistory();
      }
      els.importInput.value = "";
    });
  });
})();
