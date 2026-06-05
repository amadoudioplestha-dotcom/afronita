/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — FICHES PRODUITS DÉTAILLÉES
   Modèle 6 onglets : identité · formulation · préparation · calculs · normes · coût
   Les produits sans fiche complète affichent une fiche minimaliste.
   ═══════════════════════════════════════════════════════════════════════════ */

window.FICHES = {

/* ═════════════════════ F1-01 YAOURT NATURE ═════════════════════ */
'F1-01': {
  identite: {
    sci:         'Lait fermenté par S. thermophilus + L. bulgaricus',
    contexte:    'Produit de base de toute laiterie artisanale ou semi-industrielle. Procédé phare CS5.',
    debouches:   'PME laitières, autoproduction familiale, restauration scolaire et hospitalière',
    duree_vie:   '7 à 21 jours sous réfrigération (≤ 4°C)',
    conditionnement: 'Pot plastique 125 g, 250 g ou 500 g (PP alimentaire)',
    materiel:    'Pasteurisateur ou casserole inox · Thermomètre · pH-mètre · Réfractomètre · Incubateur · Pots & operculeuse · Balance',
    epi:         'Blouse blanche · Charlotte · Masque · Gants · Bottes',
  },
  formulation: {
    base: { qty:10, unit:'L', label:'Lait' },
    ingredients: [
      { ing:'Lait frais entier',          qty:1.000, unit:'L',  note:'Base' },
      { ing:'Lait en poudre écrémé (MST)',qty:0.030, unit:'kg', note:'Pour atteindre 12–14 % MST' },
      { ing:'Ferments lactiques (starter)',qty:0.002, unit:'kg', note:'2 % du volume' },
      { ing:'Sucre (yaourt sucré, optionnel)', qty:0.080, unit:'kg', note:'7–10 % du volume' },
    ],
    rendement: '≈ 9,5 L de yaourt pour 10 L de lait (5 % de pertes)',
    notes: [
      'MST cible : 12–14 %',
      'pH final visé : 4,0 – 4,6',
      'Température d\'incubation : 42–45 °C',
    ],
  },
  preparation: [
    { t:'Réception et contrôle du lait', items:[
      'Contrôle organoleptique : couleur, odeur, aspect homogène',
      'Mesurer l\'acidité Dornic — refus si > 18 °D',
      'Mesurer la densité — 1,028 à 1,034 g/cm³',
      'Test à l\'alcool : <strong>coagulation = refus</strong>',
    ]},
    { t:'Standardisation MST', items:[
      'Mesurer la MST au réfractomètre',
      'Calculer la quantité de poudre à ajouter (calculateur intégré)',
      'Mélanger jusqu\'à dissolution complète',
    ]},
    { t:'Pasteurisation', ccp:true, items:[
      'Barème recommandé : <strong>90 °C pendant 5 min</strong>',
      'Agitation continue durant le chauffage',
      'Vérifier la sonde et l\'horloge — la valeur PU cible doit être atteinte',
    ]},
    { t:'Refroidissement', items:[
      'Refroidir rapidement à <strong>43 °C ± 1 °C</strong> (bain d\'eau froide ou refroidisseur)',
      'Ne jamais dépasser 45 °C avant ensemencement → mort des ferments',
    ]},
    { t:'Ensemencement', items:[
      'Ajouter les ferments lactiques à 43 °C',
      'Mélanger doucement et uniformément (2 à 3 min)',
    ]},
    { t:'Conditionnement', items:[
      'Pots préalablement lavés et désinfectés (chlore 200 ppm)',
      'Fermer hermétiquement avec l\'operculeuse',
      'Étiqueter : nom, date fabrication, DLC, n° de lot',
    ]},
    { t:'Incubation', ccp:true, items:[
      'Incubateur à 43 °C ± 1 °C — durée 3 à 5 h',
      'Contrôler le pH toutes les heures à partir de h+2',
      '<strong>Stop incubation à pH ≤ 4,6</strong>',
    ]},
    { t:'Réfrigération et stockage', items:[
      'Placer immédiatement en chambre froide (≤ 4 °C)',
      'Repos minimum 2 h avant commercialisation',
      'DLC : 7 à 21 jours selon conditions',
    ]},
  ],
  calculs: ['mst','pasteur','dornic','rendement'],
  normes: {
    refs: [
      { code:'Codex CXS 243-2003', obj:'Norme pour les laits fermentés' },
      { code:'NS 03-001',          obj:'Lait et produits laitiers — Sénégal' },
      { code:'Codex CAC/RCP 1-1969', obj:'Principes généraux d\'hygiène alimentaire (HACCP)' },
    ],
    microbio: [
      { c:'Germes aérobies totaux', l:'≤ 10⁶ UFC/g' },
      { c:'Coliformes totaux',      l:'≤ 10² UFC/g' },
      { c:'Staphylococcus aureus',  l:'Absent / g' },
      { c:'Salmonella',             l:'Absente / 25 g' },
      { c:'Levures et moisissures', l:'≤ 10² UFC/g' },
    ],
    physchim: [
      { c:'pH',                     l:'3,8 – 4,6' },
      { c:'Acidité (°Dornic)',      l:'70 – 140' },
      { c:'MST',                    l:'≥ 8,2 %' },
      { c:'Matière grasse',         l:'≥ 3,5 % (yaourt entier)' },
    ],
    ccp:[
      'CCP 1 — Pasteurisation : barème temps × température atteint et tracé',
      'CCP 2 — Arrêt de l\'incubation à pH ≤ 4,6',
    ],
  },
  cout: { mp:8000, en:1500, em:3000, mo:2000, au:500, q:80, marge:30 },
},

/* ═════════════════════ F1-06 LAIT CAILLÉ ═════════════════════ */
'F1-06': {
  identite: {
    sci:'Lait fermenté traditionnel par flore mésophile (Lactococcus lactis)',
    contexte:'Procédé traditionnel sénégalais. Référence pour la fermentation lactique spontanée vs contrôlée.',
    debouches:'Distribution locale, restauration traditionnelle (avec couscous, lakh, sombi)',
    duree_vie:'4 à 10 jours sous réfrigération',
    conditionnement:'Bouteille PET 500 mL / 1 L · Pot 500 g',
    materiel:'Casserole inox · Thermomètre · pH-mètre · Bouteilles · Étuve 20–30 °C',
    epi:'Blouse · Charlotte · Gants',
  },
  formulation: {
    base:{ qty:10, unit:'L', label:'Lait' },
    ingredients:[
      { ing:'Lait frais entier',          qty:1.000, unit:'L',  note:'Lait de vache ou zébu' },
      { ing:'Ferment mésophile (ou lait caillé précédent)', qty:0.020, unit:'L', note:'2 % du volume' },
    ],
    rendement:'≈ 9,8 L de lait caillé pour 10 L de lait',
    notes:[
      'pH final : 4,2 – 4,6',
      'Incubation : 20–30 °C pendant 12–24 h',
    ],
  },
  preparation:[
    { t:'Réception et contrôle du lait', items:[
      'Lait frais entier de qualité (acidité ≤ 18 °D)',
    ]},
    { t:'Pasteurisation LTLT', ccp:true, items:[
      '63 °C pendant 30 min OU 72 °C / 15 s',
      'Maintien continu de la température',
    ]},
    { t:'Refroidissement', items:[
      'Refroidir à 25–30 °C (température d\'ensemencement mésophile)',
    ]},
    { t:'Ensemencement', items:[
      'Ajouter 2 % de lait caillé de la veille (ou ferment lyophilisé)',
      'Mélanger doucement',
    ]},
    { t:'Mise en bouteille', items:[
      'Conditionner immédiatement en bouteilles propres',
      'Fermer hermétiquement',
    ]},
    { t:'Incubation', ccp:true, items:[
      'Température ambiante 20–30 °C',
      'Durée : 12 à 24 h selon la saison',
      'Arrêter à pH 4,2 – 4,6',
    ]},
    { t:'Réfrigération', items:[
      'Placer immédiatement à 4 °C',
      'DLC : 4 à 10 jours',
    ]},
  ],
  calculs:['pasteur','dornic','rendement'],
  normes:{
    refs:[
      { code:'NS 03-001', obj:'Lait et produits laitiers — Sénégal' },
      { code:'Codex CXS 243-2003', obj:'Laits fermentés' },
    ],
    microbio:[
      { c:'Coliformes',            l:'≤ 10² UFC/mL' },
      { c:'Salmonella',            l:'Absente / 25 mL' },
      { c:'E. coli',               l:'≤ 10 UFC/mL' },
    ],
    physchim:[
      { c:'pH',                    l:'4,2 – 4,6' },
      { c:'Acidité',               l:'80 – 120 °D' },
    ],
    ccp:[
      'CCP 1 — Pasteurisation respectée',
      'CCP 2 — Refroidissement rapide à 4 °C après acidification',
    ],
  },
  cout:{ mp:6000, en:1200, em:2000, mo:1500, au:300, q:50, marge:25 },
},

/* ═════════════════════ F2-01 JUS DE BISSAP ═════════════════════ */
'F2-01': {
  identite: {
    sci:'Infusion aqueuse de calices d\'Hibiscus sabdariffa',
    contexte:'Boisson nationale du Sénégal. Procédé : infusion + sucrage + pasteurisation + mise en bouteille.',
    debouches:'Vente directe, supermarchés, restauration, export régional',
    duree_vie:'30 jours réfrigéré · 3 mois pasteurisé/scellé',
    conditionnement:'Bouteille PET / verre 250 mL · 500 mL · 1 L',
    materiel:'Marmite inox · Filtre · Thermomètre · pH-mètre · Réfractomètre · Capsuleuse',
    epi:'Blouse · Charlotte · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'L', label:'Jus à produire' },
    ingredients:[
      { ing:'Fleurs de Bissap séchées',  qty:0.080, unit:'kg', note:'Ratio 8 % du volume eau' },
      { ing:'Eau potable',                qty:1.000, unit:'L',  note:'Base' },
      { ing:'Sucre cristal',              qty:0.100, unit:'kg', note:'10 % (selon goût)' },
      { ing:'Acide citrique (optionnel)', qty:0.0005, unit:'kg', note:'Pour pH ≤ 3,5' },
    ],
    rendement:'≈ 9,2 L de jus pour 10 L d\'infusion (8 % de pertes par filtration)',
    notes:[
      '°Brix cible : 10–12',
      'pH final : 2,8 – 3,5 (acidité naturelle suffisante en général)',
      'Pasteurisation : 85 °C / 15 min (jus acide)',
    ],
  },
  preparation:[
    { t:'Réception des matières', items:[
      'Calices secs : couleur rouge foncé uniforme, absence de moisissures',
      'Trier et éliminer les impuretés (sable, tiges)',
      'Peser précisément selon la formule',
    ]},
    { t:'Infusion / Décoction', items:[
      'Porter l\'eau à 80 °C',
      'Verser les calices, infuser 20–30 min hors du feu (à couvert)',
      'NE PAS faire bouillir (perte d\'arôme et d\'anthocyanes)',
    ]},
    { t:'Filtration', items:[
      'Filtrer sur tissu propre ou tamis fin',
      'Presser doucement les calices pour récupérer le maximum',
    ]},
    { t:'Sucrage et ajustement', items:[
      'Ajouter le sucre encore tiède (50–60 °C) — dissolution facile',
      'Mesurer le °Brix au réfractomètre',
      'Mesurer le pH (cible ≤ 3,5)',
      'Acidifier si nécessaire (acide citrique)',
    ]},
    { t:'Pasteurisation', ccp:true, items:[
      'Réchauffer à <strong>85 °C pendant 15 min</strong>',
      'Agitation continue',
    ]},
    { t:'Mise en bouteille à chaud', ccp:true, items:[
      'Remplir à chaud (≥ 80 °C) dans bouteilles préalablement stérilisées',
      'Capsuler immédiatement',
      'Retourner les bouteilles 5 min (stérilisation du col)',
    ]},
    { t:'Refroidissement et étiquetage', items:[
      'Refroidir à l\'eau courante puis à l\'air',
      'Étiqueter : nom, ingrédients, DLC, lot, fabricant',
    ]},
  ],
  calculs:['brix','pasteur','rendement','sucre_jus'],
  normes:{
    refs:[
      { code:'Codex STAN 247-2005', obj:'Norme générale Codex pour les jus de fruits' },
      { code:'NS 06-001',           obj:'Étiquetage des denrées alimentaires' },
    ],
    microbio:[
      { c:'Germes aérobies totaux', l:'≤ 10⁴ UFC/mL' },
      { c:'Coliformes',             l:'Absent / mL' },
      { c:'Salmonella',             l:'Absente / 25 mL' },
      { c:'Levures et moisissures', l:'≤ 10² UFC/mL' },
    ],
    physchim:[
      { c:'pH',                     l:'≤ 3,5' },
      { c:'°Brix',                  l:'10 – 14' },
      { c:'Acidité totale',         l:'1,5 – 3 g/L (en acide tartrique)' },
    ],
    ccp:[
      'CCP 1 — Pasteurisation 85 °C / 15 min',
      'CCP 2 — Mise en bouteille à chaud + scellement',
    ],
  },
  cout:{ mp:3500, en:1200, em:5000, mo:2000, au:500, q:40, marge:35 },
},

/* ═════════════════════ F2-03 JUS DE BOUYE ═════════════════════ */
'F2-03': {
  identite:{
    sci:'Boisson à base de pulpe de fruit de baobab (Adansonia digitata)',
    contexte:'Valorisation d\'un fruit emblématique. Riche en vitamine C et calcium.',
    debouches:'Marchés locaux, GMS, hôtels, export régional CEDEAO',
    duree_vie:'15 jours réfrigéré · 2 mois pasteurisé',
    conditionnement:'Bouteille PET 250 / 500 mL · Bouteille verre',
    materiel:'Tamis fin · Mixeur · Marmite · Thermomètre · Réfractomètre · Capsuleuse',
    epi:'Blouse · Charlotte · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'L', label:'Jus à produire' },
    ingredients:[
      { ing:'Pulpe de baobab',  qty:0.150, unit:'kg', note:'15 % du volume final' },
      { ing:'Eau potable',       qty:0.800, unit:'L',  note:'Pour réhydratation' },
      { ing:'Sucre',             qty:0.120, unit:'kg', note:'12 %' },
      { ing:'Arôme vanille (opt.)', qty:0.001, unit:'L', note:'Selon goût' },
    ],
    rendement:'≈ 9 L de jus pour 10 L d\'eau (10 % de pertes par tamisage)',
    notes:['°Brix cible : 12–14', 'pH naturel : 3,0 – 3,5'],
  },
  preparation:[
    { t:'Préparation de la pulpe', items:[
      'Briser les fruits secs, extraire la pulpe',
      'Trier (éliminer graines noires, débris)',
      'Tamiser pour obtenir une poudre fine',
    ]},
    { t:'Réhydratation', items:[
      'Disperser la poudre dans l\'eau tiède (40 °C)',
      'Laisser reposer 30 min puis mixer',
    ]},
    { t:'Filtration', items:[
      'Filtrer sur tamis 200 µm puis sur tissu fin',
      'Conserver le résidu pour pâtisserie ou compost',
    ]},
    { t:'Sucrage', items:[
      'Ajouter le sucre, dissoudre complètement',
      'Mesurer °Brix (12–14)',
    ]},
    { t:'Pasteurisation', ccp:true, items:[
      '85 °C pendant 10–15 min',
    ]},
    { t:'Mise en bouteille', ccp:true, items:[
      'Bouteilles stérilisées préalablement',
      'Remplir à chaud, capsuler, retourner',
    ]},
  ],
  calculs:['brix','pasteur','rendement','sucre_jus'],
  normes:{
    refs:[
      { code:'Codex STAN 247-2005', obj:'Jus de fruits' },
      { code:'NS 06-001',           obj:'Étiquetage Sénégal' },
    ],
    microbio:[
      { c:'Germes aérobies', l:'≤ 10⁴ UFC/mL' },
      { c:'Coliformes',      l:'Absent / mL' },
      { c:'Levures',         l:'≤ 10² UFC/mL' },
    ],
    physchim:[
      { c:'pH',     l:'3,0 – 3,5' },
      { c:'°Brix',  l:'12 – 14' },
    ],
    ccp:['CCP 1 — Pasteurisation','CCP 2 — Conditionnement à chaud'],
  },
  cout:{ mp:4000, en:1200, em:5000, mo:2000, au:600, q:40, marge:40 },
},

/* ═════════════════════ F3-02 CONFITURE DE MANGUE ═════════════════════ */
'F3-02': {
  identite:{
    sci:'Confiture obtenue par cuisson de pulpe de Mangifera indica avec sucre',
    contexte:'Produit star de la transformation fruitière sénégalaise. Procédé : préparation pulpe + cuisson + mise en pot.',
    debouches:'GMS, petit-déjeuner, hôtellerie, pâtisserie, export',
    duree_vie:'12 mois (pot scellé, sec) · 1 mois après ouverture (frigo)',
    conditionnement:'Pot verre 250 g / 350 g avec capsule à pas de vis',
    materiel:'Marmite à fond épais · Thermomètre · Réfractomètre · Pots verre · Capsuleuse à vide',
    epi:'Blouse · Charlotte · Gants · Protections thermiques',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Pulpe de mangue' },
    ingredients:[
      { ing:'Pulpe de mangue mûre',  qty:1.000, unit:'kg', note:'Variété Kent, Keitt, Sertillon...' },
      { ing:'Sucre cristal',          qty:1.000, unit:'kg', note:'Ratio 1:1 sucre:fruit' },
      { ing:'Jus de citron',          qty:0.020, unit:'L',  note:'Pour pH ≤ 3,3 (prise du gel)' },
      { ing:'Pectine HM (optionnel)', qty:0.007, unit:'kg', note:'0,7 % si fruits peu pectineux' },
    ],
    rendement:'≈ 1,4 kg de confiture pour 1 kg de fruit + 1 kg de sucre',
    notes:[
      '°Brix final : 65–68 (réfractomètre)',
      'pH final : 3,0 – 3,3',
      'Température de cuisson finale : 104–106 °C',
    ],
  },
  preparation:[
    { t:'Réception et préparation des mangues', items:[
      'Choisir des mangues mûres à point (sucrées, parfumées)',
      'Laver, peler, dénoyauter',
      'Couper en morceaux ou réduire en pulpe',
    ]},
    { t:'Mise en cuisson', items:[
      'Verser la pulpe dans la marmite à fond épais',
      'Ajouter le jus de citron',
      'Chauffer à feu modéré en remuant régulièrement',
    ]},
    { t:'Incorporation du sucre', items:[
      'Ajouter le sucre progressivement par tiers',
      'Si pectine : la mélanger à un peu de sucre avant ajout',
    ]},
    { t:'Cuisson', ccp:true, items:[
      'Cuire jusqu\'à <strong>104–106 °C</strong> ou <strong>65 °Brix</strong>',
      'Test de la goutte sur assiette froide : doit figer',
      'Écumer pour clarifier',
    ]},
    { t:'Mise en pot à chaud', ccp:true, items:[
      'Pots stérilisés (ébullition 10 min)',
      'Remplir à 0,5 cm du bord',
      'Visser immédiatement à chaud',
      'Retourner les pots 5 min (stérilisation du couvercle)',
    ]},
    { t:'Refroidissement et étiquetage', items:[
      'Refroidir à l\'air sur grille',
      'Vérifier le scellement (concave)',
      'Étiqueter : nom, ingrédients, % fruits, DLC, lot',
    ]},
  ],
  calculs:['confiture','brix','rendement'],
  normes:{
    refs:[
      { code:'Codex STAN 296-2009', obj:'Confitures, gelées et marmelades' },
      { code:'NS 06-001',           obj:'Étiquetage Sénégal' },
    ],
    microbio:[
      { c:'Levures osmophiles', l:'≤ 10² UFC/g' },
      { c:'Moisissures',        l:'≤ 10² UFC/g' },
      { c:'Salmonella',         l:'Absente / 25 g' },
    ],
    physchim:[
      { c:'°Brix',          l:'≥ 60 (confiture) · ≥ 65 (extra)' },
      { c:'pH',             l:'3,0 – 3,3' },
      { c:'Taux de fruits', l:'≥ 35 % (confiture) · ≥ 45 % (extra)' },
      { c:'aw',             l:'≤ 0,85' },
    ],
    ccp:[
      'CCP 1 — Cuisson 65 °Brix atteint',
      'CCP 2 — Mise en pot à chaud (≥ 85 °C) avec scellement',
    ],
  },
  cout:{ mp:4500, en:1500, em:6000, mo:2500, au:500, q:60, marge:40 },
},

/* ═════════════════════ F5-01 BEURRE D'ARACHIDE ═════════════════════ */
'F5-01': {
  identite:{
    sci:'Pâte d\'arachides (Arachis hypogaea) torréfiées et broyées',
    contexte:'Produit phare de l\'arachide sénégalaise. Valorisation locale, marché en expansion.',
    debouches:'GMS, pâtisserie, sauces (mafé), petit-déjeuner, export',
    duree_vie:'6 mois (sec, fermé, à l\'abri de la lumière)',
    conditionnement:'Pot verre 250 g / 500 g · Pot plastique alimentaire',
    materiel:'Décortiqueuse · Tamis · Four/torréfacteur · Moulin colloïdal · Pots',
    epi:'Blouse · Charlotte · Masque · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Arachides décortiquées' },
    ingredients:[
      { ing:'Arachides crues décortiquées', qty:1.000, unit:'kg', note:'Bien sèches, sans moisissure' },
      { ing:'Sel (optionnel)',               qty:0.005, unit:'kg', note:'0,5 % du poids' },
      { ing:'Huile d\'arachide (opt.)',      qty:0.020, unit:'L',  note:'Pour onctuosité' },
    ],
    rendement:'≈ 0,85 kg de beurre pour 1 kg d\'arachides crues',
    notes:[
      'Torréfaction : 160 °C / 20–25 min',
      'Contrôle aflatoxines : <strong>obligatoire</strong>',
    ],
  },
  preparation:[
    { t:'Tri et contrôle qualité', ccp:true, items:[
      'Trier visuellement : <strong>éliminer les graines moisies, noires, ridées</strong>',
      'Risque aflatoxines (Aspergillus flavus) — refus du lot si suspect',
      'Test laboratoire si possible (HPLC ou ELISA)',
    ]},
    { t:'Torréfaction', items:[
      '160 °C pendant 20–25 min, agitation régulière',
      'Couleur : brun clair uniforme (pas brûlé)',
      'Refroidir rapidement',
    ]},
    { t:'Dépelliculage', items:[
      'Frotter pour éliminer les pellicules rouges',
      'Vanner pour séparer pellicules et grains',
    ]},
    { t:'Broyage', items:[
      'Moulin colloïdal ou broyeur à meules',
      'Premier passage : pâte grossière',
      'Second passage : pâte fine et lisse',
      'Ajouter sel et huile en cours de broyage',
    ]},
    { t:'Mise en pot', items:[
      'Pots stérilisés (eau bouillante 10 min)',
      'Remplir à 0,5 cm du bord',
      'Fermer hermétiquement',
      'Étiqueter (allergène arachide à signaler !)',
    ]},
  ],
  calculs:['rendement','cout'],
  normes:{
    refs:[
      { code:'Codex STAN 256-2007', obj:'Pâtes à tartiner' },
      { code:'NS 06-001',           obj:'Étiquetage' },
      { code:'Codex GL 73-2008',    obj:'Aflatoxines dans arachides' },
    ],
    microbio:[
      { c:'Salmonella',         l:'Absente / 25 g' },
      { c:'Moisissures',        l:'≤ 10² UFC/g' },
      { c:'Aflatoxine totale',  l:'≤ 15 µg/kg (norme UE 4 µg/kg)' },
    ],
    physchim:[
      { c:'Humidité',           l:'≤ 2 %' },
      { c:'Matières grasses',   l:'45 – 55 %' },
      { c:'Protéines',          l:'≥ 22 %' },
    ],
    ccp:[
      'CCP 1 — Tri visuel pré-torréfaction (aflatoxines)',
      'CCP 2 — Torréfaction barème respecté',
    ],
  },
  cout:{ mp:5000, en:2000, em:7000, mo:3000, au:1000, q:50, marge:40 },
},

