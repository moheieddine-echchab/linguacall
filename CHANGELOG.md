# Changelog

Toutes les modifications notables de LinguaCall sont documentées ici.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et le projet adhère au [versionnage sémantique](https://semver.org/lang/fr/).

## [1.0.0] — Version publique générique

### Ajouté
- Choix de la langue cible (8 langues), du niveau CECRL (A1 → C1) et du thème (8 thèmes).
- 20 scénarios de conversation fictifs avec amorces de relance, filtrés par thème et niveau.
- Mode sans clé (« prompt-practice ») : application complète sans clé API.
- Minuteur de session (2 à 25 minutes) avec pause, reprise et progression.
- Synthèse vocale des consignes et du vocabulaire via `speechSynthesis`.
- Carnet de vocabulaire local : ajout, recherche, écoute, suppression.
- Historique des sessions et statistiques locales (totaux, graphique 7 jours).
- Export / import JSON des données locales (clé API jamais exportée).
- Champ BYOK optionnel : clé personnelle stockée uniquement dans le `localStorage`.
- Documentation : README, guide d'utilisation, note de sécurité BYOK, guide de contribution.
