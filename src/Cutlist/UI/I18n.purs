-- | Typed EN/FR translations, formatting, HTML escaping, and UI labels for CutList.
module Cutlist.UI.I18n
  ( Lang(..)
  , Translations
  , GrainVisual
  , kofiUrl
  , desktopReleasesUrl
  , proCheckoutUrl
  , parseLang
  , showLang
  , tr
  , translateReason
  , unitSuffixFor
  , esc
  , slugifyName
  , formatByteSize
  , grainVisual
  , cutStepBadge
  , cutKindLabel
  , isValidSupporterCode
  ) where

import Prelude

import Cutlist.Engine (JsCutStep)
import Data.Array as Array
import Data.Int (round, toNumber)
import Data.Maybe (Maybe(..))
import Data.String (Pattern(..), Replacement(..))
import Data.String as String
import Data.String.CodeUnits as CU

data Lang = En | Fr

derive instance eqLang :: Eq Lang

kofiUrl :: String
kofiUrl = "https://ko-fi.com/frigodev"

desktopReleasesUrl :: String
desktopReleasesUrl = "https://github.com/frigo-dev/cutlist-releases/releases/latest"

proCheckoutUrl :: String
proCheckoutUrl = "https://buy.polar.sh/polar_cl_1eTnk6sKvIcYuZ9eBOOkWkqUl6ZaYNxCMwLea20VQz6"

parseLang :: String -> Lang
parseLang s = if s == "fr" then Fr else En

showLang :: Lang -> String
showLang Fr = "fr"
showLang En = "en"

type GrainVisual =
  { cls :: String
  , label :: String
  , tip :: String
  }

type Translations =
  { subtitle :: String
  , noAccount :: String
  , desktopBadge :: String
  , mode2d :: String
  , mode1d :: String
  , presets :: String
  , newProject :: String
  , projectPlaceholder :: String
  , saveProject :: String
  , projectsBtn :: String
  , saveJson :: String
  , loadJson :: String
  , exportPdf :: String
  , printBtn :: String
  , pdfExportedToast :: String
  , pdfSavedToast :: String
  , pdfExportErrPrefix :: String
  , feedbackBtn :: String
  , updatesBtn :: String
  , proBtn :: String
  , supportBtn :: String
  , supportBtnTip :: String
  , supportModalTitle :: String
  , supportModalIntro :: String
  , supportOpenKofi :: String
  , supportCopyLink :: String
  , supportOfflineNote :: String
  , supportAlreadyTitle :: String
  , supportAlreadyHint :: String
  , supportCodePlaceholder :: String
  , supportUnlockBtn :: String
  , supportCodeInvalid :: String
  , supportThankYouToast :: String
  , proDownloadBtn :: String
  , proBuyBtn :: String
  , updatesModalTitle :: String
  , updatesModalIntro :: String
  , updatesInstalledLabel :: String
  , updatesCheckBtn :: String
  , updatesChecking :: String
  , updatesUpToDate :: String
  , updatesOffline :: String
  , updatesAvailablePrefix :: String
  , updatesInstallBtn :: String
  , updatesInstalling :: String
  , updatesManualHint :: String
  , updatesCopyLink :: String
  , updatesInstallErrPrefix :: String
  , shopSettings :: String
  , shopSettings1D :: String
  , kerf :: String
  , trim :: String
  , trim1d :: String
  , minOffcut :: String
  , minOffcutTip :: String
  , minOffcut1dTip :: String
  , priority :: String
  , minWaste :: String
  , simplerCuts :: String
  , stockTitle :: String
  , stockTitle1D :: String
  , addSheet :: String
  , addBar1D :: String
  , addOffcut :: String
  , stockLibEmpty :: String
  , stockLibPlaceholder :: String
  , stockLoad :: String
  , stockLoadTip :: String
  , stockAppendTip :: String
  , stockSaveBtn :: String
  , stockResetBtn :: String
  , stockResetTip :: String
  , stockManageBtn :: String
  , stockModeMismatchWarn :: String
  , applyCutBtn :: String
  , applyCutTitle :: String
  , applyCutIntro :: String
  , applyCutNoFinite :: String
  , applyCutDeductTitle :: String
  , applyCutRemain :: String
  , applyCutExhausted :: String
  , applyCutAddOffcuts :: String
  , applyCutSaveLibLabel :: String
  , applyCutSaveLibNone :: String
  , applyCutConfirm :: String
  , applyCutDoneToast :: String
  , stockSaveModalTitle :: String
  , stockSaveNameLabel :: String
  , stockSavePlaceholder :: String
  , stockSavePlaceholder1D :: String
  , stockSaveUpdate :: String
  , stockSaveAsNew :: String
  , stockSavedToast :: String
  , stockLoadedToast :: String
  , stockAppendedToast :: String
  , stockClearedToast :: String
  , stockDeletedToast :: String
  , stockRenamedToast :: String
  , stockEmptyWarn :: String
  , stockNameReqWarn :: String
  , stocksModalTitle :: String
  , stocksModalEmpty :: String
  , projectsModalTitle :: String
  , projectsModalEmpty :: String
  , projectsSaveAs :: String
  , projectsSaveAsPlaceholder :: String
  , projectsSearchPlaceholder :: String
  , projectsOpen :: String
  , projectsDuplicate :: String
  , projectsRename :: String
  , projectsDelete :: String
  , projectsConfirmDelete :: String
  , projectsActiveTag :: String
  , projectsSavedToast :: String
  , projectsOpenedToast :: String
  , projectsDuplicatedToast :: String
  , projectsDeletedToast :: String
  , projectsRenamedToast :: String
  , projectsDirLabel :: String
  , projectsBrowserHint :: String
  , partsTitle :: String
  , partsTitle1D :: String
  , addPart :: String
  , pasteCsv :: String
  , colName :: String
  , colLen :: String
  , colWid :: String
  , colQty :: String
  , colPrice :: String
  , colGrain :: String
  , colFlags :: String
  , colBanding :: String
  , grainFreeLabel :: String
  , grainLengthLabel :: String
  , grainWidthLabel :: String
  , grainFreeTip :: String
  , grainLengthTip :: String
  , grainWidthTip :: String
  , grainTip :: String
  , offcutTip :: String
  , dupTip :: String
  , delTip :: String
  , qtyTip :: String
  , mathTip :: String
  , unlimited :: String
  , kpiSheets :: String
  , kpiBars :: String
  , kpiEff :: String
  , kpiCost :: String
  , kpiBanding :: String
  , kpiCuts :: String
  , kpiCuts1D :: String
  , kpiOffcuts :: String
  , freshLabel :: String
  , offcutLabel :: String
  , viewOverlays :: String
  , showCuts :: String
  , showOffcuts :: String
  , showBanding :: String
  , showGrain :: String
  , unplacedTitle :: String
  , emptyState :: String
  , emptyState1D :: String
  , sheetLabel :: String
  , barLabel :: String
  , downloadDxf :: String
  , addOffcutsBtn :: String
  , addOffcut1DBtn :: String
  , cutSeqTab :: String
  , partsTab :: String
  , partsTab1D :: String
  , offcutsTab :: String
  , cutColIdx :: String
  , cutColDir :: String
  , cutColFence :: String
  , cutColStop1D :: String
  , cutColPos1D :: String
  , cutColSpan :: String
  , cutColPanel :: String
  , cutHoriz :: String
  , cutVert :: String
  , cutTrim :: String
  , cutTrimTop :: String
  , cutTrimBottom :: String
  , cutTrimLeft :: String
  , cutTrimRight :: String
  , cutTrimStart1D :: String
  , cutTrimEnd1D :: String
  , hoverHint :: String
  , stepperIdle :: String
  , stepperCut :: String
  , stepperFence :: String
  , stepperPrev :: String
  , stepperNext :: String
  , stepperClear :: String
  , reusableTag :: String
  , scrapTag :: String
  , rotatedTag :: String
  , csvModalTitle :: String
  , csvModalHint :: String
  , csvPlaceholder :: String
  , csvModalHint1D :: String
  , csvPlaceholder1D :: String
  , csvCancel :: String
  , csvImport :: String
  , csvEmptyWarn :: String
  , savedToast :: String
  , fileSavedToast :: String
  , newProjectToast :: String
  , offcutsAddedToast :: String
  , invalidJsonToast :: String
  , copiedToast :: String
  , printTitle :: String
  , printSummary :: String
  , partsCount :: String
  , cutsCount :: String
  , stocksCount :: String
  , offcutBadge :: String
  , grainBadge :: String
  , proModalTitle :: String
  , proModalIntro :: String
  , proItems :: Array String
  , proModalCta :: String
  , proLabelsBtn :: String
  , proQuoteBtn :: String
  , proMultiMatBtn :: String
  , proMultiMatHint :: String
  , proTrialBadge :: String
  , proLicensedBadge :: String
  , proLicensedTipPrefix :: String
  , proTrialTip :: String
  , proValueNote :: String
  , proFeatureMultiTitle :: String
  , proFeatureMultiDesc :: String
  , proFeatureLabelsTitle :: String
  , proFeatureLabelsDesc :: String
  , proFeatureQuoteTitle :: String
  , proFeatureQuoteDesc :: String
  , feedbackModalTitle :: String
  , feedbackModalBody :: String
  , copySummaryBtn :: String
  , closeBtn :: String
  , okBtn :: String
  , cancelBtn :: String
  , defaultNewName :: String
  , defaultNewName1D :: String
  , defaultNewSheet :: String
  , defaultNewBar1D :: String
  , defaultNewPart :: String
  , defaultNewPart1D :: String
  , copySuffix :: String
  , storageErrPrefix :: String
  , solverErrPrefix :: String
  }

