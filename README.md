# Agro-Calc v2 · Plateforme pédagogique agroalimentaire

**ISEP Richard-Toll · Filière TCPAA** (Transformation et Conservation des Produits Agricoles et Agroalimentaires)

Plateforme intégrée pour la formation : catalogue de **88 produits** (10 familles), fiches techniques détaillées (identité, formulation, préparation, calculs, normes, coût), **17 calculateurs techniques**, designer d'étiquettes professionnel, base de matières premières locales, glossaire et référentiels.

---

## Démarrer rapidement

Application 100 % statique (HTML + CSS + JS). Aucun build, aucun framework.

```bash
# Servir localement (Python)
python3 -m http.server 8000
# → http://localhost:8000

# Ou (Node)
npx serve .
```

## Déploiement Netlify

Le fichier `netlify.toml` est déjà configuré. Connectez le dépôt à Netlify, sélectionnez la branche, déployez. Aucun build command.

## Backend Google Sheets (optionnel)

Pour synchroniser l'historique des fiches sur Google Sheets :

1. Créer un projet Apps Script lié à un nouveau classeur
2. Coller `Code.gs`
3. Déployer en **Application Web** (Exécuter en tant que : moi · Accès : Tout le monde)
4. Renseigner l'URL `/exec` dans `assets/js/config.js` → champ `API_URL`

Sans cette étape, l'historique fonctionne en local (localStorage).

---

## Architecture

```
afronita/
├── index.html                  Point d'entrée
├── netlify.toml                Configuration Netlify
├── Code.gs                     Backend Google Apps Script
└── assets/
    ├── css/
    │   └── main.css            Charte ISEP-RT, responsive mobile/tablette/PC
    └── js/
        ├── config.js           Constantes, familles, compétences
        ├── data.js             Catalogue 88 produits + matières premières + glossaire
        ├── fiches.js           Fiches détaillées (10 produits exemplaires)
        ├── calculators.js      17 calculateurs (MST, Brix, F₀, séchage, coût…)
        ├── designer.js         Designer d'étiquettes (Fabric.js)
        ├── api.js              Pont GAS + localStorage
        └── app.js              Routing hash, recherche, PDF
```

## Fonctionnalités v2

### Catalogue & fiches
- **88 produits** organisés en 10 familles (F1 → F10)
- Fiches multi-onglets : Identité · Formulation · Préparation · Calculs · Normes · Coût
- Filtrage par famille, niveau (DiSEP 1/2), compétence spécifique
- 10 fiches complètes exemplaires (yaourt, lait caillé, bissap, bouye, confiture mangue, beurre arachide, sauce tomate, poudre baobab, poudre moringa, farine MISOMO)
- **Modèle de données ouvert** : ajouter une fiche = ajouter une entrée dans `fiches.js`

### Calculateurs (17)
| ID | Calculateur | CS |
|---|---|---|
| `mst` | Standardisation MST yaourt | CS4 |
| `pasteur` | Pasteurisation PU | CS4 |
| `steril` | Stérilisation F₀ | CS4 |
| `sechage` | Séchage / bilan d'eau | CS4 |
| `aw` | Activité de l'eau | CS4 |
| `brix` | Concentration °Brix | CS4 |
| `sucre_jus` | Correction sucre jus | CS5 |
| `confiture` | Confiture (sucre, pectine, rendement) | CS5 |
| `rendement` | Rendement de fabrication | CS3 |
| `dornic` | Acidité Dornic | CS3 |
| `pearson` | Mélange / Pearson | CS4 |
| `chlore` | Solution chlorée (ppm) | CS6 |
| `detergent` | Solution détergente | CS6 |
| `sirop` | Sirop (°Brix cible) | CS5 |
| `saumure` | Concentration sel | CS5 |
| `melange` | Farine composite | CS5 |
| `cout` | Coût de revient | CS7 |

### Designer d'étiquettes
- **10 modèles prêts** (yaourt, bissap, bouye, confiture mangue, lait caillé, arachide, baobab, moringa, sauce tomate, innovation)
- **9 formats** (rectangle, carré, ronde, ovale, tour bouteille, sachet)
- 100 % personnalisable : textes, formes, images/logos, stickers, palette, dégradés, encadrements
- Annuler/Rétablir (jusqu'à 30 étapes)
- Export **PDF** (taille réelle) et **PNG HD** (×4)
- Checklist normes étiquetage (NS 06-001, Codex)

### Recherche & navigation
- Recherche globale (`Ctrl+K`) sur produits, calculs, matières premières, familles
- Navigation par hash routing (URLs partageables)
- Historique local des fiches enregistrées

### Responsive
- Mobile (≤ 640 px) : layout simplifié, menu hamburger
- Tablette (≤ 960 px) : designer en colonne unique
- Desktop (≥ 1280 px) : layout complet 3 colonnes pour le designer

---

## Étendre la plateforme

### Ajouter un produit avec fiche complète
1. Ajouter une entrée dans `assets/js/data.js` (tableau `PRODUCTS`)
2. Ajouter sa fiche détaillée dans `assets/js/fiches.js` (clé = id du produit)

### Ajouter un calculateur
Dans `assets/js/calculators.js`, ajouter une entrée au dictionnaire `CALCS` avec :
- `name`, `ic`, `cs`, `fam` (familles concernées)
- `render(container, opts)` qui injecte le formulaire et lance le calcul

### Ajouter un modèle d'étiquette
Dans `assets/js/designer.js`, ajouter une fonction `tpl_xxx(W,H)` et l'enregistrer dans `TEMPLATES`.

### Modifier les barèmes via Google Sheets
Si le backend GAS est connecté, l'onglet **Formules** contient toutes les constantes modifiables (MST, °Brix cible, titre de Javel, etc.). Les changements sont rechargés automatiquement au prochain chargement de l'app.

---

## Compétences couvertes

| Code | Compétence Spécifique | Modules |
|---|---|---|
| CS3 | Traiter les matières d'œuvre | Rendement, Dornic, fiches matières premières |
| CS4 | Opérations unitaires | Pasteurisation, Stérilisation, Séchage, aw, Brix |
| CS5 | Fabriquer des produits | Fiches formulation/préparation, calcul sirop, confiture |
| CS6 | Mettre au propre | Solutions chlorée et détergente |
| CS7 | Marché du travail | Coût de revient, innovation, designer étiquettes |

---

## Licence & crédits

Plateforme développée pour la filière TCPAA · ISEP Richard-Toll · Sénégal · 2026.
