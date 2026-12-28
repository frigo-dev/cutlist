// Zero-dependency Node DOM smoke test against the real compiled `dist/app.mjs` bundle.
// Verifies interactive UI flows in `src/Cutlist/App.js`:
//   1. 2D mount + 3-state explicit grain button cycling (free -> length -> width -> free)
//   2. Click-to-lock cut row + step-by-step <- / -> / Clear controls
//   3. Saved stocks: Save -> Clear (0) -> Load (replace) -> Append (+)
//   4. Saved projects: Save -> Duplicate as base (original intact)
//   5. 1D mode switch, save 1D stock, refusal of 1D stock when back in 2D mode
//   6. Direct Vector PDF export in both 2D and 1D modes via Desktop export hook

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// =============================================================================
// Minimal zero-dependency DOM shim (supports the exact subset used by App.js)
// =============================================================================

function decodeEntities(s) {
  return String(s)
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function toCamel(k) {
  return k.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
}

class MiniClassList {
  constructor(el) {
    this.el = el;
  }
  _list() {
    return (this.el.attrs.class || "").split(/\s+/).filter(Boolean);
  }
  _save(arr) {
    this.el.attrs.class = [...new Set(arr)].join(" ");
  }
  add(...names) {
    this._save([...this._list(), ...names]);
  }
  remove(...names) {
    this._save(this._list().filter((c) => !names.includes(c)));
  }
  toggle(name, force) {
    const has = this.contains(name);
    const next = force === undefined ? !has : Boolean(force);
    if (next) this.add(name);
    else this.remove(name);
    return next;
  }
  contains(name) {
    return this._list().includes(name);
  }
}

class MiniElement {
  constructor(tag, attrs = {}) {
    this.tagName = tag.toUpperCase();
    this.attrs = { ...attrs };
    this.children = [];
    this.parentNode = null;
    this.listeners = new Map();
    this._text = "";
    this._rawInner = "";
    this.hidden = "hidden" in attrs;
    this.checked = "checked" in attrs;
    this.disabled = "disabled" in attrs;
    this.classList = new MiniClassList(this);
  }
  get id() {
    return this.attrs.id || "";
  }
  set id(v) {
    this.attrs.id = String(v);
  }
  get className() {
    return this.attrs.class || "";
  }
  set className(v) {
    this.attrs.class = String(v);
  }
  get title() {
    return this.attrs.title || "";
  }
  set title(v) {
    this.attrs.title = String(v);
  }
  get value() {
    if (this.tagName === "SELECT" && this.attrs.value === undefined) {
      const selOpt = this.children.find((c) => c.tagName === "OPTION" && "selected" in c.attrs) || this.children.find((c) => c.tagName === "OPTION");
      return selOpt ? selOpt.attrs.value ?? "" : "";
    }
    return this.attrs.value ?? "";
  }
  set value(v) {
    this.attrs.value = String(v);
  }
  get dataset() {
    const ds = {};
    for (const [k, v] of Object.entries(this.attrs)) {
      if (k.startsWith("data-")) ds[toCamel(k.slice(5))] = v;
    }
    return ds;
  }
  get textContent() {
    if (this.children.length === 0) return this._text;
    return this._text + this.children.map((c) => c.textContent).join("");
  }
  set textContent(v) {
    this.children = [];
    this._text = String(v ?? "");
    this._rawInner = this._text;
  }
  get innerHTML() {
    return this._rawInner;
  }
  set innerHTML(html) {
    this._rawInner = String(html ?? "");
    this._text = "";
    this.children = [];
    parseHtmlInto(this._rawInner, this);
  }
  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  remove() {
    if (!this.parentNode) return;
    this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
    this.parentNode = null;
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }
  dispatchEvent(ev) {
    const event = { target: this, currentTarget: this, preventDefault() {}, ...ev };
    for (const fn of this.listeners.get(ev.type) || []) {
      fn(event);
    }
  }
  click() {
    this.dispatchEvent({ type: "click" });
  }
  focus() {}
  select() {}
  setSelectionRange() {}
  scrollIntoView() {}
  getBoundingClientRect() {
    return { top: 100, bottom: 200, left: 0, right: 800 };
  }
  querySelectorAll(selector) {
    const parts = selector.trim().split(/\s+/);
    const out = [];
    const walk = (node) => {
      for (const ch of node.children) {
        if (matchesChain(ch, parts)) out.push(ch);
        walk(ch);
      }
    };
    walk(this);
    return out;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
}

const VOID_TAGS = new Set(["input", "img", "br", "hr", "meta", "link", "area", "col"]);

function parseHtmlInto(html, root) {
  const stack = [root];
  let i = 0;
  const len = html.length;
  while (i < len) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      stack[stack.length - 1]._text += decodeEntities(html.slice(i));
      break;
    }
    if (lt > i) {
      stack[stack.length - 1]._text += decodeEntities(html.slice(i, lt));
    }
    const gt = html.indexOf(">", lt + 1);
    if (gt === -1) break;
    const rawTag = html.slice(lt + 1, gt).trim();
    i = gt + 1;
    if (!rawTag || rawTag.startsWith("!") || rawTag.startsWith("?")) continue;
    if (rawTag.startsWith("/")) {
      const closeName = rawTag.slice(1).trim().toUpperCase();
      while (stack.length > 1) {
        const top = stack.pop();
        if (top.tagName === closeName) break;
      }
      continue;
    }
    const selfClosing = rawTag.endsWith("/");
    const cleanTag = selfClosing ? rawTag.slice(0, -1).trim() : rawTag;
    const tagMatch = /^([a-zA-Z0-9_-]+)/.exec(cleanTag);
    if (!tagMatch) continue;
    const tagName = tagMatch[1].toLowerCase();
    const attrStr = cleanTag.slice(tagMatch[0].length);
    const attrs = {};
    const attrRe = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let m;
    while ((m = attrRe.exec(attrStr)) !== null) {
      attrs[m[1]] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "");
    }
    const el = new MiniElement(tagName, attrs);
    stack[stack.length - 1].appendChild(el);
    if (!selfClosing && !VOID_TAGS.has(tagName)) {
      stack.push(el);
    }
  }
}