tr :: Lang -> Translations
tr En = enTranslations
tr Fr = frTranslations

enTranslations :: Translations
enTranslations =
  { subtitle: "100% local 2D panel & 1D linear optimizer"
  , noAccount: "No account · No subscription"
  , desktopBadge: "100% offline · Native Rust engine"
  , mode2d: "2D Panels"
  , mode1d: "1D Linear"
  , presets: "Presets"
  , newProject: "New"
  , projectPlaceholder: "Project name"
  , saveProject: "Save"
  , projectsBtn: "Projects"
  , saveJson: "Export .json"
  , loadJson: "Import .json"
  , exportPdf: "Export PDF"
  , printBtn: "Print"
  , pdfExportedToast: "Vector PDF exported"
  , pdfSavedToast: "Vector PDF saved"
  , pdfExportErrPrefix: "PDF export error:"
  , feedbackBtn: "Feedback"
  , updatesBtn: "Updates"
  , proBtn: "CutList Pro"
  , supportBtn: "Support"
  , supportBtnTip: "CutList is free with no ads or subscription. Support the project on Ko-fi."
  , supportModalTitle: "Support CutList"
  , supportModalIntro: "CutList is 100% free, local, and built independently with no account, no ads, and no subscription. If it saves you time and material in the shop, a one-time tip on Ko-fi (no account needed) helps fund updates and Windows/macOS code-signing certificates."
  , supportOpenKofi: "Open Ko-fi (ko-fi.com/frigodev)"
  , supportCopyLink: "Copy link"
  , supportOfflineNote: "Working offline in the shop? Copy or note ko-fi.com/frigodev to visit from your phone or another device."
  , supportAlreadyTitle: "Already supported CutList?"
  , supportAlreadyHint: "Enter the thank-you code from your Ko-fi confirmation message to hide this button:"
  , supportCodePlaceholder: "e.g. FRIGO-THANKS"
  , supportUnlockBtn: "Hide button"
  , supportCodeInvalid: "Code not recognized. You receive it in the Ko-fi thank-you message right after tipping."
  , supportThankYouToast: "Thank you so much for your support! The support button is now hidden."
  , proDownloadBtn: "Download (free trial)"
  , proBuyBtn: "Buy lifetime license (19 €)"
  , updatesModalTitle: "Software updates"
  , updatesModalIntro: "CutList never checks the internet automatically at startup so your workshop stays 100% offline. Click below whenever you want to check for a new version."
  , updatesInstalledLabel: "Installed version:"
  , updatesCheckBtn: "Check for updates"
  , updatesChecking: "Checking GitHub Releases..."
  , updatesUpToDate: "You are already running the latest version"
  , updatesOffline: "Offline or update server unreachable. You can keep working normally offline."
  , updatesAvailablePrefix: "New version available:"
  , updatesInstallBtn: "Download & install (restarts app)"
  , updatesInstalling: "Downloading and verifying cryptographic signature..."
  , updatesManualHint: "Manual downloads (all OS):"
  , updatesCopyLink: "Copy link"
  , updatesInstallErrPrefix: "Automatic install could not complete:"
  , shopSettings: "Workshop settings"
  , shopSettings1D: "Linear workshop settings (1D)"
  , kerf: "Blade kerf"
  , trim: "Edge trim"
  , trim1d: "End trim (each end)"
  , minOffcut: "Keep offcuts ≥"
  , minOffcutTip: "Minimum length and width for a leftover piece to be highlighted green as reusable. Does not add any cutting margin."
  , minOffcut1dTip: "Minimum length for a leftover piece of bar to be kept as reusable. Does not add any cutting margin."
  , priority: "Goal"
  , minWaste: "Min waste"
  , simplerCuts: "Fewer cuts"
  , stockTitle: "Wood stock (sheets, lumber, offcuts)"
  , stockTitle1D: "Linear stock (bars, battens, offcuts)"
  , addSheet: "+ Sheet / board"
  , addBar1D: "+ Bar / batten"
  , addOffcut: "+ Offcut"
  , stockLibEmpty: "No saved stock yet"
  , stockLibPlaceholder: "Saved stocks"
  , stockLoad: "Load"
  , stockLoadTip: "Replace current project stock with selected saved stock"
  , stockAppendTip: "Add selected saved stock items to current project stock"
  , stockSaveBtn: "Save stock"
  , stockResetBtn: "Clear (0)"
  , stockResetTip: "Reset current project stock to zero (saved stocks stay safe)"
  , stockManageBtn: "Manage"
  , stockModeMismatchWarn: "This saved stock is a 1D linear stock (no width). Switch to 1D Linear mode to load it."
  , applyCutBtn: "Apply cut to stock"
  , applyCutTitle: "Update stock after cutting"
  , applyCutIntro: "Review how this cut plan affects your current stock before applying:"
  , applyCutNoFinite: "All used stock items are set to unlimited quantity (∞), so no stock rows will be deducted."
  , applyCutDeductTitle: "Consumed stock (finite quantities)"
  , applyCutRemain: "left"
  , applyCutExhausted: "exhausted"
  , applyCutAddOffcuts: "Add reusable offcuts to stock"
  , applyCutSaveLibLabel: "Also save updated stock to library:"
  , applyCutSaveLibNone: "Current project only (do not overwrite library)"
  , applyCutConfirm: "Apply update"
  , applyCutDoneToast: "Stock updated after cutting"
  , stockSaveModalTitle: "Save wood stock to library"
  , stockSaveNameLabel: "Stock name"
  , stockSavePlaceholder: "e.g. Shop plywood, Planed pine boards, 18mm offcuts"
  , stockSavePlaceholder1D: "e.g. 45x45 battens 2400mm, Oak moldings"
  , stockSaveUpdate: "Update selected stock"
  , stockSaveAsNew: "Save as new stock"
  , stockSavedToast: "Stock saved to library"
  , stockLoadedToast: "Saved stock loaded into project"
  , stockAppendedToast: "Saved stock items added to project"
  , stockClearedToast: "Project stock reset to zero (saved stocks kept)"
  , stockDeletedToast: "Saved stock deleted"
  , stockRenamedToast: "Saved stock renamed"
  , stockEmptyWarn: "Add at least one stock item before saving a stock."
  , stockNameReqWarn: "Please enter a name for this stock."
  , stocksModalTitle: "Saved wood stocks"
  , stocksModalEmpty: "No saved stocks yet. Build your shop inventory (plywood sheets, solid lumber boards, battens, offcuts) and click Save stock to reuse it across projects."
  , projectsModalTitle: "Saved projects"
  , projectsModalEmpty: "No saved projects yet. Click Save (Ctrl/Cmd+S) to keep the current project on disk and reopen or duplicate it anytime."
  , projectsSaveAs: "Save as copy..."
  , projectsSaveAsPlaceholder: "New project name"
  , projectsSearchPlaceholder: "Filter projects..."
  , projectsOpen: "Open"
  , projectsDuplicate: "Use as base"
  , projectsRename: "Rename"
  , projectsDelete: "Delete"
  , projectsConfirmDelete: "Confirm?"
  , projectsActiveTag: "Active"
  , projectsSavedToast: "Project saved"
  , projectsOpenedToast: "Project opened"
  , projectsDuplicatedToast: "Opened as a new copy (original untouched)"
  , projectsDeletedToast: "Project deleted"
  , projectsRenamedToast: "Project renamed"
  , projectsDirLabel: "Local folder:"
  , projectsBrowserHint: "Stored locally in this browser. Export .json for portable backups."
  , partsTitle: "Parts to cut"
  , partsTitle1D: "Linear pieces to cut"
  , addPart: "+ Part"
  , pasteCsv: "Paste CSV"
  , colName: "Label"
  , colLen: "Length"
  , colWid: "Width"
  , colQty: "Qty"
  , colPrice: "Cost"
  , colGrain: "Grain"
  , colFlags: "Options"
  , colBanding: "Banding"
  , grainFreeLabel: "↻ Free"
  , grainLengthLabel: "↔ Grain L"
  , grainWidthLabel: "↕ Grain W"
  , grainFreeTip: "Free grain: part may rotate 90 deg for better yield (click to lock grain)"
  , grainLengthTip: "Grain locked along Length: part Length follows sheet grain (click to switch to Width)"
  , grainWidthTip: "Grain locked along Width: part rotated 90 deg so its Width follows sheet grain (click to unlock)"
  , grainTip: "Sheet or board has wood grain along Length"
  , offcutTip: "Existing workshop offcut (prioritized first)"
  , dupTip: "Duplicate row"
  , delTip: "Delete row"
  , qtyTip: "0 or blank = unlimited stock"
  , mathTip: "Math expressions supported: e.g. 800 - 36 or (1200 - 3*18) / 2"
  , unlimited: "∞"
  , kpiSheets: "Sheets used"
  , kpiBars: "Bars used"
  , kpiEff: "Yield"
  , kpiCost: "Material cost"
  , kpiBanding: "Edge banding"
  , kpiCuts: "Through-cuts"
  , kpiCuts1D: "Crosscuts"
  , kpiOffcuts: "Reusable offcuts"
  , freshLabel: "fresh"
  , offcutLabel: "offcut"
  , viewOverlays: "Display"
  , showCuts: "Cut lines"
  , showOffcuts: "Offcuts"
  , showBanding: "Edge banding"
  , showGrain: "Grain"
  , unplacedTitle: "Some parts could not be placed"
  , emptyState: "Add at least one stock sheet or board and one part to generate a cut plan."
  , emptyState1D: "Add at least one stock bar and one linear piece to generate a 1D cut plan."
  , sheetLabel: "Sheet"
  , barLabel: "Bar"
  , downloadDxf: "DXF"
  , addOffcutsBtn: "+ Save offcuts to stock"
  , addOffcut1DBtn: "+ Save offcut to stock"
  , cutSeqTab: "Cut sequence"
  , partsTab: "Parts on sheet"
  , partsTab1D: "Pieces on bar"
  , offcutsTab: "Offcuts"
  , cutColIdx: "#"
  , cutColDir: "Cut"
  , cutColFence: "Fence setting"
  , cutColStop1D: "Stop / Length"
  , cutColPos1D: "Position on bar"
  , cutColSpan: "Length"
  , cutColPanel: "Sub-panel"
  , cutHoriz: "Rip (H)"
  , cutVert: "Crosscut (V)"
  , cutTrim: "Trim"
  , cutTrimTop: "Trim top"
  , cutTrimBottom: "Trim bottom"
  , cutTrimLeft: "Trim left"
  , cutTrimRight: "Trim right"
  , cutTrimStart1D: "End trim (left)"
  , cutTrimEnd1D: "End trim (right)"
  , hoverHint: "Click any cut to lock it on the diagram, or use ← / → right below the sheet."
  , stepperIdle: "Step through cuts:"
  , stepperCut: "Cut"
  , stepperFence: "Fence"
  , stepperPrev: "Previous cut"
  , stepperNext: "Next cut"
  , stepperClear: "Clear"
  , reusableTag: "Reusable"
  , scrapTag: "Scrap"
  , rotatedTag: "Rotated"
  , csvModalTitle: "Paste parts from CSV or spreadsheet"
  , csvModalHint: "One part per line: Label, Length, Width, Qty[, Grain: free/L/W] (comma, semicolon, or tab separated)."
  , csvPlaceholder: "Side Panel, 1600, 300, 2, L\nShelf, 764, 285, 5\nTop, 764, 300, 2, W"
  , csvModalHint1D: "One piece per line: Label, Length, Qty (or Length, Qty; comma, semicolon, or tab separated)."
  , csvPlaceholder1D: "Upright, 1180, 4\nRail, 760, 6\nBrace, 520, 4"
  , csvCancel: "Cancel"
  , csvImport: "Import parts"
  , csvEmptyWarn: "No valid rows found. Check dimensions and format."
  , savedToast: "Exported .cutlist.json"
  , fileSavedToast: "File saved"
  , newProjectToast: "New blank project created"
  , offcutsAddedToast: "Reusable offcuts added to stock"
  , invalidJsonToast: "Invalid project file"
  , copiedToast: "Copied to clipboard"
  , printTitle: "Workshop Cut List"
  , printSummary: "Project summary"
  , partsCount: "parts"
  , cutsCount: "cuts"
  , stocksCount: "items"
  , offcutBadge: "OFFCUT"
  , grainBadge: "GRAIN"
  , proModalTitle: "CutList Pro (Offline Desktop · One-Time License)"
  , proModalIntro: "Core 2D and 1D optimization stays free and unlimited in your browser. CutList Pro Desktop (Windows, Linux, macOS) works 100% offline in the shop and adds:"
  , proItems:
      [ "Multi-material projects: combine several panel thicknesses and 1D lumber in one project with a consolidated shopping list"
      , "Printable A4 part labels (vector PDF): part name, exact dimensions, 4-edge banding markers, and grain direction arrow"
      , "Workshop costing & quote sheet: sheet/bar totals, edge banding cost per meter, hardware list, and optional margin"
      , "100% offline native Rust desktop app with local project & reusable wood stock libraries (no account, no subscription)"
      ]
  , proModalCta: "Pays for itself on the first sheet saved. Try CutList Pro Desktop for free before buying a lifetime one-time license."
  , proLabelsBtn: "A4 Labels"
  , proQuoteBtn: "Quote / Cost"
  , proMultiMatBtn: "+ Material / Thickness"
  , proMultiMatHint: "Combine multiple sheet thicknesses & 1D bars in one project"
  , proTrialBadge: "Pro · Trial"
  , proLicensedBadge: "Pro"
  , proLicensedTipPrefix: "Licensed to"
  , proTrialTip: "CutList Pro (Trial mode) - Click to activate a lifetime offline license"
  , proValueNote: "One-time purchase · No subscription · 100% offline · Pays for itself on 1 sheet saved"
  , proFeatureMultiTitle: "Multi-material projects (CutList Pro)"
  , proFeatureMultiDesc: "Build a whole cabinet in one file: 18mm melamine carcasses, 8mm MDF backs, 22mm oak fronts, and 1D battens with one consolidated shopping list and multi-material PDF dossier."
  , proFeatureLabelsTitle: "Printable A4 Workshop Labels (CutList Pro)"
  , proFeatureLabelsDesc: "Generate crisp vector PDF sticker sheets (14 or 24 labels per A4 page) showing part name, sheet number, dimensions, highlighted edge-banding sides, and grain arrow."
  , proFeatureQuoteTitle: "Workshop Costing & Quote Sheet (CutList Pro)"
  , proFeatureQuoteDesc: "Compute real project cost automatically: consumed sheets and bars, edge-banding rate per meter, hinges/slides/hardware lines, and optional margin exported to PDF."
  , feedbackModalTitle: "Workshop feedback"
  , feedbackModalBody: "CutList is built independently for real shops. What frustrated you, or what single feature is missing for your next project?"
  , copySummaryBtn: "Copy project summary"
  , closeBtn: "Close"
  , okBtn: "OK"
  , cancelBtn: "Cancel"
  , defaultNewName: "Untitled Project"
  , defaultNewName1D: "Untitled 1D Project"
  , defaultNewSheet: "Plywood 18mm"
  , defaultNewBar1D: "Batten 45x45 (2.4m)"
  , defaultNewPart: "Part 1"
  , defaultNewPart1D: "Piece 1"
  , copySuffix: "(copy)"
  , storageErrPrefix: "Storage error:"
  , solverErrPrefix: "Solver error:"
  }