/* ═════════════════════ F7-02 SAUCE TOMATE ═════════════════════ */
'F7-02': {
  identite:{
    sci:'Préparation à base de pulpe de Solanum lycopersicum',
    contexte:'Procédé de pasteurisation/concentration. Valorisation des excédents de production.',
    debouches:'Restauration, ménages, distribution locale',
    duree_vie:'12 mois (bocal scellé) · 5 jours après ouverture',
    conditionnement:'Bocal verre 200 g / 400 g · Sachet stérilisé',
    materiel:'Marmite · Mixeur · Tamis · Réfractomètre · Bocaux · Stérilisateur',
    epi:'Blouse · Charlotte · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Tomates fraîches' },
    ingredients:[
      { ing:'Tomates mûres',          qty:1.000, unit:'kg', note:'Variétés concentrées' },
      { ing:'Sel',                     qty:0.015, unit:'kg', note:'1,5 %' },
      { ing:'Sucre',                   qty:0.005, unit:'kg', note:'0,5 % (équilibre)' },
      { ing:'Acide citrique (opt.)',   qty:0.001, unit:'kg', note:'Pour pH ≤ 4,5' },
    ],
    rendement:'≈ 0,55 kg de sauce pour 1 kg de tomates (concentration ×1,8)',
    notes:['°Brix final : 12–18', 'pH : ≤ 4,5 (pasteurisation suffit)'],
  },
  preparation:[
    { t:'Lavage et tri', items:[
      'Laver à grande eau, éliminer les tomates abîmées ou moisies',
      'Équeuter',
    ]},
    { t:'Blanchiment et épluchage', items:[
      'Plonger 30 s en eau bouillante puis eau froide',
      'Peler facilement',
      'Couper en quartiers, retirer les graines (optionnel)',
    ]},
    { t:'Cuisson et concentration', items:[
      'Cuire à feu doux, mixer en cours de cuisson',
      'Concentrer jusqu\'à <strong>12–18 °Brix</strong>',
      'Ajouter sel, sucre, acide citrique en fin',
    ]},
    { t:'Pasteurisation', ccp:true, items:[
      '<strong>85 °C / 15 min</strong> (pH ≤ 4,5)',
      'OU stérilisation 100 °C / 30 min pour bocaux',
    ]},
    { t:'Mise en bocal à chaud', ccp:true, items:[
      'Bocaux stérilisés',
      'Remplir à chaud (≥ 80 °C)',
      'Fermer immédiatement, retourner 5 min',
    ]},
  ],
  calculs:['brix','pasteur','rendement','steril'],
  normes:{
    refs:[
      { code:'Codex STAN 57-1981', obj:'Tomates en conserve' },
      { code:'NS 06-001',          obj:'Étiquetage Sénégal' },
    ],
    microbio:[
      { c:'Levures, moisissures', l:'≤ 10² UFC/g' },
      { c:'Coliformes',           l:'≤ 10 UFC/g' },
      { c:'Salmonella',           l:'Absente / 25 g' },
    ],
    physchim:[
      { c:'°Brix',          l:'12 – 18' },
      { c:'pH',             l:'≤ 4,5' },
      { c:'Sel',            l:'≤ 2 %' },
    ],
    ccp:['CCP 1 — Pasteurisation','CCP 2 — Mise en bocal à chaud'],
  },
  cout:{ mp:3000, en:2000, em:4500, mo:2500, au:500, q:50, marge:30 },
},

