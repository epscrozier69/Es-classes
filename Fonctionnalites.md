# Objectifs: 
Concevoir un fichier html unique, permettant de créer les classes EPS
# Description des besoins de l’application : 
* A partir de l'import d'un fichier google sheet, je souhaite pouvoir créer les classes (avec choix des classes ) et l'exporter au format excel
     
# Comportement
* Je veux un bouton pour importer la liste des élèves du collège à parti de ce fichier google sheet : https://docs.google.com/spreadsheets/d/10ICxmGNOVOMlH9QrUCBRDceSzHpFwOKtCrPC_t1qKqk/edit?gid=0#gid=0
* Je veux un bouton avec case à cocher des classes que je souhaites importer
* Je veux un bouton pour pouvoir exporter cette classe par ordre alphabétique (Nom / Prénom) au format excel
* Je veux qu'en cliquant sur le bouton importer les élèves du collège, les classes déjà importées se mettent automatiquement à jour en cas d'ajout ou de suppression d'un élève de la classe (avec une petite fenêtre qui me donne les modifications par classe)
* en haut de la lsite de la classe, je veux une récap du nombres d'élèves, de filles, de garçons, d'élèves ayant une option éventuellement
* La liste des élèves à importer est soit au format nom prénom, soit au format nom + prénom. Je souhaite que l'import se fasse en une seule ciolonne nom prénom
* Je veux que chaque classe importée soit un onglet, la sélection des classes à afficher étant l'onglet général
* je veux pouvoir modifier manuellement après l'import la liste de classe
* je veux qu'en fasse de chaque élève, il y ait un numéro (de l'ordre alphabétique de la classe)
* je veux que si j'importe une classe, un onglet soit créé dans le fichier google sheet pour cette classe avec toutes les informations
* je veux que les onglets créés dans google sheet soit classé par ordre de niveau de classe
* je veux que les classes importées sur l'application, les onglets des classes créées soit par ordre de niveau
* je veux pouvoir supprimer une classe importée

# Design
* Le titre de la page s'appelle : EPS - Classes 2026-2027
* Je veux un design clair, moderne et attractif 
* Je veux que ce soit utilisable sur un écran d'ordinateur, ou tablette ou téléphone. 
* Pour le nom des classes, je veux que cela soit écrit du style 6ème1
* Je veux lors de l'import une colonne par information : Numéro, nom, nom, classe, sexe, option (éventuellement)
* je veux que ces informations soient centrées dans la cellule
* je ne veux pas de couleur verte dans l'application, ni de bouton vert


