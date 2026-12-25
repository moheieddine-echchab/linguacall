# Guide d'utilisation de LinguaCall

LinguaCall est une application web d'entraînement à l'oral. Elle
fonctionne dans le navigateur, sans compte et sans installation.

## 1. Préparer une session

Dans le panneau **Préparer la session**, choisissez :

- **Langue cible** : la langue que vous voulez pratiquer.
- **Niveau (CECRL)** : de A1 (débutant) à C1 (avancé). Les scénarios
  proposés sont ceux de votre niveau ou en dessous, pour rester
  accessibles.
- **Thème** : vie quotidienne, voyage, nourriture, travail, études,
  technologie, santé, culture.
- **Durée visée** : de 2 à 25 minutes. Mieux vaut 5 minutes chaque jour
  qu'une heure une fois par mois.

Cliquez sur **Nouveau scénario** pour tirer une consigne dans le thème
choisi, ou **Surprends-moi** pour un thème aléatoire.

## 2. Parler

La carte centrale affiche le scénario et des **amorces** : des questions
de relance pour ne jamais rester bloqué. Répondez **à voix haute**, dans
la langue cible, comme si vous parliez à quelqu'un. L'objectif est la
fluidité : continuez même avec des erreurs.

- **Écouter la consigne** lit le scénario avec la synthèse vocale du
  navigateur, dans la langue cible si une voix est disponible.
- Le champ **notes** sert à jeter les mots ou idées à réutiliser.

## 3. Minuteur et fin de session

Démarrez le minuteur au début de votre prise de parole. Vous pouvez le
mettre en pause. À la fin, donnez-vous une **auto-évaluation de fluidité**
(1 = difficile, 5 = fluide) puis cliquez sur **Terminer et enregistrer
la session** : elle rejoint votre historique avec sa durée réelle.

## 4. Carnet de vocabulaire

Notez chaque mot nouveau rencontré : le mot, sa traduction et une phrase
d'exemple. La recherche filtre le carnet en direct, le bouton 🔊 prononce
le mot dans la langue cible, et ✕ le supprime.

Astuce : réutilisez volontairement 3 mots du carnet dans la session
suivante.

## 5. Historique et statistiques

La section **Historique et statistiques** montre le nombre de sessions,
les minutes pratiquées, la taille du carnet, votre fluidité moyenne et un
graphique des 7 derniers jours. Chaque session peut être supprimée, ou
l'historique entier effacé.

## 6. Sauvegarder et transférer ses données

- **Exporter en JSON** télécharge un fichier `linguacall-export.json`
  contenant réglages, vocabulaire et historique.
- **Importer un JSON** restaure ces données, par exemple sur un autre
  navigateur.

La clé API personnelle n'est **jamais** incluse dans l'export.

## 7. Clé API personnelle (optionnel)

L'application est complète sans clé. Le champ BYOK des réglages permet
d'enregistrer votre propre clé dans le navigateur, en prévision d'une
future intégration. Lisez [byok-security.md](byok-security.md) avant de
l'utiliser.

## Dépannage

- **Pas de voix** : la synthèse vocale dépend du navigateur et des voix
  installées sur le système. Essayez un autre navigateur ou lisez la
  consigne vous-même — la pratique reste la même.
- **Données disparues** : elles vivent dans le `localStorage`. Effacer
  les données du site, ou naviguer en mode privé, les supprime.
  Exportez régulièrement un JSON.
- **Scénario trop dur / trop facile** : ajustez le niveau CECRL ; le
  tirage s'adapte immédiatement.