frTranslations :: Translations
frTranslations =
  { subtitle: "Optimiseur de découpe 2D panneaux & 1D barres, 100 % local"
  , noAccount: "Sans compte · Sans abonnement"
  , desktopBadge: "100 % hors ligne · Moteur natif Rust"
  , mode2d: "2D Panneaux"
  , mode1d: "1D Barres"
  , presets: "Exemples"
  , newProject: "Nouveau"
  , projectPlaceholder: "Nom du projet"
  , saveProject: "Enregistrer"
  , projectsBtn: "Projets"
  , saveJson: "Exporter .json"
  , loadJson: "Importer .json"
  , exportPdf: "Exporter PDF"
  , printBtn: "Imprimer"
  , pdfExportedToast: "PDF vectoriel exporté"
  , pdfSavedToast: "PDF vectoriel enregistré"
  , pdfExportErrPrefix: "Erreur d'export PDF :"
  , feedbackBtn: "Avis"
  , updatesBtn: "Mises à jour"
  , proBtn: "CutList Pro"
  , supportBtn: "Soutenir"
  , supportBtnTip: "CutList est gratuit, sans pub et sans abonnement. Soutenir le projet sur Ko-fi."
  , supportModalTitle: "Soutenir CutList"
  , supportModalIntro: "CutList est 100 % gratuit, local et développé de façon indépendante (sans compte, sans pub, sans abonnement). S'il vous fait gagner du temps et du bois à l'atelier, un petit coup de pouce ponctuel sur Ko-fi (sans créer de compte) aide à financer les mises à jour et les certificats de signature Windows/macOS."
  , supportOpenKofi: "Soutenir sur Ko-fi (ko-fi.com/frigodev)"
  , supportCopyLink: "Copier le lien"
  , supportOfflineNote: "Hors connexion à l'atelier ? Notez ou copiez ko-fi.com/frigodev pour y accéder depuis votre téléphone."
  , supportAlreadyTitle: "Vous avez déjà soutenu CutList ?"
  , supportAlreadyHint: "Entrez le code de remerciement reçu dans le message Ko-fi pour masquer ce bouton :"
  , supportCodePlaceholder: "ex. FRIGO-MERCI"
  , supportUnlockBtn: "Masquer le bouton"
  , supportCodeInvalid: "Code non reconnu : il s'affiche dans le message de remerciement Ko-fi juste après votre soutien."
  , supportThankYouToast: "Merci beaucoup pour votre soutien ! Le bouton est maintenant masqué."
  , proDownloadBtn: "Télécharger (essai gratuit)"
  , proBuyBtn: "Acheter licence à vie (19 €)"
  , updatesModalTitle: "Mises à jour"
  , updatesModalIntro: "CutList ne fait aucune requête réseau au démarrage afin de rester 100 % hors ligne à l'atelier. Cliquez ci-dessous uniquement lorsque vous souhaitez vérifier s'il existe une nouvelle version."
  , updatesInstalledLabel: "Version installée :"
  , updatesCheckBtn: "Vérifier les mises à jour"
  , updatesChecking: "Vérification en cours..."
  , updatesUpToDate: "Vous utilisez déjà la dernière version"
  , updatesOffline: "Hors connexion ou serveur de mises à jour inaccessible. Vous pouvez continuer à travailler normalement hors ligne."
  , updatesAvailablePrefix: "Nouvelle version disponible :"
  , updatesInstallBtn: "Télécharger et installer (redémarrage auto)"
  , updatesInstalling: "Téléchargement et vérification de la signature en cours..."
  , updatesManualHint: "Téléchargement manuel (Windows / Linux / macOS) :"
  , updatesCopyLink: "Copier le lien"
  , updatesInstallErrPrefix: "L'installation automatique n'a pas pu aboutir :"
  , shopSettings: "Réglages atelier"
  , shopSettings1D: "Réglages débit linéaire (1D)"
  , kerf: "Trait de scie"
  , trim: "Délignage"
  , trim1d: "Affranch. bouts (×2)"
  , minOffcut: "Chute réutilisable ≥"
  , minOffcutTip: "Dimension minimale (longueur et largeur) pour qu'un reste soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe."
  , minOffcut1dTip: "Longueur minimale pour qu'un reste de barre soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe."
  , priority: "Priorité"
  , minWaste: "Moins de chutes"
  , simplerCuts: "Moins de coupes"
  , stockTitle: "Stock bois (panneaux, massif, chutes)"
  , stockTitle1D: "Stock linéaire (barres, tasseaux, chutes)"
  , addSheet: "+ Panneau / planche"
  , addBar1D: "+ Barre / tasseau"
  , addOffcut: "+ Chute"
  , stockLibEmpty: "Aucun stock enregistré"
  , stockLibPlaceholder: "Stocks enregistrés"
  , stockLoad: "Charger"
  , stockLoadTip: "Remplacer le stock du projet par ce stock enregistré"
  , stockAppendTip: "Ajouter les éléments de ce stock au projet en cours"
  , stockSaveBtn: "Sauver stock"
  , stockResetBtn: "Vider (0)"
  , stockResetTip: "Remettre le stock du projet à zéro (les stocks enregistrés sont conservés)"
  , stockManageBtn: "Gérer"
  , stockModeMismatchWarn: "Ce stock enregistré est un stock linéaire 1D (sans largeur). Passez en mode 1D Barres pour le charger."
  , applyCutBtn: "Appliquer au stock"
  , applyCutTitle: "Mettre à jour le stock après découpe"
  , applyCutIntro: "Vérifiez les modifications sur votre stock avant d'appliquer :"
  , applyCutNoFinite: "Tous les éléments utilisés sont en quantité illimitée (∞), aucune ligne ne sera déduite."
  , applyCutDeductTitle: "Matière consommée (quantités finies)"
  , applyCutRemain: "restant"
  , applyCutExhausted: "épuisé"
  , applyCutAddOffcuts: "Réinjecter les chutes réutilisables dans le stock"
  , applyCutSaveLibLabel: "Mettre aussi à jour un stock enregistré :"
  , applyCutSaveLibNone: "Projet courant uniquement (ne pas modifier la bibliothèque)"
  , applyCutConfirm: "Appliquer"
  , applyCutDoneToast: "Stock mis à jour après découpe"
  , stockSaveModalTitle: "Enregistrer un stock de bois"
  , stockSaveNameLabel: "Nom du stock"
  , stockSavePlaceholder: "Ex. Panneaux atelier, Pin massif raboté, Chutes CP 18 mm"
  , stockSavePlaceholder1D: "Ex. Tasseaux 45×45 2,40 m, Plinthes chêne"
  , stockSaveUpdate: "Mettre à jour le stock sélectionné"
  , stockSaveAsNew: "Enregistrer comme nouveau stock"
  , stockSavedToast: "Stock enregistré dans la bibliothèque"
  , stockLoadedToast: "Stock enregistré chargé dans le projet"
  , stockAppendedToast: "Stock ajouté au projet en cours"
  , stockClearedToast: "Stock du projet remis à zéro (vos stocks enregistrés sont conservés)"
  , stockDeletedToast: "Stock supprimé"
  , stockRenamedToast: "Stock renommé"
  , stockEmptyWarn: "Ajoutez au moins un élément en stock avant d'enregistrer."
  , stockNameReqWarn: "Veuillez saisir un nom pour ce stock."
  , stocksModalTitle: "Bibliothèque de stocks bois"
  , stocksModalEmpty: "Aucun stock enregistré pour le moment. Saisissez vos panneaux, planches massif, tasseaux ou chutes puis cliquez sur « Sauver stock » pour les rappeler sur vos prochains projets."
  , projectsModalTitle: "Projets enregistrés"
  , projectsModalEmpty: "Aucun projet enregistré pour le moment. Cliquez sur « Enregistrer » (Ctrl/Cmd+S) pour conserver vos projets et les rouvrir ou les dupliquer comme base."
  , projectsSaveAs: "Enregistrer sous..."
  , projectsSaveAsPlaceholder: "Nom de la copie du projet"
  , projectsSearchPlaceholder: "Filtrer les projets..."
  , projectsOpen: "Ouvrir"
  , projectsDuplicate: "Dupliquer comme base"
  , projectsRename: "Renommer"
  , projectsDelete: "Supprimer"
  , projectsConfirmDelete: "Confirmer ?"
  , projectsActiveTag: "Ouvert"
  , projectsSavedToast: "Projet enregistré"
  , projectsOpenedToast: "Projet ouvert"
  , projectsDuplicatedToast: "Copie ouverte comme nouveau projet (original intact)"
  , projectsDeletedToast: "Projet supprimé"
  , projectsRenamedToast: "Projet renommé"
  , projectsDirLabel: "Dossier local :"
  , projectsBrowserHint: "Stockés localement dans votre navigateur. Exportez en .json pour sauvegarder un fichier."
  , partsTitle: "Pièces à découper"
  , partsTitle1D: "Pièces linéaires à débiter"
  , addPart: "+ Pièce"
  , pasteCsv: "Coller CSV"
  , colName: "Nom"
  , colLen: "Longueur"
  , colWid: "Largeur"
  , colQty: "Qté"
  , colPrice: "Prix"
  , colGrain: "Fil"
  , colFlags: "Options"
  , colBanding: "Chants"
  , grainFreeLabel: "↻ Libre"
  , grainLengthLabel: "↔ Fil L"
  , grainWidthLabel: "↕ Fil l"
  , grainFreeTip: "Fil libre : rotation 90° autorisée pour optimiser la découpe (cliquer pour verrouiller le fil)"
  , grainLengthTip: "Fil dans la Longueur : la longueur de la pièce suit le fil du panneau (cliquer pour basculer sur Largeur)"
  , grainWidthTip: "Fil dans la Largeur : la pièce est pivotée à 90° pour que sa largeur suive le fil du panneau (cliquer pour libérer)"
  , grainTip: "Panneau ou planche avec sens du fil (le long de la longueur)"
  , offcutTip: "Chute existante en stock (utilisée en priorité)"
  , dupTip: "Dupliquer"
  , delTip: "Supprimer"
  , qtyTip: "0 ou vide = stock illimité"
  , mathTip: "Calculs directs acceptés : ex. 800 - 36 ou (1200 - 3*18) / 2"
  , unlimited: "∞"
  , kpiSheets: "Panneaux"
  , kpiBars: "Barres"
  , kpiEff: "Rendement"
  , kpiCost: "Coût matière"
  , kpiBanding: "Chants à plaquer"
  , kpiCuts: "Coupes traversantes"
  , kpiCuts1D: "Coupes"
  , kpiOffcuts: "Chutes exploitables"
  , freshLabel: "neuf"
  , offcutLabel: "chute"
  , viewOverlays: "Affichage"
  , showCuts: "Traits de coupe"
  , showOffcuts: "Chutes"
  , showBanding: "Chants"
  , showGrain: "Sens du fil"
  , unplacedTitle: "Certaines pièces n'ont pas pu être placées"
  , emptyState: "Ajoutez au moins un panneau ou une planche en stock et une pièce pour générer un plan."
  , emptyState1D: "Ajoutez au moins une barre ou un tasseau en stock et une pièce pour générer un plan 1D."
  , sheetLabel: "Panneau"
  , barLabel: "Barre"
  , downloadDxf: "DXF"
  , addOffcutsBtn: "+ Ajouter les chutes au stock"
  , addOffcut1DBtn: "+ Ajouter la chute au stock"
  , cutSeqTab: "Ordre de coupe"
  , partsTab: "Pièces"
  , partsTab1D: "Pièces sur barre"
  , offcutsTab: "Chutes"
  , cutColIdx: "#"
  , cutColDir: "Coupe"
  , cutColFence: "Réglage guide"
  , cutColStop1D: "Butée / Longueur"
  , cutColPos1D: "Position sur barre"
  , cutColSpan: "Longueur"
  , cutColPanel: "Sous-panneau"
  , cutHoriz: "Long. (H)"
  , cutVert: "Trans. (V)"
  , cutTrim: "Délign."
  , cutTrimTop: "Délign. haut"
  , cutTrimBottom: "Délign. bas"
  , cutTrimLeft: "Délign. gauche"
  , cutTrimRight: "Délign. droit"
  , cutTrimStart1D: "Affranch. gauche"
  , cutTrimEnd1D: "Affranch. droit"
  , hoverHint: "Cliquez sur une coupe pour la verrouiller sur le plan, ou utilisez ← / → juste sous le panneau."
  , stepperIdle: "Parcourir les coupes :"
  , stepperCut: "Coupe"
  , stepperFence: "Guide"
  , stepperPrev: "Coupe précédente"
  , stepperNext: "Coupe suivante"
  , stepperClear: "Effacer"
  , reusableTag: "Réutilisable"
  , scrapTag: "Perte"
  , rotatedTag: "Pivotée"
  , csvModalTitle: "Coller des pièces (CSV ou tableur)"
  , csvModalHint: "Une pièce par ligne : Nom, Longueur, Largeur, Quantité[, Fil : libre/L/l] (virgule, point-virgule ou tabulation)."
  , csvPlaceholder: "Côté, 1600, 300, 2, L\nÉtagère, 764, 285, 5\nDessus, 764, 300, 2, l"
  , csvModalHint1D: "Une pièce par ligne : Nom, Longueur, Quantité (ou Longueur, Quantité ; virgule, point-virgule ou tabulation)."
  , csvPlaceholder1D: "Montant, 1180, 4\nTraverse, 760, 6\nRenfort, 520, 4"
  , csvCancel: "Annuler"
  , csvImport: "Importer les pièces"
  , csvEmptyWarn: "Aucune ligne valide détectée. Vérifiez les dimensions et le format."
  , savedToast: "Fichier .cutlist.json exporté"
  , fileSavedToast: "Fichier enregistré"
  , newProjectToast: "Nouveau projet vierge créé"
  , offcutsAddedToast: "Chutes réutilisables ajoutées au stock"
  , invalidJsonToast: "Fichier projet invalide"
  , copiedToast: "Résumé copié dans le presse-papiers"
  , printTitle: "Fiche de découpe atelier"
  , printSummary: "Récapitulatif du projet"
  , partsCount: "pièces"
  , cutsCount: "coupes"
  , stocksCount: "lignes"
  , offcutBadge: "CHUTE"
  , grainBadge: "FIL"
  , proModalTitle: "CutList Pro (Bureau hors ligne · Achat unique)"
  , proModalIntro: "Le cœur 2D et 1D reste gratuit et illimité dans votre navigateur. CutList Pro (Windows, Linux, macOS) tourne 100 % hors ligne à l'atelier et ajoute :"
  , proItems:
      [ "Projets multi-matériaux : combinez plusieurs épaisseurs de panneaux et barres 1D dans un même meuble avec liste d'achat consolidée"
      , "Planches d'étiquettes pièces A4 (PDF vectoriel) : nom, panneau, cotes, chants à plaquer sur les 4 bords et flèche du fil"
      , "Fiche chiffrage / prix de revient : panneaux, métrage de chants au mètre, quincaillerie (charnières, coulisses, vis) et marge"
      , "Application bureau native Rust 100 % hors ligne avec bibliothèque locale de projets et de stocks bois (sans compte, sans abonnement)"
      ]
  , proModalCta: "Remboursé dès le 1er panneau économisé. Essayez CutList Pro gratuitement sur votre PC avant de débloquer la licence à vie."
  , proLabelsBtn: "Étiquettes A4"
  , proQuoteBtn: "Chiffrage"
  , proMultiMatBtn: "+ Matériau / Épaisseur"
  , proMultiMatHint: "Combiner plusieurs épaisseurs de panneaux et barres 1D dans un même projet"
  , proTrialBadge: "Pro · Essai"
  , proLicensedBadge: "Pro"
  , proLicensedTipPrefix: "Licencié à"
  , proTrialTip: "CutList Pro (Mode essai) - Cliquez pour activer une licence hors ligne à vie"
  , proValueNote: "Achat unique · Sans abonnement · 100 % hors ligne · Remboursé dès 1 panneau économisé"
  , proFeatureMultiTitle: "Projets multi-matériaux (CutList Pro)"
  , proFeatureMultiDesc: "Préparez un meuble complet dans un seul dossier : caissons 18 mm, fonds 8 mm, façades chêne 22 mm et tasseaux 1D, avec liste d'achat consolidée et dossier PDF complet."
  , proFeatureLabelsTitle: "Planche d'étiquettes atelier A4 (CutList Pro)"
  , proFeatureLabelsDesc: "Générez une planche d'étiquettes PDF vectorielle prête à imprimer (14 ou 24 par page A4) : nom de pièce, n° de panneau, cotes, chants à plaquer surlignés et sens du fil."
  , proFeatureQuoteTitle: "Chiffrage & prix de revient atelier (CutList Pro)"
  , proFeatureQuoteDesc: "Calculez le coût réel du projet : panneaux et barres consommés, prix des chants au mètre linéaire, lignes de quincaillerie/fournitures et marge optionnelle en PDF."
  , feedbackModalTitle: "Votre avis compte"
  , feedbackModalBody: "CutList est développé de façon indépendante pour de vrais ateliers. Qu'est-ce qui vous a gêné ou quelle fonction manque pour votre prochain meuble ?"
  , copySummaryBtn: "Copier le résumé du projet"
  , closeBtn: "Fermer"
  , okBtn: "Valider"
  , cancelBtn: "Annuler"
  , defaultNewName: "Nouveau projet"
  , defaultNewName1D: "Nouveau débit 1D"
  , defaultNewSheet: "Contreplaqué 18 mm"
  , defaultNewBar1D: "Tasseau 45×45 (2,40 m)"
  , defaultNewPart: "Pièce 1"
  , defaultNewPart1D: "Montant 1"
  , copySuffix: "(copie)"
  , storageErrPrefix: "Erreur de stockage :"
  , solverErrPrefix: "Erreur du solveur :"
  }

