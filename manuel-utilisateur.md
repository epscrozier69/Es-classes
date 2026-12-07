# Manuel utilisateur – ClassesEPS

## Installation (PWA)
1. Publier le dépôt sur GitHub Pages (https obligatoire).
2. Ouvrir l'adresse de l'application **une première fois en ligne** (tablette Samsung Galaxy S10+ : Chrome ; ordinateur : Chrome/Edge).
3. Installer :
   - Android : menu ⋮ de Chrome › « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
   - Ordinateur : icône d'installation dans la barre d'adresse.
4. L'icône s'appelle **ClassesEPS**. L'application fonctionne ensuite hors connexion.

## Mises à jour
- À chaque ouverture avec du réseau, la dernière version est récupérée automatiquement ; la page se recharge et une notification « Application mise à jour : version JJ/MM/AAAA-N » s'affiche.
- La version courante est affichée en bas de page.
- Hors connexion, la dernière version déjà chargée est utilisée.

## Données
- Les listes d'élèves sont stockées sur l'appareil (localStorage). L'import Google Sheets nécessite du réseau ; l'import depuis un fichier CSV/XLSX fonctionne hors ligne.

## Publier une nouvelle version (développeur)
Modifier le numéro dans `version.js` (format JJ/MM/AAAA-N, N incrémenté pour chaque mise à jour du jour), puis pousser sur GitHub.

## Vérifier que l'application est prête hors connexion
Avec du réseau, ouvrir l'application et vérifier en bas de page le message **« ✔ Prête hors connexion »**. À faire une fois sur chaque appareil. Importer aussi les listes d'élèves avec du réseau : elles restent ensuite sur l'appareil.
