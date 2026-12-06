# Spécifications fonctionnelles – ClassesEPS

Voir aussi `Fonctionnalites.md` (besoins métier : import, classes, export Excel).

## PWA et mises à jour
- Application installable nommée « ClassesEPS », utilisable hors connexion sur tablette Android et ordinateur (bibliothèques PapaParse et SheetJS intégrées dans `lib/`).
- Stratégie réseau d'abord : à l'ouverture, la dernière version est récupérée si le réseau est disponible, sinon la version en cache est utilisée.
- Numéro de version au format `JJ/MM/AAAA-N`, défini dans `version.js`, affiché en pied de page. Quand une nouvelle version est installée, l'application se recharge et affiche une notification « Application mise à jour : version … ».
- Pas de synchronisation de données entre appareils pour l'instant (données locales à l'appareil).
