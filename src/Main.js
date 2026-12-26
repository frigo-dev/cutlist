// Thin browser DOM adapter for the pure PureScript CutList engine.
// All 2D guillotine solving, unit math, SVG drafting, DXF generation, CSV parsing,
// and presets are executed by compiled PureScript (`purjs --bundle-only`).

const STORAGE_KEY = "frigo.cutlist.v1";

const I18N = {
  en: {
    subtitle: "100% local 2D guillotine panel optimizer",
    noAccount: "No account · No subscription",
    presets: "Presets",
    newProject: "New",
    projectPlaceholder: "Project name",
    saveJson: "Save .json",
    loadJson: "Load .json",
    printPdf: "Print / PDF",
    feedbackBtn: "Feedback",
    proBtn: "Pro (soon)",
    shopSettings: "Workshop settings",
    kerf: "Blade kerf",
    trim: "Edge trim",
    minOffcut: "Keep offcuts ≥",
    minOffcutTip: "Minimum length and width for a leftover piece to be highlighted green as reusable. Does not add any cutting margin.",
    priority: "Goal",
    minWaste: "Min waste",
    simplerCuts: "Fewer cuts",
    stockTitle: "Stock sheets & offcuts",
    addSheet: "+ Sheet",
    addOffcut: "+ Offcut",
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
    grainTip: "Sheet has wood grain along Length",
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
    emptyState: "Add at least one stock sheet and one part to generate a cut plan.",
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
    savedToast: "Saved locally",
    newProjectToast: "New blank project created",
    offcutsAddedToast: "Reusable offcuts added to stock",
    invalidJsonToast: "Invalid project file",
    copiedToast: "Copied to clipboard",
    printTitle: "Workshop Cut List",
    printSummary: "Project summary",
    partsCount: "parts",
    cutsCount: "cuts",
    offcutBadge: "OFFCUT",
    grainBadge: "GRAIN",
    proModalTitle: "CutList Pro (One-Time License, No Subscription)",
    proModalIntro:
      "The core 2D guillotine optimizer stays free, fast, and 100% local in your browser. A one-time Pro license (around $39, pay once forever) is planned if enough woodworkers want:",
    proItems: [
      "Multi-material projects and saved workshop sheet/offcut libraries",
      "Printable part labels sheet (cut-and-stick labels with edge banding cues)",
      "Batch CSV/spreadsheet sync and advanced DXF/CNC post-processing",
      "Standalone offline desktop app (macOS / Linux / Windows)",
    ],
    proModalCta: "Missing something specific or want early access? Tell us what would make it worth paying for once.",
    feedbackModalTitle: "Workshop feedback",
    feedbackModalBody:
      "CutList is built independently for real shops. What frustrated you, or what single feature is missing for your next project?",
    copySummaryBtn: "Copy project summary",
    closeBtn: "Close",
    defaultNewName: "Untitled Project",
    defaultNewSheet: "Plywood 18mm",
    defaultNewPart: "Part 1",
  },
  fr: {
    subtitle: "Optimiseur de découpe 2D guillotine 100 % local",
    noAccount: "Sans compte · Sans abonnement",
    presets: "Exemples",
    newProject: "Nouveau",
    projectPlaceholder: "Nom du projet",
    saveJson: "Sauver .json",
    loadJson: "Charger .json",
    printPdf: "Imprimer / PDF",
    feedbackBtn: "Avis",
    proBtn: "Pro (bientôt)",
    shopSettings: "Réglages atelier",
    kerf: "Trait de scie",
    trim: "Délignage",
    minOffcut: "Chute réutilisable ≥",
    minOffcutTip: "Dimension minimale (longueur et largeur) pour qu'un reste soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
    priority: "Priorité",
    minWaste: "Moins de chutes",
    simplerCuts: "Moins de coupes",
    stockTitle: "Panneaux et chutes en stock",
    addSheet: "+ Panneau",
    addOffcut: "+ Chute",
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
    grainTip: "Panneau avec sens du fil (le long de la longueur)",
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
    emptyState: "Ajoutez au moins un panneau en stock et une pièce pour générer un plan.",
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
    savedToast: "Projet enregistré localement",
    newProjectToast: "Nouveau projet vierge créé",
    offcutsAddedToast: "Chutes réutilisables ajoutées au stock",
    invalidJsonToast: "Fichier projet invalide",
    copiedToast: "Résumé copié dans le presse-papiers",
    printTitle: "Fiche de découpe atelier",
    printSummary: "Récapitulatif du projet",
    partsCount: "pièces",
    cutsCount: "coupes",
    offcutBadge: "CHUTE",
    grainBadge: "FIL",
    proModalTitle: "CutList Pro (licence à vie, sans abonnement)",
    proModalIntro:
      "Le cœur de CutList reste gratuit, rapide et 100 % local dans votre navigateur. Une licence Pro en paiement unique (autour de 39 euros, payée une seule fois) est prévue si assez d'ateliers souhaitent :",
    proItems: [
      "Projets multi-matériaux et bibliothèque persistante de panneaux et chutes",
      "Planche d'étiquettes atelier imprimables (avec repères de chants)",
      "Import/export tableur avancé et options DXF/CNC dédiées",
      "Application bureau hors ligne autonome (macOS / Linux / Windows)",
    ],
    proModalCta: "Il vous manque une fonction précise ou vous voulez être prévenu à la sortie ? Dites-nous ce qui vous ferait gagner du temps à l'atelier.",
    feedbackModalTitle: "Votre avis compte",
    feedbackModalBody:
      "CutList est développé de façon indépendante pour de vrais ateliers. Qu'est-ce qui vous a gêné ou quelle fonction manque pour votre prochain meuble ?",
    copySummaryBtn: "Copier le résumé du projet",
    closeBtn: "Fermer",
    defaultNewName: "Nouveau projet",
    defaultNewSheet: "Contreplaqué 18 mm",
    defaultNewPart: "Pièce 1",
  },
};

