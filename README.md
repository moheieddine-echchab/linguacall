# LinguaCall

**Application web générique d'entraînement à l'oral en langue étrangère.**
Choisissez une langue, un niveau et un thème, parlez à voix haute sur un
scénario de conversation, notez votre vocabulaire et suivez vos progrès —
le tout **sans compte, sans serveur et sans clé API obligatoire**.

![Statut](https://img.shields.io/badge/statut-version%20publique%20g%C3%A9n%C3%A9rique-blue)
![Licence](https://img.shields.io/badge/licence-MIT-green)
![Dépendances](https://img.shields.io/badge/d%C3%A9pendances-aucune-brightgreen)

> Cette version est un projet **générique et autonome** : contenu d'exemple
> entièrement fictif, aucune donnée personnelle, aucun secret. Elle
> fonctionne telle quelle dans un navigateur moderne.

## Fonctionnalités

- **Choix de la session** : langue cible (anglais, espagnol, français,
  allemand, italien, portugais, japonais, arabe), niveau CECRL (A1 → C1)
  et thème (vie quotidienne, voyage, nourriture, travail, études,
  technologie, santé, culture).
- **Scénarios de conversation** : consignes et amorces de relance adaptées
  au thème et au niveau, tirage aléatoire ou « Surprends-moi ».
- **Mode sans clé (« prompt-practice »)** : l'application est complète sans
  aucune clé API. Vous parlez à voix haute à partir de la consigne.
- **Minuteur de session** : durées de 2 à 25 minutes, pause / reprise /
  réinitialisation, barre de progression, signal de fin.
- **Synthèse vocale** : lecture de la consigne et des mots du carnet via
  l'API `speechSynthesis` du navigateur, dans la langue cible, si
  disponible.
- **Carnet de vocabulaire** : ajout (mot, traduction, exemple), recherche,
  écoute, suppression.
- **Historique et statistiques** : sessions enregistrées (date, langue,
  niveau, thème, durée, auto-évaluation de fluidité, notes), totaux et
  graphique des minutes pratiquées sur 7 jours.
- **Export / import JSON** : sauvegarde et restauration des réglages, du
  vocabulaire et de l'historique.
- **Clé API personnelle optionnelle (BYOK)** : voir la note de sécurité
  ci-dessous.

## Démarrage rapide

Aucune installation, aucune dépendance, aucun build :

```bash
# Option 1 : ouvrir directement le fichier
xdg-open index.html        # ou double-cliquez sur index.html

# Option 2 : servir le dossier (recommandé)
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Utilisation

1. Choisissez langue, niveau, thème et durée.
2. Cliquez sur **Nouveau scénario** et lisez la consigne (ou écoutez-la
   avec **Écouter la consigne**).
3. Démarrez le minuteur et parlez à voix haute dans la langue cible.
4. Notez les mots nouveaux dans le carnet de vocabulaire.
5. Terminez avec **Terminer et enregistrer la session** et une
   auto-évaluation de fluidité (1 à 5).
6. Suivez vos minutes pratiquées dans **Historique et statistiques**.

Guide détaillé : [docs/guide.md](docs/guide.md).

## 🔐 Clé API personnelle (BYOK) — note de sécurité

LinguaCall fonctionne **entièrement sans clé**. Un champ optionnel permet
d'enregistrer **votre propre** clé API (« bring your own key ») en vue
d'une future intégration avec un fournisseur d'IA de votre choix :

- La clé est stockée **uniquement dans le `localStorage` de votre
  navigateur**, sur votre appareil.
- Elle n'est **jamais codée en dur** dans le code source, **jamais incluse
  dans l'export JSON**, et cette version statique **ne l'envoie à aucun
  serveur** (aucun appel réseau).
- Ne partagez jamais votre clé. N'enregistrez pas de clé sur un ordinateur
  partagé, et supprimez-la avec le bouton **Supprimer la clé** si besoin.
- Si vous forkez le projet pour brancher un fournisseur, lisez d'abord
  [docs/byok-security.md](docs/byok-security.md) : la clé ne doit partir
  qu'en HTTPS, uniquement vers le fournisseur choisi par l'utilisateur.

Le fichier [`.env.example`](.env.example) ne contient qu'un **placeholder**,
à titre de documentation pour d'éventuels forks côté serveur. Ne commitez
jamais un vrai fichier `.env` (il est dans `.gitignore`).

## Confidentialité

- Aucun compte, aucun traceur, aucune analytique, aucun appel réseau.
- Toutes les données (réglages, vocabulaire, historique, clé optionnelle)
  vivent dans le `localStorage` du navigateur.
- Effacer les données du site dans le navigateur supprime tout.
  Pensez à exporter un JSON avant.

## Structure du projet

```
linguacall/
├── index.html              # Page unique de l'application
├── css/
│   ├── base.css            # Variables, typographie, mise en page
│   └── components.css      # Cartes, boutons, minuteur, listes, stats
├── js/
│   ├── data.js             # Langues, niveaux, thèmes, scénarios fictifs
│   ├── storage.js          # localStorage : réglages, vocabulaire, historique
│   ├── timer.js            # Minuteur de session
│   ├── speech.js           # Synthèse vocale (speechSynthesis)
│   ├── vocab.js            # Carnet de vocabulaire
│   ├── history.js          # Historique et statistiques
│   ├── byok.js             # Clé API personnelle (localStorage uniquement)
│   ├── export-import.js    # Export / import JSON (sans la clé)
│   └── app.js              # Point d'entrée, liaison interface ↔ modules
├── docs/
│   ├── guide.md            # Guide d'utilisation
│   └── byok-security.md    # Sécurité BYOK en détail
├── .env.example            # Placeholder uniquement, aucun secret
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE                 # MIT
```

## Compatibilité

Navigateurs modernes (Chrome, Edge, Firefox, Safari récents). La synthèse
vocale dépend des voix installées sur le système ; sans elle, l'application
reste entièrement utilisable en lisant les consignes.

## Contribuer

Les contributions sont bienvenues : nouveaux scénarios génériques,
langues, thèmes, accessibilité, traductions de l'interface. Voir
[CONTRIBUTING.md](CONTRIBUTING.md). Merci de ne jamais inclure de données
personnelles ni de clés API dans une contribution.

## Licence

[MIT](LICENSE) — © LinguaCall contributors.
