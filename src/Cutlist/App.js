// Shared browser DOM adapter for CutList (used by both Web `purjs` and Desktop `octopurs` + `purust --lib`).
// All 2D guillotine solving, unit math, SVG drafting, DXF generation, CSV parsing,
// and presets are executed by compiled PureScript.

const STORAGE_KEY = "frigo.cutlist.v1";
const PROJECTS_KEY = "frigo.cutlist.projects.v1";
const STOCKS_KEY = "frigo.cutlist.stocks.v1";

const I18N = {
  en: {
    subtitle: "100% local 2D guillotine panel optimizer",
    noAccount: "No account · No subscription",
    desktopBadge: "100% offline · Native Rust engine",
    presets: "Presets",
    newProject: "New",
    projectPlaceholder: "Project name",
    saveProject: "Save",
    projectsBtn: "Projects",
    saveJson: "Export .json",
    loadJson: "Import .json",
    printPdf: "Print / PDF",
    feedbackBtn: "Feedback",
    updatesBtn: "Updates",
    proBtn: "Pro (soon)",
    updatesModalTitle: "Software updates",
    updatesModalIntro: "CutList never checks the internet automatically at startup so your workshop stays 100% offline. Click below whenever you want to check for a new version.",
    updatesInstalledLabel: "Installed version:",
    updatesCheckBtn: "Check for updates",
    updatesChecking: "Checking GitHub Releases...",
    updatesUpToDate: "You are already running the latest version",
    updatesOffline: "Offline or update server unreachable. You can keep working normally offline.",
    updatesAvailablePrefix: "New version available:",
    updatesInstallBtn: "Download & install (restarts app)",
    updatesInstalling: "Downloading and verifying cryptographic signature...",
    updatesManualHint: "Manual downloads (all OS):",
    updatesCopyLink: "Copy link",
    updatesInstallErrPrefix: "Automatic install could not complete:",
    shopSettings: "Workshop settings",
    kerf: "Blade kerf",
    trim: "Edge trim",
    minOffcut: "Keep offcuts ≥",
    minOffcutTip: "Minimum length and width for a leftover piece to be highlighted green as reusable. Does not add any cutting margin.",
    priority: "Goal",
    minWaste: "Min waste",
    simplerCuts: "Fewer cuts",
    stockTitle: "Wood stock (sheets, lumber, offcuts)",
    addSheet: "+ Sheet / board",
    addOffcut: "+ Offcut",
    stockLibEmpty: "No saved stock yet",
    stockLibPlaceholder: "Saved stocks",
    stockLoad: "Load",
    stockLoadTip: "Replace current project stock with selected saved stock",
    stockAppendTip: "Add selected saved stock items to current project stock",
    stockSaveBtn: "Save stock",
    stockResetBtn: "Clear (0)",
    stockResetTip: "Reset current project stock to zero (saved stocks stay safe)",
    stockManageBtn: "Manage",
    applyCutBtn: "Apply cut to stock",
    applyCutTitle: "Update stock after cutting",
    applyCutIntro: "Review how this cut plan affects your current stock before applying:",
    applyCutNoFinite: "All used sheets are set to unlimited quantity (∞), so no stock rows will be deducted.",
    applyCutDeductTitle: "Consumed stock (finite quantities)",
    applyCutRemain: "left",
    applyCutExhausted: "exhausted",
    applyCutAddOffcuts: "Add reusable offcuts to stock",
    applyCutSaveLibLabel: "Also save updated stock to library:",
    applyCutSaveLibNone: "Current project only (do not overwrite library)",
    applyCutConfirm: "Apply update",
    applyCutDoneToast: "Stock updated after cutting",
    stockSaveModalTitle: "Save wood stock to library",
    stockSaveNameLabel: "Stock name",
    stockSavePlaceholder: "e.g. Shop plywood, Planed pine boards, 18mm offcuts",
    stockSaveUpdate: "Update selected stock",
    stockSaveAsNew: "Save as new stock",
    stockSavedToast: "Stock saved to library",
    stockLoadedToast: "Saved stock loaded into project",
    stockAppendedToast: "Saved stock items added to project",
    stockClearedToast: "Project stock reset to zero (saved stocks kept)",
    stockDeletedToast: "Saved stock deleted",
    stockRenamedToast: "Saved stock renamed",
    stockEmptyWarn: "Add at least one sheet, board, or offcut before saving a stock.",
    stockNameReqWarn: "Please enter a name for this stock.",
    stocksModalTitle: "Saved wood stocks",
    stocksModalEmpty: "No saved stocks yet. Build your shop inventory (plywood sheets, solid lumber boards, offcuts) and click Save stock to reuse it across projects.",
    projectsModalTitle: "Saved projects",
    projectsModalEmpty: "No saved projects yet. Click Save (Ctrl/Cmd+S) to keep the current project on disk and reopen or duplicate it anytime.",
    projectsSaveAs: "Save as copy...",
    projectsSaveAsPlaceholder: "New project name",
    projectsSearchPlaceholder: "Filter projects...",
    projectsOpen: "Open",
    projectsDuplicate: "Use as base",
    projectsRename: "Rename",
    projectsDelete: "Delete",
    projectsConfirmDelete: "Confirm?",
    projectsActiveTag: "Active",
    projectsSavedToast: "Project saved",
    projectsOpenedToast: "Project opened",
    projectsDuplicatedToast: "Opened as a new copy (original untouched)",
    projectsDeletedToast: "Project deleted",
    projectsRenamedToast: "Project renamed",
    projectsDirLabel: "Local folder:",
    projectsBrowserHint: "Stored locally in this browser. Export .json for portable backups.",
    partsTitle: "Parts to cut",
    addPart: "+ Part",
    pasteCsv: "Paste CSV",
    colName: "Label",
    colLen: "Length",
    colWid: "Width",
    colQty: "Qty",
    colPrice: "Cost",
    colFlags: "Options",
    colBanding: "Banding",
    grainTip: "Sheet or board has wood grain along Length",
    offcutTip: "Existing workshop offcut (prioritized first)",
    rotTip: "Allow 90 deg rotation (unlock grain)",
    dupTip: "Duplicate row",
    delTip: "Delete row",
    qtyTip: "0 or blank = unlimited stock",
    mathTip: "Math expressions supported: e.g. 800 - 36 or (1200 - 3*18) / 2",
    unlimited: "∞",
    kpiSheets: "Sheets used",
    kpiEff: "Yield",
    kpiCost: "Material cost",
    kpiBanding: "Edge banding",
    kpiCuts: "Through-cuts",
    kpiOffcuts: "Reusable offcuts",
    freshLabel: "fresh",
    offcutLabel: "offcut",
    viewOverlays: "Display",
    showCuts: "Cut lines",
    showOffcuts: "Offcuts",
    showBanding: "Edge banding",
    showGrain: "Grain",
    unplacedTitle: "Some parts could not be placed",
    emptyState: "Add at least one stock sheet or board and one part to generate a cut plan.",
    sheetLabel: "Sheet",
    downloadDxf: "DXF",
    addOffcutsBtn: "+ Save offcuts to stock",
    cutSeqTab: "Cut sequence",
    partsTab: "Parts on sheet",
    offcutsTab: "Offcuts",
    cutColIdx: "#",
    cutColDir: "Cut",
    cutColFence: "Fence setting",
    cutColSpan: "Length",
    cutColPanel: "Sub-panel",
    cutHoriz: "Rip (H)",
    cutVert: "Crosscut (V)",
    cutTrim: "Trim",
    cutTrimTop: "Trim top",
    cutTrimBottom: "Trim bottom",
    cutTrimLeft: "Trim left",
    cutTrimRight: "Trim right",
    hoverHint: "Click any cut to lock it on the diagram, or use ← / → right below the sheet.",
    stepperIdle: "Step through cuts:",
    stepperCut: "Cut",
    stepperFence: "Fence",
    stepperPrev: "Previous cut",
    stepperNext: "Next cut",
    stepperClear: "Clear",
    reusableTag: "Reusable",
    scrapTag: "Scrap",
    rotatedTag: "Rotated",
    csvModalTitle: "Paste parts from CSV or spreadsheet",
    csvModalHint: "One part per line: Label, Length, Width, Qty (comma, semicolon, or tab separated).",
    csvPlaceholder: "Side Panel, 1600, 300, 2\nShelf, 764, 285, 5\nTop, 764, 300, 2",
    csvCancel: "Cancel",
    csvImport: "Import parts",
    csvEmptyWarn: "No valid rows found. Check dimensions and format.",
    savedToast: "Exported .cutlist.json",
    newProjectToast: "New blank project created",
    offcutsAddedToast: "Reusable offcuts added to stock",
    invalidJsonToast: "Invalid project file",
    copiedToast: "Copied to clipboard",
    printTitle: "Workshop Cut List",
    printSummary: "Project summary",
    partsCount: "parts",
    cutsCount: "cuts",
    stocksCount: "items",
    offcutBadge: "OFFCUT",
    grainBadge: "GRAIN",
    proModalTitle: "CutList Pro (One-Time License, No Subscription)",
    proModalIntro:
      "The core 2D guillotine optimizer stays free, fast, and 100% local in your browser. A standalone offline Desktop app (Windows / Linux / macOS) is available with:",
    proItems: [
      "100% offline workshop desktop app (Windows, Linux, macOS) with native Rust solver",
      "Local disk project files and reusable named wood stocks (sheets, solid lumber, offcuts)",
      "Printable shop sheets, step-by-step cut sequence, and DXF export",
      "No account, no subscription, your files stay readable .json on your computer",
    ],
    proModalCta: "Missing something specific for your shop? Share feedback directly from the button next door.",
    feedbackModalTitle: "Workshop feedback",
    feedbackModalBody:
      "CutList is built independently for real shops. What frustrated you, or what single feature is missing for your next project?",
    copySummaryBtn: "Copy project summary",
    closeBtn: "Close",
    okBtn: "OK",
    cancelBtn: "Cancel",
    defaultNewName: "Untitled Project",
    defaultNewSheet: "Plywood 18mm",
    defaultNewPart: "Part 1",
    copySuffix: "(copy)",
    storageErrPrefix: "Storage error:",
    solverErrPrefix: "Solver error:",
  },
  fr: {
    subtitle: "Optimiseur de découpe 2D guillotine 100 % local",
    noAccount: "Sans compte · Sans abonnement",
    desktopBadge: "100 % hors ligne · Moteur natif Rust",
    presets: "Exemples",
    newProject: "Nouveau",
    projectPlaceholder: "Nom du projet",
    saveProject: "Enregistrer",
    projectsBtn: "Projets",
    saveJson: "Exporter .json",
    loadJson: "Importer .json",
    printPdf: "Imprimer / PDF",
    feedbackBtn: "Avis",
    updatesBtn: "Mises à jour",
    proBtn: "Pro (bientôt)",
    updatesModalTitle: "Mises à jour",
    updatesModalIntro: "CutList ne fait aucune requête réseau au démarrage afin de rester 100 % hors ligne à l'atelier. Cliquez ci-dessous uniquement lorsque vous souhaitez vérifier s'il existe une nouvelle version.",
    updatesInstalledLabel: "Version installée :",
    updatesCheckBtn: "Vérifier les mises à jour",
    updatesChecking: "Vérification en cours...",
    updatesUpToDate: "Vous utilisez déjà la dernière version",
    updatesOffline: "Hors connexion ou serveur de mises à jour inaccessible. Vous pouvez continuer à travailler normalement hors ligne.",
    updatesAvailablePrefix: "Nouvelle version disponible :",
    updatesInstallBtn: "Télécharger et installer (redémarrage auto)",
    updatesInstalling: "Téléchargement et vérification de la signature en cours...",
    updatesManualHint: "Téléchargement manuel (Windows / Linux / macOS) :",
    updatesCopyLink: "Copier le lien",
    updatesInstallErrPrefix: "L'installation automatique n'a pas pu aboutir :",
    shopSettings: "Réglages atelier",
    kerf: "Trait de scie",
    trim: "Délignage",
    minOffcut: "Chute réutilisable ≥",
    minOffcutTip: "Dimension minimale (longueur et largeur) pour qu'un reste soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
    priority: "Priorité",
    minWaste: "Moins de chutes",
    simplerCuts: "Moins de coupes",
    stockTitle: "Stock bois (panneaux, massif, chutes)",
    addSheet: "+ Panneau / planche",
    addOffcut: "+ Chute",
    stockLibEmpty: "Aucun stock enregistré",
    stockLibPlaceholder: "Stocks enregistrés",
    stockLoad: "Charger",
    stockLoadTip: "Remplacer le stock du projet par ce stock enregistré",
    stockAppendTip: "Ajouter les planches/panneaux de ce stock au projet en cours",
    stockSaveBtn: "Sauver stock",
    stockResetBtn: "Vider (0)",
    stockResetTip: "Remettre le stock du projet à zéro (les stocks enregistrés sont conservés)",
    stockManageBtn: "Gérer",
    applyCutBtn: "Appliquer au stock",
    applyCutTitle: "Mettre à jour le stock après découpe",
    applyCutIntro: "Vérifiez les modifications sur votre stock avant d'appliquer :",
    applyCutNoFinite: "Tous les panneaux utilisés sont en quantité illimitée (∞), aucune ligne ne sera déduite.",
    applyCutDeductTitle: "Matière consommée (quantités finies)",
    applyCutRemain: "restant",
    applyCutExhausted: "épuisé",
    applyCutAddOffcuts: "Réinjecter les chutes réutilisables dans le stock",
    applyCutSaveLibLabel: "Mettre aussi à jour un stock enregistré :",
    applyCutSaveLibNone: "Projet courant uniquement (ne pas modifier la bibliothèque)",
    applyCutConfirm: "Appliquer",
    applyCutDoneToast: "Stock mis à jour après découpe",
    stockSaveModalTitle: "Enregistrer un stock de bois",
    stockSaveNameLabel: "Nom du stock",
    stockSavePlaceholder: "Ex. Panneaux atelier, Pin massif raboté, Chutes CP 18 mm",
    stockSaveUpdate: "Mettre à jour le stock sélectionné",
    stockSaveAsNew: "Enregistrer comme nouveau stock",
    stockSavedToast: "Stock enregistré dans la bibliothèque",
    stockLoadedToast: "Stock enregistré chargé dans le projet",
    stockAppendedToast: "Stock ajouté au projet en cours",
    stockClearedToast: "Stock du projet remis à zéro (vos stocks enregistrés sont conservés)",
    stockDeletedToast: "Stock supprimé",
    stockRenamedToast: "Stock renommé",
    stockEmptyWarn: "Ajoutez au moins un panneau, une planche ou une chute avant d'enregistrer un stock.",
    stockNameReqWarn: "Veuillez saisir un nom pour ce stock.",
    stocksModalTitle: "Bibliothèque de stocks bois",
    stocksModalEmpty: "Aucun stock enregistré pour le moment. Saisissez vos panneaux, planches massif (surfaces capables) ou chutes puis cliquez sur « Sauver stock » pour les rappeler sur vos prochains projets.",
    projectsModalTitle: "Projets enregistrés",
    projectsModalEmpty: "Aucun projet enregistré pour le moment. Cliquez sur « Enregistrer » (Ctrl/Cmd+S) pour conserver vos projets et les rouvrir ou les dupliquer comme base.",
    projectsSaveAs: "Enregistrer sous...",
    projectsSaveAsPlaceholder: "Nom de la copie du projet",
    projectsSearchPlaceholder: "Filtrer les projets...",
    projectsOpen: "Ouvrir",
    projectsDuplicate: "Dupliquer comme base",
    projectsRename: "Renommer",
    projectsDelete: "Supprimer",
    projectsConfirmDelete: "Confirmer ?",
    projectsActiveTag: "Ouvert",
    projectsSavedToast: "Projet enregistré",
    projectsOpenedToast: "Projet ouvert",
    projectsDuplicatedToast: "Copie ouverte comme nouveau projet (original intact)",
    projectsDeletedToast: "Projet supprimé",
    projectsRenamedToast: "Projet renommé",
    projectsDirLabel: "Dossier local :",
    projectsBrowserHint: "Stockés localement dans votre navigateur. Exportez en .json pour sauvegarder un fichier.",
    partsTitle: "Pièces à découper",
    addPart: "+ Pièce",
    pasteCsv: "Coller CSV",
    colName: "Nom",
    colLen: "Longueur",
    colWid: "Largeur",
    colQty: "Qté",
    colPrice: "Prix",
    colFlags: "Options",
    colBanding: "Chants",
    grainTip: "Panneau ou planche avec sens du fil (le long de la longueur)",
    offcutTip: "Chute existante en stock (utilisée en priorité)",
    rotTip: "Autoriser la rotation à 90° (fil libre)",
    dupTip: "Dupliquer",
    delTip: "Supprimer",
    qtyTip: "0 ou vide = stock illimité",
    mathTip: "Calculs directs acceptés : ex. 800 - 36 ou (1200 - 3*18) / 2",
    unlimited: "∞",
    kpiSheets: "Panneaux",
    kpiEff: "Rendement",
    kpiCost: "Coût matière",
    kpiBanding: "Chants à plaquer",
    kpiCuts: "Coupes traversantes",
    kpiOffcuts: "Chutes exploitables",
    freshLabel: "neuf",
    offcutLabel: "chute",
    viewOverlays: "Affichage",
    showCuts: "Traits de coupe",
    showOffcuts: "Chutes",
    showBanding: "Chants",
    showGrain: "Sens du fil",
    unplacedTitle: "Certaines pièces n'ont pas pu être placées",
    emptyState: "Ajoutez au moins un panneau ou une planche en stock et une pièce pour générer un plan.",
    sheetLabel: "Panneau",
    downloadDxf: "DXF",
    addOffcutsBtn: "+ Ajouter les chutes au stock",
    cutSeqTab: "Ordre de coupe",
    partsTab: "Pièces",
    offcutsTab: "Chutes",
    cutColIdx: "#",
    cutColDir: "Coupe",
    cutColFence: "Réglage guide",
    cutColSpan: "Longueur",
    cutColPanel: "Sous-panneau",
    cutHoriz: "Long. (H)",
    cutVert: "Trans. (V)",
    cutTrim: "Délign.",
    cutTrimTop: "Délign. haut",
    cutTrimBottom: "Délign. bas",
    cutTrimLeft: "Délign. gauche",
    cutTrimRight: "Délign. droit",
    hoverHint: "Cliquez sur une coupe pour la verrouiller sur le plan, ou utilisez ← / → juste sous le panneau.",
    stepperIdle: "Parcourir les coupes :",
    stepperCut: "Coupe",
    stepperFence: "Guide",
    stepperPrev: "Coupe précédente",
    stepperNext: "Coupe suivante",
    stepperClear: "Effacer",
    reusableTag: "Réutilisable",
    scrapTag: "Perte",
    rotatedTag: "Pivotée",
    csvModalTitle: "Coller des pièces (CSV ou tableur)",
    csvModalHint: "Une pièce par ligne : Nom, Longueur, Largeur, Quantité (virgule, point-virgule ou tabulation).",
    csvPlaceholder: "Côté, 1600, 300, 2\nÉtagère, 764, 285, 5\nDessus, 764, 300, 2",
    csvCancel: "Annuler",
    csvImport: "Importer les pièces",
    csvEmptyWarn: "Aucune ligne valide détectée. Vérifiez les dimensions et le format.",
    savedToast: "Fichier .cutlist.json exporté",
    newProjectToast: "Nouveau projet vierge créé",
    offcutsAddedToast: "Chutes réutilisables ajoutées au stock",
    invalidJsonToast: "Fichier projet invalide",
    copiedToast: "Résumé copié dans le presse-papiers",
    printTitle: "Fiche de découpe atelier",
    printSummary: "Récapitulatif du projet",
    partsCount: "pièces",
    cutsCount: "coupes",
    stocksCount: "lignes",
    offcutBadge: "CHUTE",
    grainBadge: "FIL",
    proModalTitle: "CutList Bureau hors ligne (sans abonnement)",
    proModalIntro:
      "Le cœur de CutList reste gratuit, rapide et 100 % local dans votre navigateur. Une version bureau hors ligne autonome (Windows, Linux, macOS) inclut :",
    proItems: [
      "Application bureau 100 % hors ligne (Windows, Linux, macOS) avec moteur natif Rust",
      "Enregistrement local sur disque de vos projets et de vos stocks bois nommés (panneaux, massif, chutes)",
      "Fiches atelier imprimables, ordre de coupe pas-à-pas et export DXF",
      "Sans compte et sans abonnement, vos fichiers restent en .json lisible sur votre ordinateur",
    ],
    proModalCta: "Il vous manque une fonction précise à l'atelier ? Partagez votre retour via le bouton Avis.",
    feedbackModalTitle: "Votre avis compte",
    feedbackModalBody:
      "CutList est développé de façon indépendante pour de vrais ateliers. Qu'est-ce qui vous a gêné ou quelle fonction manque pour votre prochain meuble ?",
    copySummaryBtn: "Copier le résumé du projet",
    closeBtn: "Fermer",
    okBtn: "Valider",
    cancelBtn: "Annuler",
    defaultNewName: "Nouveau projet",
    defaultNewSheet: "Contreplaqué 18 mm",
    defaultNewPart: "Pièce 1",
    copySuffix: "(copie)",
    storageErrPrefix: "Erreur de stockage :",
    solverErrPrefix: "Erreur du solveur :",
  },
};

