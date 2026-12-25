# Contribuer à LinguaCall

Merci de votre intérêt pour LinguaCall ! Ce projet est volontairement
simple : HTML, CSS et JavaScript vanilla, sans dépendance ni étape de build.

## Principes du projet

1. **Générique et fictif** : exemples inventés uniquement. Aucune donnée
   personnelle (nom réel, adresse, e-mail, école, employeur…) dans le code,
   les scénarios ou la documentation.
2. **Aucun secret** : jamais de clé API, de mot de passe ou de jeton dans
   le dépôt. La clé BYOK de l'utilisateur reste dans son navigateur
   (voir [docs/byok-security.md](docs/byok-security.md)).
3. **Local d'abord** : les données de l'utilisateur restent dans le
   `localStorage`. Tout appel réseau doit être optionnel, documenté et
   déclenché par l'utilisateur.
4. **Sans clé, ça marche** : le mode entraînement par consignes doit
   rester complet sans clé API.
5. **Accessibilité** : libellés de formulaire, focus visible, contrastes,
   navigation au clavier.

## Proposer une modification

1. Forkez le dépôt et créez une branche descriptive
   (`feat/nouveau-theme-voyage`, `fix/minuteur-pause`, …).
2. Testez localement : `python3 -m http.server 8000`, puis ouvrez
   <http://localhost:8000>.
3. Vérifiez la syntaxe JavaScript : `node --check js/*.js`
   (un fichier à la fois si votre version de Node l'exige).
4. Décrivez votre changement dans la pull request : quoi, pourquoi, et
   comment vous l'avez testé.

## Idées de contributions bienvenues

- Nouveaux scénarios génériques (respecter le format de `js/data.js` :
  `id`, `topic`, `minLevel`, `title`, `prompt`, `starters`).
- Nouvelles langues cibles ou thèmes.
- Traduction de l'interface.
- Améliorations d'accessibilité et de responsive.
- Reconnaissance vocale optionnelle via les API du navigateur, si elle
  reste locale et sans clé obligatoire.

## Style de code

- JavaScript vanilla, modules par fichier dans `js/`, espace de noms
  global `window.LC`, `"use strict"`.
- CSS découpé entre `css/base.css` (fondations) et `css/components.css`
  (composants), variables CSS pour les couleurs.
- Commentaires en français, courts et utiles.