function matchesSimple(el, simple) {
  let rest = simple;
  // Extract [attr] or [attr="val"]
  const attrChecks = [];
  rest = rest.replace(/\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]/g, (_, k, v) => {
    attrChecks.push([k, v]);
    return "";
  });
  for (const [k, v] of attrChecks) {
    if (!(k in el.attrs)) return false;
    if (v !== undefined && el.attrs[k] !== v) return false;
  }
  // Extract #id
  const idMatch = /#([a-zA-Z0-9_-]+)/.exec(rest);
  if (idMatch) {
    if (el.id !== idMatch[1]) return false;
    rest = rest.replace(idMatch[0], "");
  }
  // Extract .class tokens
  const classes = [];
  rest = rest.replace(/\.([a-zA-Z0-9_-]+)/g, (_, cls) => {
    classes.push(cls);
    return "";
  });
  for (const cls of classes) {
    if (!el.classList.contains(cls)) return false;
  }
  // Remaining tag name
  if (rest.length > 0 && el.tagName !== rest.toUpperCase()) return false;
  return true;
}

function matchesChain(el, parts) {
  if (!matchesSimple(el, parts[parts.length - 1])) return false;
  let cur = el.parentNode;
  for (let idx = parts.length - 2; idx >= 0; idx--) {
    let found = false;
    while (cur) {
      if (matchesSimple(cur, parts[idx])) {
        found = true;
        cur = cur.parentNode;
        break;
      }
      cur = cur.parentNode;
    }
    if (!found) return false;
  }
  return true;
}

// =============================================================================
// Install minimal browser globals and mount real `dist/app.mjs`
// =============================================================================

const body = new MiniElement("body");
for (const id of ["app-header", "sidebar", "output-pane", "csv-modal", "toast"]) {
  const div = new MiniElement("div", { id });
  if (id === "csv-modal") div.hidden = true;
  body.appendChild(div);
}

const memStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => (memStorage.has(k) ? memStorage.get(k) : null),
  setItem: (k, v) => memStorage.set(k, String(v)),
  removeItem: (k) => memStorage.delete(k),
  clear: () => memStorage.clear(),
};

const windowListeners = new Map();
globalThis.window = {
  innerHeight: 900,
  addEventListener: (type, fn) => {
    if (!windowListeners.has(type)) windowListeners.set(type, []);
    windowListeners.get(type).push(fn);
  },
  print: () => {},
};
Object.defineProperty(globalThis, "navigator", {
  value: { language: "fr-FR", clipboard: { writeText: async () => {} } },
  configurable: true,
});
globalThis.document = {
  body,
  getElementById: (id) => body.querySelector(`#${id}`),
  querySelector: (sel) => body.querySelector(sel),
  querySelectorAll: (sel) => body.querySelectorAll(sel),
  createElement: (tag) => new MiniElement(tag),
};

const exportedFiles = [];
globalThis.__CUTLIST_EXPORT__ = {
  saveTextFile: async (filename, content) => {
    exportedFiles.push({ filename, content });
    return `/tmp/mock-downloads/${filename}`;
  },
};

const flush = () => new Promise((r) => setTimeout(r, 15));

const bundlePath = path.join(rootDir, "dist", "app.mjs");
assert.ok(fs.existsSync(bundlePath), "dist/app.mjs must be built before running smoke-ui.mjs");

await import(pathToFileURL(bundlePath).href);
await flush();

// =============================================================================
// Smoke Scenario 1: Initial 2D mount + 3-state grain cycling
// =============================================================================
const sidebar = document.getElementById("sidebar");
const output = document.getElementById("output-pane");
const header = document.getElementById("app-header");
const toast = document.getElementById("toast");

assert.ok(header.innerHTML.includes("2D Panneaux") && header.innerHTML.includes("1D Barres"), "Mode switcher rendered");
assert.ok(output.querySelectorAll("[data-sheet-card]").length === 1, "Initial Bookshelf preset renders 1 sheet");

const grainBtn0 = sidebar.querySelector('[data-pgrain="0"]');
assert.ok(grainBtn0, "Explicit grain button exists on part row 0");
assert.equal(grainBtn0.textContent.trim(), "↔ Fil L", "Bookshelf starts with GrainLength (Fil L)");
grainBtn0.click();
assert.equal(grainBtn0.textContent.trim(), "↕ Fil l", "Click cycles Fil L -> Fil l");
grainBtn0.click();
assert.equal(grainBtn0.textContent.trim(), "↻ Libre", "Click cycles Fil l -> Libre");
grainBtn0.click();
assert.equal(grainBtn0.textContent.trim(), "↔ Fil L", "Click cycles Libre -> Fil L");
await flush();

// =============================================================================
// Smoke Scenario 2: Click-to-lock cut row + step-by-step <- / -> / Clear
// =============================================================================
const cutRow5 = output.querySelector('.cut-step-row[data-sheet-idx="1"][data-cut-idx="5"]');
assert.ok(cutRow5, "Cut step row #5 (first main cut 1600mm) rendered");
cutRow5.click();
await flush();
assert.ok(
  output.querySelector('.cut-step-row[data-sheet-idx="1"][data-cut-idx="5"]').classList.contains("is-selected"),
  "Clicked cut row stays locked (.is-selected)"
);
assert.ok(
  output.querySelector(".cut-highlight-layer").innerHTML.includes("<line"),
  "SVG cut-highlight-layer populated when cut locked"
);

// Step forward -> should move to cut #6
output.querySelector('[data-step-dir="next"]').click();
await flush();
assert.ok(
  output.querySelector('.cut-step-row[data-sheet-idx="1"][data-cut-idx="6"]').classList.contains("is-selected"),
  "Next arrow advances locked cut to #6"
);

// Step backward <- should move back to cut #5
output.querySelector('[data-step-dir="prev"]').click();
await flush();
assert.ok(
  output.querySelector('.cut-step-row[data-sheet-idx="1"][data-cut-idx="5"]').classList.contains("is-selected"),
  "Prev arrow steps back to cut #5"
);

