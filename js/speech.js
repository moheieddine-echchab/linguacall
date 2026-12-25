/* LinguaCall — synthèse vocale via l'API speechSynthesis du navigateur.
   Aucun audio n'est envoyé à un serveur par cette application ; la voix
   utilisée est celle fournie par le navigateur / le système. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  LC.speech = {
    supported: function () {
      return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    },

    /* Lit `text` dans la langue `locale` (ex. "es-ES"). Renvoie false si
       la synthèse vocale n'est pas disponible. */
    speak: function (text, locale) {
      if (!LC.speech.supported() || !text) { return false; }
      window.speechSynthesis.cancel();
      var utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = locale || "en-US";
      utterance.rate = 0.95;
      var voices = window.speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(utterance.lang.toLowerCase().slice(0, 2)) === 0) {
          utterance.voice = voices[i];
          break;
        }
      }
      window.speechSynthesis.speak(utterance);
      return true;
    },

    stop: function () {
      if (LC.speech.supported()) { window.speechSynthesis.cancel(); }
    }
  };
})();