/* ═════════════════════ F8-01 POUDRE DE BAOBAB ═════════════════════ */
'F8-01': {
  identite:{
    sci:'Pulpe sèche de fruit d\'Adansonia digitata réduite en poudre',
    contexte:'Superaliment local. Procédé : extraction pulpe + séchage + broyage + tamisage.',
    debouches:'Nutrition infantile, compléments alimentaires, export bio',
    duree_vie:'18 mois (sec, à l\'abri lumière et humidité)',
    conditionnement:'Sachet aluminisé 50 g / 100 g · Pot verre 200 g',
    materiel:'Broyeur · Tamis multi-maille (200/500 µm) · Séchoir solaire ou électrique · Thermohygromètre',
    epi:'Blouse · Charlotte · Masque (anti-poussière) · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Pulpe extraite' },
    ingredients:[
      { ing:'Pulpe de baobab brute', qty:1.000, unit:'kg', note:'Humidité initiale ≈ 10 %' },
    ],
    rendement:'≈ 0,90 kg de poudre pour 1 kg de pulpe brute',
    notes:['Humidité finale : ≤ 8 %', 'aw cible : ≤ 0,60'],
  },
  preparation:[
    { t:'Extraction de la pulpe', items:[
      'Briser les fruits secs (mortier ou broyeur)',
      'Séparer la pulpe des graines noires',
      'Tamiser grossièrement',
    ]},
    { t:'Séchage complémentaire', items:[
      'Séchoir solaire ou électrique 40–50 °C',
      'Jusqu\'à humidité ≤ 8 %',
      'Contrôler avec hygromètre',
    ]},
    { t:'Broyage fin', items:[
      'Broyeur à meules ou à marteaux',
      'Obtenir une poudre fine',
    ]},
    { t:'Tamisage', items:[
      'Tamis 500 µm puis 200 µm',
      'Récupérer la fraction fine',
    ]},
    { t:'Conditionnement', ccp:true, items:[
      'Conditionner immédiatement (la poudre absorbe l\'humidité)',
      'Sachet aluminisé scellé ou pot verre étanche',
      'Étiqueter : nom, lot, DLUO, conservation',
    ]},
    { t:'Stockage', items:[
      'Zone sèche (HR ≤ 60 %)',
      'À l\'abri de la lumière (anthocyanes)',
      'Température ambiante stable',
    ]},
  ],
  calculs:['sechage','aw','rendement'],
  normes:{
    refs:[
      { code:'NS 06-001',           obj:'Étiquetage Sénégal' },
      { code:'CODEX CXC 75-2015',   obj:'Code d\'usage prévention mycotoxines fruits secs' },
    ],
    microbio:[
      { c:'Germes totaux',          l:'≤ 10⁵ UFC/g' },
      { c:'Levures, moisissures',   l:'≤ 10³ UFC/g' },
      { c:'Salmonella',             l:'Absente / 25 g' },
      { c:'E. coli',                l:'Absent / g' },
    ],
    physchim:[
      { c:'Humidité',               l:'≤ 8 %' },
      { c:'aw',                     l:'≤ 0,60' },
      { c:'Vitamine C',             l:'≥ 150 mg/100g' },
    ],
    ccp:[
      'CCP 1 — Séchage humidité ≤ 8 %',
      'CCP 2 — Conditionnement étanche',
    ],
  },
  cout:{ mp:6000, en:1500, em:8000, mo:2500, au:1000, q:80, marge:50 },
},