// Clear selection
output.querySelector('[data-step-dir="clear"]').click();
await flush();
assert.equal(output.querySelectorAll(".cut-step-row.is-selected").length, 0, "Clear unlocks cut selection");

// =============================================================================
// Smoke Scenario 3: Stocks library: Save -> Clear (0) -> Load -> Append (+)
// =============================================================================
assert.equal(sidebar.querySelectorAll("tr[data-stock-idx]").length, 1, "Starts with 1 stock sheet");
sidebar.querySelector("#btn-stock-save").click();
await flush();
const modal = document.getElementById("csv-modal");
modal.querySelector("#stock-save-name").value = "Mon Stock 2D";
modal.querySelector("#stock-save-new").click();
await flush();

// Clear (0) resets current project stock while keeping saved stock in library
sidebar.querySelector("#btn-stock-reset").click();
await flush();
assert.equal(sidebar.querySelectorAll("tr[data-stock-idx]").length, 0, "Vider (0) empties current project stock");
const stockSelect = sidebar.querySelector("#stock-lib-select");
const saved2dOpt = stockSelect.querySelectorAll("option").find((o) => o.textContent.includes("Mon Stock 2D"));
assert.ok(saved2dOpt, "Saved 2D stock survives Vider (0)");

// Load (replace) restores 1 stock row
stockSelect.value = saved2dOpt.value;
sidebar.querySelector("#btn-stock-load").click();
await flush();
assert.equal(sidebar.querySelectorAll("tr[data-stock-idx]").length, 1, "Charger restores 1 stock row");

// Append (+) adds on top -> 2 stock rows
const stockSelect2 = sidebar.querySelector("#stock-lib-select");
stockSelect2.value = saved2dOpt.value;
sidebar.querySelector("#btn-stock-append").click();
await flush();
assert.equal(sidebar.querySelectorAll("tr[data-stock-idx]").length, 2, "Bouton '+' appends stock (2 rows)");

// =============================================================================
// Smoke Scenario 4: Saved projects: Save -> Duplicate as base (original intact)
// =============================================================================
header.querySelector("#project-name-input").value = "Armoire Originale";
header.querySelector("#project-name-input").dispatchEvent({ type: "input" });
header.querySelector("#btn-save-project").click();
await flush();

header.querySelector("#btn-open-projects").click();
await flush();
const dupBtn = modal.querySelector("[data-proj-dup]");
assert.ok(dupBtn, "Projects modal shows 'Dupliquer comme base' button");
dupBtn.click();
await flush();
assert.ok(
  header.querySelector("#project-name-input").value.includes("Armoire Originale (copie)"),
  "Dupliquer comme base opens copy with (copie) suffix"
);

// =============================================================================
// Smoke Scenario 5: 1D mode, save 1D stock, refuse loading 1D stock in 2D mode
// =============================================================================
header.querySelector('[data-mode="1d"]').click();
await flush();
assert.ok(output.querySelectorAll("[data-bar1d-card]").length >= 1, "1D mode renders linear bar cards");
assert.ok(sidebar.querySelectorAll("tr[data-stock1d-idx]").length >= 1, "1D mode renders 1D stock table");

// Save a 1D stock
sidebar.querySelector("#btn-stock-save").click();
await flush();
modal.querySelector("#stock-save-name").value = "Stock Tasseaux 1D";
modal.querySelector("#stock-save-new").click();
await flush();

// Export 1D PDF
header.querySelector("#btn-export-pdf").click();
await flush();

// Switch back to 2D and attempt to load the 1D stock -> MUST be refused!
header.querySelector('[data-mode="2d"]').click();
await flush();
const countBeforeRefusal = sidebar.querySelectorAll("tr[data-stock-idx]").length;
const sel2d = sidebar.querySelector("#stock-lib-select");
const opt1d = sel2d.querySelectorAll("option").find((o) => o.textContent.includes("Stock Tasseaux 1D"));
assert.ok(opt1d, "1D stock appears in saved stocks dropdown");
sel2d.value = opt1d.value;
sidebar.querySelector("#btn-stock-load").click();
await flush();
assert.ok(
  toast.textContent.includes("stock linéaire 1D"),
  `Expected refusal toast for 1D stock in 2D mode, got: ${toast.textContent}`
);
assert.equal(sidebar.querySelectorAll("tr[data-stock-idx]").length, countBeforeRefusal, "2D stock unchanged after refusal");

