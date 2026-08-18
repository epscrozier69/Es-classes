/**
 * Script à coller dans le fichier Google Sheet des élèves.
 * Installation :
 * 1. Ouvrir le fichier Google Sheet.
 * 2. Menu Extensions > Apps Script.
 * 3. Supprimer le contenu par défaut (myFunction...) et coller tout ce fichier.
 * 4. Enregistrer (icône disquette).
 * 5. Cliquer sur "Déployer" > "Nouveau déploiement".
 * 6. Type : "Application Web".
 * 7. Exécuter en tant que : "Moi".
 * 8. Qui a accès : "Tout le monde".
 * 9. Cliquer "Déployer", puis autoriser l'accès avec votre compte Google.
 * 10. Copier l'URL fournie (elle se termine par /exec).
 * 11. Dans l'application EPS - Classes 2026-2027, cliquer sur "Créer l'onglet dans
 *     Google Sheet" pour une classe : l'URL sera demandée une seule fois puis mémorisée.
 *
 * À chaque clic sur "Créer l'onglet dans Google Sheet" dans l'application,
 * un onglet portant le nom de la classe (ex: "6ème1") sera créé ou mis à jour
 * dans ce fichier, avec les colonnes Numéro, Nom Prénom, Sexe, Option. Les
 * onglets de classe sont automatiquement réordonnés par niveau (6ème, 5ème,
 * 4ème, 3ème) puis par numéro de classe.
 *
 * MISE À JOUR DU SCRIPT : si vous aviez déjà déployé une version précédente,
 * remplacez le code par celui-ci, enregistrez, puis "Déployer" > "Gérer les
 * déploiements" > icône crayon sur le déploiement existant > Version : "Nouvelle
 * version" > Déployer. L'URL /exec reste la même, pas besoin de la reconfigurer
 * dans l'application.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var classe = data.classe;
    var students = data.students || [];
    if (!classe) throw new Error('Classe manquante dans la requête.');

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(classe);
    if (sheet) {
      sheet.clear();
    } else {
      sheet = ss.insertSheet(classe);
    }

    var headers = ['Numéro', 'Nom Prénom', 'Sexe', 'Option'];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');

    var rows = students.map(function (s) {
      return [s.numero, s.nomPrenom, s.sexe, s.option];
    });
    if (rows.length) {
      sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
    }
    sheet.autoResizeColumns(1, headers.length);

    reorderClassSheets(ss);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, sheet: classe, count: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Réordonne les onglets de classe (ex: "6ème1", "5ème2"...) par niveau
 * décroissant (6ème, 5ème, 4ème, 3ème) puis par numéro de classe croissant.
 * Les autres onglets (liste des élèves, etc.) restent à leur place, avant
 * les onglets de classe.
 */
function reorderClassSheets(ss) {
  var classPattern = /^(\d)ème(.*)$/;
  var allSheets = ss.getSheets();
  var classSheets = [];
  var otherSheets = [];

  allSheets.forEach(function (sh) {
    if (classPattern.test(sh.getName())) classSheets.push(sh);
    else otherSheets.push(sh);
  });

  classSheets.sort(function (a, b) {
    var ma = a.getName().match(classPattern);
    var mb = b.getName().match(classPattern);
    var na = parseInt(ma[1], 10), nb = parseInt(mb[1], 10);
    if (na !== nb) return nb - na;
    var numA = parseInt(ma[2], 10), numB = parseInt(mb[2], 10);
    if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
    return ma[2].localeCompare(mb[2]);
  });

  otherSheets.concat(classSheets).forEach(function (sh, idx) {
    ss.setActiveSheet(sh);
    ss.moveActiveSheet(idx + 1);
  });
}