/* ═════════════════════ F8-02 POUDRE DE MORINGA ═════════════════════ */
'F8-02': {
  identite:{
    sci:'Feuilles séchées et broyées de Moringa oleifera',
    contexte:'Superaliment riche en protéines, fer, calcium. Procédé doux pour préserver nutriments.',
    debouches:'Compléments alimentaires, nutrition infantile, export bio',
    duree_vie:'12 mois (sec, à l\'abri lumière)',
    conditionnement:'Sachet aluminisé 50 g / 100 g',
    materiel:'Étuve ou séchoir solaire · Broyeur · Tamis · Hygromètre',
    epi:'Blouse · Charlotte · Masque · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Feuilles fraîches' },
    ingredients:[
      { ing:'Feuilles fraîches de moringa', qty:1.000, unit:'kg', note:'Humidité initiale ≈ 80 %' },
    ],
    rendement:'≈ 0,18 kg de poudre pour 1 kg de feuilles fraîches',
    notes:[
      'Séchage à l\'ombre : préserve la chlorophylle et les vitamines',
      'Ne jamais dépasser 50 °C',
    ],
  },
  preparation:[
    { t:'Récolte et tri', items:[
      'Récolter le matin, par temps sec',
      'Trier : feuilles vertes saines uniquement',
      'Effeuiller (retirer les tiges)',
    ]},
    { t:'Lavage et égouttage', items:[
      'Lavage rapide à l\'eau potable',
      'Égoutter sur tamis ou essoreuse',
    ]},
    { t:'Séchage', ccp:true, items:[
      '<strong>À l\'ombre, ventilation, 35–45 °C max</strong>',
      'Durée : 2–3 jours selon climat',
      'Humidité finale : ≤ 7 %',
    ]},
    { t:'Broyage', items:[
      'Broyeur à marteaux ou meules',
      'Tamis 200 µm pour poudre fine',
    ]},
    { t:'Conditionnement', ccp:true, items:[
      'Sachet aluminisé scellé',
      'Étiqueter et stocker au sec',
    ]},
  ],
  calculs:['sechage','aw','rendement'],
  normes:{
    refs:[
      { code:'NS 06-001',         obj:'Étiquetage' },
      { code:'CODEX CAC/RCP 5',    obj:'Hygiène fruits/légumes secs' },
    ],
    microbio:[
      { c:'Germes totaux',          l:'≤ 10⁵ UFC/g' },
      { c:'Salmonella',             l:'Absente / 25 g' },
      { c:'Moisissures',            l:'≤ 10³ UFC/g' },
    ],
    physchim:[
      { c:'Humidité',               l:'≤ 7 %' },
      { c:'Protéines',              l:'≥ 25 %' },
      { c:'aw',                     l:'≤ 0,55' },
    ],
    ccp:['CCP 1 — Séchage à l\'ombre maîtrisé','CCP 2 — Conditionnement étanche'],
  },
  cout:{ mp:5000, en:1000, em:7000, mo:2500, au:800, q:100, marge:50 },
},

