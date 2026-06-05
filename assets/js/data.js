/* ═══════════════════════════════════════════════════════════════════════════
   AGRO-CALC v2 — CATALOGUE COMPLET DES PRODUITS
   88 produits répartis en 10 familles (CS3 à CS7).
   Chaque produit a un id (ex. F1-01) et peut avoir une fiche détaillée
   dans fiches.js (sinon affichage d'une fiche minimaliste).
   ═══════════════════════════════════════════════════════════════════════════ */

window.PRODUCTS = [
  /* ─── F1 — Produits laitiers ──────────────────────────── */
  { id:'F1-01', fam:'F1', ic:'🥛', name:'Yaourt nature',                   local:'Yaourt',          niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F1-02', fam:'F1', ic:'🌺', name:'Yaourt fruité Bissap',            local:'Yaourt Bissap',   niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F1-03', fam:'F1', ic:'🌳', name:'Yaourt fruité Bouye',             local:'Yaourt Bouye',    niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F1-04', fam:'F1', ic:'🥭', name:'Yaourt fruité Mangue',            local:'Yaourt Mangue',   niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F1-05', fam:'F1', ic:'🥤', name:'Yaourt à boire',                  local:'Lait fermenté',   niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F1-06', fam:'F1', ic:'🍶', name:'Lait caillé traditionnel',        local:'Nono',            niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F1-07', fam:'F1', ic:'🐄', name:'Lait pasteurisé conditionné',     local:'—',               niv:'DiSEP 2', cs:['CS3','CS4'] },
  { id:'F1-08', fam:'F1', ic:'🧀', name:'Fromage frais local',             local:'Wara / Wagasi',   niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F1-09', fam:'F1', ic:'🍚', name:'Thiakry',                         local:'Thiakry',         niv:'DiSEP 1', cs:['CS3','CS5'] },
  { id:'F1-10', fam:'F1', ic:'🥣', name:'Dégué',                           local:'Dégué',           niv:'DiSEP 1', cs:['CS3','CS5'] },
  { id:'F1-11', fam:'F1', ic:'🥛', name:'Lait reconstitué',                local:'—',               niv:'DiSEP 1', cs:['CS3'] },
  { id:'F1-12', fam:'F1', ic:'🐐', name:'Lait de chèvre pasteurisé',       local:'—',               niv:'DiSEP 2', cs:['CS3','CS4'] },

  /* ─── F2 — Boissons et jus ────────────────────────────── */
  { id:'F2-01', fam:'F2', ic:'🌺', name:'Jus de Bissap pasteurisé',        local:'Bissap',          niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F2-02', fam:'F2', ic:'🍯', name:'Sirop de Bissap',                 local:'Bissap',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-03', fam:'F2', ic:'🌳', name:'Jus de Bouye',                    local:'Baobab',          niv:'DiSEP 1', cs:['CS3','CS4','CS5'] },
  { id:'F2-04', fam:'F2', ic:'🫚', name:'Jus de Gingembre',                local:'Gingembre',       niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-05', fam:'F2', ic:'🌰', name:'Jus de Tamarin',                  local:'Tamarin',         niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F2-06', fam:'F2', ic:'🟤', name:'Jus de Ditax',                    local:'Ditax',           niv:'DiSEP 2', cs:['CS3','CS5'] },
  { id:'F2-07', fam:'F2', ic:'🟠', name:'Jus de Madd',                     local:'Madd',            niv:'DiSEP 2', cs:['CS3','CS5'] },
  { id:'F2-08', fam:'F2', ic:'🟡', name:'Jus de Jujube',                   local:'Jujube',          niv:'DiSEP 1', cs:['CS3','CS5'] },
  { id:'F2-09', fam:'F2', ic:'🥭', name:'Nectar de Mangue',                local:'Mangue',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-10', fam:'F2', ic:'🍈', name:'Nectar de Goyave',                local:'Goyave',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-11', fam:'F2', ic:'🍋', name:'Jus de Citron / Lime',            local:'Citron',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-12', fam:'F2', ic:'🫚', name:'Sirop Gingembre-Bissap',          local:'—',               niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F2-13', fam:'F2', ic:'🌿', name:'Jus de Moringa',                  local:'Moringa',         niv:'DiSEP 2', cs:['CS3','CS5'] },
  { id:'F2-14', fam:'F2', ic:'🥭', name:'Jus de Papaye',                   local:'Papaye',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F2-15', fam:'F2', ic:'🍏', name:'Jus de Corossol',                 local:'Corossol',        niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F2-16', fam:'F2', ic:'🍯', name:'Boisson Gingembre-Citron-Miel',   local:'—',               niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F3 — Confitures ─────────────────────────────────── */
  { id:'F3-01', fam:'F3', ic:'🌺', name:'Confiture de Bissap',             local:'Bissap',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F3-02', fam:'F3', ic:'🥭', name:'Confiture de Mangue',             local:'Mangue',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F3-03', fam:'F3', ic:'🍈', name:'Confiture de Goyave',             local:'Goyave',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F3-04', fam:'F3', ic:'🥭', name:'Confiture de Papaye',             local:'Papaye',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F3-05', fam:'F3', ic:'🟠', name:'Confiture de Madd',               local:'Madd',            niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F3-06', fam:'F3', ic:'🟡', name:'Confiture de Jujube',             local:'Jujube',          niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F3-07', fam:'F3', ic:'🌳', name:'Confiture de Baobab',             local:'Bouye',           niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F3-08', fam:'F3', ic:'🌰', name:'Gelée de Tamarin',                local:'Tamarin',         niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F3-09', fam:'F3', ic:'🍊', name:'Marmelade d\'agrumes',            local:'Orange / Citron', niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F3-10', fam:'F3', ic:'🍌', name:'Confiture de Banane',             local:'Banane',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F3-11', fam:'F3', ic:'🟤', name:'Confiture de Ditax',              local:'Ditax',           niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F4 — Céréales et tubercules ─────────────────────── */
  { id:'F4-01', fam:'F4', ic:'🌾', name:'Farine de mil',                   local:'Mil',             niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F4-02', fam:'F4', ic:'🌽', name:'Farine de maïs',                  local:'Maïs',            niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F4-03', fam:'F4', ic:'🌾', name:'Farine de sorgho',                local:'Sorgho',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F4-04', fam:'F4', ic:'🌾', name:'Farine de fonio',                 local:'Fonio',           niv:'DiSEP 2', cs:['CS3','CS4'] },
  { id:'F4-05', fam:'F4', ic:'🥖', name:'Farine de manioc',                local:'Manioc',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F4-06', fam:'F4', ic:'🟡', name:'Gari (manioc fermenté)',          local:'Gari',            niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F4-07', fam:'F4', ic:'🌿', name:'Farine composite enrichie',       local:'Mil+Soja+Moringa', niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F4-08', fam:'F4', ic:'🍚', name:'Couscous de mil',                 local:'Thierre / Arraw', niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F4-09', fam:'F4', ic:'🥣', name:'Bouillie enrichie',               local:'Lakh',            niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F4-10', fam:'F4', ic:'🍯', name:'Ngalakh',                         local:'Ngalakh',         niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F4-11', fam:'F4', ic:'🍞', name:'Pain de mil',                     local:'Pain local',      niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F4-12', fam:'F4', ic:'🍠', name:'Farine de patate douce',          local:'Patate douce',    niv:'DiSEP 2', cs:['CS3','CS4'] },

  /* ─── F5 — Légumineuses et oléagineux ─────────────────── */
  { id:'F5-01', fam:'F5', ic:'🥜', name:'Beurre d\'arachide',              local:'Arachide',        niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F5-02', fam:'F5', ic:'🛢️', name:'Huile d\'arachide artisanale',    local:'Arachide',        niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F5-03', fam:'F5', ic:'🌾', name:'Farine d\'arachide',              local:'Arachide',        niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F5-04', fam:'F5', ic:'🥛', name:'Lait de soja',                    local:'Soja',            niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F5-05', fam:'F5', ic:'⚪', name:'Tofu',                            local:'Soja',            niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F5-06', fam:'F5', ic:'🌾', name:'Farine de soja',                  local:'Soja',            niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F5-07', fam:'F5', ic:'🫘', name:'Niébé transformé',                local:'Niébé',           niv:'DiSEP 2', cs:['CS3','CS4'] },
  { id:'F5-08', fam:'F5', ic:'🟠', name:'Huile de palme rouge',            local:'Palmier',         niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F5-09', fam:'F5', ic:'🟤', name:'Beurre de karité alimentaire',    local:'Karité',          niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F5-10', fam:'F5', ic:'🛢️', name:'Huile de moringa',                local:'Moringa',         niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F6 — Produits de la mer ─────────────────────────── */
  { id:'F6-01', fam:'F6', ic:'🐟', name:'Guedj (poisson séché-fermenté)',  local:'Guedj',           niv:'DiSEP 2', cs:['CS3','CS4','CS5'] },
  { id:'F6-02', fam:'F6', ic:'🐟', name:'Kéthiakh (poisson fermenté)',     local:'Kéthiakh',        niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F6-03', fam:'F6', ic:'🔥', name:'Poisson fumé traditionnel',       local:'Sardinelle',      niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F6-04', fam:'F6', ic:'🦪', name:'Yeet (cymbium séché)',            local:'Yeet',            niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F6-05', fam:'F6', ic:'🌾', name:'Farine de poisson',               local:'Sardinelle',      niv:'DiSEP 2', cs:['CS3','CS4'] },
  { id:'F6-06', fam:'F6', ic:'🦐', name:'Crevettes séchées salées',        local:'Crevettes',       niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F6-07', fam:'F6', ic:'🥫', name:'Conserve de thon',                local:'Thon',            niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F7 — Conserves, sauces ──────────────────────────── */
  { id:'F7-01', fam:'F7', ic:'🍅', name:'Concentré de tomate',             local:'Tomate',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F7-02', fam:'F7', ic:'🍅', name:'Sauce tomate pasteurisée',        local:'Tomate',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F7-03', fam:'F7', ic:'🌶️', name:'Sauce piment',                    local:'Piment',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F7-04', fam:'F7', ic:'🌶️', name:'Piment en poudre',                local:'Piment',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F7-05', fam:'F7', ic:'🧅', name:'Oignon déshydraté',               local:'Oignon',          niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F7-06', fam:'F7', ic:'🟤', name:'Soumbala (néré fermenté)',        local:'Soumbala',        niv:'DiSEP 2', cs:['CS3','CS4','CS5'] },
  { id:'F7-07', fam:'F7', ic:'🌿', name:'Sauce de dah (feuilles bissap)',  local:'Dah',             niv:'DiSEP 1', cs:['CS4','CS5'] },
  { id:'F7-08', fam:'F7', ic:'🌶️', name:'Purée de piment fermentée',       local:'Piment',          niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F7-09', fam:'F7', ic:'🍷', name:'Vinaigre de fruits locaux',       local:'Mangue/Banane',   niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F7-10', fam:'F7', ic:'🛢️', name:'Huile aromatisée',                local:'Piment/Ail',      niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F7-11', fam:'F7', ic:'🥫', name:'Conserve de légumes',             local:'Multiple',        niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F8 — Déshydratés ────────────────────────────────── */
  { id:'F8-01', fam:'F8', ic:'🌳', name:'Poudre de Baobab',                local:'Bouye',           niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-02', fam:'F8', ic:'🌿', name:'Poudre de Moringa',               local:'Moringa',         niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-03', fam:'F8', ic:'🌺', name:'Poudre de Bissap',                local:'Bissap',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-04', fam:'F8', ic:'🥭', name:'Mangue séchée',                   local:'Mangue',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-05', fam:'F8', ic:'🥭', name:'Papaye séchée',                   local:'Papaye',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-06', fam:'F8', ic:'🍌', name:'Banane séchée',                   local:'Banane',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-07', fam:'F8', ic:'🍅', name:'Tomate séchée au soleil',         local:'Tomate',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-08', fam:'F8', ic:'🧅', name:'Oignon séché (rondelles)',        local:'Oignon',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-09', fam:'F8', ic:'🌶️', name:'Piment séché',                    local:'Piment',          niv:'DiSEP 1', cs:['CS3','CS4'] },
  { id:'F8-10', fam:'F8', ic:'🌰', name:'Poudre de Tamarin',               local:'Tamarin',         niv:'DiSEP 2', cs:['CS3','CS4'] },
  { id:'F8-11', fam:'F8', ic:'🌿', name:'Feuilles de bissap séchées',      local:'Dah',             niv:'DiSEP 1', cs:['CS3','CS4'] },

  /* ─── F9 — Fermentés traditionnels ────────────────────── */
  { id:'F9-01', fam:'F9', ic:'🟤', name:'Soumbala en poudre',              local:'Soumbala',        niv:'DiSEP 2', cs:['CS3','CS4','CS5'] },
  { id:'F9-02', fam:'F9', ic:'🥣', name:'Gowe (mil fermenté acide)',       local:'Gowe',            niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F9-03', fam:'F9', ic:'🌾', name:'Sankhé (mil fermenté sec)',       local:'Sankhé',          niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F9-04', fam:'F9', ic:'🥣', name:'Dégué de mil fermenté',           local:'Dégué',           niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F9-05', fam:'F9', ic:'🌰', name:'Pâte de tamarin fermentée',       local:'Tamarin',         niv:'DiSEP 2', cs:['CS4','CS5'] },
  { id:'F9-06', fam:'F9', ic:'🌽', name:'Kaanga (maïs fermenté)',          local:'Kaanga',          niv:'DiSEP 2', cs:['CS4','CS5'] },

  /* ─── F10 — Innovation ────────────────────────────────── */
  { id:'F10-01', fam:'F10', ic:'🍪', name:'Biscuits Baobab + Mil',         local:'Innovation',      niv:'DiSEP 2', cs:['CS5','CS7'], innov:true },
  { id:'F10-02', fam:'F10', ic:'🍫', name:'Barres énergétiques céréales',  local:'Innovation',      niv:'DiSEP 2', cs:['CS5','CS7'], innov:true },
  { id:'F10-03', fam:'F10', ic:'🥤', name:'Boisson probiotique Bissap',    local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-04', fam:'F10', ic:'🥛', name:'Yaourt de lait de chèvre',      local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-05', fam:'F10', ic:'🌾', name:'Farine MISOMO anti-malnutrition', local:'Innovation',    niv:'DiSEP 2', cs:['CS5','CS7'], innov:true },
  { id:'F10-06', fam:'F10', ic:'🍟', name:'Chips de manioc épicées',       local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-07', fam:'F10', ic:'⚡', name:'Boisson énergisante Moringa',   local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-08', fam:'F10', ic:'🥤', name:'Smoothie Bouye-Gingembre RTD',  local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-09', fam:'F10', ic:'🥜', name:'Pâte à tartiner Bissap-Arachide', local:'Innovation',    niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-10', fam:'F10', ic:'☕', name:'Substitut café Fonio torréfié', local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-11', fam:'F10', ic:'🧀', name:'Fromage frais au Bissap',       local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
  { id:'F10-12', fam:'F10', ic:'🍬', name:'Confiserie Tamarin-Piment',     local:'Innovation',      niv:'DiSEP 2', cs:['CS4','CS5','CS7'], innov:true },
];

/* ═══════════════════════════════════════════════════════════════════════════
   MATIÈRES PREMIÈRES LOCALES
   Fiches courtes : nom scientifique, partie utilisée, intérêt nutritionnel
   ═══════════════════════════════════════════════════════════════════════════ */
window.MAT_PREMIERES = [
  { name:'Bissap',     sci:'Hibiscus sabdariffa',  ic:'🌺', partie:'Calices séchés',      val:'Anthocyanes, vitamine C, antioxydants' },
  { name:'Baobab',     sci:'Adansonia digitata',   ic:'🌳', partie:'Pulpe (Bouye)',       val:'6× plus de vitamine C que l\'orange, calcium, fibres' },
  { name:'Moringa',    sci:'Moringa oleifera',     ic:'🌿', partie:'Feuilles séchées',    val:'Protéines, fer, calcium, antioxydants' },
  { name:'Gingembre',  sci:'Zingiber officinale',  ic:'🫚', partie:'Rhizome frais',       val:'Gingérols, anti-inflammatoire, digestif' },
  { name:'Tamarin',    sci:'Tamarindus indica',    ic:'🌰', partie:'Pulpe des gousses',   val:'Acide tartrique, vitamines B, minéraux' },
  { name:'Ditax',      sci:'Detarium senegalense', ic:'🟤', partie:'Pulpe du fruit',      val:'Vitamine C, fibres, antioxydants' },
  { name:'Madd',       sci:'Saba senegalensis',    ic:'🟠', partie:'Pulpe du fruit',      val:'Vitamine C, acidité naturelle' },
  { name:'Jujube',     sci:'Ziziphus mauritiana',  ic:'🟡', partie:'Fruit entier',        val:'Vitamines, sucres naturels' },
  { name:'Mil',        sci:'Pennisetum glaucum',   ic:'🌾', partie:'Grain entier',        val:'Glucides complexes, fer, fibres' },
  { name:'Sorgho',     sci:'Sorghum bicolor',      ic:'🌾', partie:'Grain entier',        val:'Sans gluten, antioxydants, fibres' },
  { name:'Fonio',      sci:'Digitaria exilis',     ic:'🌾', partie:'Grain entier',        val:'Acides aminés essentiels, magnésium' },
  { name:'Maïs',       sci:'Zea mays',             ic:'🌽', partie:'Grain entier',        val:'Glucides, vitamines B, lutéine' },
  { name:'Manioc',     sci:'Manihot esculenta',    ic:'🥖', partie:'Tubercule',           val:'Source d\'énergie, attention HCN' },
  { name:'Arachide',   sci:'Arachis hypogaea',     ic:'🥜', partie:'Graine décortiquée',  val:'Protéines (25%), lipides, vitamine E' },
  { name:'Soja',       sci:'Glycine max',          ic:'🫘', partie:'Graine',              val:'Protéines complètes (40%), isoflavones' },
  { name:'Niébé',      sci:'Vigna unguiculata',    ic:'🫘', partie:'Graine',              val:'Protéines (24%), fibres, folates' },
  { name:'Karité',     sci:'Vitellaria paradoxa',  ic:'🟤', partie:'Amande',              val:'Beurre alimentaire, vitamine E' },
  { name:'Sardinelle', sci:'Sardinella aurita',    ic:'🐟', partie:'Chair entière',       val:'Oméga 3, protéines, calcium' },
  { name:'Tomate',     sci:'Solanum lycopersicum', ic:'🍅', partie:'Fruit mûr',           val:'Lycopène, vitamine C, potassium' },
  { name:'Piment',     sci:'Capsicum spp.',        ic:'🌶️', partie:'Fruit',               val:'Capsaïcine, vitamine C' },
  { name:'Oignon',     sci:'Allium cepa',          ic:'🧅', partie:'Bulbe',               val:'Quercétine, antioxydants' },
  { name:'Lait',       sci:'Bos taurus',           ic:'🥛', partie:'Lait cru',            val:'Protéines, calcium, vitamines' },
  { name:'Mangue',     sci:'Mangifera indica',     ic:'🥭', partie:'Pulpe mûre',          val:'Vitamine A, C, fibres' },
  { name:'Goyave',     sci:'Psidium guajava',      ic:'🍈', partie:'Pulpe',               val:'Vitamine C, pectine' },
  { name:'Papaye',     sci:'Carica papaya',        ic:'🥭', partie:'Pulpe',               val:'Vitamine A, C, papaïne' },
];

/* ═══════════════════════════════════════════════════════════════════════════
   GLOSSAIRE TECHNIQUE (extrait)
   ═══════════════════════════════════════════════════════════════════════════ */
window.GLOSSAIRE = [
  { abbr:'MST',   long:'Matières Sèches Totales',          def:'Teneur totale en matière sèche d\'un produit (lait, jus, sauce). Exprimée en %.' },
  { abbr:'°Brix', long:'Degré Brix',                        def:'Mesure de la teneur en sucres solubles d\'une solution aqueuse (1°Bx ≈ 1g sucre/100g).' },
  { abbr:'°D',    long:'Degré Dornic',                      def:'Mesure de l\'acidité du lait. 1°D = 0,1 g acide lactique / L. Lait frais ≤ 18°D.' },
  { abbr:'CCP',   long:'Critical Control Point',            def:'Point critique pour la maîtrise d\'un danger sanitaire (HACCP).' },
  { abbr:'HACCP', long:'Hazard Analysis Critical Control Points', def:'Système de maîtrise de la sécurité sanitaire des aliments.' },
  { abbr:'BPH',   long:'Bonnes Pratiques d\'Hygiène',       def:'Règles à respecter en transformation : nettoyage, EPI, désinfection...' },
  { abbr:'DLC',   long:'Date Limite de Consommation',       def:'Date au-delà de laquelle un produit ne peut plus être consommé en sécurité.' },
  { abbr:'DLUO',  long:'Date Limite d\'Utilisation Optimale', def:'Date après laquelle la qualité diminue mais pas la sécurité.' },
  { abbr:'UFC',   long:'Unités Formant Colonies',           def:'Unité de mesure microbiologique : nombre de germes capables de former une colonie.' },
  { abbr:'LTLT',  long:'Low Temperature Long Time',         def:'Pasteurisation basse : 63°C / 30 min.' },
  { abbr:'HTST',  long:'High Temperature Short Time',       def:'Pasteurisation haute : 72°C / 15 sec.' },
  { abbr:'aw',    long:'Activité de l\'eau (water activity)', def:'Eau disponible pour les microorganismes. aw ≤ 0,7 = stabilité microbiologique.' },
  { abbr:'F₀',    long:'Valeur stérilisatrice',             def:'Valeur de stérilisation équivalente à T_ref=121,1°C. Cible ≥ 3 min pour aliments peu acides.' },
  { abbr:'PU',    long:'Valeur pasteurisatrice',            def:'Cumul des effets temps × température d\'une pasteurisation.' },
  { abbr:'EPI',   long:'Équipements de Protection Individuelle', def:'Blouse, charlotte, masque, gants, chaussures de sécurité.' },
  { abbr:'CIP',   long:'Cleaning In Place',                 def:'Nettoyage en place des équipements sans démontage.' },
];