translateReason :: Lang -> String -> String
translateReason En reason = reason
translateReason Fr reason = case reason of
  "No stock sheets configured" -> "Aucun panneau ou planche en stock configuré"
  "Stock sheet quantity exhausted" -> "Quantité de panneaux ou planches en stock épuisée"
  "Exceeds sheet length along locked grain direction" -> "Dépasse la longueur du panneau dans le sens du fil verrouillé"
  "Exceeds sheet dimensions along locked grain direction" -> "Dépasse les dimensions utiles du panneau dans le sens du fil verrouillé"
  "Larger than usable area of all available stock sheets" -> "Plus grande que la zone utile de tous les panneaux disponibles"
  "Does not fit usable sheet bounds" -> "Ne rentre pas dans la zone utile du panneau"
  "No stock bars configured" -> "Aucune barre ou tasseau en stock configuré"
  "Stock bar quantity exhausted" -> "Quantité de barres ou tasseaux en stock épuisée"
  "Exceeds usable length of all available stock bars" -> "Dépasse la longueur utile de toutes les barres disponibles"
  other -> other

unitSuffixFor :: String -> String
unitSuffixFor "imperial" = "\""
unitSuffixFor "cm" = "cm"
unitSuffixFor _ = "mm"

esc :: String -> String
esc =
  String.replaceAll (Pattern "\"") (Replacement "&quot;")
    <<< String.replaceAll (Pattern ">") (Replacement "&gt;")
    <<< String.replaceAll (Pattern "<") (Replacement "&lt;")
    <<< String.replaceAll (Pattern "&") (Replacement "&amp;")

