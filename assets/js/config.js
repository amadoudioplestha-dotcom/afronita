/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — CONFIGURATION
   ═══════════════════════════════════════════════════════════════════════════ */

window.AGRO = {
  version: '2.0.0',

  // URL Google Apps Script déployé en application web.
  // Laisser "" pour mode démo (localStorage uniquement, pas de synchro Sheets).
  API_URL: 'https://script.google.com/macros/s/AKfycbwflrXvZaWXzPb2t6fJw7kOHjni9BHeDE1UOm8IF8xg7YDhKn9Tr6HpSZAKq8vQZtJVWQ/exec',

  // Densités usuelles (modifiables côté Sheets onglet Formules)
  CONST: {
    densite_lait: 1.032,
    densite_yaourt: 1.035,
    densite_eau: 1.000,
  },

  // Barèmes par défaut (override par feuille Formules)
  DEFAULTS: {
    pasteur_ref: 72, pasteur_z: 8,
    steril_ref: 121.1, steril_z: 10,
    yaourt_mst_lait: 12.5, yaourt_mst_cible: 15,
    yaourt_sucre: 7, yaourt_ferment: 2,
    confiture_ratio: 1, confiture_brix: 65,
    sirop_brix: 60, chlore_titre: 3.6,
    sauma_sel_dose: 200, // ppm pour sanitation
  },

  // Compétences spécifiques ISEP-RT
  CS: {
    CS1: 'Explorer le métier',
    CS2: 'Rendre fonctionnel le poste de travail',
    CS3: 'Traiter les matières d\'œuvre',
    CS4: 'Opérations unitaires de transformation',
    CS5: 'Fabriquer des produits agroalimentaires',
    CS6: 'Mettre au propre l\'environnement',
    CS7: 'Intégrer le marché du travail',
  },

  // Familles de produits
  FAMILIES: [
    { id:'F1',  ic:'🥛', name:'Produits laitiers et fermentés',     cs:['CS3','CS4','CS5'] },
    { id:'F2',  ic:'🧃', name:'Boissons, jus et sirops locaux',     cs:['CS3','CS4','CS5'] },
    { id:'F3',  ic:'🍓', name:'Confitures, gelées et marmelades',   cs:['CS4','CS5'] },
    { id:'F4',  ic:'🌾', name:'Céréales et tubercules transformés', cs:['CS3','CS4','CS5'] },
    { id:'F5',  ic:'🥜', name:'Légumineuses et oléagineux',         cs:['CS3','CS4','CS5'] },
    { id:'F6',  ic:'🐟', name:'Produits de la mer et de la pêche',  cs:['CS3','CS4','CS5'] },
    { id:'F7',  ic:'🥫', name:'Conserves, sauces et condiments',    cs:['CS4','CS5','CS6'] },
    { id:'F8',  ic:'☀️', name:'Produits déshydratés et poudres',    cs:['CS3','CS4'] },
    { id:'F9',  ic:'🫙', name:'Produits fermentés traditionnels',   cs:['CS3','CS4','CS5'] },
    { id:'F10', ic:'⭐', name:'Innovation et R&D locale',           cs:['CS3','CS4','CS5','CS7'] },
  ],
};