// =============================================================================
// Smoke Scenario 6: Direct Vector PDF export in 2D mode too
// =============================================================================
header.querySelector("#btn-export-pdf").click();
await flush();
assert.equal(exportedFiles.length, 2, "Both 1D and 2D direct PDF exports succeeded");
for (const exp of exportedFiles) {
  assert.ok(exp.filename.endsWith(".pdf"), `Expected .pdf filename, got ${exp.filename}`);
  assert.ok(exp.content.startsWith("%PDF-1.4\n"), `Expected %PDF-1.4 header in ${exp.filename}`);
  assert.ok(exp.content.includes("\n%%EOF\n"), `Expected %%EOF in ${exp.filename}`);
  assert.ok(exp.content.length < 50_000, `Expected lightweight vector PDF (<50KB), got ${exp.content.length}`);
}

// =============================================================================
// Smoke Scenario 7: Apply cut to stock modal (2D finite deduction + offcut reinjection)
// =============================================================================
const applyBtn = output.querySelector("#btn-apply-cut-stock");
assert.ok(applyBtn, "Apply cut to stock button rendered");
applyBtn.click();
await flush();
const confirmApplyBtn = modal.querySelector("#apply-cut-confirm");
assert.ok(confirmApplyBtn, "Apply cut modal confirm button rendered");
confirmApplyBtn.click();
await flush();
assert.ok(toast.textContent.includes("Stock mis à jour"), `Expected apply-cut toast, got: ${toast.textContent}`);

// =============================================================================
// Smoke Scenario 8: Ko-fi support button + offline thank-you code dismissal
// =============================================================================
const supportBtn = header.querySelector("#btn-support");
assert.ok(supportBtn, "Support button rendered by default");
supportBtn.click();
await flush();
const codeInp = modal.querySelector("#support-code-input");
const unlockBtn = modal.querySelector("#btn-unlock-support");
assert.ok(codeInp && unlockBtn, "Support modal thank-you code input rendered");
codeInp.value = "WRONG-CODE";
unlockBtn.click();
await flush();
assert.ok(modal.querySelector("#support-code-err").textContent.length > 0, "Invalid code shows inline error");
assert.ok(header.querySelector("#btn-support"), "Support button remains visible after invalid code");
codeInp.value = "frigo-thanks";
unlockBtn.click();
await flush();
assert.equal(header.querySelector("#btn-support"), null, "Support button disappears once supporter code is accepted");
assert.equal(localStorage.getItem("frigo.cutlist.supporter.v1"), "1", "Supporter flag persisted in localStorage");

// =============================================================================
// Smoke Scenario 9: Open-core Pro preview badges on Web (multi-material, A4 labels, quote)
// =============================================================================
for (const [sel, expectedWord] of [
  ["#btn-pro-add-material", "multi-matériaux"],
  ["#btn-pro-labels", "étiquettes"],
  ["#btn-pro-quote", "Chiffrage"],
]) {
  const btn = sidebar.querySelector(sel) || output.querySelector(sel);
  assert.ok(btn, `Pro teaser button ${sel} rendered on Web`);
  btn.click();
  await flush();
  assert.equal(modal.hidden, false, `Pro preview modal opens for ${sel}`);
  assert.ok(
    modal.innerHTML.includes(expectedWord),
    `Expected "${expectedWord}" in Pro preview modal for ${sel}`
  );
  modal.querySelector("#modal-close").click();
  await flush();
  assert.equal(modal.hidden, true, `Pro preview modal closes cleanly for ${sel}`);
}

console.log("[PASS] UI smoke test (dist/app.mjs): grain 3-state, cut lock + stepper, stocks Load/+/Clear, project duplicate, 1D/2D stock guard, 2D+1D Vector PDF export, apply-cut modal, Ko-fi support, and Pro preview modals OK!");