slugifyName :: String -> String
slugifyName raw =
  let
    lower = String.toLower (if raw == "" then "cutlist" else raw)
    mapped = Array.mapMaybe mapChar (CU.toCharArray lower)
    joined = CU.fromCharArray mapped
    collapsed = collapseHyphens joined
    trimmed = trimHyphens collapsed
  in
    if trimmed == "" then "cutlist" else trimmed
  where
  mapChar c = case c of
    'à' -> pure 'a'
    'â' -> pure 'a'
    'ä' -> pure 'a'
    'á' -> pure 'a'
    'é' -> pure 'e'
    'è' -> pure 'e'
    'ê' -> pure 'e'
    'ë' -> pure 'e'
    'î' -> pure 'i'
    'ï' -> pure 'i'
    'í' -> pure 'i'
    'ô' -> pure 'o'
    'ö' -> pure 'o'
    'ó' -> pure 'o'
    'ù' -> pure 'u'
    'û' -> pure 'u'
    'ü' -> pure 'u'
    'ú' -> pure 'u'
    'ç' -> pure 'c'
    'ÿ' -> pure 'y'
    'ñ' -> pure 'n'
    _
      | (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') -> pure c
      | otherwise -> pure '-'
  collapseHyphens s =
    let s' = String.replaceAll (Pattern "--") (Replacement "-") s
    in if s' == s then s else collapseHyphens s'
  trimHyphens s =
    let
      s1 = case String.stripPrefix (Pattern "-") s of
        Just r -> r
        Nothing -> s
    in
      case String.stripSuffix (Pattern "-") s1 of
        Just r -> r
        Nothing -> s1

formatByteSize :: Int -> Lang -> String
formatByteSize bytes lang =
  let kb = max 1 (round (toNumber bytes / 1024.0))
  in case lang of
    Fr -> show kb <> " Ko"
    En -> show kb <> " KB"

grainVisual :: Lang -> String -> GrainVisual
grainVisual lang grain =
  let t = tr lang
  in case grain of
    "length" -> { cls: "grain-btn grain-len", label: t.grainLengthLabel, tip: t.grainLengthTip }
    "width" -> { cls: "grain-btn grain-wid", label: t.grainWidthLabel, tip: t.grainWidthTip }
    _ -> { cls: "grain-btn", label: t.grainFreeLabel, tip: t.grainFreeTip }

cutStepBadge :: Lang -> JsCutStep -> String
cutStepBadge lang c =
  if c.isTrim then
    (if lang == Fr then "D" else "T") <> show c.seqNum
  else
    "#" <> show c.seqNum

cutKindLabel :: Lang -> JsCutStep -> String
cutKindLabel lang c =
  let t = tr lang
  in
    if c.isTrim then case c.seqNum of
      1 -> t.cutTrimTop
      2 -> t.cutTrimBottom
      3 -> t.cutTrimLeft
      4 -> t.cutTrimRight
      _ -> t.cutTrim
    else if c.orientation == "horizontal" then t.cutHoriz
    else t.cutVert

isValidSupporterCode :: String -> Boolean
isValidSupporterCode raw =
  let
    norm =
      String.replaceAll (Pattern " ") (Replacement "-")
        (String.toUpper (String.trim raw))
  in
    Array.elem norm
      [ "FRIGO-MERCI"
      , "FRIGO-THANKS"
      , "ATELIER-MERCI"
      , "MERCI-ATELIER"
      , "CUTLIST-MERCI"
      , "WORKSHOP-THANKS"
      ]
