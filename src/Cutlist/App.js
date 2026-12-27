// Shared browser DOM adapter for CutList (used by both Web `purjs` and Desktop `octopurs` + `purust --lib`).
// All 2D guillotine & 1D linear solving, unit math, SVG drafting, Vector PDF 1.4, DXF generation,
// CSV parsing, and presets are executed by compiled PureScript.

const STORAGE_KEY = "frigo.cutlist.v1";
const PROJECTS_KEY = "frigo.cutlist.projects.v1";
const STOCKS_KEY = "frigo.cutlist.stocks.v1";
const SUPPORTER_KEY = "frigo.cutlist.supporter.v1";
const KOFI_URL = "https://ko-fi.com/frigodev";
const DESKTOP_RELEASES_URL = "https://github.com/frigo-dev/cutlist-releases/releases/latest";
const SUPPORTER_CODES = new Set([
  "FRIGO-MERCI",
  "FRIGO-THANKS",
  "ATELIER-MERCI",
  "MERCI-ATELIER",
  "CUTLIST-MERCI",
  "WORKSHOP-THANKS",
]);

const I18N = {
  en: {
    subtitle: "100% local 2D panel & 1D linear optimizer",
    noAccount: "No account · No subscription",
    desktopBadge: "100% offline · Native Rust engine",
    mode2d: "2D Panels",
    mode1d: "1D Linear",
    presets: "Presets",
    newProject: "New",
    projectPlaceholder: "Project name",
    saveProject: "Save",
    projectsBtn: "Projects",
    saveJson: "Export .json",
    loadJson: "Import .json",
    exportPdf: "Export PDF",
    printBtn: "Print",
    pdfExportedToast: "Vector PDF exported",
    pdfSavedToast: "Vector PDF saved",
    pdfExportErrPrefix: "PDF export error:",
    feedbackBtn: "Feedback",
    updatesBtn: "Updates",
    proBtn: "Desktop app",
    supportBtn: "Support",
    supportBtnTip: "CutList is free with no ads or subscription. Support the project on Ko-fi.",
    supportModalTitle: "Support CutList",
    supportModalIntro:
      "CutList is 100% free, local, and built independently with no account, no ads, and no subscription. If it saves you time and material in the shop, a one-time tip on Ko-fi (no account needed) helps fund updates and Windows/macOS code-signing certificates.",
    supportOpenKofi: "Open Ko-fi (ko-fi.com/frigodev)",
    supportCopyLink: "Copy link",
    supportOfflineNote: "Working offline in the shop? Copy or note ko-fi.com/frigodev to visit from your phone or another device.",
    supportAlreadyTitle: "Already supported CutList?",
    supportAlreadyHint: "Enter the thank-you code from your Ko-fi confirmation message to hide this button:",
    supportCodePlaceholder: "e.g. FRIGO-THANKS",
    supportUnlockBtn: "Hide button",
    supportCodeInvalid: "Code not recognized. You receive it in the Ko-fi thank-you message right after tipping.",
    supportThankYouToast: "Thank you so much for your support! The support button is now hidden.",
    proDownloadBtn: "Download Desktop app",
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
    shopSettings1D: "Linear workshop settings (1D)",
    kerf: "Blade kerf",
    trim: "Edge trim",
    trim1d: "End trim (each end)",
    minOffcut: "Keep offcuts ≥",
    minOffcutTip: "Minimum length and width for a leftover piece to be highlighted green as reusable. Does not add any cutting margin.",
    minOffcut1dTip: "Minimum length for a leftover piece of bar to be kept as reusable. Does not add any cutting margin.",
    priority: "Goal",
    minWaste: "Min waste",
    simplerCuts: "Fewer cuts",
    stockTitle: "Wood stock (sheets, lumber, offcuts)",
    stockTitle1D: "Linear stock (bars, battens, offcuts)",
    addSheet: "+ Sheet / board",
    addBar1D: "+ Bar / batten",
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
    stockModeMismatchWarn: "This saved stock is a 1D linear stock (no width). Switch to 1D Linear mode to load it.",
    applyCutBtn: "Apply cut to stock",
    applyCutTitle: "Update stock after cutting",
    applyCutIntro: "Review how this cut plan affects your current stock before applying:",
    applyCutNoFinite: "All used stock items are set to unlimited quantity (∞), so no stock rows will be deducted.",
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
    stockSavePlaceholder1D: "e.g. 45x45 battens 2400mm, Oak moldings",
    stockSaveUpdate: "Update selected stock",
    stockSaveAsNew: "Save as new stock",
    stockSavedToast: "Stock saved to library",
    stockLoadedToast: "Saved stock loaded into project",
    stockAppendedToast: "Saved stock items added to project",
    stockClearedToast: "Project stock reset to zero (saved stocks kept)",
    stockDeletedToast: "Saved stock deleted",
    stockRenamedToast: "Saved stock renamed",
    stockEmptyWarn: "Add at least one stock item before saving a stock.",
    stockNameReqWarn: "Please enter a name for this stock.",
    stocksModalTitle: "Saved wood stocks",
    stocksModalEmpty: "No saved stocks yet. Build your shop inventory (plywood sheets, solid lumber boards, battens, offcuts) and click Save stock to reuse it across projects.",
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
    partsTitle1D: "Linear pieces to cut",
    addPart: "+ Part",
    pasteCsv: "Paste CSV",
    colName: "Label",
    colLen: "Length",
    colWid: "Width",
    colQty: "Qty",
    colPrice: "Cost",
    colGrain: "Grain",
    colFlags: "Options",
    colBanding: "Banding",
    grainFreeLabel: "↻ Free",
    grainLengthLabel: "↔ Grain L",
    grainWidthLabel: "↕ Grain W",
    grainFreeTip: "Free grain: part may rotate 90 deg for better yield (click to lock grain)",
    grainLengthTip: "Grain locked along Length: part Length follows sheet grain (click to switch to Width)",
    grainWidthTip: "Grain locked along Width: part rotated 90 deg so its Width follows sheet grain (click to unlock)",
    grainTip: "Sheet or board has wood grain along Length",
    offcutTip: "Existing workshop offcut (prioritized first)",
    dupTip: "Duplicate row",
    delTip: "Delete row",
    qtyTip: "0 or blank = unlimited stock",
    mathTip: "Math expressions supported: e.g. 800 - 36 or (1200 - 3*18) / 2",
    unlimited: "∞",
    kpiSheets: "Sheets used",
    kpiBars: "Bars used",
    kpiEff: "Yield",
    kpiCost: "Material cost",
    kpiBanding: "Edge banding",
    kpiCuts: "Through-cuts",
    kpiCuts1D: "Crosscuts",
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
    emptyState1D: "Add at least one stock bar and one linear piece to generate a 1D cut plan.",
    sheetLabel: "Sheet",
    barLabel: "Bar",
    downloadDxf: "DXF",
    addOffcutsBtn: "+ Save offcuts to stock",
    addOffcut1DBtn: "+ Save offcut to stock",
    cutSeqTab: "Cut sequence",
    partsTab: "Parts on sheet",
    partsTab1D: "Pieces on bar",
    offcutsTab: "Offcuts",
    cutColIdx: "#",
    cutColDir: "Cut",
    cutColFence: "Fence setting",
    cutColStop1D: "Stop / Length",
    cutColPos1D: "Position on bar",
    cutColSpan: "Length",
    cutColPanel: "Sub-panel",
    cutHoriz: "Rip (H)",
    cutVert: "Crosscut (V)",
    cutTrim: "Trim",
    cutTrimTop: "Trim top",
    cutTrimBottom: "Trim bottom",
    cutTrimLeft: "Trim left",
    cutTrimRight: "Trim right",
    cutTrimStart1D: "End trim (left)",
    cutTrimEnd1D: "End trim (right)",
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
    csvModalHint: "One part per line: Label, Length, Width, Qty[, Grain: free/L/W] (comma, semicolon, or tab separated).",
    csvPlaceholder: "Side Panel, 1600, 300, 2, L\nShelf, 764, 285, 5\nTop, 764, 300, 2, W",
    csvModalHint1D: "One piece per line: Label, Length, Qty (or Length, Qty; comma, semicolon, or tab separated).",
    csvPlaceholder1D: "Upright, 1180, 4\nRail, 760, 6\nBrace, 520, 4",
    csvCancel: "Cancel",
    csvImport: "Import parts",
    csvEmptyWarn: "No valid rows found. Check dimensions and format.",
    savedToast: "Exported .cutlist.json",
    fileSavedToast: "File saved",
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
      "The core 2D and 1D optimizer stays free, fast, and 100% local in your browser. A standalone offline Desktop app (Windows / Linux / macOS) is available with:",
    proItems: [
      "100% offline workshop desktop app (Windows, Linux, macOS) with native Rust solver",
      "Local disk project files and reusable named wood stocks (sheets, solid lumber, battens, offcuts)",
      "Lightweight direct vector PDF export, step-by-step cut sequence, and DXF export",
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
    defaultNewName1D: "Untitled 1D Project",
    defaultNewSheet: "Plywood 18mm",
    defaultNewBar1D: "Batten 45x45 (2.4m)",
    defaultNewPart: "Part 1",
    defaultNewPart1D: "Piece 1",
    copySuffix: "(copy)",
    storageErrPrefix: "Storage error:",
    solverErrPrefix: "Solver error:",
  },
  fr: {
    subtitle: "Optimiseur de découpe 2D panneaux & 1D barres, 100 % local",
    noAccount: "Sans compte · Sans abonnement",
    desktopBadge: "100 % hors ligne · Moteur natif Rust",
    mode2d: "2D Panneaux",
    mode1d: "1D Barres",
    presets: "Exemples",
    newProject: "Nouveau",
    projectPlaceholder: "Nom du projet",
    saveProject: "Enregistrer",
    projectsBtn: "Projets",
    saveJson: "Exporter .json",
    loadJson: "Importer .json",
    exportPdf: "Exporter PDF",
    printBtn: "Imprimer",
    pdfExportedToast: "PDF vectoriel exporté",
    pdfSavedToast: "PDF vectoriel enregistré",
    pdfExportErrPrefix: "Erreur d'export PDF :",
    feedbackBtn: "Avis",
    updatesBtn: "Mises à jour",
    proBtn: "Version bureau",
    supportBtn: "Soutenir",
    supportBtnTip: "CutList est gratuit, sans pub et sans abonnement. Soutenir le projet sur Ko-fi.",
    supportModalTitle: "Soutenir CutList",
    supportModalIntro:
      "CutList est 100 % gratuit, local et développé de façon indépendante (sans compte, sans pub, sans abonnement). S'il vous fait gagner du temps et du bois à l'atelier, un petit coup de pouce ponctuel sur Ko-fi (sans créer de compte) aide à financer les mises à jour et les certificats de signature Windows/macOS.",
    supportOpenKofi: "Soutenir sur Ko-fi (ko-fi.com/frigodev)",
    supportCopyLink: "Copier le lien",
    supportOfflineNote: "Hors connexion à l'atelier ? Notez ou copiez ko-fi.com/frigodev pour y accéder depuis votre téléphone.",
    supportAlreadyTitle: "Vous avez déjà soutenu CutList ?",
    supportAlreadyHint: "Entrez le code de remerciement reçu dans le message Ko-fi pour masquer ce bouton :",
    supportCodePlaceholder: "ex. FRIGO-MERCI",
    supportUnlockBtn: "Masquer le bouton",
    supportCodeInvalid: "Code non reconnu : il s'affiche dans le message de remerciement Ko-fi juste après votre soutien.",
    supportThankYouToast: "Merci beaucoup pour votre soutien ! Le bouton est maintenant masqué.",
    proDownloadBtn: "Télécharger la version bureau",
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
    shopSettings1D: "Réglages débit linéaire (1D)",
    kerf: "Trait de scie",
    trim: "Délignage",
    trim1d: "Affranch. bouts (×2)",
    minOffcut: "Chute réutilisable ≥",
    minOffcutTip: "Dimension minimale (longueur et largeur) pour qu'un reste soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
    minOffcut1dTip: "Longueur minimale pour qu'un reste de barre soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
    priority: "Priorité",
    minWaste: "Moins de chutes",
    simplerCuts: "Moins de coupes",
    stockTitle: "Stock bois (panneaux, massif, chutes)",
    stockTitle1D: "Stock linéaire (barres, tasseaux, chutes)",
    addSheet: "+ Panneau / planche",
    addBar1D: "+ Barre / tasseau",
    addOffcut: "+ Chute",
    stockLibEmpty: "Aucun stock enregistré",
    stockLibPlaceholder: "Stocks enregistrés",
    stockLoad: "Charger",
    stockLoadTip: "Remplacer le stock du projet par ce stock enregistré",
    stockAppendTip: "Ajouter les éléments de ce stock au projet en cours",
    stockSaveBtn: "Sauver stock",
    stockResetBtn: "Vider (0)",
    stockResetTip: "Remettre le stock du projet à zéro (les stocks enregistrés sont conservés)",
    stockManageBtn: "Gérer",
    stockModeMismatchWarn: "Ce stock enregistré est un stock linéaire 1D (sans largeur). Passez en mode 1D Barres pour le charger.",
    applyCutBtn: "Appliquer au stock",
    applyCutTitle: "Mettre à jour le stock après découpe",
    applyCutIntro: "Vérifiez les modifications sur votre stock avant d'appliquer :",
    applyCutNoFinite: "Tous les éléments utilisés sont en quantité illimitée (∞), aucune ligne ne sera déduite.",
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
    stockSavePlaceholder1D: "Ex. Tasseaux 45×45 2,40 m, Plinthes chêne",
    stockSaveUpdate: "Mettre à jour le stock sélectionné",
    stockSaveAsNew: "Enregistrer comme nouveau stock",
    stockSavedToast: "Stock enregistré dans la bibliothèque",
    stockLoadedToast: "Stock enregistré chargé dans le projet",
    stockAppendedToast: "Stock ajouté au projet en cours",
    stockClearedToast: "Stock du projet remis à zéro (vos stocks enregistrés sont conservés)",
    stockDeletedToast: "Stock supprimé",
    stockRenamedToast: "Stock renommé",
    stockEmptyWarn: "Ajoutez au moins un élément en stock avant d'enregistrer.",
    stockNameReqWarn: "Veuillez saisir un nom pour ce stock.",
    stocksModalTitle: "Bibliothèque de stocks bois",
    stocksModalEmpty: "Aucun stock enregistré pour le moment. Saisissez vos panneaux, planches massif, tasseaux ou chutes puis cliquez sur « Sauver stock » pour les rappeler sur vos prochains projets.",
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
    partsTitle1D: "Pièces linéaires à débiter",
    addPart: "+ Pièce",
    pasteCsv: "Coller CSV",
    colName: "Nom",
    colLen: "Longueur",
    colWid: "Largeur",
    colQty: "Qté",
    colPrice: "Prix",
    colGrain: "Fil",
    colFlags: "Options",
    colBanding: "Chants",
    grainFreeLabel: "↻ Libre",
    grainLengthLabel: "↔ Fil L",
    grainWidthLabel: "↕ Fil l",
    grainFreeTip: "Fil libre : rotation 90° autorisée pour optimiser la découpe (cliquer pour verrouiller le fil)",
    grainLengthTip: "Fil dans la Longueur : la longueur de la pièce suit le fil du panneau (cliquer pour basculer sur Largeur)",
    grainWidthTip: "Fil dans la Largeur : la pièce est pivotée à 90° pour que sa largeur suive le fil du panneau (cliquer pour libérer)",
    grainTip: "Panneau ou planche avec sens du fil (le long de la longueur)",
    offcutTip: "Chute existante en stock (utilisée en priorité)",
    dupTip: "Dupliquer",
    delTip: "Supprimer",
    qtyTip: "0 ou vide = stock illimité",
    mathTip: "Calculs directs acceptés : ex. 800 - 36 ou (1200 - 3*18) / 2",
    unlimited: "∞",
    kpiSheets: "Panneaux",
    kpiBars: "Barres",
    kpiEff: "Rendement",
    kpiCost: "Coût matière",
    kpiBanding: "Chants à plaquer",
    kpiCuts: "Coupes traversantes",
    kpiCuts1D: "Coupes",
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
    emptyState1D: "Ajoutez au moins une barre ou un tasseau en stock et une pièce pour générer un plan 1D.",
    sheetLabel: "Panneau",
    barLabel: "Barre",
    downloadDxf: "DXF",
    addOffcutsBtn: "+ Ajouter les chutes au stock",
    addOffcut1DBtn: "+ Ajouter la chute au stock",
    cutSeqTab: "Ordre de coupe",
    partsTab: "Pièces",
    partsTab1D: "Pièces sur barre",
    offcutsTab: "Chutes",
    cutColIdx: "#",
    cutColDir: "Coupe",
    cutColFence: "Réglage guide",
    cutColStop1D: "Butée / Longueur",
    cutColPos1D: "Position sur barre",
    cutColSpan: "Longueur",
    cutColPanel: "Sous-panneau",
    cutHoriz: "Long. (H)",
    cutVert: "Trans. (V)",
    cutTrim: "Délign.",
    cutTrimTop: "Délign. haut",
    cutTrimBottom: "Délign. bas",
    cutTrimLeft: "Délign. gauche",
    cutTrimRight: "Délign. droit",
    cutTrimStart1D: "Affranch. gauche",
    cutTrimEnd1D: "Affranch. droit",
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
    csvModalHint: "Une pièce par ligne : Nom, Longueur, Largeur, Quantité[, Fil : libre/L/l] (virgule, point-virgule ou tabulation).",
    csvPlaceholder: "Côté, 1600, 300, 2, L\nÉtagère, 764, 285, 5\nDessus, 764, 300, 2, l",
    csvModalHint1D: "Une pièce par ligne : Nom, Longueur, Quantité (ou Longueur, Quantité ; virgule, point-virgule ou tabulation).",
    csvPlaceholder1D: "Montant, 1180, 4\nTraverse, 760, 6\nRenfort, 520, 4",
    csvCancel: "Annuler",
    csvImport: "Importer les pièces",
    csvEmptyWarn: "Aucune ligne valide détectée. Vérifiez les dimensions et le format.",
    savedToast: "Fichier .cutlist.json exporté",
    fileSavedToast: "Fichier enregistré",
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
      "Le cœur de CutList (2D et 1D) reste gratuit, rapide et 100 % local dans votre navigateur. Une version bureau hors ligne autonome (Windows, Linux, macOS) inclut :",
    proItems: [
      "Application bureau 100 % hors ligne (Windows, Linux, macOS) avec moteur natif Rust",
      "Enregistrement local sur disque de vos projets et de vos stocks bois nommés (panneaux, massif, tasseaux, chutes)",
      "Export PDF vectoriel direct très léger, ordre de coupe pas-à-pas et export DXF",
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
    defaultNewName1D: "Nouveau débit 1D",
    defaultNewSheet: "Contreplaqué 18 mm",
    defaultNewBar1D: "Tasseau 45×45 (2,40 m)",
    defaultNewPart: "Pièce 1",
    defaultNewPart1D: "Montant 1",
    copySuffix: "(copie)",
    storageErrPrefix: "Erreur de stockage :",
    solverErrPrefix: "Erreur du solveur :",
  },
};

const UNPLACED_FR = {
  "No stock sheets configured": "Aucun panneau ou planche en stock configuré",
  "Stock sheet quantity exhausted": "Quantité de panneaux ou planches en stock épuisée",
  "Exceeds sheet length along locked grain direction": "Dépasse la longueur du panneau dans le sens du fil verrouillé",
  "Exceeds sheet dimensions along locked grain direction": "Dépasse les dimensions utiles du panneau dans le sens du fil verrouillé",
  "Larger than usable area of all available stock sheets": "Plus grande que la zone utile de tous les panneaux disponibles",
  "Does not fit usable sheet bounds": "Ne rentre pas dans la zone utile du panneau",
  "No stock bars configured": "Aucune barre ou tasseau en stock configuré",
  "Stock bar quantity exhausted": "Quantité de barres ou tasseaux en stock épuisée",
  "Exceeds usable length of all available stock bars": "Dépasse la longueur utile de toutes les barres disponibles",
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

function normalizeMode(m) {
  return m === "1d" ? "1d" : "2d";
}

function normalizeGrain(grain, canRotate) {
  if (grain === "width" || grain === "length" || grain === "free") return grain;
  return canRotate === false ? "length" : "free";
}

function normalizePart2D(p) {
  const grain = normalizeGrain(p.grain, p.canRotate);
  return {
    id: String(p.id || uid("part")),
    label: String(p.label || ""),
    length: Number(p.length) || 0,
    width: Number(p.width) || 0,
    qty: Math.max(1, Number(p.qty) || 1),
    canRotate: grain === "free",
    grain,
    banding: p.banding
      ? {
          top: Boolean(p.banding.top),
          bottom: Boolean(p.banding.bottom),
          left: Boolean(p.banding.left),
          right: Boolean(p.banding.right),
        }
      : { top: false, bottom: false, left: false, right: false },
  };
}

function normalizeStock2D(s) {
  return {
    id: String(s.id || uid(s.isOffcut ? "offcut" : "sheet")),
    label: String(s.label || ""),
    length: Number(s.length) || 0,
    width: Number(s.width) || 0,
    qty: Math.max(0, Number(s.qty) || 0),
    cost: Number(s.cost) || 0,
    hasGrain: Boolean(s.hasGrain),
    isOffcut: Boolean(s.isOffcut),
  };
}

function normalizeStock1D(s) {
  return {
    id: String(s.id || uid(s.isOffcut ? "offcut1d" : "bar")),
    label: String(s.label || ""),
    length: Number(s.length) || 0,
    qty: Math.max(0, Number(s.qty) || 0),
    cost: Number(s.cost) || 0,
    isOffcut: Boolean(s.isOffcut),
  };
}

function normalizePart1D(p) {
  return {
    id: String(p.id || uid("p1d")),
    label: String(p.label || ""),
    length: Number(p.length) || 0,
    qty: Math.max(1, Number(p.qty) || 1),
  };
}

function slugifyName(name) {
  return (
    String(name || "cutlist")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "cutlist"
  );
}

function formatByteSize(bytes, lang) {
  const kb = Math.max(1, Math.round(bytes / 1024));
  return lang === "fr" ? `${kb} Ko` : `${kb} KB`;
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

async function downloadText(filename, content, mime) {
  if (globalThis.__CUTLIST_EXPORT__ && typeof globalThis.__CUTLIST_EXPORT__.saveTextFile === "function") {
    const savedPath = await globalThis.__CUTLIST_EXPORT__.saveTextFile(filename, content);
    return { desktop: true, path: String(savedPath || filename) };
  }
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { desktop: false, path: filename };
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

  const callCompute1D = (inp) =>
    new Promise((resolve, reject) => {
      api.computePlan1DAsync(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
    });

  const callExportPdf2D = (inp, lang, projectName) =>
    new Promise((resolve, reject) => {
      api.exportPdf2DAsync(inp)(lang)(projectName)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
    });

  const callExportPdf1D = (inp, lang, projectName) =>
    new Promise((resolve, reject) => {
      api.exportPdf1DAsync(inp)(lang)(projectName)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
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
  const presets1d = api.getPresets1D(undefined);

  function default1DBlock(unit) {
    const base = presets1d[0];
    if (base) {
      return {
        settings1d: { ...base.settings },
        stocks1d: base.stocks.map(normalizeStock1D),
        parts1d: base.parts.map(normalizePart1D),
      };
    }
    const isImp = unit === "imperial";
    return {
      settings1d: {
        kerf: 32,
        trim: 0,
        trimOffcuts: false,
        minOffcutDim: isImp ? 3048 : 3000,
      },
      stocks1d: [
        {
          id: uid("bar"),
          label: isImp ? '2x4 Stud 8ft' : "Tasseau 45×45 (2,40 m)",
          length: isImp ? 24384 : 24000,
          qty: 0,
          cost: 6,
          isOffcut: false,
        },
      ],
      parts1d: [
        {
          id: uid("p1d"),
          label: "Piece 1",
          length: isImp ? 9144 : 11800,
          qty: 4,
        },
      ],
    };
  }

  function presetToState(preset, lang, prev1d) {
    const d1 = prev1d || default1DBlock(normalizeUnit(preset.unit));
    return {
      mode: "2d",
      lang: lang || "en",
      unit: normalizeUnit(preset.unit),
      projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
      activeProjectId: "",
      activeStockId: "",
      dirty: false,
      settings: { ...preset.settings },
      stocks: preset.stocks.map(normalizeStock2D),
      parts: preset.parts.map(normalizePart2D),
      settings1d: { ...d1.settings1d },
      stocks1d: d1.stocks1d.map(normalizeStock1D),
      parts1d: d1.parts1d.map(normalizePart1D),
      render: {
        showCuts: true,
        showOffcuts: true,
        showBanding: true,
        showGrain: true,
      },
      activeTabs: {},
      activeTabs1d: {},
      selectedCuts: {},
    };
  }

  function preset1DToState(preset, lang, prevState) {
    const unit = normalizeUnit(preset.unit);
    return {
      mode: "1d",
      lang: lang || "en",
      unit,
      projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
      activeProjectId: "",
      activeStockId: "",
      dirty: false,
      settings: prevState?.settings ? { ...prevState.settings } : { ...presets[0].settings },
      stocks: prevState?.stocks ? prevState.stocks.map(normalizeStock2D) : presets[0].stocks.map(normalizeStock2D),
      parts: prevState?.parts ? prevState.parts.map(normalizePart2D) : presets[0].parts.map(normalizePart2D),
      settings1d: { ...preset.settings },
      stocks1d: preset.stocks.map(normalizeStock1D),
      parts1d: preset.parts.map(normalizePart1D),
      render: prevState?.render || {
        showCuts: true,
        showOffcuts: true,
        showBanding: true,
        showGrain: true,
      },
      activeTabs: {},
      activeTabs1d: {},
      selectedCuts: {},
    };
  }

  function blankProjectState(lang, unit, mode) {
    const isImp = unit === "imperial";
    const dict = I18N[lang] || I18N.en;
    const m = normalizeMode(mode);
    return {
      mode: m,
      lang,
      unit,
      projectName: m === "1d" ? dict.defaultNewName1D : dict.defaultNewName,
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
          grain: "free",
          banding: { top: false, bottom: false, left: false, right: false },
        },
      ],
      settings1d: {
        kerf: 32,
        trim: 0,
        trimOffcuts: false,
        minOffcutDim: isImp ? 3048 : 3000,
      },
      stocks1d: [
        {
          id: uid("bar"),
          label: isImp ? '2x4 Stud 8ft' : dict.defaultNewBar1D,
          length: isImp ? 24384 : 24000,
          qty: 0,
          cost: 6,
          isOffcut: false,
        },
      ],
      parts1d: [
        {
          id: uid("p1d"),
          label: dict.defaultNewPart1D,
          length: isImp ? 9144 : 10000,
          qty: 4,
        },
      ],
      render: {
        showCuts: true,
        showOffcuts: true,
        showBanding: true,
        showGrain: true,
      },
      activeTabs: {},
      activeTabs1d: {},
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
          const unit = normalizeUnit(parsed.unit);
          const d1 = default1DBlock(unit);
          return {
            mode: normalizeMode(parsed.mode),
            lang: parsed.lang === "fr" ? "fr" : "en",
            unit,
            projectName: parsed.projectName || (parsed.lang === "fr" ? "Mon projet" : "My Cutlist"),
            activeProjectId: typeof parsed.activeProjectId === "string" ? parsed.activeProjectId : "",
            activeStockId: typeof parsed.activeStockId === "string" ? parsed.activeStockId : "",
            dirty: false,
            settings: parsed.settings,
            stocks: parsed.stocks.map(normalizeStock2D),
            parts: parsed.parts.map(normalizePart2D),
            settings1d: parsed.settings1d ? { ...d1.settings1d, ...parsed.settings1d } : d1.settings1d,
            stocks1d: Array.isArray(parsed.stocks1d) ? parsed.stocks1d.map(normalizeStock1D) : d1.stocks1d,
            parts1d: Array.isArray(parsed.parts1d) ? parsed.parts1d.map(normalizePart1D) : d1.parts1d,
            render: parsed.render || { showCuts: true, showOffcuts: true, showBanding: true, showGrain: true },
            activeTabs: {},
            activeTabs1d: {},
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
  let lastResult1D = null;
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
          mode: state.mode,
          lang: state.lang,
          unit: state.unit,
          projectName: state.projectName,
          activeProjectId: state.activeProjectId,
          activeStockId: state.activeStockId,
          settings: state.settings,
          stocks: state.stocks,
          parts: state.parts,
          settings1d: state.settings1d,
          stocks1d: state.stocks1d,
          parts1d: state.parts1d,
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
    el._timer = setTimeout(() => el.classList.remove("visible"), 3000);
  }

  function currentSolveInput() {
    return {
      unit: state.unit,
      settings: state.settings,
      stocks: state.stocks.map(normalizeStock2D),
      parts: state.parts.map(normalizePart2D),
      render: {
        ...state.render,
        trimPrefix: state.lang === "fr" ? "D" : "T",
      },
    };
  }

  function currentSolve1DInput() {
    return {
      unit: state.unit,
      trimPrefix: state.lang === "fr" ? "D" : "T",
      settings: state.settings1d,
      stocks: state.stocks1d.map(normalizeStock1D),
      parts: state.parts1d.map(normalizePart1D),
    };
  }

  function buildProjectSummary() {
    if (state.mode === "1d") {
      const totalParts = state.parts1d.reduce((acc, p) => acc + Math.max(0, Number(p.qty) || 0), 0);
      return `1D · ${totalParts} ${t("partsCount")} · ${state.stocks1d.length} ${t("stocksCount")}`;
    }
    const totalParts = state.parts.reduce((acc, p) => acc + Math.max(0, Number(p.qty) || 0), 0);
    const totalStocks = state.stocks.length;
    return `${totalParts} ${t("partsCount")} · ${totalStocks} ${t("stocksCount")}`;
  }

  function buildStockSummary(stocks, mode) {
    const offcuts = stocks.filter((s) => s.isOffcut).length;
    const sheets = stocks.length - offcuts;
    const prefix = mode === "1d" ? "1D · " : "";
    if (offcuts > 0 && sheets > 0) {
      return `${prefix}${sheets} + ${offcuts} ${t("offcutLabel")}`;
    }
    if (offcuts > 0) {
      return `${prefix}${offcuts} ${t("offcutLabel")}`;
    }
    return `${prefix}${sheets} ${t("stocksCount")}`;
  }

  function serializeProjectPayload() {
    return JSON.stringify(
      {
        version: 1,
        mode: state.mode,
        projectName: state.projectName,
        unit: state.unit,
        settings: state.settings,
        stocks: state.stocks,
        parts: state.parts,
        settings1d: state.settings1d,
        stocks1d: state.stocks1d,
        parts1d: state.parts1d,
      },
      null,
      2
    );
  }

  function serializeStockPayload(name, stocks, mode) {
    return JSON.stringify(
      {
        version: 1,
        mode: normalizeMode(mode),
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

  function cloneStocks1DFreshIds(stocks) {
    return stocks.map((s) => ({
      id: uid(s.isOffcut ? "offcut1d" : "bar"),
      label: String(s.label || ""),
      length: Number(s.length) || 0,
      qty: Number(s.qty) || 0,
      cost: Number(s.cost) || 0,
      isOffcut: Boolean(s.isOffcut),
    }));
  }

  function grainVisual(grain) {
    if (grain === "length") {
      return { cls: "grain-btn grain-len", label: t("grainLengthLabel"), tip: t("grainLengthTip") };
    }
    if (grain === "width") {
      return { cls: "grain-btn grain-wid", label: t("grainWidthLabel"), tip: t("grainWidthTip") };
    }
    return { cls: "grain-btn", label: t("grainFreeLabel"), tip: t("grainFreeTip") };
  }

  function nextGrainState(cur) {
    if (cur === "free") return "length";
    if (cur === "length") return "width";
    return "free";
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
      const has2d = Array.isArray(data.stocks) && Array.isArray(data.parts);
      const has1d = Array.isArray(data.stocks1d) && Array.isArray(data.parts1d);
      if (!has2d && !has1d) {
        throw new Error("Invalid project payload");
      }
      const baseName = loaded.entry.name || data.projectName || t("defaultNewName");
      state.mode = normalizeMode(data.mode || (has1d && !has2d ? "1d" : "2d"));
      state.unit = normalizeUnit(data.unit);
      state.projectName = asCopy ? `${baseName} ${t("copySuffix")}` : baseName;
      state.activeProjectId = asCopy ? "" : loaded.entry.id;
      state.activeStockId = "";
      state.dirty = Boolean(asCopy);
      if (data.settings) {
        state.settings = { ...state.settings, ...data.settings };
      }
      if (has2d) {
        state.stocks = data.stocks.map(normalizeStock2D);
        state.parts = data.parts.map(normalizePart2D);
      }
      if (data.settings1d) {
        state.settings1d = { ...state.settings1d, ...data.settings1d };
      }
      if (has1d) {
        state.stocks1d = data.stocks1d.map(normalizeStock1D);
        state.parts1d = data.parts1d.map(normalizePart1D);
      }
      state.selectedCuts = {};
      state.activeTabs = {};
      state.activeTabs1d = {};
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
      const savedMode = normalizeMode(data.mode);
      if (state.mode === "2d" && savedMode === "1d") {
        showToast(t("stockModeMismatchWarn"));
        return false;
      }
      if (state.mode === "1d") {
        const cloned = cloneStocks1DFreshIds(data.stocks);
        if (mode === "append") {
          state.stocks1d.push(...cloned);
          showToast(`${t("stockAppendedToast")} (${loaded.entry.name})`);
        } else {
          state.stocks1d = cloned;
          state.activeStockId = loaded.entry.id;
          showToast(`${t("stockLoadedToast")} (${loaded.entry.name})`);
        }
      } else {
        const cloned = cloneStocksFreshIds(data.stocks);
        if (mode === "append") {
          state.stocks.push(...cloned);
          showToast(`${t("stockAppendedToast")} (${loaded.entry.name})`);
        } else {
          state.stocks = cloned;
          state.activeStockId = loaded.entry.id;
          showToast(`${t("stockLoadedToast")} (${loaded.entry.name})`);
        }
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
    if (state.mode === "1d") {
      callCompute1D(currentSolve1DInput())
        .then((res) => {
          if (mySeq !== solveSeq) return;
          lastResult1D = res;
          lastSolveMs = Math.max(0.1, performance.now() - t0);
          renderOutputPane();
        })
        .catch((err) => {
          if (mySeq !== solveSeq) return;
          showToast(`${t("solverErrPrefix")} ${err.message}`);
        });
      return;
    }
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

  async function exportCurrentProjectJson() {
    const filename = `${slugifyName(state.projectName)}.cutlist.json`;
    try {
      const res = await downloadText(filename, serializeProjectPayload(), "application/json");
      showToast(res.desktop ? `${t("fileSavedToast")} : ${res.path}` : t("savedToast"));
    } catch (err) {
      showToast(`${t("storageErrPrefix")} ${err.message}`);
    }
  }

  async function exportCurrentPdf() {
    const suffix = state.mode === "1d" ? "-1d" : "";
    const filename = `${slugifyName(state.projectName)}${suffix}.pdf`;
    try {
      const pdfBytes =
        state.mode === "1d"
          ? await callExportPdf1D(currentSolve1DInput(), state.lang, state.projectName)
          : await callExportPdf2D(currentSolveInput(), state.lang, state.projectName);
      const sizeStr = formatByteSize(pdfBytes.length, state.lang);
      const res = await downloadText(filename, pdfBytes, "application/pdf");
      showToast(
        res.desktop
          ? `${t("pdfSavedToast")} (${sizeStr}) : ${res.path}`
          : `${t("pdfExportedToast")} (${sizeStr}) : ${filename}`
      );
    } catch (err) {
      showToast(`${t("pdfExportErrPrefix")} ${err.message}`);
    }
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
    const activePresets = state.mode === "1d" ? presets1d : presets;
    const presetButtons = activePresets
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
              <div class="mode-switch" role="group" aria-label="Optimization mode">
                <button class="${state.mode === "2d" ? "active" : ""}" data-mode="2d">${esc(t("mode2d"))}</button>
                <button class="${state.mode === "1d" ? "active" : ""}" data-mode="1d">${esc(t("mode1d"))}</button>
              </div>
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
          <button class="btn-primary" id="btn-export-pdf">${esc(t("exportPdf"))}</button>
          <button class="btn-secondary" id="btn-print">${esc(t("printBtn"))}</button>
          <button class="btn-ghost" id="btn-feedback">${esc(t("feedbackBtn"))}</button>
          ${
            api.isDesktop && globalThis.__CUTLIST_UPDATER__
              ? `<button class="btn-ghost" id="btn-updates">${esc(t("updatesBtn"))}</button>`
              : api.isDesktop
              ? ""
              : `<button class="btn-pro" id="btn-pro">${esc(t("proBtn"))}</button>`
          }
          ${isSupporter() ? "" : `<button class="btn-support" id="btn-support" title="${esc(t("supportBtnTip"))}">♥ ${esc(t("supportBtn"))}</button>`}
          <input type="file" id="input-load-json" accept=".json,application/json" hidden />
        </div>
      </div>
    `;

    el.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = normalizeMode(btn.dataset.mode);
        if (nextMode === state.mode) return;
        state.mode = nextMode;
        state.activeStockId = "";
        renderAll();
      });
    });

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
      state = blankProjectState(state.lang, state.unit, state.mode);
      renderAll();
      showToast(t("newProjectToast"));
    });

    el.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mode === "1d") {
          const found = presets1d.find((p) => p.id === btn.dataset.preset);
          if (found) {
            state = preset1DToState(found, state.lang, state);
            renderAll();
          }
        } else {
          const found = presets.find((p) => p.id === btn.dataset.preset);
          if (found) {
            state = presetToState(found, state.lang, {
              settings1d: state.settings1d,
              stocks1d: state.stocks1d,
              parts1d: state.parts1d,
            });
            renderAll();
          }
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
          const has2d = Array.isArray(data.stocks) && Array.isArray(data.parts);
          const has1d = Array.isArray(data.stocks1d) && Array.isArray(data.parts1d);
          if (!has2d && !has1d) {
            throw new Error("Invalid");
          }
          state.mode = normalizeMode(data.mode || (has1d && !has2d ? "1d" : "2d"));
          state.unit = normalizeUnit(data.unit);
          state.projectName = data.projectName || file.name.replace(/\.cutlist\.json$/i, "").replace(/\.json$/i, "");
          state.activeProjectId = "";
          state.activeStockId = "";
          state.dirty = true;
          if (data.settings) state.settings = { ...state.settings, ...data.settings };
          if (has2d) {
            state.stocks = data.stocks.map(normalizeStock2D);
            state.parts = data.parts.map(normalizePart2D);
          }
          if (data.settings1d) state.settings1d = { ...state.settings1d, ...data.settings1d };
          if (has1d) {
            state.stocks1d = data.stocks1d.map(normalizeStock1D);
            state.parts1d = data.parts1d.map(normalizePart1D);
          }
          renderAll();
        } catch (_) {
          showToast(t("invalidJsonToast"));
        }
      };
      reader.readAsText(file);
    });

    el.querySelector("#btn-export-pdf")?.addEventListener("click", exportCurrentPdf);
    el.querySelector("#btn-print")?.addEventListener("click", () => window.print());
    el.querySelector("#btn-feedback")?.addEventListener("click", openFeedbackModal);
    el.querySelector("#btn-updates")?.addEventListener("click", openUpdatesModal);
    el.querySelector("#btn-pro")?.addEventListener("click", openProModal);
    el.querySelector("#btn-support")?.addEventListener("click", openSupportModal);
  }

  function isSupporter() {
    try {
      return localStorage.getItem(SUPPORTER_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function markSupporter() {
    try {
      localStorage.setItem(SUPPORTER_KEY, "1");
    } catch (_) {
      // ignore storage errors
    }
  }

  function openExternalLink(url) {
    if (globalThis.__CUTLIST_EXTERNAL__ && typeof globalThis.__CUTLIST_EXTERNAL__.openUrl === "function") {
      globalThis.__CUTLIST_EXTERNAL__.openUrl(url).catch(() => {
        navigator.clipboard?.writeText(url).then(() => showToast(t("copiedToast"))).catch(() => {});
      });
      return;
    }
    if (typeof window.open === "function") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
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
      if (state.mode === "1d") {
        state.stocks1d = [];
      } else {
        state.stocks = [];
      }
      state.activeStockId = "";
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
      showToast(t("stockClearedToast"));
    });

    bar.querySelector("#btn-stock-manage")?.addEventListener("click", openManageStocksModal);
  }

  function renderSidebar1D(el) {
    const unitSuffix = unitSuffixFor(state.unit);
    const fBare = (d) => api.formatDimBare(state.unit)(d);

    const stockRows = state.stocks1d
      .map(
        (s, idx) => `
      <tr data-stock1d-idx="${idx}" class="${s.isOffcut ? "row-offcut" : ""}">
        <td><input class="in-text" type="text" data-sf1d="label" value="${esc(s.label)}" /></td>
        <td><input class="in-dim" type="text" data-sf1d="length" value="${esc(fBare(s.length))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-qty" type="number" min="0" data-sf1d="qty" value="${s.qty > 0 ? s.qty : ""}" placeholder="${esc(t("unlimited"))}" title="${esc(
          t("qtyTip")
        )}" /></td>
        <td><input class="in-cost" type="number" min="0" step="0.5" data-sf1d="cost" value="${s.cost}" /></td>
        <td class="cell-actions">
          <button class="icon-toggle ${s.isOffcut ? "on-green" : ""}" data-s1dtoggle="isOffcut" title="${esc(t("offcutTip"))}">♻</button>
          <button class="icon-del" data-s1ddel="${idx}" title="${esc(t("delTip"))}">×</button>
        </td>
      </tr>
    `
      )
      .join("");

    const partRows = state.parts1d
      .map(
        (p, idx) => `
      <tr data-part1d-idx="${idx}">
        <td><input class="in-text" type="text" data-pf1d="label" value="${esc(p.label)}" /></td>
        <td><input class="in-dim" type="text" data-pf1d="length" value="${esc(fBare(p.length))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-qty" type="number" min="1" data-pf1d="qty" value="${p.qty}" /></td>
        <td class="cell-actions">
          <button class="icon-dup" data-p1ddup="${idx}" title="${esc(t("dupTip"))}">⧉</button>
          <button class="icon-del" data-p1ddel="${idx}" title="${esc(t("delTip"))}">×</button>
        </td>
      </tr>
    `
      )
      .join("");

    el.innerHTML = `
      <section class="panel-card">
        <div class="card-head">
          <h2>${esc(t("shopSettings1D"))}</h2>
        </div>
        <div class="settings-grid">
          <label>
            <span>${esc(t("kerf"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set1d-kerf" value="${esc(fBare(state.settings1d.kerf))}" />
          </label>
          <label>
            <span>${esc(t("trim1d"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set1d-trim" value="${esc(fBare(state.settings1d.trim))}" />
          </label>
          <label title="${esc(t("minOffcut1dTip"))}">
            <span>${esc(t("minOffcut"))} (${unitSuffix})</span>
            <input class="in-dim" type="text" id="set1d-min-offcut" value="${esc(fBare(state.settings1d.minOffcutDim))}" title="${esc(
      t("minOffcut1dTip")
    )}" />
          </label>
        </div>
      </section>

      <section class="panel-card">
        <div class="card-head">
          <h2>${esc(t("stockTitle1D"))}</h2>
          <div class="head-btns">
            <button class="btn-mini" id="btn-add-bar1d">${esc(t("addBar1D"))}</button>
            <button class="btn-mini btn-mini-green" id="btn-add-offcut1d">${esc(t("addOffcut"))}</button>
          </div>
        </div>
        <div class="stock-lib-bar" id="stock-lib-bar"></div>
        <div class="table-wrap">
          <table class="edit-table">
            <thead>
              <tr>
                <th>${esc(t("colName"))}</th>
                <th>${esc(t("colLen"))}</th>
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
          <h2>${esc(t("partsTitle1D"))}</h2>
          <div class="head-btns">
            <button class="btn-mini" id="btn-paste-csv">${esc(t("pasteCsv"))}</button>
            <button class="btn-mini btn-mini-accent" id="btn-add-part1d">${esc(t("addPart"))}</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="edit-table">
            <thead>
              <tr>
                <th>${esc(t("colName"))}</th>
                <th>${esc(t("colLen"))}</th>
                <th>${esc(t("colQty"))}</th>
                <th>${esc(t("colFlags"))}</th>
              </tr>
            </thead>
            <tbody>${partRows}</tbody>
          </table>
        </div>
      </section>
    `;

    renderStockLibraryBar();

    const bindDim1D = (selector, field) => {
      const inp = el.querySelector(selector);
      inp?.addEventListener("input", () => {
        const parsed = api.parseDim(state.unit)(inp.value);
        if (parsed >= 0) {
          inp.classList.remove("invalid");
          state.settings1d[field] = parsed;
          markDirty();
          recomputeAndRenderOutput();
        } else {
          inp.classList.add("invalid");
        }
      });
      inp?.addEventListener("blur", () => {
        if (!inp.classList.contains("invalid")) {
          inp.value = api.formatDimBare(state.unit)(state.settings1d[field]);
        }
      });
    };
    bindDim1D("#set1d-kerf", "kerf");
    bindDim1D("#set1d-trim", "trim");
    bindDim1D("#set1d-min-offcut", "minOffcutDim");

    el.querySelector("#btn-add-bar1d")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.stocks1d.push({
        id: uid("bar"),
        label: isImp ? '2x4 Stud 8ft' : t("defaultNewBar1D"),
        length: isImp ? 24384 : 24000,
        qty: 0,
        cost: 6,
        isOffcut: false,
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    el.querySelector("#btn-add-offcut1d")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.stocks1d.push({
        id: uid("offcut1d"),
        label: state.lang === "fr" ? "Chute barre" : "Linear Offcut",
        length: isImp ? 12192 : 12000,
        qty: 1,
        cost: 0,
        isOffcut: true,
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    el.querySelector("#btn-add-part1d")?.addEventListener("click", () => {
      const isImp = state.unit === "imperial";
      state.parts1d.push({
        id: uid("p1d"),
        label: `${state.lang === "fr" ? "Pièce" : "Piece"} ${state.parts1d.length + 1}`,
        length: isImp ? 6096 : 8000,
        qty: 2,
      });
      markDirty();
      renderSidebar();
      recomputeAndRenderOutput();
    });

    el.querySelector("#btn-paste-csv")?.addEventListener("click", openCsvModal);

    el.querySelectorAll("tr[data-stock1d-idx]").forEach((tr) => {
      const idx = Number(tr.dataset.stock1dIdx);
      tr.querySelectorAll("[data-sf1d]").forEach((inp) => {
        const field = inp.dataset.sf1d;
        inp.addEventListener("input", () => {
          const stock = state.stocks1d[idx];
          if (!stock) return;
          if (field === "label") {
            stock.label = inp.value;
          } else if (field === "length") {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed > 0) {
              inp.classList.remove("invalid");
              stock.length = parsed;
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
        if (field === "length") {
          inp.addEventListener("blur", () => {
            const stock = state.stocks1d[idx];
            if (stock && !inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(stock.length);
            }
          });
        }
      });

      tr.querySelector("[data-s1dtoggle]")?.addEventListener("click", () => {
        state.stocks1d[idx].isOffcut = !state.stocks1d[idx].isOffcut;
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });

      tr.querySelector("[data-s1ddel]")?.addEventListener("click", () => {
        state.stocks1d.splice(idx, 1);
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });
    });

    el.querySelectorAll("tr[data-part1d-idx]").forEach((tr) => {
      const idx = Number(tr.dataset.part1dIdx);
      tr.querySelectorAll("[data-pf1d]").forEach((inp) => {
        const field = inp.dataset.pf1d;
        inp.addEventListener("input", () => {
          const part = state.parts1d[idx];
          if (!part) return;
          if (field === "label") {
            part.label = inp.value;
          } else if (field === "length") {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed > 0) {
              inp.classList.remove("invalid");
              part.length = parsed;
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
        if (field === "length") {
          inp.addEventListener("blur", () => {
            const part = state.parts1d[idx];
            if (part && !inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(part.length);
            }
          });
        }
      });

      tr.querySelector("[data-p1ddup]")?.addEventListener("click", () => {
        const orig = state.parts1d[idx];
        state.parts1d.splice(idx + 1, 0, { ...orig, id: uid("p1d") });
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });

      tr.querySelector("[data-p1ddel]")?.addEventListener("click", () => {
        state.parts1d.splice(idx, 1);
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
      });
    });
  }

  function renderSidebar() {
    const el = document.getElementById("sidebar");
    if (!el) return;
    if (state.mode === "1d") {
      renderSidebar1D(el);
      return;
    }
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
      .map((p, idx) => {
        const g = normalizeGrain(p.grain, p.canRotate);
        const gv = grainVisual(g);
        return `
      <tr data-part-idx="${idx}">
        <td><input class="in-text" type="text" data-pf="label" value="${esc(p.label)}" /></td>
        <td><input class="in-dim" type="text" data-pf="length" value="${esc(fBare(p.length))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-dim" type="text" data-pf="width" value="${esc(fBare(p.width))}" title="${esc(t("mathTip"))}" /></td>
        <td><input class="in-qty" type="number" min="1" data-pf="qty" value="${p.qty}" /></td>
        <td>
          <button class="${gv.cls}" data-pgrain="${idx}" title="${esc(gv.tip)}">${esc(gv.label)}</button>
        </td>
        <td class="cell-banding">
          <div class="band-box" title="${esc(t("colBanding"))}">
            <button class="band-edge band-top ${p.banding.top ? "on" : ""}" data-band="top" aria-label="Top edge"></button>
            <button class="band-edge band-right ${p.banding.right ? "on" : ""}" data-band="right" aria-label="Right edge"></button>
            <button class="band-edge band-bottom ${p.banding.bottom ? "on" : ""}" data-band="bottom" aria-label="Bottom edge"></button>
            <button class="band-edge band-left ${p.banding.left ? "on" : ""}" data-band="left" aria-label="Left edge"></button>
          </div>
        </td>
        <td class="cell-actions">
          <button class="icon-dup" data-pdup="${idx}" title="${esc(t("dupTip"))}">⧉</button>
          <button class="icon-del" data-pdel="${idx}" title="${esc(t("delTip"))}">×</button>
        </td>
      </tr>
    `;
      })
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
                <th>${esc(t("colGrain"))}</th>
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
        grain: "free",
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

      tr.querySelector("[data-pgrain]")?.addEventListener("click", (ev) => {
        const part = state.parts[idx];
        if (!part) return;
        const cur = normalizeGrain(part.grain, part.canRotate);
        const next = nextGrainState(cur);
        part.grain = next;
        part.canRotate = next === "free";
        const gv = grainVisual(next);
        ev.currentTarget.className = gv.cls;
        ev.currentTarget.textContent = gv.label;
        ev.currentTarget.title = gv.tip;
        markDirty();
        recomputeAndRenderOutput();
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

  function renderOutputPane1D(el) {
    if (!lastResult1D) return;
    const m = lastResult1D.metrics;
    const effClass = m.efficiencyPct >= 80 ? "kpi-good" : m.efficiencyPct >= 60 ? "kpi-warn" : "kpi-low";

    const barsDetail =
      m.offcutsUsed > 0
        ? `${m.freshBarsUsed} ${t("freshLabel")} + ${m.offcutsUsed} ${t("offcutLabel")}`
        : `${m.totalPartsPlaced}/${m.totalPartsRequested} ${t("partsCount")}`;

    const unplacedBanner =
      lastResult1D.unplaced.length > 0
        ? `
      <div class="alert-banner">
        <strong>${esc(t("unplacedTitle"))} (${m.totalPartsUnplaced}) :</strong>
        <ul>
          ${lastResult1D.unplaced
            .map(
              (u) =>
                `<li><b>${esc(u.label)}</b> (${u.qty} × ${esc(api.formatDim(state.unit)(u.length))}) : ${esc(translateReason(u.reason))}</li>`
            )
            .join("")}
        </ul>
      </div>
    `
        : "";

    const barsHtml =
      lastResult1D.bars.length === 0
        ? `<div class="empty-state">${esc(t("emptyState1D"))}</div>`
        : lastResult1D.bars
            .map((b) => {
              const tab = state.activeTabs1d[b.barIndex] || "cuts";
              const cutRows = b.cuts
                .map((c) => {
                  const badge = c.isTrim ? `${state.lang === "fr" ? "D" : "T"}${c.seqNum}` : `#${c.seqNum}`;
                  const kind = c.isTrim
                    ? c.seqNum === 1
                      ? t("cutTrimStart1D")
                      : t("cutTrimEnd1D")
                    : c.label;
                  return `
                <tr class="${c.isTrim ? "cut-step-trim" : ""}">
                  <td class="mono">${esc(badge)}</td>
                  <td><span class="cut-pill ${c.isTrim ? "pill-trim" : "pill-v"}">${esc(kind)}</span></td>
                  <td class="mono bold">${esc(c.measureText)}</td>
                  <td class="mono muted">${esc(c.positionText)}</td>
                </tr>
              `;
                })
                .join("");

              const partsSummary = b.parts
                .map(
                  (p) =>
                    `<span class="part-pill">${esc(p.label)} <span class="mono">${esc(p.dimText)}</span></span>`
                )
                .join("");

              return `
          <article class="sheet-card" data-bar1d-card="${b.barIndex}">
            <div class="sheet-head">
              <div class="sheet-title">
                <span class="sheet-num">${esc(t("barLabel"))} #${b.barIndex}</span>
                <h3>${esc(b.stockLabel)}</h3>
                <span class="mono muted">${esc(b.dimText)}</span>
                ${b.isOffcut ? `<span class="tag-green">${esc(t("offcutBadge"))}</span>` : ""}
              </div>
              <div class="sheet-meta">
                <span class="eff-badge">${esc(b.efficiencyText)}</span>
                <span class="muted small">${b.partCount} ${esc(t("partsCount"))} · ${b.cutCount} ${esc(t("cutsCount"))}</span>
                ${
                  b.reusable && b.leftover > 0
                    ? `<button class="btn-mini btn-mini-green no-print" data-save-offcut1d="${b.barIndex}">${esc(t("addOffcut1DBtn"))} (${esc(
                        b.leftoverText
                      )})</button>`
                    : ""
                }
              </div>
            </div>

            <div class="svg-stage">
              ${b.svg}
            </div>

            <div class="sheet-details">
              <div class="detail-tabs no-print">
                <button class="${tab === "cuts" ? "active" : ""}" data-tab1d-bar="${b.barIndex}" data-tab1d="cuts">${esc(t("cutSeqTab"))} (${b.cutCount})</button>
                <button class="${tab === "parts" ? "active" : ""}" data-tab1d-bar="${b.barIndex}" data-tab1d="parts">${esc(t("partsTab1D"))} (${b.partCount})</button>
              </div>

              <div class="tab-panel ${tab === "cuts" ? "open" : "print-show"}">
                <div class="cuts-scroll-wrap">
                  <table class="cuts-table">
                    <thead>
                      <tr>
                        <th>${esc(t("cutColIdx"))}</th>
                        <th>${esc(t("cutColDir"))}</th>
                        <th>${esc(t("cutColStop1D"))}</th>
                        <th>${esc(t("cutColPos1D"))}</th>
                      </tr>
                    </thead>
                    <tbody>${cutRows}</tbody>
                  </table>
                </div>
              </div>

              <div class="tab-panel ${tab === "parts" ? "open" : ""}">
                <div class="pills-wrap">${partsSummary}</div>
              </div>
            </div>
          </article>
        `;
            })
            .join("");

    el.innerHTML = `
      <div class="print-only print-header">
        <h1>${esc(t("printTitle"))} (1D) · ${esc(state.projectName)}</h1>
        <p>${esc(t("printSummary"))} : ${m.barsUsed} ${esc(t("kpiBars").toLowerCase())}, ${esc(m.efficiencyText)} ${esc(
      t("kpiEff").toLowerCase()
    )}, ${esc(t("kpiCuts1D"))} : ${m.totalCutCount}.</p>
      </div>

      <section class="kpi-grid kpi-grid-5">
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiBars"))}</span>
          <strong class="kpi-val">${m.barsUsed}</strong>
          <span class="kpi-sub">${esc(barsDetail)}</span>
        </div>
        <div class="kpi-card ${effClass}">
          <span class="kpi-label">${esc(t("kpiEff"))}</span>
          <strong class="kpi-val">${esc(m.efficiencyText)}</strong>
          <span class="kpi-sub">${esc(m.usedLengthText)} / ${esc(m.wasteLengthText)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiCost"))}</span>
          <strong class="kpi-val">${esc(m.totalCostText)}</strong>
          <span class="kpi-sub">${m.freshBarsUsed} ${esc(t("freshLabel"))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiCuts1D"))}</span>
          <strong class="kpi-val">${m.totalCutCount}</strong>
          <span class="kpi-sub">${m.totalPartsPlaced} ${esc(t("partsCount"))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${esc(t("kpiOffcuts"))}</span>
          <strong class="kpi-val">${esc(m.reusableOffcutText)}</strong>
          <span class="kpi-sub">≥ ${esc(api.formatDim(state.unit)(state.settings1d.minOffcutDim))}</span>
        </div>
      </section>

      ${unplacedBanner}

      <div class="overlay-bar no-print">
        <div class="overlay-toggles">
          <span class="group-label">${esc(t("mode1d"))}</span>
        </div>
        <div class="overlay-right">
          ${
            lastResult1D.bars.length > 0
              ? `<button class="btn-mini btn-mini-green" id="btn-apply-cut-stock">${esc(t("applyCutBtn"))}</button>`
              : ""
          }
          <span class="perf-pill mono" title="${esc(api.engineLabel || "PureScript")}">${esc(lastResult1D.strategy)} · ${lastSolveMs.toFixed(1)} ms</span>
        </div>
      </div>

      <div class="sheets-stack">
        ${barsHtml}
      </div>
    `;

    el.querySelector("#btn-apply-cut-stock")?.addEventListener("click", openApplyCutModal);

    el.querySelectorAll("[data-tab1d-bar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTabs1d[Number(btn.dataset.tab1dBar)] = btn.dataset.tab1d;
        renderOutputPane();
      });
    });

    el.querySelectorAll("[data-save-offcut1d]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bIdx = Number(btn.dataset.saveOffcut1d);
        const bar = lastResult1D.bars.find((b) => b.barIndex === bIdx);
        if (!bar || !bar.reusable || bar.leftover <= 0) return;
        state.stocks1d.unshift({
          id: uid("offcut1d"),
          label: `${bar.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"})`,
          length: bar.leftover,
          qty: 1,
          cost: 0,
          isOffcut: true,
        });
        markDirty();
        renderSidebar();
        recomputeAndRenderOutput();
        showToast(t("offcutsAddedToast"));
      });
    });
  }

  function renderOutputPane() {
    const el = document.getElementById("output-pane");
    if (!el) return;
    if (state.mode === "1d") {
      renderOutputPane1D(el);
      return;
    }
    if (!lastResult) return;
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
      btn.addEventListener("click", async () => {
        const sIdx = Number(btn.dataset.dlDxf);
        const sheet = lastResult.sheets.find((s) => s.sheetIndex === sIdx);
        if (sheet) {
          try {
            const res = await downloadText(`cutlist-sheet-${sIdx}.dxf`, sheet.dxf, "application/dxf");
            if (res.desktop) {
              showToast(`${t("fileSavedToast")} : ${res.path}`);
            }
          } catch (err) {
            showToast(`${t("storageErrPrefix")} ${err.message}`);
          }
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
    const is1D = state.mode === "1d";
    const curStocks = is1D ? state.stocks1d : state.stocks;
    if (curStocks.length === 0) {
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
          <input type="text" id="stock-save-name" value="${esc(defaultName)}" placeholder="${esc(
        is1D ? t("stockSavePlaceholder1D") : t("stockSavePlaceholder")
      )}" />
        </label>
        <p class="muted small">${curStocks.length} ${esc(t("stocksCount"))} (${esc(buildStockSummary(curStocks, state.mode))})</p>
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
              summary: buildStockSummary(curStocks, state.mode),
              payload: serializeStockPayload(name, curStocks, state.mode),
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
    const is1D = state.mode === "1d";
    const usedUnits = is1D ? lastResult1D?.bars || [] : lastResult?.sheets || [];
    if (usedUnits.length === 0) return;
    const curStocks = is1D ? state.stocks1d : state.stocks;

    const usedByStockId = new Map();
    usedUnits.forEach((u) => {
      usedByStockId.set(u.stockId, (usedByStockId.get(u.stockId) || 0) + 1);
    });

    const finiteChanges = [];
    curStocks.forEach((s) => {
      const used = usedByStockId.get(s.id) || 0;
      if (used > 0 && s.qty > 0) {
        const remaining = Math.max(0, s.qty - used);
        finiteChanges.push({ stock: s, used, remaining });
      }
    });

    const allReusableOffcuts = [];
    if (is1D) {
      usedUnits.forEach((b) => {
        if (b.reusable && b.leftover > 0) {
          allReusableOffcuts.push({
            label: `${b.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"})`,
            length: b.leftover,
          });
        }
      });
    } else {
      usedUnits.forEach((sh) => {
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
    }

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
          const offcutWord = state.lang === "fr" ? "Chute" : "Offcut";

          const existingIds = new Set(curStocks.map((s) => s.id));
          const computed = is1D
            ? api.applyCutToStock1D(addOffcuts)(offcutWord)(curStocks)(usedUnits)
            : api.applyCutToStock2D(addOffcuts)(offcutWord)(curStocks)(usedUnits);
          const nextStocks = computed.map((s) =>
            existingIds.has(s.id) ? { ...s } : { ...s, id: uid(is1D ? "offcut1d" : "offcut") }
          );

          if (is1D) {
            state.stocks1d = nextStocks;
          } else {
            state.stocks = nextStocks;
          }
          markDirty();

          if (libTargetId) {
            const targetEntry = savedStocks.find((s) => s.id === libTargetId);
            if (targetEntry) {
              try {
                await store.saveStock({
                  id: targetEntry.id,
                  name: targetEntry.name,
                  summary: buildStockSummary(nextStocks, state.mode),
                  payload: serializeStockPayload(targetEntry.name, nextStocks, state.mode),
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
    const is1D = state.mode === "1d";
    showModal(
      `
        <h3>${esc(t("csvModalTitle"))}</h3>
        <p class="muted small">${esc(is1D ? t("csvModalHint1D") : t("csvModalHint"))}</p>
        <textarea id="csv-textarea" rows="8" placeholder="${esc(is1D ? t("csvPlaceholder1D") : t("csvPlaceholder"))}"></textarea>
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
          if (is1D) {
            const parsed = api.parseCsv1D(state.unit)(state.parts1d.length)(raw);
            if (parsed.length === 0) {
              const err = modal.querySelector("#csv-err");
              if (err) err.textContent = t("csvEmptyWarn");
              return;
            }
            state.parts1d.push(...parsed.map(normalizePart1D));
          } else {
            const parsed = api.parseCsv(state.unit)(state.parts.length)(raw);
            if (parsed.length === 0) {
              const err = modal.querySelector("#csv-err");
              if (err) err.textContent = t("csvEmptyWarn");
              return;
            }
            state.parts.push(...parsed.map(normalizePart2D));
          }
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
          <button class="btn-secondary" id="modal-close">${esc(t("closeBtn"))}</button>
          <button class="btn-primary" id="btn-download-desktop">${esc(t("proDownloadBtn"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#modal-close")?.addEventListener("click", close);
        modal.querySelector("#btn-download-desktop")?.addEventListener("click", () => {
          openExternalLink(DESKTOP_RELEASES_URL);
        });
      }
    );
  }

  function openSupportModal() {
    showModal(
      `
        <h3>♥ ${esc(t("supportModalTitle"))}</h3>
        <p class="small">${esc(t("supportModalIntro"))}</p>
        <div class="support-cta-row">
          <button class="btn-kofi" id="btn-open-kofi">♥ ${esc(t("supportOpenKofi"))}</button>
          <button class="btn-secondary" id="btn-copy-kofi">${esc(t("supportCopyLink"))}</button>
        </div>
        <p class="muted small">${esc(t("supportOfflineNote"))}</p>
        <hr class="support-divider" />
        <p class="small bold" style="margin:0 0 4px;">${esc(t("supportAlreadyTitle"))}</p>
        <p class="muted small" style="margin:0;">${esc(t("supportAlreadyHint"))}</p>
        <div class="support-code-row">
          <input type="text" id="support-code-input" placeholder="${esc(t("supportCodePlaceholder"))}" autocomplete="off" />
          <button class="btn-secondary" id="btn-unlock-support">${esc(t("supportUnlockBtn"))}</button>
        </div>
        <p class="modal-err" id="support-code-err"></p>
        <div class="modal-actions" style="margin-top:12px;">
          <button class="btn-ghost" id="modal-close">${esc(t("closeBtn"))}</button>
        </div>
      `,
      (modal, close) => {
        modal.querySelector("#btn-open-kofi")?.addEventListener("click", () => {
          openExternalLink(KOFI_URL);
        });
        modal.querySelector("#btn-copy-kofi")?.addEventListener("click", () => {
          navigator.clipboard?.writeText(KOFI_URL).then(() => showToast(t("copiedToast"))).catch(() => {});
        });
        const tryUnlock = () => {
          const raw = (modal.querySelector("#support-code-input")?.value || "").trim().toUpperCase().replace(/\s+/g, "-");
          const errEl = modal.querySelector("#support-code-err");
          if (!SUPPORTER_CODES.has(raw)) {
            if (errEl) errEl.textContent = t("supportCodeInvalid");
            return;
          }
          markSupporter();
          close();
          renderHeader();
          showToast(t("supportThankYouToast"));
        };
        modal.querySelector("#btn-unlock-support")?.addEventListener("click", tryUnlock);
        modal.querySelector("#support-code-input")?.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            ev.preventDefault();
            tryUnlock();
          }
        });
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
    let summaryText = state.projectName;
    if (state.mode === "1d" && lastResult1D?.metrics) {
      const m = lastResult1D.metrics;
      summaryText = `${state.projectName} (1D, ${state.unit}): ${m.barsUsed} bars, ${m.efficiencyText} yield, ${m.totalPartsPlaced}/${m.totalPartsRequested} parts, ${m.totalCutCount} cuts (${lastResult1D.strategy}).`;
    } else if (lastResult?.metrics) {
      const m = lastResult.metrics;
      summaryText = `${state.projectName} (2D, ${state.unit}): ${m.sheetsUsed} sheets, ${m.efficiencyText} yield, ${m.totalPartsPlaced}/${m.totalPartsRequested} parts, ${m.totalCutCount} cuts (${lastResult.strategy}).`;
    }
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

  // Global keyboard shortcuts (Ctrl/Cmd+S to save, Left/Right arrows to step cuts in 2D)
  window.addEventListener("keydown", (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s") {
      ev.preventDefault();
      saveCurrentProject();
      return;
    }
    if (state.mode !== "2d") return;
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