const UNPLACED_FR = {
  "No stock sheets configured": "Aucun panneau ou planche en stock configuré",
  "Stock sheet quantity exhausted": "Quantité de panneaux ou planches en stock épuisée",
  "Exceeds sheet length along locked grain direction": "Dépasse la longueur du panneau dans le sens du fil verrouillé",
  "Larger than usable area of all available stock sheets": "Plus grande que la zone utile de tous les panneaux disponibles",
  "Does not fit usable sheet bounds": "Ne rentre pas dans la zone utile du panneau",
};

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function unitSuffixFor(unit) {
  if (unit === "imperial") return '"';
  if (unit === "cm") return "cm";
  return "mm";
}

function normalizeUnit(u) {
  if (u === "imperial") return "imperial";
  if (u === "cm") return "cm";
  return "metric";
}

function formatIsoDate(iso, lang) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(lang === "fr" ? "fr-FR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (_) {
    return iso;
  }
}

function downloadText(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// =============================================================================
// Default browser `localStorage` persistence backend (used by Web `Main.purs`)
// =============================================================================

function readBucket(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function writeBucket(storageKey, mapObj) {
  localStorage.setItem(storageKey, JSON.stringify(mapObj));
}

function listBucketEntries(storageKey) {
  const bucket = readBucket(storageKey);
  return Object.values(bucket)
    .map((item) => ({
      id: String(item.id || ""),
      name: String(item.name || ""),
      updatedAt: String(item.updatedAt || ""),
      summary: String(item.summary || ""),
    }))
    .filter((e) => e.id.length > 0)
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
}

function loadBucketEntry(storageKey, id) {
  const bucket = readBucket(storageKey);
  const item = bucket[id];
  if (!item) {
    return {
      found: false,
      entry: { id: "", name: "", updatedAt: "", summary: "" },
      payload: "",
    };
  }
  return {
    found: true,
    entry: {
      id: String(item.id || id),
      name: String(item.name || ""),
      updatedAt: String(item.updatedAt || ""),
      summary: String(item.summary || ""),
    },
    payload: String(item.payload || ""),
  };
}

function saveBucketEntry(storageKey, prefix, inp) {
  const bucket = readBucket(storageKey);
  const id = inp.id && inp.id.trim().length > 0 ? inp.id.trim() : uid(prefix);
  const updatedAt = new Date().toISOString();
  const entry = {
    id,
    name: String(inp.name || "").trim() || id,
    updatedAt,
    summary: String(inp.summary || ""),
  };
  bucket[id] = { ...entry, payload: String(inp.payload || "") };
  writeBucket(storageKey, bucket);
  return entry;
}

function deleteBucketEntry(storageKey, id) {
  const bucket = readBucket(storageKey);
  if (!(id in bucket)) return false;
  delete bucket[id];
  writeBucket(storageKey, bucket);
  return true;
}

export const makeBrowserStorage = () => ({
  listProjects: (onOk) => (onErr) => () => {
    try {
      onOk(listBucketEntries(PROJECTS_KEY))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  loadProject: (id) => (onOk) => (onErr) => () => {
    try {
      onOk(loadBucketEntry(PROJECTS_KEY, id))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  saveProject: (inp) => (onOk) => (onErr) => () => {
    try {
      onOk(saveBucketEntry(PROJECTS_KEY, "proj", inp))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  deleteProject: (id) => (onOk) => (onErr) => () => {
    try {
      onOk(deleteBucketEntry(PROJECTS_KEY, id))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  listStocks: (onOk) => (onErr) => () => {
    try {
      onOk(listBucketEntries(STOCKS_KEY))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  loadStock: (id) => (onOk) => (onErr) => () => {
    try {
      onOk(loadBucketEntry(STOCKS_KEY, id))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  saveStock: (inp) => (onOk) => (onErr) => () => {
    try {
      onOk(saveBucketEntry(STOCKS_KEY, "stk", inp))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  deleteStock: (id) => (onOk) => (onErr) => () => {
    try {
      onOk(deleteBucketEntry(STOCKS_KEY, id))();
    } catch (e) {
      onErr(String(e))();
    }
  },
  getDataDir: (onOk) => (_onErr) => () => {
    onOk("")();
  },
});

// =============================================================================
// Shared CutList UI (mounts identically on Web and Desktop)
// =============================================================================

export const mountApp = (api) => () => {
  if (typeof document === "undefined") {
    return;
  }

  const callCompute = (inp) =>
    new Promise((resolve, reject) => {
      api.computePlanAsync(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
    });

  const store = {
    listProjects: () =>
      new Promise((resolve, reject) => {
        api.storage.listProjects((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    loadProject: (id) =>
      new Promise((resolve, reject) => {
        api.storage.loadProject(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    saveProject: (inp) =>
      new Promise((resolve, reject) => {
        api.storage.saveProject(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    deleteProject: (id) =>
      new Promise((resolve, reject) => {
        api.storage.deleteProject(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    listStocks: () =>
      new Promise((resolve, reject) => {
        api.storage.listStocks((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    loadStock: (id) =>
      new Promise((resolve, reject) => {
        api.storage.loadStock(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    saveStock: (inp) =>
      new Promise((resolve, reject) => {
        api.storage.saveStock(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    deleteStock: (id) =>
      new Promise((resolve, reject) => {
        api.storage.deleteStock(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
    getDataDir: () =>
      new Promise((resolve, reject) => {
        api.storage.getDataDir((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
      }),
  };

  const presets = api.getPresets(undefined);

  function presetToState(preset, lang) {
    return {
      lang: lang || "en",
      unit: normalizeUnit(preset.unit),
      projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
      activeProjectId: "",
      activeStockId: "",
      dirty: false,
      settings: { ...preset.settings },
      stocks: preset.stocks.map((s) => ({ ...s })),
      parts: preset.parts.map((p) => ({ ...p, banding: { ...p.banding } })),
      render: {
        showCuts: true,
        showOffcuts: true,
        showBanding: true,
        showGrain: true,
      },
      activeTabs: {},
      selectedCuts: {},
    };
  }

  function blankProjectState(lang, unit) {
    const isImp = unit === "imperial";
    const dict = I18N[lang] || I18N.en;
    return {
      lang,
      unit,
      projectName: dict.defaultNewName,
      activeProjectId: "",
      activeStockId: "",
      dirty: true,
      settings: {
        kerf: 32,
        trim: 0,
        trimOffcuts: false,
        minOffcutDim: isImp ? 1524 : 1500,
        prioritizeCutSimplicity: false,
      },
      stocks: [
        {
          id: uid("sheet"),
          label: isImp ? 'Plywood 3/4" (4x8)' : dict.defaultNewSheet,
          length: isImp ? 24384 : 24400,
          width: isImp ? 12192 : 12200,
          qty: 0,
          cost: 60,
          hasGrain: true,
          isOffcut: false,
        },
      ],
      parts: [
        {
          id: uid("part"),
          label: dict.defaultNewPart,
          length: isImp ? 6096 : 8000,
          width: isImp ? 3048 : 4000,
          qty: 2,
          canRotate: true,
          banding: { top: false, bottom: false, left: false, right: false },
        },
      ],
      render: {
        showCuts: true,
        showOffcuts: true,
        showBanding: true,
        showGrain: true,
      },
      activeTabs: {},
      selectedCuts: {},
    };
  }

  function loadInitialState() {
    const defaultLang = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.stocks) && Array.isArray(parsed.parts) && parsed.settings) {
          return {
            lang: parsed.lang === "fr" ? "fr" : "en",
            unit: normalizeUnit(parsed.unit),
            projectName: parsed.projectName || (parsed.lang === "fr" ? "Mon projet" : "My Cutlist"),
            activeProjectId: typeof parsed.activeProjectId === "string" ? parsed.activeProjectId : "",
            activeStockId: typeof parsed.activeStockId === "string" ? parsed.activeStockId : "",
            dirty: false,
            settings: parsed.settings,
            stocks: parsed.stocks,
            parts: parsed.parts,
            render: parsed.render || { showCuts: true, showOffcuts: true, showBanding: true, showGrain: true },
            activeTabs: {},
            selectedCuts: {},
          };
        }
      }
    } catch (_) {
      // Ignore corrupt storage
    }
    return presetToState(presets[0], defaultLang);
  }

  let state = loadInitialState();
  let lastResult = null;
  let lastSolveMs = 0;
  let solveSeq = 0;
  let savedProjects = [];
  let savedStocks = [];
  let dataDir = "";

  const t = (key) => (I18N[state.lang] || I18N.en)[key] || key;

  function translateReason(reason) {
    if (state.lang === "fr" && UNPLACED_FR[reason]) {
      return UNPLACED_FR[reason];
    }
    return reason;
  }

  function markDirty() {
    if (!state.dirty) {
      state.dirty = true;
      updateSaveButtonBadge();
    }
  }

  function updateSaveButtonBadge() {
    const btn = document.getElementById("btn-save-project");
    if (btn) {
      btn.textContent = `${t("saveProject")}${state.dirty ? " •" : ""}`;
      btn.classList.toggle("is-dirty", Boolean(state.dirty));
    }
    const projBtn = document.getElementById("btn-open-projects");
    if (projBtn) {
      projBtn.textContent = `${t("projectsBtn")} (${savedProjects.length})`;
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          unit: state.unit,
          projectName: state.projectName,
          activeProjectId: state.activeProjectId,
          activeStockId: state.activeStockId,
          settings: state.settings,
          stocks: state.stocks,
          parts: state.parts,
          render: state.render,
        })
      );
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("visible"), 2400);
  }

  function currentSolveInput() {
    return {
      unit: state.unit,
      settings: state.settings,
      stocks: state.stocks,
      parts: state.parts,
      render: {
        ...state.render,
        trimPrefix: state.lang === "fr" ? "D" : "T",
      },
    };
  }

  function buildProjectSummary() {
    const totalParts = state.parts.reduce((acc, p) => acc + Math.max(0, Number(p.qty) || 0), 0);
    const totalStocks = state.stocks.length;
    return `${totalParts} ${t("partsCount")} · ${totalStocks} ${t("stocksCount")}`;
  }

  function buildStockSummary(stocks) {
    const offcuts = stocks.filter((s) => s.isOffcut).length;
    const sheets = stocks.length - offcuts;
    if (offcuts > 0 && sheets > 0) {
      return `${sheets} + ${offcuts} ${t("offcutLabel")}`;
    }
    if (offcuts > 0) {
      return `${offcuts} ${t("offcutLabel")}`;
    }
    return `${sheets} ${t("stocksCount")}`;
  }

  function serializeProjectPayload() {
    return JSON.stringify(
      {
        version: 1,
        projectName: state.projectName,
        unit: state.unit,
        settings: state.settings,
        stocks: state.stocks,
        parts: state.parts,
      },
      null,
      2
    );
  }

  function serializeStockPayload(name, stocks) {
    return JSON.stringify(
      {
        version: 1,
        name,
        unit: state.unit,
        stocks,
      },
      null,
      2
    );
  }

  function cloneStocksFreshIds(stocks) {
    return stocks.map((s) => ({
      id: uid(s.isOffcut ? "offcut" : "sheet"),
      label: String(s.label || ""),
      length: Number(s.length) || 0,
      width: Number(s.width) || 0,
      qty: Number(s.qty) || 0,
      cost: Number(s.cost) || 0,
      hasGrain: Boolean(s.hasGrain),
      isOffcut: Boolean(s.isOffcut),
    }));
  }

  function cutStepBadge(c) {
    if (c.isTrim) {
      return `${state.lang === "fr" ? "D" : "T"}${c.seqNum}`;
    }
    return `#${c.seqNum}`;
  }

  function cutKindLabel(c) {
    if (c.isTrim) {
      if (c.seqNum === 1) return t("cutTrimTop");
      if (c.seqNum === 2) return t("cutTrimBottom");
      if (c.seqNum === 3) return t("cutTrimLeft");
      if (c.seqNum === 4) return t("cutTrimRight");
      return t("cutTrim");
    }
    return c.orientation === "horizontal" ? t("cutHoriz") : t("cutVert");
  }

  async function refreshLibraries() {
    try {
      const [projs, stks, dir] = await Promise.all([
        store.listProjects(),
        store.listStocks(),
        store.getDataDir(),
      ]);
      savedProjects = Array.isArray(projs) ? projs : [];
      savedStocks = Array.isArray(stks) ? stks : [];
      dataDir = typeof dir === "string" ? dir : "";
      if (state.activeStockId && !savedStocks.some((s) => s.id === state.activeStockId)) {
        state.activeStockId = "";
      }
      if (state.activeProjectId && !savedProjects.some((p) => p.id === state.activeProjectId)) {
        state.activeProjectId = "";
      }
      updateSaveButtonBadge();
      renderStockLibraryBar();
    } catch (err) {
      showToast(`${t("storageErrPrefix")} ${err.message}`);
    }
  }

  async function saveCurrentProject(asNewName) {
    const targetName =
      typeof asNewName === "string" && asNewName.trim().length > 0
        ? asNewName.trim()
        : (state.projectName || "").trim() || t("defaultNewName");
    const targetId = typeof asNewName === "string" ? "" : state.activeProjectId || "";
    state.projectName = targetName;
    try {
      const saved = await store.saveProject({
        id: targetId,
        name: targetName,
        summary: buildProjectSummary(),
        payload: serializeProjectPayload(),
      });
      state.activeProjectId = saved.id;
      state.dirty = false;
      persistState();
      savedProjects = await store.listProjects();
      renderHeader();
      showToast(`${t("projectsSavedToast")} : ${saved.name}`);
      return saved;
    } catch (err) {
      showToast(`${t("storageErrPrefix")} ${err.message}`);
      return null;
    }
  }

  async function openSavedProject(id, asCopy) {
    try {
      const loaded = await store.loadProject(id);
      if (!loaded || !loaded.found) {
        showToast(t("invalidJsonToast"));
        return false;
      }
      const data = JSON.parse(loaded.payload);
      if (!Array.isArray(data.stocks) || !Array.isArray(data.parts)) {
        throw new Error("Invalid project payload");
      }
      const baseName = loaded.entry.name || data.projectName || t("defaultNewName");
      state.unit = normalizeUnit(data.unit);
      state.projectName = asCopy ? `${baseName} ${t("copySuffix")}` : baseName;
      state.activeProjectId = asCopy ? "" : loaded.entry.id;
      state.activeStockId = "";
      state.dirty = Boolean(asCopy);
      if (data.settings) {
        state.settings = { ...state.settings, ...data.settings };
      }
      state.stocks = data.stocks.map((s) => ({ ...s }));
      state.parts = data.parts.map((p) => ({
        ...p,
        banding: p.banding ? { ...p.banding } : { top: false, bottom: false, left: false, right: false },
      }));
      state.selectedCuts = {};
      state.activeTabs = {};
      renderAll();
      showToast(asCopy ? t("projectsDuplicatedToast") : `${t("projectsOpenedToast")} : ${state.projectName}`);
      return true;
    } catch (_) {
      showToast(t("invalidJsonToast"));
      return false;
    }
  }

  async function loadSavedStockIntoProject(stockId, mode) {
    if (!stockId) return false;
    try {
      const loaded = await store.loadStock(stockId);
      if (!loaded || !loaded.found) return false;
      const data = JSON.parse(loaded.payload);
      if (!Array.isArray(data.stocks)) return false;
      const cloned = cloneStocksFreshIds(data.stocks);
      if (mode === "append") {
        state.stocks.push(...cloned);
        showToast(`${t("stockAppendedToast")} (${loaded.entry.name})`);
      } else {
        state.stocks = cloned;
        state.activeStockId = loaded.entry.id;
        showToast(`${t("stockLoadedToast")} (${loaded.entry.name})`);
      }
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
      return true;
    } catch (err) {
      showToast(`${t("storageErrPrefix")} ${err.message}`);
      return false;
    }
  }

  function recomputeAndRenderOutput() {
    persistState();
    const mySeq = ++solveSeq;
    const t0 = performance.now();
    callCompute(currentSolveInput())
      .then((res) => {
        if (mySeq !== solveSeq) return;
        lastResult = res;
        lastSolveMs = Math.max(0.1, performance.now() - t0);
        renderOutputPane();
      })
      .catch((err) => {
        if (mySeq !== solveSeq) return;
        showToast(`${t("solverErrPrefix")} ${err.message}`);
      });
  }

  function exportCurrentProjectJson() {
    const slug =
      (state.projectName || "cutlist")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "cutlist";
    downloadText(`${slug}.cutlist.json`, serializeProjectPayload(), "application/json");
    showToast(t("savedToast"));
  }

  function triggerImportJsonFile() {
    const fileInput = document.getElementById("input-load-json");
    if (fileInput) {
      fileInput.value = "";
      fileInput.click();
    }
  }

  function renderHeader() {
    const el = document.getElementById("app-header");
    if (!el) return;
    const presetButtons = presets
      .map(
        (pr) =>
          `<button class="chip-btn" data-preset="${esc(pr.id)}" title="${esc(state.lang === "fr" ? pr.descFr : pr.descEn)}">${esc(
            state.lang === "fr" ? pr.nameFr : pr.nameEn
          )}</button>`
      )
      .join("");

    const badgeText = api.isDesktop ? t("desktopBadge") : t("noAccount");

    el.innerHTML = `
      <div class="header-left">
        <div class="brand">
          <img class="brand-logo" src="./icon.svg" alt="" aria-hidden="true" width="38" height="38" />
          <div>
            <div class="brand-row">
              <h1>CutList</h1>
              <input class="project-name-input" id="project-name-input" type="text" value="${esc(state.projectName)}" placeholder="${esc(
      t("projectPlaceholder")
    )}" aria-label="${esc(t("projectPlaceholder"))}" />
            </div>
            <p class="brand-sub">${esc(t("subtitle"))} · <span class="badge-soft">${esc(badgeText)}</span></p>
          </div>
        </div>
      </div>
      <div class="header-right">
        <div class="preset-group">
          <button class="chip-btn chip-new" id="btn-new-project">+ ${esc(t("newProject"))}</button>
          <span class="group-label">${esc(t("presets"))}:</span>
          ${presetButtons}
        </div>
        <div class="segmented" role="group" aria-label="Unit system">
          <button class="${state.unit === "metric" ? "active" : ""}" data-unit="metric">mm</button>
          <button class="${state.unit === "cm" ? "active" : ""}" data-unit="cm">cm</button>
          <button class="${state.unit === "imperial" ? "active" : ""}" data-unit="imperial">in</button>
        </div>
        <div class="segmented" role="group" aria-label="Language">
          <button class="${state.lang === "en" ? "active" : ""}" data-lang="en">EN</button>
          <button class="${state.lang === "fr" ? "active" : ""}" data-lang="fr">FR</button>
        </div>
        <div class="header-actions">
          <button class="btn-secondary ${state.dirty ? "is-dirty" : ""}" id="btn-save-project" title="Ctrl/Cmd+S">${esc(t("saveProject"))}${
      state.dirty ? " •" : ""
    }</button>
          <button class="btn-secondary" id="btn-open-projects">${esc(t("projectsBtn"))} (${savedProjects.length})</button>
          <button class="btn-primary" id="btn-print">${esc(t("printPdf"))}</button>
          <button class="btn-ghost" id="btn-feedback">${esc(t("feedbackBtn"))}</button>
          ${
            api.isDesktop && globalThis.__CUTLIST_UPDATER__
              ? `<button class="btn-ghost" id="btn-updates">${esc(t("updatesBtn"))}</button>`
              : api.isDesktop
              ? ""
              : `<button class="btn-pro" id="btn-pro">${esc(t("proBtn"))}</button>`
          }
          <input type="file" id="input-load-json" accept=".json,application/json" hidden />
        </div>
      </div>
    `;

    el.querySelector("#project-name-input")?.addEventListener("input", (ev) => {
      state.projectName = ev.target.value;
      const printHeading = document.querySelector(".print-header h1");
      if (printHeading) {
        printHeading.textContent = `${t("printTitle")} · ${state.projectName}`;
      }
      markDirty();
      persistState();
    });

    el.querySelector("#btn-new-project")?.addEventListener("click", () => {
      state = blankProjectState(state.lang, state.unit);
      renderAll();
      showToast(t("newProjectToast"));
    });

    el.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = presets.find((p) => p.id === btn.dataset.preset);
        if (found) {
          state = presetToState(found, state.lang);
          renderAll();
        }
      });
    });

    el.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.unit = normalizeUnit(btn.dataset.unit);
        markDirty();
        renderAll();
      });
    });

    el.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        renderAll();
      });
    });

    el.querySelector("#btn-save-project")?.addEventListener("click", () => {
      saveCurrentProject();
    });

    el.querySelector("#btn-open-projects")?.addEventListener("click", openProjectsModal);

    const fileInput = el.querySelector("#input-load-json");
    fileInput?.addEventListener("change", (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (!Array.isArray(data.stocks) || !Array.isArray(data.parts)) {
            throw new Error("Invalid");
          }
          state.unit = normalizeUnit(data.unit);
          state.projectName = data.projectName || file.name.replace(/\.cutlist\.json$/i, "").replace(/\.json$/i, "");
          state.activeProjectId = "";
          state.activeStockId = "";
          state.dirty = true;
          if (data.settings) state.settings = { ...state.settings, ...data.settings };
          state.stocks = data.stocks;
          state.parts = data.parts;
          renderAll();
        } catch (_) {
          showToast(t("invalidJsonToast"));
        }
      };
      reader.readAsText(file);
    });

    el.querySelector("#btn-print")?.addEventListener("click", () => window.print());
    el.querySelector("#btn-feedback")?.addEventListener("click", openFeedbackModal);
    el.querySelector("#btn-updates")?.addEventListener("click", openUpdatesModal);
    el.querySelector("#btn-pro")?.addEventListener("click", openProModal);
  }

  function renderStockLibraryBar() {
    const bar = document.getElementById("stock-lib-bar");
    if (!bar) return;

    const optionsHtml =
      savedStocks.length === 0
        ? `<option value="">${esc(t("stockLibEmpty"))}</option>`
        : `<option value="">${esc(t("stockLibPlaceholder"))} (${savedStocks.length})</option>` +
          savedStocks
            .map(
              (s) =>
                `<option value="${esc(s.id)}" ${state.activeStockId === s.id ? "selected" : ""}>${esc(s.name)}${
                  s.summary ? ` (${esc(s.summary)})` : ""
                }</option>`
            )
            .join("");

    bar.innerHTML = `
      <div class="stock-lib-row">
        <select class="stock-lib-select" id="stock-lib-select" ${savedStocks.length === 0 ? "disabled" : ""}>
          ${optionsHtml}
        </select>
        <button class="btn-mini" id="btn-stock-load" title="${esc(t("stockLoadTip"))}" ${savedStocks.length === 0 ? "disabled" : ""}>${esc(
      t("stockLoad")
    )}</button>
        <button class="btn-mini" id="btn-stock-append" title="${esc(t("stockAppendTip"))}" ${savedStocks.length === 0 ? "disabled" : ""}>+</button>
      </div>
      <div class="stock-lib-actions">
        <button class="btn-mini btn-mini-accent" id="btn-stock-save">${esc(t("stockSaveBtn"))}</button>
        <button class="btn-mini" id="btn-stock-reset" title="${esc(t("stockResetTip"))}">${esc(t("stockResetBtn"))}</button>
        <button class="btn-mini" id="btn-stock-manage">${esc(t("stockManageBtn"))} (${savedStocks.length})</button>
      </div>
    `;

    const sel = bar.querySelector("#stock-lib-select");
    const getSelectedId = () => sel?.value || "";

    bar.querySelector("#btn-stock-load")?.addEventListener("click", () => {
      const id = getSelectedId();
      if (id) loadSavedStockIntoProject(id, "replace");
    });

    bar.querySelector("#btn-stock-append")?.addEventListener("click", () => {
      const id = getSelectedId();
      if (id) loadSavedStockIntoProject(id, "append");
    });

    bar.querySelector("#btn-stock-save")?.addEventListener("click", openSaveStockModal);

    bar.querySelector("#btn-stock-reset")?.addEventListener("click", () => {
      state.stocks = [];
      state.activeStockId = "";
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
      showToast(t("stockClearedToast"));
    });

    bar.querySelector("#btn-stock-manage")?.addEventListener("click", openManageStocksModal);
  }

  function renderSidebar() {
    const el = document.getElementById("sidebar");
    if (!el) return;
    const unitSuffix = unitSuffixFor(state.unit);
    const fBare = (d) => api.formatDimBare(state.unit)(d);

    const stockRows = state.stocks
      .map(
        (s, idx) => `
      <tr data-stock-idx="${idx}" class="${s.isOffcut ? "row-offcut" : ""}">
        <td>
          <input class="in-text" type="text" data-sf="label" value="${esc(s.label)}" />
        </td>
        <td><input class="in-dim" type="text" data-sf="length" value="${esc(fBare(s.length))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-dim" type="text" data-sf="width" value="${esc(fBare(s.width))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-qty" type="number" min="0" data-sf="qty" value="${s.qty > 0 ? s.qty : ""}" placeholder="${esc(t("unlimited"))}" title="${esc(
          t("qtyTip")
        )}" /></td>
        <td><input class="in-cost" type="number" min="0" step="0.5" data-sf="cost" value="${s.cost}" /></td>
        <td class="cell-actions">
          <button class="icon-toggle ${s.hasGrain ? "on" : ""}" data-stoggle="hasGrain" title="${esc(t("grainTip"))}">▤</button>
          <button class="icon-toggle ${s.isOffcut ? "on-green" : ""}" data-stoggle="isOffcut" title="${esc(t("offcutTip"))}">♻</button>
          <button class="icon-del" data-sdel="${idx}" title="${esc(t("delTip"))}">×</button>
        </td>
      </tr>
    `
      )
      .join("");

    const partRows = state.parts
      .map(
        (p, idx) => `
      <tr data-part-idx="${idx}">
        <td><input class="in-text" type="text" data-pf="label" value="${esc(p.label)}" /></td>
        <td><input class="in-dim" type="text" data-pf="length" value="${esc(fBare(p.length))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-dim" type="text" data-pf="width" value="${esc(fBare(p.width))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-qty" type="number" min="1" data-pf="qty" value="${p.qty}" /></td>
        <td class="cell-banding">
          <div class="band-box" title="${esc(t("colBanding"))}">
            <button class="band-edge band-top ${p.banding.top ? "on" : ""}" data-band="top" aria-label="Top edge"></button>
            <button class="band-edge band-right ${p.banding.right ? "on" : ""}" data-band="right" aria-label="Right edge"></button>
            <button class="band-edge band-bottom ${p.banding.bottom ? "on" : ""}" data-band="bottom" aria-label="Bottom edge"></button>
            <button class="band-edge band-left ${p.banding.left ? "on" : ""}" data-band="left" aria-label="Left edge"></button>
          </div>
        </td>
        <td class="cell-actions">
          <button class="icon-toggle ${p.canRotate ? "on" : ""}" data-ptoggle="canRotate" title="${esc(t("rotTip"))}">↻</button>
          <button class="icon-dup" data-pdup="${idx}" title="${esc(t("dupTip"))}">⧉</button>
          <button class="icon-del" data-pdel="${idx}" title="${esc(t("delTip"))}">×</button>
        </td>
      </tr>
    `
      )
      .join("");

    el.innerHTML = `
      <section class="panel-card">
        <div class="card-head">
          <h2>${esc(t("shopSettings"))}</h2>
        </div>
        <div class="settings-grid">
          <label>
            <span>${esc(t("kerf"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set-kerf" value="${esc(fBare(state.settings.kerf))}" />
          </label>
          <label>
            <span>${esc(t("trim"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set-trim" value="${esc(fBare(state.settings.trim))}" />
          </label>
          <label title="${esc(t("minOffcutTip"))}">
            <span>${esc(t("minOffcut"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set-min-offcut" value="${esc(fBare(state.settings.minOffcutDim))}" title="${esc(t("minOffcutTip"))}" />
          </label>
          <label>
            <span>${esc(t("priority"))}</span>
            <select id="set-priority">
              <option value="waste" ${!state.settings.prioritizeCutSimplicity ? "selected" : ""}>${esc(t("minWaste"))}</option>
              <option value="cuts" ${state.settings.prioritizeCutSimplicity ? "selected" : ""}>${esc(t("simplerCuts"))}</option>
            </select>
          </label>
        </div>
      </section>

      <section class="panel-card">
        <div class="card-head">
          <h2>${esc(t("stockTitle"))}</h2>
          <div class="head-btns">
            <button class="btn-mini" id="btn-add-sheet">${esc(t("addSheet"))}</button>
            <button class="btn-mini btn-mini-green" id="btn-add-offcut">${esc(t("addOffcut"))}</button>
          </div>
        </div>
        <div class="stock-lib-bar" id="stock-lib-bar"></div>
        <div class="table-wrap">
          <table class="edit-table">
            <thead>
              <tr>
                <th>${esc(t("colName"))}</th>
                <th>${esc(t("colLen"))}</th>
                <th>${esc(t("colWid"))}</th>
                <th>${esc(t("colQty"))}</th>
                <th>${esc(t("colPrice"))}</th>
                <th>${esc(t("colFlags"))}</th>
              </tr>
            </thead>
            <tbody>${stockRows}</tbody>
          </table>
        </div>
      </section>

      <section class="panel-card">
        <div class="card-head">
          <h2>${esc(t("partsTitle"))}</h2>
          <div class="head-btns">
            <button class="btn-mini" id="btn-paste-csv">${esc(t("pasteCsv"))}</button>
            <button class="btn-mini btn-mini-accent" id="btn-add-part">${esc(t("addPart"))}</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="edit-table">
            <thead>
              <tr>
                <th>${esc(t("colName"))}</th>
                <th>${esc(t("colLen"))}</th>
                <th>${esc(t("colWid"))}</th>
                <th>${esc(t("colQty"))}</th>
                <th>${esc(t("colBanding"))}</th>
                <th>${esc(t("colFlags"))}</th>
              </tr>
            </thead>
            <tbody>${partRows}</tbody>
          </table>
        </div>
      </section>
    `;

    renderStockLibraryBar();

    // Bind shop settings (live recompute without re-rendering sidebar so focus stays intact)
    const bindDimSetting = (selector, field) => {
      const inp = el.querySelector(selector);
      inp?.addEventListener("input", () => {
        const parsed = api.parseDim(state.unit)(inp.value);
        if (parsed >= 0) {
          inp.classList.remove("invalid");
          state.settings[field] = parsed;
          markDirty();
          recomputeAndRenderOutput();
        } else {
          inp.classList.add("invalid");
        }
      });
      inp?.addEventListener("blur", () => {
        if (!inp.classList.contains("invalid")) {
          inp.value = api.formatDimBare(state.unit)(state.settings[field]);
        }
      });
    };
    bindDimSetting("#set-kerf", "kerf");
    bindDimSetting("#set-trim", "trim");
    bindDimSetting("#set-min-offcut", "minOffcutDim");

    el.querySelector("#set-priority")?.addEventListener("change", (ev) => {
      state.settings.prioritizeCutSimplicity = ev.target.value === "cuts";
      markDirty();
      recomputeAndRenderOutput();
    });

    // Add stock / offcut
    el.querySelector("#btn-add-sheet")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.stocks.push({
        id: uid("sheet"),
        label: isImp ? 'Plywood 3/4" (4x8)' : state.lang === "fr" ? "Contreplaqué 18 mm" : "Plywood 18mm",
        length: isImp ? 24384 : 24400,
        width: isImp ? 12192 : 12200,
        qty: 0,
        cost: 60,
        hasGrain: true,
        isOffcut: false,
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    el.querySelector("#btn-add-offcut")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.stocks.push({
        id: uid("offcut"),
        label: state.lang === "fr" ? "Chute atelier" : "Shop Offcut",
        length: isImp ? 12192 : 10000,
        width: isImp ? 6096 : 6000,
        qty: 1,
        cost: 0,
        hasGrain: false,
        isOffcut: true,
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    // Add part / CSV modal
    el.querySelector("#btn-add-part")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.parts.push({
        id: uid("part"),
        label: `${state.lang === "fr" ? "Pièce" : "Part"} ${state.parts.length + 1}`,
        length: isImp ? 6096 : 6000,
        width: isImp ? 3048 : 3000,
        qty: 1,
        canRotate: true,
        banding: { top: false, bottom: false, left: false, right: false },
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    el.querySelector("#btn-paste-csv")?.addEventListener("click", openCsvModal);

    // Stock row listeners
    el.querySelectorAll("tr[data-stock-idx]").forEach((tr) => {
      const idx = Number(tr.dataset.stockIdx);
      tr.querySelectorAll("[data-sf]").forEach((inp) => {
        const field = inp.dataset.sf;
        inp.addEventListener("input", () => {
          const stock = state.stocks[idx];
          if (!stock) return;
          if (field === "label") {
            stock.label = inp.value;
          } else if (field === "length" || field === "width") {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed > 0) {
              inp.classList.remove("invalid");
              stock[field] = parsed;
            } else {
              inp.classList.add("invalid");
              return;
            }
          } else if (field === "qty") {
            const n = parseInt(inp.value, 10);
            stock.qty = Number.isFinite(n) && n > 0 ? n : 0;
          } else if (field === "cost") {
            const c = parseFloat(inp.value);
            stock.cost = Number.isFinite(c) && c >= 0 ? c : 0;
          }
          markDirty();
          recomputeAndRenderOutput();
        });
        if (field === "length" || field === "width") {
          inp.addEventListener("blur", () => {
            const stock = state.stocks[idx];
            if (stock && !inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(stock[field]);
            }
          });
        }
      });

      tr.querySelectorAll("[data-stoggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.dataset.stoggle;
          state.stocks[idx][field] = !state.stocks[idx][field];
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });
      });

      tr.querySelector("[data-sdel]")?.addEventListener("click", () => {
        state.stocks.splice(idx, 1);
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });
    });

    // Part row listeners
    el.querySelectorAll("tr[data-part-idx]").forEach((tr) => {
      const idx = Number(tr.dataset.partIdx);
      tr.querySelectorAll("[data-pf]").forEach((inp) => {
        const field = inp.dataset.pf;
        inp.addEventListener("input", () => {
          const part = state.parts[idx];
          if (!part) return;
          if (field === "label") {
            part.label = inp.value;
          } else if (field === "length" || field === "width") {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed > 0) {
              inp.classList.remove("invalid");
              part[field] = parsed;
            } else {
              inp.classList.add("invalid");
              return;
            }
          } else if (field === "qty") {
            const n = parseInt(inp.value, 10);
            part.qty = Number.isFinite(n) && n >= 1 ? n : 1;
          }
          markDirty();
          recomputeAndRenderOutput();
        });
        if (field === "length" || field === "width") {
          inp.addEventListener("blur", () => {
            const part = state.parts[idx];
            if (part && !inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(part[field]);
            }
          });
        }
      });

      tr.querySelectorAll("[data-band]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const edge = btn.dataset.band;
          state.parts[idx].banding[edge] = !state.parts[idx].banding[edge];
          btn.classList.toggle("on", state.parts[idx].banding[edge]);
          markDirty();
          recomputeAndRenderOutput();
        });
      });

      tr.querySelectorAll("[data-ptoggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.dataset.ptoggle;
          state.parts[idx][field] = !state.parts[idx][field];
          btn.classList.toggle("on", state.parts[idx][field]);
          markDirty();
          recomputeAndRenderOutput();
        });
      });

      tr.querySelector("[data-pdup]")?.addEventListener("click", () => {
        const orig = state.parts[idx];
        state.parts.splice(idx + 1, 0, {
          ...orig,
          id: uid("part"),
          banding: { ...orig.banding },
        });
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });

      tr.querySelector("[data-pdel]")?.addEventListener("click", () => {
        state.parts.splice(idx, 1);
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });
    });
  }

  function showCutOverlayOnStage(rootEl, sIdx, cIdx) {
    const stage = rootEl.querySelector(`[data-svg-stage="${sIdx}"]`);
    const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
    if (!stage || !sheet) return;
    const layer = stage.querySelector(".cut-highlight-layer");
    if (!layer) return;
    if (cIdx > 0) {
      const cutObj = sheet.cuts.find((c) => c.index === cIdx);
      layer.innerHTML = cutObj ? cutObj.highlightOverlay : "";
    } else {
      layer.innerHTML = "";
    }
  }

  function stepSheetCut(sIdx, dir, scrollToDiagram) {
    const el = document.getElementById("output-pane");
    const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
    if (!el || !sheet || sheet.cutCount === 0) return;
    const cur = Number(state.selectedCuts?.[sIdx] || 0);
    let next = 0;
    if (dir === "next") {
      next = cur >= sheet.cutCount ? 1 : cur + 1;
    } else if (dir === "prev") {
      next = cur <= 1 ? sheet.cutCount : cur - 1;
    } else if (typeof dir === "number") {
      next = dir;
    } else {
      next = 0;
    }
    state.selectedCuts = state.selectedCuts || {};
    state.selectedCuts[sIdx] = next;
    renderOutputPane();
    if (next > 0) {
      const activeRow = el.querySelector(`.cut-step-row[data-sheet-idx="${sIdx}"][data-cut-idx="${next}"]`);
      activeRow?.scrollIntoView?.({ block: "nearest" });
      if (scrollToDiagram) {
        const card = el.querySelector(`[data-sheet-card="${sIdx}"]`);
        const rect = card?.getBoundingClientRect?.();
        if (rect && (rect.top < 56 || rect.top > window.innerHeight * 0.65)) {
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  }

  function renderOutputPane() {
    const el = document.getElementById("output-pane");
    if (!el || !lastResult) return;
    const m = lastResult.metrics;
    const effClass = m.efficiencyPct >= 75 ? "kpi-good" : m.efficiencyPct >= 55 ? "kpi-warn" : "kpi-low";

    const sheetsDetail =
      m.offcutsUsed > 0
        ? `${m.freshSheetsUsed} ${t("freshLabel")} + ${m.offcutsUsed} ${t("offcutLabel")}`
        : `${m.totalPartsPlaced}/${m.totalPartsRequested} ${t("partsCount")}`;

    const unplacedBanner =
      lastResult.unplaced.length > 0
        ? `
      <div class="alert-banner">
        <strong>${esc(t("unplacedTitle"))} (${m.totalPartsUnplaced}) :</strong>
        <ul>
          ${lastResult.unplaced
            .map(
              (u) =>
                `<li><b>${esc(u.label)}</b> (${u.qty} × ${esc(api.formatDimBare(state.unit)(u.length))} × ${esc(
                  api.formatDim(state.unit)(u.width)
                )}) : ${esc(translateReason(u.reason))}</li>`
            )
            .join("")}
        </ul>
      </div>
    `
        : "";

    const sheetsHtml =
      lastResult.sheets.length === 0
        ? `<div class="empty-state">${esc(t("emptyState"))}</div>`
        : lastResult.sheets
            .map((sh) => {
              const tab = state.activeTabs[sh.sheetIndex] || "cuts";
              const rawSel = Number(state.selectedCuts?.[sh.sheetIndex] || 0);
              const selCutIdx = rawSel >= 1 && rawSel <= sh.cutCount ? rawSel : 0;
              if (state.selectedCuts && rawSel !== selCutIdx) {
                state.selectedCuts[sh.sheetIndex] = selCutIdx;
              }
              const selCutObj = selCutIdx > 0 ? sh.cuts.find((c) => c.index === selCutIdx) : null;

              const cutRows = sh.cuts
                .map(
                  (c) => `
                <tr class="cut-step-row ${c.isTrim ? "cut-step-trim" : ""} ${selCutIdx === c.index ? "is-selected" : ""}" data-sheet-idx="${sh.sheetIndex}" data-cut-idx="${c.index}">
                  <td class="mono">${esc(cutStepBadge(c))}</td>
                  <td><span class="cut-pill ${c.isTrim ? "pill-trim" : c.orientation === "horizontal" ? "pill-h" : "pill-v"}">${esc(
                    cutKindLabel(c)
                  )}</span></td>
                  <td class="mono bold">${esc(c.fenceText)}</td>
                  <td class="mono">${esc(c.spanText)}</td>
                  <td class="mono muted">${esc(c.regionText)}</td>
                </tr>
              `
                )
                .join("");

              const realCutCount = sh.cuts.filter((c) => !c.isTrim).length;
              const stepperStatusHtml = selCutObj
                ? `<span class="stepper-badge">${esc(cutStepBadge(selCutObj))}${selCutObj.isTrim ? "" : ` / ${realCutCount}`}</span>
                   <span class="cut-pill ${selCutObj.isTrim ? "pill-trim" : selCutObj.orientation === "horizontal" ? "pill-h" : "pill-v"}">${esc(
                     cutKindLabel(selCutObj)
                   )}</span>
                   <span class="stepper-measure">${esc(t("stepperFence"))} : <strong class="mono">${esc(selCutObj.fenceText)}</strong></span>
                   <span class="mono muted small">(${esc(selCutObj.spanText)})</span>`
                : `<span class="muted small">${esc(t("stepperIdle"))} ${realCutCount} ${esc(t("cutsCount"))}</span>`;

              const partsSummary = sh.parts
                .map(
                  (p) =>
                    `<span class="part-pill">${esc(p.label)} <span class="mono">${esc(p.dimText)}</span>${
                      p.rotated ? ` <em>(${esc(t("rotatedTag"))})</em>` : ""
                    }</span>`
                )
                .join("");

              const offcutsSummary =
                sh.offcuts.length === 0
                  ? `<p class="muted">-</p>`
                  : sh.offcuts
                      .map(
                        (o) =>
                          `<span class="offcut-pill ${o.reusable ? "is-reusable" : ""}">${esc(o.dimText)} <em>${esc(
                            o.reusable ? t("reusableTag") : t("scrapTag")
                          )}</em></span>`
                      )
                      .join("");

              return `
          <article class="sheet-card" data-sheet-card="${sh.sheetIndex}">
            <div class="sheet-head">
              <div class="sheet-title">
                <span class="sheet-num">${esc(t("sheetLabel"))} #${sh.sheetIndex}</span>
                <h3>${esc(sh.stockLabel)}</h3>
                <span class="mono muted">${esc(sh.dimText)}</span>
                ${sh.isOffcut ? `<span class="tag-green">${esc(t("offcutBadge"))}</span>` : ""}
                ${sh.hasGrain ? `<span class="tag-wood">${esc(t("grainBadge"))}</span>` : ""}
              </div>
              <div class="sheet-meta">
                <span class="eff-badge">${esc(sh.efficiencyText)}</span>
                <span class="muted small">${sh.partCount} ${esc(t("partsCount"))} · ${sh.cutCount} ${esc(t("cutsCount"))}</span>
                ${
                  sh.reusableOffcuts.length > 0
                    ? `<button class="btn-mini btn-mini-green no-print" data-save-offcuts="${sh.sheetIndex}">${esc(t("addOffcutsBtn"))}</button>`
                    : ""
                }
                <button class="btn-mini no-print" data-dl-dxf="${sh.sheetIndex}">${esc(t("downloadDxf"))}</button>
              </div>
            </div>

            <div class="svg-stage" data-svg-stage="${sh.sheetIndex}">
              ${sh.svg}
            </div>

            ${
              sh.cutCount > 0
                ? `<div class="cut-stepper no-print" data-stepper-sheet="${sh.sheetIndex}">
                    <div class="stepper-controls">
                      <button class="btn-mini" data-step-dir="prev" data-step-sheet="${sh.sheetIndex}" title="${esc(t("stepperPrev"))}">←</button>
                      <button class="btn-mini" data-step-dir="next" data-step-sheet="${sh.sheetIndex}" title="${esc(t("stepperNext"))}">→</button>
                    </div>
                    <div class="stepper-info" data-stepper-info="${sh.sheetIndex}">
                      ${stepperStatusHtml}
                    </div>
                    ${
                      selCutIdx > 0
                        ? `<button class="btn-mini" data-step-dir="clear" data-step-sheet="${sh.sheetIndex}">${esc(t("stepperClear"))}</button>`
                        : ""
                    }
                  </div>`
                : ""
            }

            <div class="sheet-details">
              <div class="detail-tabs no-print">
                <button class="${tab === "cuts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="cuts">${esc(t("cutSeqTab"))} (${sh.cutCount})</button>
                <button class="${tab === "parts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="parts">${esc(t("partsTab"))} (${sh.partCount})</button>
                <button class="${tab === "offcuts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="offcuts">${esc(t("offcutsTab"))} (${sh.reusableOffcuts.length}/${sh.offcuts.length})</button>
              </div>

              <div class="tab-panel ${tab === "cuts" ? "open" : "print-show"}">
                <p class="hint-line no-print">${esc(t("hoverHint"))}</p>
                <div class="cuts-scroll-wrap">
                  <table class="cuts-table">
                    <thead>
                      <tr>
                        <th>${esc(t("cutColIdx"))}</th>
                        <th>${esc(t("cutColDir"))}</th>
                        <th>${esc(t("cutColFence"))}</th>
                        <th>${esc(t("cutColSpan"))}</th>
                        <th>${esc(t("cutColPanel"))}</th>
                      </tr>
                    </thead>
                    <tbody>${cutRows}</tbody>
                  </table>
                </div>
              </div>

              <div class="tab-panel ${tab === "parts" ? "open" : ""}">
                <div class="pills-wrap">${partsSummary}</div>
              </div>

              <div class="tab-panel ${tab === "offcuts" ? "open" : ""}">
                <div class="pills-wrap">${offcutsSummary}</div>
              </div>
            </div>
          </article>
        `;
            })
            .join("");

    el.innerHTML = `
      <div class="print-only print-header">
        <h1>${esc(t("printTitle"))} · ${esc(state.projectName)}</h1>
        <p>${esc(t("printSummary"))} : ${m.sheetsUsed} ${esc(t("kpiSheets").toLowerCase())}, ${esc(m.efficiencyText)} ${esc(
      t("kpiEff").toLowerCase()
    )}, ${esc(t("kpiBanding"))} : ${esc(m.totalEdgeBandingText)}, ${esc(t("kpiCuts"))} : ${m.totalCutCount} (${esc(m.totalCutLengthText)}).</p>
      </div>

      <section class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiSheets"))}</span>
          <strong class="kpi-val">${m.sheetsUsed}</strong>
          <span class="kpi-sub">${esc(sheetsDetail)}</span>
        </div>
        <div class="kpi-card ${effClass}">
          <span class="kpi-label">${esc(t("kpiEff"))}</span>
          <strong class="kpi-val">${esc(m.efficiencyText)}</strong>
          <span class="kpi-sub">${esc(m.usedAreaText)} / ${esc(m.wasteAreaText)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiCost"))}</span>
          <strong class="kpi-val">${esc(m.totalCostText)}</strong>
          <span class="kpi-sub">${m.freshSheetsUsed} ${esc(t("freshLabel"))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiBanding"))}</span>
          <strong class="kpi-val">${esc(m.totalEdgeBandingText)}</strong>
          <span class="kpi-sub">${esc(t("colBanding"))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiCuts"))}</span>
          <strong class="kpi-val">${m.totalCutCount}</strong>
          <span class="kpi-sub">${esc(m.totalCutLengthText)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiOffcuts"))}</span>
          <strong class="kpi-val">${esc(m.reusableOffcutAreaText)}</strong>
          <span class="kpi-sub">≥ ${esc(api.formatDim(state.unit)(state.settings.minOffcutDim))}</span>
        </div>
      </section>

      ${unplacedBanner}

      <div class="overlay-bar no-print">
        <div class="overlay-toggles">
          <span class="group-label">${esc(t("viewOverlays"))} :</span>
          <label class="chk-pill"><input type="checkbox" data-render="showCuts" ${state.render.showCuts ? "checked" : ""} /> ${esc(t("showCuts"))}</label>
          <label class="chk-pill"><input type="checkbox" data-render="showOffcuts" ${state.render.showOffcuts ? "checked" : ""} /> ${esc(t("showOffcuts"))}</label>
          <label class="chk-pill"><input type="checkbox" data-render="showBanding" ${state.render.showBanding ? "checked" : ""} /> ${esc(t("showBanding"))}</label>
          <label class="chk-pill"><input type="checkbox" data-render="showGrain" ${state.render.showGrain ? "checked" : ""} /> ${esc(t("showGrain"))}</label>
        </div>
        <div class="overlay-right">
          ${
            lastResult.sheets.length > 0
              ? `<button class="btn-mini btn-mini-green" id="btn-apply-cut-stock">${esc(t("applyCutBtn"))}</button>`
              : ""
          }
          <span class="perf-pill mono" title="${esc(api.engineLabel || "PureScript")}">${esc(lastResult.strategy)} · ${lastSolveMs.toFixed(1)} ms</span>
        </div>
      </div>

      <div class="sheets-stack">
        ${sheetsHtml}
      </div>
    `;

    // Re-apply currently pinned cut overlays cleanly inside each SVG's highlight layer
    lastResult.sheets.forEach((sh) => {
      const sel = Number(state.selectedCuts?.[sh.sheetIndex] || 0);
      if (sel > 0) {
        showCutOverlayOnStage(el, sh.sheetIndex, sel);
      }
    });

    // Apply cut plan to stock button
    el.querySelector("#btn-apply-cut-stock")?.addEventListener("click", openApplyCutModal);

    // Overlay toggles
    el.querySelectorAll("[data-render]").forEach((chk) => {
      chk.addEventListener("change", () => {
        state.render[chk.dataset.render] = chk.checked;
        recomputeAndRenderOutput();
      });
    });

    // Sheet detail tabs
    el.querySelectorAll("[data-tab-sheet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTabs[Number(btn.dataset.tabSheet)] = btn.dataset.tab;
        renderOutputPane();
      });
    });

    // DXF export
    el.querySelectorAll("[data-dl-dxf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.dataset.dlDxf);
        const sheet = lastResult.sheets.find((s) => s.sheetIndex === sIdx);
        if (sheet) {
          downloadText(`cutlist-sheet-${sIdx}.dxf`, sheet.dxf, "application/dxf");
        }
      });
    });

    // Save reusable offcuts back into shop stock
    el.querySelectorAll("[data-save-offcuts]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.dataset.saveOffcuts);
        const sheet = lastResult.sheets.find((s) => s.sheetIndex === sIdx);
        if (!sheet) return;
        sheet.reusableOffcuts.forEach((o, i) => {
          state.stocks.unshift({
            id: uid("offcut"),
            label: `${sheet.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"} ${i + 1})`,
            length: o.w,
            width: o.h,
            qty: 1,
            cost: 0,
            hasGrain: sheet.hasGrain,
            isOffcut: true,
          });
        });
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
        showToast(t("offcutsAddedToast"));
      });
    });

    // Stepper arrows
    el.querySelectorAll("[data-step-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.dataset.stepSheet);
        stepSheetCut(sIdx, btn.dataset.stepDir, false);
      });
    });

    // Click to pin & instant 0ms hover preview via pre-rendered PureScript highlightOverlay
    el.querySelectorAll(".cut-step-row").forEach((row) => {
      const sIdx = Number(row.dataset.sheetIdx);
      const cIdx = Number(row.dataset.cutIdx);
      row.addEventListener("click", () => {
        const cur = Number(state.selectedCuts?.[sIdx] || 0);
        const next = cur === cIdx ? 0 : cIdx;
        stepSheetCut(sIdx, next, true);
      });
      row.addEventListener("mouseenter", () => {
        showCutOverlayOnStage(el, sIdx, cIdx);
      });
      row.addEventListener("mouseleave", () => {
        const pinned = Number(state.selectedCuts?.[sIdx] || 0);
        showCutOverlayOnStage(el, sIdx, pinned);
      });
    });
  }

  // ===========================================================================
  // Modals (zero window.prompt / window.confirm for seamless Web & Tauri UX)
  // ===========================================================================

  function showModal(innerHtml, wireFn, extraClass) {
    const modal = document.getElementById("csv-modal");
    if (!modal) return;
    modal.innerHTML = `<div class="modal-backdrop"><div class="modal-box ${extraClass || ""}">${innerHtml}</div></div>`;
    modal.hidden = false;
    const close = () => {
      modal.hidden = true;
      modal.innerHTML = "";
    };
    modal.querySelector(".modal-backdrop")?.addEventListener("click", (ev) => {
      if (ev.target.classList.contains("modal-backdrop")) close();
    });
    wireFn(modal, close);
  }

  function openSaveStockModal() {
    if (state.stocks.length === 0) {
      showToast(t("stockEmptyWarn"));
      return;
    }
    const existing = savedStocks.find((s) => s.id === state.activeStockId);
    const defaultName = existing ? existing.name : `${state.projectName || "Stock"}`;
    showModal(
      `
        <h3>${esc(t("stockSaveModalTitle"))}</h3>
        <label class="modal-field">
          <span>${esc(t("stockSaveNameLabel"))}</span>
          <input type="text" id="stock-save-name" value="${esc(defaultName)}" placeholder="${esc(t("stockSavePlaceholder"))}" />
        </label>
        <p class="muted small">${state.stocks.length} ${esc(t("stocksCount"))} (${esc(buildStockSummary(state.stocks))})</p>
        <p class="modal-err" id="stock-save-err"></p>
        <div class="modal-actions">
          <button class="btn-secondary" id="stock-save-cancel">${esc(t("cancelBtn"))}</button>
          ${
            existing
              ? `<button class="btn-secondary" id="stock-save-new">${esc(t("stockSaveAsNew"))}</button>
                 <button class="btn-primary" id="stock-save-update">${esc(t("stockSaveUpdate"))}</button>`
              : `<button class="btn-primary" id="stock-save-new">${esc(t("stockSaveBtn"))}</button>`
          }
        </div>
      `,
      (modal, close) => {
        const nameInp = modal.querySelector("#stock-save-name");
        const errEl = modal.querySelector("#stock-save-err");
        nameInp?.focus();
        nameInp?.select();

        const doSave = async (targetId) => {
          const name = (nameInp?.value || "").trim();
          if (!name) {
            if (errEl) errEl.textContent = t("stockNameReqWarn");
            return;
          }
          try {
            const saved = await store.saveStock({
              id: targetId,
              name,
              summary: buildStockSummary(state.stocks),
              payload: serializeStockPayload(name, state.stocks),
            });
            state.activeStockId = saved.id;
            persistState();
            savedStocks = await store.listStocks();
            renderStockLibraryBar();
            close();
            showToast(`${t("stockSavedToast")} : ${saved.name}`);
          } catch (err) {
            if (errEl) errEl.textContent = `${t("storageErrPrefix")} ${err.message}`;
          }
        };

        modal.querySelector("#stock-save-cancel")?.addEventListener("click", close);
        modal.querySelector("#stock-save-update")?.addEventListener("click", () => doSave(existing.id));
        modal.querySelector("#stock-save-new")?.addEventListener("click", () => doSave(""));
      }
    );
  }

  function openManageStocksModal() {
    let renameId = "";
    let confirmDelId = "";

    const renderList = (modal, close) => {
      const listHtml =
        savedStocks.length === 0
          ? `<p class="muted small empty-list-msg">${esc(t("stocksModalEmpty"))}</p>`
          : `<div class="lib-list">
              ${savedStocks
                .map((s) => {
                  const isRenaming = renameId === s.id;
                  const isDelConfirm = confirmDelId === s.id;
                  return `
                  <div class="lib-row" data-stk-row="${esc(s.id)}">
                    <div class="lib-row-main">
                      ${
                        isRenaming
                          ? `<div class="inline-rename">
                              <input type="text" class="in-text" data-rename-input="${esc(s.id)}" value="${esc(s.name)}" />
                              <button class="btn-mini btn-mini-accent" data-rename-ok="${esc(s.id)}">${esc(t("okBtn"))}</button>
                              <button class="btn-mini" data-rename-cancel>${esc(t("cancelBtn"))}</button>
                            </div>`
                          : `<div class="lib-row-title">
                              <strong>${esc(s.name)}</strong>
                              ${state.activeStockId === s.id ? `<span class="tag-green">${esc(t("projectsActiveTag"))}</span>` : ""}
                            </div>
                            <div class="lib-row-meta muted small">${esc(s.summary)}${s.updatedAt ? ` · ${esc(formatIsoDate(s.updatedAt, state.lang))}` : ""}</div>`
                      }
                    </div>
                    <div class="lib-row-actions">
                      <button class="btn-mini btn-mini-accent" data-stk-load="${esc(s.id)}">${esc(t("stockLoad"))}</button>
                      <button class="btn-mini" data-stk-append="${esc(s.id)}" title="${esc(t("stockAppendTip"))}">+</button>
                      <button class="btn-mini" data-stk-rename="${esc(s.id)}">${esc(t("projectsRename"))}</button>
                      <button class="btn-mini ${isDelConfirm ? "btn-mini-danger" : ""}" data-stk-del="${esc(s.id)}">${esc(
                    isDelConfirm ? t("projectsConfirmDelete") : t("projectsDelete")
                  )}</button>
                    </div>
                  </div>`;
                })
                .join("")}
            </div>`;

      const box = modal.querySelector(".modal-box");
      if (!box) return;
      box.innerHTML = `
        <div class="modal-head">
          <h3>${esc(t("stocksModalTitle"))} (${savedStocks.length})</h3>
          <button class="btn-mini btn-mini-accent" id="stk-modal-save-cur">${esc(t("stockSaveBtn"))}</button>
        </div>
        ${listHtml}
        <div class="modal-actions" style="margin-top: 14px;">
          <button class="btn-primary" id="stk-modal-close">${esc(t("closeBtn"))}</button>
        </div>
      `;

      box.querySelector("#stk-modal-close")?.addEventListener("click", close);
      box.querySelector("#stk-modal-save-cur")?.addEventListener("click", () => {
        close();
        openSaveStockModal();
      });

      box.querySelectorAll("[data-stk-load]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          await loadSavedStockIntoProject(btn.dataset.stkLoad, "replace");
          close();
        });
      });

      box.querySelectorAll("[data-stk-append]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          await loadSavedStockIntoProject(btn.dataset.stkAppend, "append");
          close();
        });
      });

      box.querySelectorAll("[data-stk-rename]").forEach((btn) => {
        btn.addEventListener("click", () => {
          renameId = btn.dataset.stkRename;
          confirmDelId = "";
          renderList(modal, close);
          const inp = modal.querySelector(`[data-rename-input="${renameId}"]`);
          inp?.focus();
          inp?.select();
        });
      });

      box.querySelector("[data-rename-cancel]")?.addEventListener("click", () => {
        renameId = "";
        renderList(modal, close);
      });

      box.querySelectorAll("[data-rename-ok]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.renameOk;
          const inp = modal.querySelector(`[data-rename-input="${id}"]`);
          const newName = (inp?.value || "").trim();
          if (!newName) return;
          try {
            const loaded = await store.loadStock(id);
            if (loaded && loaded.found) {
              const data = JSON.parse(loaded.payload);
              data.name = newName;
              await store.saveStock({
                id,
                name: newName,
                summary: loaded.entry.summary,
                payload: JSON.stringify(data, null, 2),
              });
              savedStocks = await store.listStocks();
              renderStockLibraryBar();
              showToast(t("stockRenamedToast"));
            }
          } catch (err) {
            showToast(`${t("storageErrPrefix")} ${err.message}`);
          }
          renameId = "";
          renderList(modal, close);
        });
      });

      box.querySelectorAll("[data-stk-del]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.stkDel;
          if (confirmDelId !== id) {
            confirmDelId = id;
            renameId = "";
            renderList(modal, close);
            return;
          }
          try {
            await store.deleteStock(id);
            if (state.activeStockId === id) {
              state.activeStockId = "";
              persistState();
            }
            savedStocks = await store.listStocks();
            renderStockLibraryBar();
            showToast(t("stockDeletedToast"));
          } catch (err) {
            showToast(`${t("storageErrPrefix")} ${err.message}`);
          }
          confirmDelId = "";
          renderList(modal, close);
        });
      });
    };

    showModal("", renderList, "modal-wide");
  }

  function openApplyCutModal() {
    if (!lastResult || lastResult.sheets.length === 0) return;
    // Count consumption by stockId across sheets
    const usedByStockId = new Map();
    lastResult.sheets.forEach((sh) => {
      usedByStockId.set(sh.stockId, (usedByStockId.get(sh.stockId) || 0) + 1);
    });

    const finiteChanges = [];
    state.stocks.forEach((s) => {
      const used = usedByStockId.get(s.id) || 0;
      if (used > 0 && s.qty > 0) {
        const remaining = Math.max(0, s.qty - used);
        finiteChanges.push({ stock: s, used, remaining });
      }
    });

    const allReusableOffcuts = [];
    lastResult.sheets.forEach((sh) => {
      sh.reusableOffcuts.forEach((o, i) => {
        allReusableOffcuts.push({
          label: `${sh.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"} ${i + 1})`,
          length: o.w,
          width: o.h,
          dimText: o.dimText,
          hasGrain: sh.hasGrain,
        });
      });
    });

    const changesHtml =
      finiteChanges.length === 0
        ? `<p class="muted small">${esc(t("applyCutNoFinite"))}</p>`
        : `<p class="small bold" style="margin: 8px 0 4px;">${esc(t("applyCutDeductTitle"))} :</p>
           <ul class="pro-list">
             ${finiteChanges
               .map(
                 (ch) =>
                   `<li><strong>−${ch.used}</strong> × ${esc(ch.stock.label)} (${
                     ch.remaining > 0 ? `${ch.remaining} ${esc(t("applyCutRemain"))}` : `<em>${esc(t("applyCutExhausted"))}</em>`
                   })</li>`
               )
               .join("")}
           </ul>`;

    const libOptionsHtml =
      savedStocks.length > 0
        ? `<label class="modal-field" style="margin-top: 10px;">
             <span>${esc(t("applyCutSaveLibLabel"))}</span>
             <select id="apply-cut-lib-target">
               <option value="">${esc(t("applyCutSaveLibNone"))}</option>
               ${savedStocks
                 .map(
                   (s) =>
                     `<option value="${esc(s.id)}" ${state.activeStockId === s.id ? "selected" : ""}>${esc(s.name)}</option>`
                 )
                 .join("")}
             </select>
           </label>`
        : "";

    showModal(
      `
        <h3>${esc(t("applyCutTitle"))}</h3>
        <p class="muted small">${esc(t("applyCutIntro"))}</p>
        ${changesHtml}
        ${
          allReusableOffcuts.length > 0
            ? `<label class="chk-pill" style="margin-top: 10px;">
                 <input type="checkbox" id="apply-cut-add-offcuts" checked />
                 <span>${esc(t("applyCutAddOffcuts"))} (${allReusableOffcuts.length})</span>
               </label>`
            : ""
        }
        ${libOptionsHtml}
        <div class="modal-actions" style="margin-top: 14px;">
          <button class="btn-secondary" id="apply-cut-cancel">${esc(t("cancelBtn"))}</button>
          <button class="btn-primary" id="apply-cut-confirm">${esc(t("applyCutConfirm"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#apply-cut-cancel")?.addEventListener("click", close);
        modal.querySelector("#apply-cut-confirm")?.addEventListener("click", async () => {
          const addOffcuts = Boolean(modal.querySelector("#apply-cut-add-offcuts")?.checked);
          const libTargetId = modal.querySelector("#apply-cut-lib-target")?.value || "";

          const nextStocks = [];
          state.stocks.forEach((s) => {
            const used = usedByStockId.get(s.id) || 0;
            if (used > 0 && s.qty > 0) {
              const rem = s.qty - used;
              if (rem > 0) {
                nextStocks.push({ ...s, qty: rem });
              }
            } else {
              nextStocks.push({ ...s });
            }
          });

          if (addOffcuts) {
            allReusableOffcuts.forEach((o) => {
              nextStocks.unshift({
                id: uid("offcut"),
                label: o.label,
                length: o.length,
                width: o.width,
                qty: 1,
                cost: 0,
                hasGrain: o.hasGrain,
                isOffcut: true,
              });
            });
          }

          state.stocks = nextStocks;
          markDirty();

          if (libTargetId) {
            const targetEntry = savedStocks.find((s) => s.id === libTargetId);
            if (targetEntry) {
              try {
                await store.saveStock({
                  id: targetEntry.id,
                  name: targetEntry.name,
                  summary: buildStockSummary(state.stocks),
                  payload: serializeStockPayload(targetEntry.name, state.stocks),
                });
                savedStocks = await store.listStocks();
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
            }
          }

          close();
          renderSidebar();
          recomputeAndRenderOutput();
          showToast(t("applyCutDoneToast"));
        });
      }
    );
  }

  function openProjectsModal() {
    let filterText = "";
    let renameId = "";
    let confirmDelId = "";
    let showSaveAs = false;

    const renderBody = (modal, close) => {
      const box = modal.querySelector(".modal-box");
      if (!box) return;

      const q = filterText.trim().toLowerCase();
      const filtered = q
        ? savedProjects.filter((p) => p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q))
        : savedProjects;

      const dirBanner = dataDir
        ? `<p class="dir-banner mono small"><strong>${esc(t("projectsDirLabel"))}</strong> ${esc(dataDir)}</p>`
        : `<p class="muted small" style="margin: 0 0 10px;">${esc(t("projectsBrowserHint"))}</p>`;

      const saveAsBar = showSaveAs
        ? `<div class="save-as-bar">
             <input type="text" class="in-text" id="proj-save-as-input" value="${esc(state.projectName)} ${esc(t("copySuffix"))}" placeholder="${esc(
            t("projectsSaveAsPlaceholder")
          )}" />
             <button class="btn-mini btn-mini-accent" id="proj-save-as-ok">${esc(t("okBtn"))}</button>
             <button class="btn-mini" id="proj-save-as-cancel">${esc(t("cancelBtn"))}</button>
           </div>`
        : "";

      const listHtml =
        filtered.length === 0
          ? `<p class="muted small empty-list-msg">${esc(t("projectsModalEmpty"))}</p>`
          : `<div class="lib-list">
              ${filtered
                .map((p) => {
                  const isRenaming = renameId === p.id;
                  const isDelConfirm = confirmDelId === p.id;
                  const isActive = state.activeProjectId === p.id;
                  return `
                  <div class="lib-row ${isActive ? "is-active" : ""}">
                    <div class="lib-row-main">
                      ${
                        isRenaming
                          ? `<div class="inline-rename">
                              <input type="text" class="in-text" data-proj-rename-input="${esc(p.id)}" value="${esc(p.name)}" />
                              <button class="btn-mini btn-mini-accent" data-proj-rename-ok="${esc(p.id)}">${esc(t("okBtn"))}</button>
                              <button class="btn-mini" data-proj-rename-cancel>${esc(t("cancelBtn"))}</button>
                            </div>`
                          : `<div class="lib-row-title">
                              <strong>${esc(p.name)}</strong>
                              ${isActive ? `<span class="tag-green">${esc(t("projectsActiveTag"))}</span>` : ""}
                            </div>
                            <div class="lib-row-meta muted small">${esc(p.summary)}${p.updatedAt ? ` · ${esc(formatIsoDate(p.updatedAt, state.lang))}` : ""}</div>`
                      }
                    </div>
                    <div class="lib-row-actions">
                      <button class="btn-mini btn-mini-accent" data-proj-open="${esc(p.id)}">${esc(t("projectsOpen"))}</button>
                      <button class="btn-mini" data-proj-dup="${esc(p.id)}">${esc(t("projectsDuplicate"))}</button>
                      <button class="btn-mini" data-proj-rename="${esc(p.id)}">${esc(t("projectsRename"))}</button>
                      <button class="btn-mini ${isDelConfirm ? "btn-mini-danger" : ""}" data-proj-del="${esc(p.id)}">${esc(
                    isDelConfirm ? t("projectsConfirmDelete") : t("projectsDelete")
                  )}</button>
                    </div>
                  </div>`;
                })
                .join("")}
            </div>`;

      box.innerHTML = `
        <div class="modal-head">
          <h3>${esc(t("projectsModalTitle"))} (${savedProjects.length})</h3>
          <div class="head-btns">
            <button class="btn-mini btn-mini-accent" id="proj-modal-save-as">${esc(t("projectsSaveAs"))}</button>
            <button class="btn-mini" id="proj-modal-export">${esc(t("saveJson"))}</button>
            <button class="btn-mini" id="proj-modal-import">${esc(t("loadJson"))}</button>
          </div>
        </div>
        ${dirBanner}
        ${saveAsBar}
        ${
          savedProjects.length >= 4
            ? `<input type="text" class="in-text proj-search-input" id="proj-search-input" value="${esc(filterText)}" placeholder="${esc(
                t("projectsSearchPlaceholder")
              )}" />`
            : ""
        }
        ${listHtml}
        <div class="modal-actions" style="margin-top: 14px;">
          <button class="btn-primary" id="proj-modal-close">${esc(t("closeBtn"))}</button>
        </div>
      `;

      box.querySelector("#proj-modal-close")?.addEventListener("click", close);
      box.querySelector("#proj-modal-export")?.addEventListener("click", exportCurrentProjectJson);
      box.querySelector("#proj-modal-import")?.addEventListener("click", () => {
        close();
        triggerImportJsonFile();
      });

      box.querySelector("#proj-modal-save-as")?.addEventListener("click", () => {
        showSaveAs = !showSaveAs;
        renderBody(modal, close);
        const inp = box.querySelector("#proj-save-as-input");
        inp?.focus();
        inp?.select();
      });

      box.querySelector("#proj-save-as-cancel")?.addEventListener("click", () => {
        showSaveAs = false;
        renderBody(modal, close);
      });

      box.querySelector("#proj-save-as-ok")?.addEventListener("click", async () => {
        const inp = box.querySelector("#proj-save-as-input");
        const val = (inp?.value || "").trim();
        if (!val) return;
        await saveCurrentProject(val);
        showSaveAs = false;
        renderBody(modal, close);
      });

      box.querySelector("#proj-search-input")?.addEventListener("input", (ev) => {
        filterText = ev.target.value;
        renderBody(modal, close);
        const inp = box.querySelector("#proj-search-input");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(filterText.length, filterText.length);
        }
      });

      box.querySelectorAll("[data-proj-open]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const ok = await openSavedProject(btn.dataset.projOpen, false);
          if (ok) close();
        });
      });

      box.querySelectorAll("[data-proj-dup]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const ok = await openSavedProject(btn.dataset.projDup, true);
          if (ok) close();
        });
      });

      box.querySelectorAll("[data-proj-rename]").forEach((btn) => {
        btn.addEventListener("click", () => {
          renameId = btn.dataset.projRename;
          confirmDelId = "";
          renderBody(modal, close);
          const inp = box.querySelector(`[data-proj-rename-input="${renameId}"]`);
          inp?.focus();
          inp?.select();
        });
      });

      box.querySelector("[data-proj-rename-cancel]")?.addEventListener("click", () => {
        renameId = "";
        renderBody(modal, close);
      });

      box.querySelectorAll("[data-proj-rename-ok]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.projRenameOk;
          const inp = box.querySelector(`[data-proj-rename-input="${id}"]`);
          const newName = (inp?.value || "").trim();
          if (!newName) return;
          try {
            const loaded = await store.loadProject(id);
            if (loaded && loaded.found) {
              const data = JSON.parse(loaded.payload);
              data.projectName = newName;
              await store.saveProject({
                id,
                name: newName,
                summary: loaded.entry.summary,
                payload: JSON.stringify(data, null, 2),
              });
              if (state.activeProjectId === id) {
                state.projectName = newName;
                renderHeader();
              }
              savedProjects = await store.listProjects();
              updateSaveButtonBadge();
              showToast(t("projectsRenamedToast"));
            }
          } catch (err) {
            showToast(`${t("storageErrPrefix")} ${err.message}`);
          }
          renameId = "";
          renderBody(modal, close);
        });
      });

      box.querySelectorAll("[data-proj-del]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.projDel;
          if (confirmDelId !== id) {
            confirmDelId = id;
            renameId = "";
            renderBody(modal, close);
            return;
          }
          try {
            await store.deleteProject(id);
            if (state.activeProjectId === id) {
              state.activeProjectId = "";
              persistState();
            }
            savedProjects = await store.listProjects();
            updateSaveButtonBadge();
            showToast(t("projectsDeletedToast"));
          } catch (err) {
            showToast(`${t("storageErrPrefix")} ${err.message}`);
          }
          confirmDelId = "";
          renderBody(modal, close);
        });
      });
    };

    showModal("", renderBody, "modal-wide");
  }

  function openCsvModal() {
    showModal(
      `
        <h3>${esc(t("csvModalTitle"))}</h3>
        <p class="muted small">${esc(t("csvModalHint"))}</p>
        <textarea id="csv-textarea" rows="8" placeholder="${esc(t("csvPlaceholder"))}"></textarea>
        <p class="modal-err" id="csv-err"></p>
        <div class="modal-actions">
          <button class="btn-secondary" id="csv-cancel">${esc(t("csvCancel"))}</button>
          <button class="btn-primary" id="csv-confirm">${esc(t("csvImport"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#csv-cancel")?.addEventListener("click", close);
        modal.querySelector("#csv-confirm")?.addEventListener("click", () => {
          const raw = modal.querySelector("#csv-textarea")?.value || "";
          const parsed = api.parseCsv(state.unit)(state.parts.length)(raw);
          if (parsed.length === 0) {
            const err = modal.querySelector("#csv-err");
            if (err) err.textContent = t("csvEmptyWarn");
            return;
          }
          state.parts.push(...parsed);
          markDirty();
          close();
          renderSidebar();
          recomputeAndRenderOutput();
        });
      }
    );
  }

  function openProModal() {
    const items = (I18N[state.lang] || I18N.en).proItems || [];
    showModal(
      `
        <h3>${esc(t("proModalTitle"))}</h3>
        <p class="small">${esc(t("proModalIntro"))}</p>
        <ul class="pro-list">
          ${items.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
        <p class="muted small">${esc(t("proModalCta"))}</p>
        <div class="modal-actions">
          <button class="btn-primary" id="modal-close">${esc(t("closeBtn"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#modal-close")?.addEventListener("click", close);
      }
    );
  }

  function openUpdatesModal() {
    const updater = globalThis.__CUTLIST_UPDATER__;
    if (!updater) return;
    const releaseUrl = "https://github.com/frigo-dev/cutlist-releases/releases/latest";
    let installedVer = "...";
    let phase = "idle"; // idle | checking | uptodate | offline | available | installing | error
    let statusData = null;
    let errText = "";

    const renderBody = (modal, close) => {
      const box = modal.querySelector(".modal-box");
      if (!box) return;

      let stateHtml = "";
      if (phase === "checking") {
        stateHtml = `<p class="small muted">${esc(t("updatesChecking"))}</p>`;
      } else if (phase === "uptodate") {
        stateHtml = `<div class="update-box update-ok"><strong>✓ ${esc(t("updatesUpToDate"))} (v${esc(installedVer)})</strong></div>`;
      } else if (phase === "offline") {
        stateHtml = `<div class="update-box update-muted">${esc(t("updatesOffline"))}</div>`;
      } else if (phase === "available" && statusData) {
        stateHtml = `
          <div class="update-box update-avail">
            <strong>${esc(t("updatesAvailablePrefix"))} v${esc(statusData.version)}</strong>
            ${statusData.body ? `<pre class="summary-pre" style="margin:8px 0 0;max-height:160px;overflow:auto;">${esc(statusData.body)}</pre>` : ""}
          </div>`;
      } else if (phase === "installing") {
        stateHtml = `<div class="update-box update-avail"><strong>${esc(t("updatesInstalling"))}</strong></div>`;
      } else if (phase === "error") {
        stateHtml = `<div class="update-box update-err">${esc(t("updatesInstallErrPrefix"))} ${esc(errText)}</div>`;
      }

      box.innerHTML = `
        <h3>${esc(t("updatesModalTitle"))}</h3>
        <p class="muted small">${esc(t("updatesModalIntro"))}</p>
        <p class="small"><strong>${esc(t("updatesInstalledLabel"))}</strong> <span class="mono">v${esc(installedVer)}</span></p>
        ${stateHtml}
        <p class="muted small" style="margin-top:10px;">
          ${esc(t("updatesManualHint"))} <span class="mono">${esc(releaseUrl)}</span>
          <button class="btn-mini" id="btn-upd-copy-url" style="margin-left:6px;">${esc(t("updatesCopyLink"))}</button>
        </p>
        <div class="modal-actions" style="margin-top:14px;">
          <button class="btn-secondary" id="btn-upd-close" ${phase === "installing" ? "disabled" : ""}>${esc(t("closeBtn"))}</button>
          ${
            phase === "available"
              ? `<button class="btn-primary" id="btn-upd-install">${esc(t("updatesInstallBtn"))}</button>`
              : `<button class="btn-primary" id="btn-upd-check" ${phase === "checking" || phase === "installing" ? "disabled" : ""}>${esc(t("updatesCheckBtn"))}</button>`
          }
        </div>
      `;

      box.querySelector("#btn-upd-close")?.addEventListener("click", close);
      box.querySelector("#btn-upd-copy-url")?.addEventListener("click", () => {
        navigator.clipboard?.writeText(releaseUrl).then(() => showToast(t("copiedToast"))).catch(() => {});
      });

      box.querySelector("#btn-upd-check")?.addEventListener("click", async () => {
        phase = "checking";
        errText = "";
        renderBody(modal, close);
        try {
          const res = await updater.checkUpdate();
          statusData = res;
          if (res && res.currentVersion) installedVer = res.currentVersion;
          if (res && res.available) {
            phase = "available";
          } else if (res && res.offline) {
            phase = "offline";
          } else {
            phase = "uptodate";
          }
        } catch (err) {
          phase = "offline";
          errText = err?.message || String(err);
        }
        renderBody(modal, close);
      });

      box.querySelector("#btn-upd-install")?.addEventListener("click", async () => {
        phase = "installing";
        errText = "";
        renderBody(modal, close);
        try {
          await updater.installUpdate();
        } catch (err) {
          phase = "error";
          errText = err?.message || String(err);
          renderBody(modal, close);
        }
      });
    };

    showModal("", (modal, close) => {
      renderBody(modal, close);
      updater
        .getVersion()
        .then((v) => {
          if (typeof v === "string" && v.length > 0) {
            installedVer = v;
            if (!modal.hidden) renderBody(modal, close);
          }
        })
        .catch(() => {});
    });
  }

  function openFeedbackModal() {
    const m = lastResult?.metrics;
    const summaryText = m
      ? `${state.projectName} (${state.unit}): ${m.sheetsUsed} sheets, ${m.efficiencyText} yield, ${m.totalPartsPlaced}/${m.totalPartsRequested} parts, ${m.totalCutCount} cuts (${lastResult.strategy}).`
      : state.projectName;
    showModal(
      `
        <h3>${esc(t("feedbackModalTitle"))}</h3>
        <p class="small">${esc(t("feedbackModalBody"))}</p>
        <pre class="summary-pre mono">${esc(summaryText)}</pre>
        <div class="modal-actions">
          <button class="btn-secondary" id="btn-copy-summary">${esc(t("copySummaryBtn"))}</button>
          <button class="btn-primary" id="modal-close">${esc(t("closeBtn"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#btn-copy-summary")?.addEventListener("click", () => {
          navigator.clipboard?.writeText(summaryText).then(() => showToast(t("copiedToast"))).catch(() => {});
        });
        modal.querySelector("#modal-close")?.addEventListener("click", close);
      }
    );
  }

  // Global keyboard shortcuts (Ctrl/Cmd+S to save, Left/Right arrows to step cuts)
  window.addEventListener("keydown", (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s") {
      ev.preventDefault();
      saveCurrentProject();
      return;
    }
    const tag = (ev.target?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (!document.getElementById("csv-modal")?.hidden) return;
    if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      const firstSheet = lastResult?.sheets?.[0];
      if (firstSheet && firstSheet.cutCount > 0) {
        ev.preventDefault();
        stepSheetCut(firstSheet.sheetIndex, ev.key === "ArrowRight" ? "next" : "prev", false);
      }
    }
  });

  function renderAll() {
    renderHeader();
    renderSidebar();
    recomputeAndRenderOutput();
  }

  renderAll();
  refreshLibraries();
};
