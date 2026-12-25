/* LinguaCall — données génériques : langues, niveaux, thèmes, scénarios fictifs. */
(function () {
  "use strict";
  window.LC = window.LC || {}; var LC = window.LC;

  LC.LANGUAGES = [
    { code: "en", label: "Anglais", locale: "en-US" },
    { code: "es", label: "Espagnol", locale: "es-ES" },
    { code: "fr", label: "Français", locale: "fr-FR" },
    { code: "de", label: "Allemand", locale: "de-DE" },
    { code: "it", label: "Italien", locale: "it-IT" },
    { code: "pt", label: "Portugais", locale: "pt-PT" },
    { code: "ja", label: "Japonais", locale: "ja-JP" },
    { code: "ar", label: "Arabe", locale: "ar" }
  ];

  LC.LEVELS = [
    { code: "A1", label: "A1 — Débutant" },
    { code: "A2", label: "A2 — Élémentaire" },
    { code: "B1", label: "B1 — Intermédiaire" },
    { code: "B2", label: "B2 — Intermédiaire avancé" },
    { code: "C1", label: "C1 — Avancé" }
  ];

  LC.TOPICS = [
    { code: "daily", label: "Vie quotidienne" },
    { code: "travel", label: "Voyage" },
    { code: "food", label: "Nourriture et restaurant" },
    { code: "work", label: "Travail" },
    { code: "study", label: "Études" },
    { code: "tech", label: "Technologie" },
    { code: "health", label: "Santé" },
    { code: "culture", label: "Culture et loisirs" }
  ];

  /* Scénarios entièrement fictifs. `minLevel` = niveau minimal conseillé.
     Les consignes sont rédigées en français : l'utilisateur répond dans la
     langue cible. Les amorces (« starters ») sont des idées de relance. */
  LC.SCENARIOS = [
    { id: "daily-1", topic: "daily", minLevel: "A1", title: "Se présenter",
      prompt: "Présentez-vous à un voisin fictif nommé Alex : votre prénom, votre ville, ce que vous aimez faire le week-end.",
      starters: ["D'où venez-vous ?", "Qu'aimez-vous faire le soir ?", "Depuis quand habitez-vous ici ?"] },
    { id: "daily-2", topic: "daily", minLevel: "A2", title: "Raconter sa journée",
      prompt: "Racontez votre journée d'hier, du réveil au coucher, en utilisant le passé.",
      starters: ["Qu'avez-vous fait le matin ?", "Quel a été le meilleur moment ?", "À quelle heure vous êtes-vous couché ?"] },
    { id: "daily-3", topic: "daily", minLevel: "B1", title: "Résoudre un petit problème",
      prompt: "Votre vélo fictif a un pneu crevé. Expliquez le problème à un réparateur et demandez le prix et le délai.",
      starters: ["Quand le vélo sera-t-il prêt ?", "Combien cela coûte-t-il ?", "Pouvez-vous vérifier les freins aussi ?"] },
    { id: "travel-1", topic: "travel", minLevel: "A1", title: "À la gare",
      prompt: "Vous achetez un billet de train pour une ville fictive, « Valmont ». Demandez l'horaire, le quai et le prix.",
      starters: ["À quelle heure part le train ?", "De quel quai ?", "Un aller simple, s'il vous plaît."] },
    { id: "travel-2", topic: "travel", minLevel: "A2", title: "À l'hôtel",
      prompt: "Vous arrivez dans un hôtel fictif. Donnez votre nom, demandez le petit-déjeuner et le code Wi-Fi.",
      starters: ["À quelle heure est le petit-déjeuner ?", "La chambre est à quel étage ?", "Puis-je laisser ma valise ici ?"] },
    { id: "travel-3", topic: "travel", minLevel: "B2", title: "Raconter un voyage",
      prompt: "Racontez un voyage imaginaire : un lieu, une rencontre, un imprévu, et ce que vous en avez retenu.",
      starters: ["Qu'est-ce qui vous a surpris ?", "Que recommanderiez-vous ?", "Y retourneriez-vous ?"] },
    { id: "food-1", topic: "food", minLevel: "A1", title: "Au café",
      prompt: "Vous entrez dans un café et vous commandez une boisson et une pâtisserie, puis vous demandez l'addition.",
      starters: ["Qu'est-ce que vous recommandez ?", "C'est combien ?", "Je peux payer par carte ?"] },
    { id: "food-2", topic: "food", minLevel: "A2", title: "Au marché",
      prompt: "Au marché, achetez des fruits et des légumes pour un dîner fictif de quatre personnes. Demandez les prix au kilo.",
      starters: ["Ils sont de saison ?", "Vous pouvez m'en mettre un kilo ?", "Qu'est-ce qui est le plus mûr ?"] },
    { id: "food-3", topic: "food", minLevel: "B1", title: "Expliquer une recette",
      prompt: "Expliquez à un ami fictif comment préparer votre plat préféré, étape par étape.",
      starters: ["Quels ingrédients faut-il ?", "Combien de temps de cuisson ?", "Peut-on remplacer un ingrédient ?"] },
    { id: "work-1", topic: "work", minLevel: "A2", title: "Présenter son métier",
      prompt: "Présentez un métier (réel ou imaginaire) : tâches, horaires, ce que vous préférez.",
      starters: ["Depuis quand faites-vous ce travail ?", "Travaillez-vous en équipe ?", "Qu'est-ce qui est difficile ?"] },
    { id: "work-2", topic: "work", minLevel: "B1", title: "Entretien fictif",
      prompt: "Vous passez un entretien fictif pour un poste de vendeur dans une librairie. Répondez aux questions de l'employeur.",
      starters: ["Pourquoi ce poste ?", "Quelles sont vos qualités ?", "Quand pouvez-vous commencer ?"] },
    { id: "work-3", topic: "work", minLevel: "B2", title: "Défendre une idée en réunion",
      prompt: "En réunion fictive, proposez un changement d'organisation et répondez à deux objections.",
      starters: ["Quels sont les avantages ?", "Quel serait le coût ?", "Comment mesurer le résultat ?"] },
    { id: "study-1", topic: "study", minLevel: "A1", title: "À l'école de langues",
      prompt: "Vous vous inscrivez à un cours fictif : demandez les horaires, le niveau et le prix.",
      starters: ["Le cours commence quand ?", "Il y a un test de niveau ?", "Les livres sont inclus ?"] },
    { id: "study-2", topic: "study", minLevel: "B1", title: "Présenter un sujet",
      prompt: "Faites un mini-exposé d'une minute sur un sujet que vous connaissez bien, puis répondez à une question.",
      starters: ["Pourquoi ce sujet ?", "Un exemple concret ?", "Quelle est votre conclusion ?"] },
    { id: "tech-1", topic: "tech", minLevel: "A2", title: "Décrire son téléphone",
      prompt: "Décrivez un téléphone fictif : ce que vous faites avec, vos applications préférées, sa batterie.",
      starters: ["Vous l'utilisez combien d'heures par jour ?", "Quelle application est indispensable ?", "Quand le rechargez-vous ?"] },
    { id: "tech-2", topic: "tech", minLevel: "B2", title: "Débattre : écrans et enfants",
      prompt: "Donnez votre avis argumenté sur le temps d'écran des enfants, avec un argument pour et un contre.",
      starters: ["À partir de quel âge ?", "Qui doit fixer les règles ?", "Quelles alternatives proposer ?"] },
    { id: "health-1", topic: "health", minLevel: "A2", title: "Chez le médecin (fictif)",
      prompt: "Chez un médecin fictif, décrivez un mal de gorge imaginaire : depuis quand, quels symptômes, quelles questions poser.",
      starters: ["Depuis quand avez-vous mal ?", "Avez-vous de la fièvre ?", "Que dois-je prendre ?"] },
    { id: "health-2", topic: "health", minLevel: "B1", title: "Habitudes de vie",
      prompt: "Parlez de vos habitudes fictives ou réelles : sport, sommeil, alimentation, et un changement que vous aimeriez faire.",
      starters: ["Combien d'heures dormez-vous ?", "Quel sport pratiquez-vous ?", "Qu'est-ce qui est le plus dur à changer ?"] },
    { id: "culture-1", topic: "culture", minLevel: "A2", title: "Un film ou un livre",
      prompt: "Recommandez un film ou un livre fictif ou connu : histoire, personnages, pourquoi vous l'aimez.",
      starters: ["C'est quel genre ?", "Qui est le personnage principal ?", "À qui le recommandez-vous ?"] },
    { id: "culture-2", topic: "culture", minLevel: "C1", title: "Débat culturel",
      prompt: "Défendez une position nuancée : faut-il protéger les petites librairies face aux grandes plateformes ?",
      starters: ["Quels arguments économiques ?", "Quel rôle culturel ?", "Quelle solution équilibrée ?"] }
  ];

  var LEVEL_ORDER = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

  /* Scénarios compatibles avec un thème et un niveau (niveau du scénario
     inférieur ou égal au niveau choisi, pour rester accessible). */
  LC.scenariosFor = function (topic, level) {
    var max = LEVEL_ORDER[level] || 3;
    var list = LC.SCENARIOS.filter(function (s) {
      return s.topic === topic && (LEVEL_ORDER[s.minLevel] || 1) <= max;
    });
    if (list.length === 0) {
      list = LC.SCENARIOS.filter(function (s) { return s.topic === topic; });
    }
    return list;
  };

  LC.labelOf = function (list, code) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].code === code) { return list[i].label; }
    }
    return code;
  };

  LC.localeOf = function (code) {
    for (var i = 0; i < LC.LANGUAGES.length; i++) {
      if (LC.LANGUAGES[i].code === code) { return LC.LANGUAGES[i].locale; }
    }
    return "en-US";
  };
})();