const UNPLACED_FR = {
  "No stock sheets configured": "Aucun panneau en stock configuré",
  "Stock sheet quantity exhausted": "Quantité de panneaux en stock épuisée",
  "Exceeds sheet length along locked grain direction": "Dépasse la longueur du panneau dans le sens du fil verrouillé",
  "Larger than usable area of all available stock sheets": "Plus grande que la zone utile de tous les panneaux disponibles",
  "Does not fit usable sheet bounds": "Ne rentre pas dans la zone utile du panneau",
};

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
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

export const mountApp = (api) => () => {
  if (typeof document === "undefined") {
    return;
  }

  const presets = api.getPresets(undefined);

  function presetToState(preset, lang) {
    return {
      lang: lang || "en",
      unit: normalizeUnit(preset.unit),
      projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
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

  const t = (key) => (I18N[state.lang] || I18N.en)[key] || key;

  function translateReason(reason) {
    if (state.lang === "fr" && UNPLACED_FR[reason]) {
      return UNPLACED_FR[reason];
    }
    return reason;
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          unit: state.unit,
          projectName: state.projectName,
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
    el._timer = setTimeout(() => el.classList.remove("visible"), 2200);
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

  function recomputeAndRenderOutput() {
    const t0 = performance.now();
    lastResult = api.computePlan(currentSolveInput());
    lastSolveMs = Math.max(0.1, performance.now() - t0);
    renderOutputPane();
    persistState();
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

    el.innerHTML = `
      <div class="header-left">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true">⊞</span>
          <div>
            <div class="brand-row">
              <h1>CutList</h1>
              <input class="project-name-input" id="project-name-input" type="text" value="${esc(state.projectName)}" placeholder="${esc(
      t("projectPlaceholder")
    )}" aria-label="${esc(t("projectPlaceholder"))}" />
            </div>
            <p class="brand-sub">${esc(t("subtitle"))} · <span class="badge-soft">${esc(t("noAccount"))}</span></p>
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
          <button class="btn-secondary" id="btn-save-json">${esc(t("saveJson"))}</button>
          <button class="btn-secondary" id="btn-load-json">${esc(t("loadJson"))}</button>
          <button class="btn-primary" id="btn-print">${esc(t("printPdf"))}</button>
          <button class="btn-ghost" id="btn-feedback">${esc(t("feedbackBtn"))}</button>
          <button class="btn-pro" id="btn-pro">${esc(t("proBtn"))}</button>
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
        renderAll();
      });
    });

    el.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        renderAll();
      });
    });

    el.querySelector("#btn-save-json")?.addEventListener("click", () => {
      const payload = JSON.stringify(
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
      const slug =
        (state.projectName || "cutlist")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "cutlist";
      downloadText(`${slug}.cutlist.json`, payload, "application/json");
      showToast(t("savedToast"));
    });

    const fileInput = el.querySelector("#input-load-json");
    el.querySelector("#btn-load-json")?.addEventListener("click", () => fileInput?.click());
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
          state.projectName = data.projectName || file.name.replace(/\.json$/i, "");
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
    el.querySelector("#btn-pro")?.addEventListener("click", openProModal);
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

    // Bind shop settings (live recompute without re-rendering sidebar so focus stays intact)
    const bindDimSetting = (selector, field) => {
      const inp = el.querySelector(selector);
      inp?.addEventListener("input", () => {
        const parsed = api.parseDim(state.unit)(inp.value);
        if (parsed >= 0) {
          inp.classList.remove("invalid");
          state.settings[field] = parsed;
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
          renderSidebar();
          recomputeAndRenderOutput();
        });
      });

      tr.querySelector("[data-sdel]")?.addEventListener("click", () => {
        state.stocks.splice(idx, 1);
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
          recomputeAndRenderOutput();
        });
      });

      tr.querySelectorAll("[data-ptoggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.dataset.ptoggle;
          state.parts[idx][field] = !state.parts[idx][field];
          btn.classList.toggle("on", state.parts[idx][field]);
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
        renderSidebar();
        recomputeAndRenderOutput();
      });

      tr.querySelector("[data-pdel]")?.addEventListener("click", () => {
        state.parts.splice(idx, 1);
        renderSidebar();
        recomputeAndRenderOutput();
      });
    });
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
              const initialSvg =
                selCutIdx > 0 ? api.renderSheetHighlight(currentSolveInput())(sh.sheetIndex)(selCutIdx) : sh.svg;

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
              ${initialSvg}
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
        <span class="perf-pill mono" title="PureScript solver via purjs">${esc(lastResult.strategy)} · ${lastSolveMs.toFixed(1)} ms</span>
      </div>

      <div class="sheets-stack">
        ${sheetsHtml}
      </div>
    `;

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
        renderSidebar();
        recomputeAndRenderOutput();
        showToast(t("offcutsAddedToast"));
      });
    });

    // Interactive cut selection (click to pin/lock + smooth scroll to diagram) & hover preview
    function showCutOnSvg(sIdx, cIdx) {
      const stage = el.querySelector(`[data-svg-stage="${sIdx}"]`);
      const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
      if (!stage || !sheet) return;
      stage.innerHTML = cIdx > 0 ? api.renderSheetHighlight(currentSolveInput())(sIdx)(cIdx) : sheet.svg;
    }

    function selectCut(sIdx, nextIdx, scrollToDiagram) {
      state.selectedCuts = state.selectedCuts || {};
      state.selectedCuts[sIdx] = nextIdx;
      renderOutputPane();
      if (nextIdx > 0) {
        const activeRow = el.querySelector(`.cut-step-row[data-sheet-idx="${sIdx}"][data-cut-idx="${nextIdx}"]`);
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

    el.querySelectorAll("[data-step-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.dataset.stepSheet);
        const dir = btn.dataset.stepDir;
        const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
        if (!sheet || sheet.cutCount === 0) return;
        const cur = Number(state.selectedCuts?.[sIdx] || 0);
        let next = 0;
        if (dir === "next") {
          next = cur >= sheet.cutCount ? 1 : cur + 1;
        } else if (dir === "prev") {
          next = cur <= 1 ? sheet.cutCount : cur - 1;
        } else {
          next = 0;
        }
        selectCut(sIdx, next, false);
      });
    });

    el.querySelectorAll(".cut-step-row").forEach((row) => {
      const sIdx = Number(row.dataset.sheetIdx);
      const cIdx = Number(row.dataset.cutIdx);
      row.addEventListener("click", () => {
        const cur = Number(state.selectedCuts?.[sIdx] || 0);
        const next = cur === cIdx ? 0 : cIdx;
        selectCut(sIdx, next, true);
      });
      row.addEventListener("mouseenter", () => {
        showCutOnSvg(sIdx, cIdx);
      });
      row.addEventListener("mouseleave", () => {
        const pinned = Number(state.selectedCuts?.[sIdx] || 0);
        showCutOnSvg(sIdx, pinned);
      });
    });
  }

  function showModal(innerHtml, wireFn) {
    const modal = document.getElementById("csv-modal");
    if (!modal) return;
    modal.innerHTML = `<div class="modal-backdrop"><div class="modal-box">${innerHtml}</div></div>`;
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

  function renderAll() {
    renderHeader();
    renderSidebar();
    recomputeAndRenderOutput();
  }

  renderAll();
};