/* ═════════════════════ F10-05 FARINE MISOMO (innov) ═════════════════════ */
'F10-05': {
  identite:{
    sci:'Mélange composite (MIl + SOja + MOringa) anti-malnutrition infantile',
    contexte:'Innovation produit valorisant 3 ressources locales. Profil nutritionnel équilibré (protéines végétales complètes + micronutriments).',
    debouches:'Nutrition publique, programmes sociaux, ONG, ménages',
    duree_vie:'6 mois (sec, fermé)',
    conditionnement:'Sachet aluminisé 500 g / 1 kg',
    materiel:'Broyeur · Tamis · Étuve · Mélangeur · Pesage de précision',
    epi:'Blouse · Charlotte · Masque · Gants',
  },
  formulation:{
    base:{ qty:10, unit:'kg', label:'Farine finale' },
    ingredients:[
      { ing:'Farine de mil',            qty:0.700, unit:'kg', note:'70 %' },
      { ing:'Farine de soja (grillé)',  qty:0.200, unit:'kg', note:'20 %' },
      { ing:'Poudre de moringa',         qty:0.050, unit:'kg', note:'5 %' },
      { ing:'Sucre (optionnel)',         qty:0.050, unit:'kg', note:'5 %' },
    ],
    rendement:'Mélange direct, pas de perte',
    notes:[
      'Profil cible : Protéines ≥ 14 % · Fer ≥ 12 mg/100g',
      'Conforme programmes nutrition (UNICEF, PAM)',
    ],
  },
  preparation:[
    { t:'Préparation des farines de base', items:[
      'Mil : décorticage + mouture + tamisage 200 µm',
      'Soja : grillage 120 °C / 30 min (élimine facteurs antinutritionnels)',
      'Soja grillé : broyage + tamisage',
      'Moringa : feuilles séchées à l\'ombre + broyage fin',
    ]},
    { t:'Mélange', ccp:true, items:[
      'Pesage précis des 4 ingrédients',
      'Mélanger en mélangeur 15 min minimum',
      'Vérifier l\'homogénéité',
    ]},
    { t:'Conditionnement', items:[
      'Sachet aluminisé scellé',
      'Étiquetage nutritionnel complet (obligatoire)',
    ]},
    { t:'Contrôle qualité', ccp:true, items:[
      'Test microbiologique du lot',
      'Test profil nutritionnel (laboratoire)',
    ]},
  ],
  calculs:['rendement','melange','cout'],
  normes:{
    refs:[
      { code:'Codex STAN 074-1981', obj:'Aliments à base de céréales pour nourrissons' },
      { code:'NS 06-001',           obj:'Étiquetage' },
      { code:'NS 03-064',           obj:'Aliments composés pour nutrition' },
    ],
    microbio:[
      { c:'Germes totaux',          l:'≤ 10⁵ UFC/g' },
      { c:'Coliformes',             l:'≤ 10 UFC/g' },
      { c:'Salmonella',             l:'Absente / 25 g' },
      { c:'Levures, moisissures',   l:'≤ 10³ UFC/g' },
    ],
    physchim:[
      { c:'Humidité',               l:'≤ 10 %' },
      { c:'Protéines',              l:'≥ 14 %' },
      { c:'Lipides',                l:'≥ 5 %' },
      { c:'Fer',                    l:'≥ 12 mg/100g' },
    ],
    ccp:[
      'CCP 1 — Mélange homogène (15 min min)',
      'CCP 2 — Test microbiologique du lot final',
    ],
  },
  cout:{ mp:4500, en:1500, em:5500, mo:3000, au:1500, q:30, marge:25 },
},

};
