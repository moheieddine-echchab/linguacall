# Sécurité BYOK (« bring your own key »)

LinguaCall fonctionne **sans clé API**. Cette page explique comment le
champ de clé personnelle optionnel est conçu, et les règles à suivre si
vous forkez le projet.

## Comment ça marche dans cette version

- L'utilisateur peut coller **sa propre** clé API dans les réglages.
- La clé est stockée **uniquement dans le `localStorage`** de son
  navigateur, sous la clé `linguacall.byok.apiKey.v1`
  (voir [`js/byok.js`](../js/byok.js)).
- Cette version statique **n'envoie la clé nulle part** : aucun appel
  réseau, aucun serveur, aucun traceur. Le champ prépare une éventuelle
  intégration future sans compromettre la sécurité actuelle.
- L'interface n'affiche qu'un aperçu masqué (`••••` + 4 derniers
  caractères) et propose un bouton **Supprimer la clé**.
- L'**export JSON ne contient jamais la clé** : partager une sauvegarde
  ne partage pas le secret.
- Aucune clé n'est codée en dur dans le code source. Le fichier
  [`.env.example`](../.env.example) ne contient qu'un placeholder.

## Limites à connaître

Le `localStorage` est lisible par tout script exécuté sur la même origine.
C'est acceptable pour une application statique sans script tiers, mais :

- N'enregistrez pas de clé sur un **ordinateur partagé** ou public.
- N'utilisez qu'une clé **à budget limité** chez votre fournisseur, avec
  des alertes de consommation si disponibles.
- Révoquez et remplacez la clé au moindre doute.
- Effacer les données du site dans le navigateur supprime aussi la clé.

## Règles pour un fork qui brancherait un fournisseur d'IA

1. Lisez la clé via `LC.byok.getKey()` **au moment de l'appel**, sans la
   journaliser, sans l'afficher, sans la mettre dans une URL.
2. Envoyez-la **uniquement en HTTPS**, **uniquement** au fournisseur
   choisi par l'utilisateur, et documentez ce flux dans l'interface.
3. Gardez le mode sans clé complet et par défaut.
4. Ne commitez jamais de vraie clé : `.env` est dans `.gitignore`,
   `.env.example` ne contient qu'un placeholder.
5. Si un serveur intermédiaire est ajouté, la clé de l'utilisateur ne
   doit ni y être stockée ni y être journalisée.
