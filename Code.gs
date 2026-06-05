/**
 * ═══════════════════════════════════════════════════════════════════════════
 * AGRO-CALC v2 — BACKEND GOOGLE APPS SCRIPT
 * Plateforme pédagogique agroalimentaire · ISEP Richard-Toll · TCPAA
 *
 * Endpoints :
 *   GET  /exec                → sert l'application web (legacy / debug)
 *   POST /exec                → API JSON { action, payload }
 *     - getFormules           → barèmes (onglet Formules)
 *     - enregistrerFiche      → ajoute une ligne (onglet Historique)
 *     - getHistorique         → liste les fiches du plus récent au plus ancien
 *     - getCatalogue          → catalogue des produits (optionnel)
 *
 * INSTALLATION :
 *   1. Coller ce fichier dans le projet Apps Script
 *   2. Renseigner SHEET_ID (sinon classeur lié au script)
 *   3. Déployer en Application Web : "Exécuter en tant que moi", "Accès tout le monde"
 *   4. Coller l'URL ...exec dans assets/js/config.js (champ API_URL)
 * ═══════════════════════════════════════════════════════════════════════════
 */

const SHEET_ID = ''; // '' = classeur lié au script

const HIST_HEADERS = ['date', 'etudiant', 'module', 'cle', 'donnees', 'resultats', 'utilisateur'];

function doGet() {
  return HtmlService.createHtmlOutput(
    '<h2>Agro-Calc v2 — Backend</h2>' +
    '<p>Cette URL est l\'endpoint API. Le frontend est hébergé séparément (Netlify).</p>' +
    '<p><a href="https://agrocalciseprt.netlify.app">→ Ouvrir l\'application</a></p>'
  ).setTitle('Agro-Calc v2 — API');
}

function doPost(e) {
  let out;
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = req.action;
    const payload = req.payload || {};
    switch (action) {
      case 'getFormules':       out = getFormules(); break;
      case 'enregistrerFiche':  out = enregistrerFiche(payload); break;
      case 'getHistorique':     out = getHistorique(); break;
      case 'getCatalogue':      out = getCatalogue(); break;
      default:                  out = { error: 'action inconnue : ' + action };
    }
  } catch (err) {
    out = { error: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ─── Accès classeur ─── */
function getSS_() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet_(name, headers) {
  const ss = getSS_();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) sh.appendRow(headers);
  }
  return sh;
}

/* ─── Barèmes / Formules ─── */
function getFormules() {
  const sh = getSheet_('Formules', ['cle', 'valeur', 'description']);
  if (sh.getLastRow() < 2) {
    const defaults = [
      ['densite_lait',     1.032, 'kg/L'],
      ['densite_yaourt',   1.035, 'kg/L'],
      ['pasteur_ref',      72,    '°C — température de référence pasteurisation'],
      ['pasteur_z',        8,     '°C — valeur z pasteurisation'],
      ['steril_ref',       121.1, '°C — référence stérilisation'],
      ['steril_z',         10,    '°C — valeur z stérilisation'],
      ['yaourt_mst_lait',  12.5,  '% MST lait cru'],
      ['yaourt_mst_cible', 15,    '% MST yaourt cible'],
      ['yaourt_sucre',     7,     '% du lait'],
      ['yaourt_ferment',   2,     '% du lait'],
      ['confiture_ratio',  1,     'ratio sucre/fruit'],
      ['confiture_brix',   65,    '°Brix final confiture'],
      ['sirop_brix',       60,    '°Brix sirop'],
      ['chlore_titre',     3.6,   '% chlore actif eau de Javel'],
    ];
    sh.getRange(2, 1, defaults.length, 3).setValues(defaults);
  }
  const data = sh.getDataRange().getValues();
  const out = {};
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] !== '') out[data[i][0]] = data[i][1];
  }
  return out;
}

/* ─── Enregistrement fiche ─── */
function enregistrerFiche(fiche) {
  const sh = getSheet_('Historique', HIST_HEADERS);
  let user = '';
  try { user = Session.getActiveUser().getEmail() || ''; } catch (e) {}
  const map = {
    date:        new Date(),
    etudiant:    fiche.etudiant || '',
    module:      fiche.module   || '',
    cle:         fiche.cle      || '',
    donnees:     fiche.donnees  || '',
    resultats:   fiche.resultats|| '',
    utilisateur: user,
  };
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const row = head.map(h => (map[h] !== undefined ? map[h] : ''));
  sh.appendRow(row);
  return { ok: true };
}

/* ─── Historique ─── */
function getHistorique() {
  const sh = getSheet_('Historique', HIST_HEADERS);
  if (sh.getLastRow() < 2) return [];
  const values = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  const head = values[0];
  const idx = n => head.indexOf(n);
  const cell = (r, n) => (idx(n) >= 0 ? r[idx(n)] : '');
  return values.slice(1).reverse().map(r => ({
    date:        cell(r,'date') instanceof Date ? cell(r,'date').toISOString() : String(cell(r,'date')),
    etudiant:    cell(r,'etudiant'),
    module:      cell(r,'module'),
    cle:         cell(r,'cle'),
    donnees:     cell(r,'donnees'),
    resultats:   cell(r,'resultats'),
    utilisateur: cell(r,'utilisateur'),
  }));
}

/* ─── Catalogue (optionnel, peut être surchargé via Sheet) ─── */
function getCatalogue() {
  const sh = getSheet_('Catalogue', ['id', 'fam', 'name', 'local', 'niv', 'cs', 'ic']);
  if (sh.getLastRow() < 2) return null; // Frontend utilisera son data.js
  const values = sh.getDataRange().getValues();
  const head = values[0];
  return values.slice(1).map(r => {
    const o = {};
    head.forEach((h, i) => o[h] = r[i]);
    if (typeof o.cs === 'string') o.cs = o.cs.split(/[,;\s]+/).filter(Boolean);
    return o;
  });
}
