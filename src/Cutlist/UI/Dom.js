// Minimal generic browser DOM, storage, JSON, and platform-bridge FFI for Cutlist.UI.
// All application logic, state, translations, HTML views, and modals live in PureScript.

export const hasDocument = () => typeof document !== "undefined";

export const getByIdImpl = (nothing) => (just) => (id) => () => {
  const el = document.getElementById(id);
  return el ? just(el) : nothing;
};

export const queryImpl = (nothing) => (just) => (root) => (sel) => () => {
  const el = root.querySelector(sel);
  return el ? just(el) : nothing;
};

export const queryDocImpl = (nothing) => (just) => (sel) => () => {
  const el = document.querySelector(sel);
  return el ? just(el) : nothing;
};

export const queryAll = (root) => (sel) => () => Array.from(root.querySelectorAll(sel));

export const setHtml = (el) => (html) => () => {
  el.innerHTML = html;
};

export const setText = (el) => (txt) => () => {
  el.textContent = txt;
};

export const getValue = (el) => () => String(el.value ?? "");

export const setValue = (el) => (val) => () => {
  el.value = val;
};

export const getChecked = (el) => () => Boolean(el.checked);

export const setHidden = (el) => (flag) => () => {
  el.hidden = flag;
};

export const getHidden = (el) => () => Boolean(el.hidden);

export const setClassName = (el) => (cls) => () => {
  el.className = cls;
};

export const setTitle = (el) => (tip) => () => {
  el.title = tip;
};

export const classAdd = (el) => (cls) => () => {
  el.classList.add(cls);
};

export const classRemove = (el) => (cls) => () => {
  el.classList.remove(cls);
};

export const classToggle = (el) => (cls) => (flag) => () => {
  el.classList.toggle(cls, flag);
};

export const classHas = (el) => (cls) => () => Boolean(el.classList.contains(cls));

export const getData = (el) => (key) => () => {
  const ds = el.dataset;
  return ds && ds[key] !== undefined ? String(ds[key]) : "";
};

export const focusSelect = (el) => () => {
  el.focus?.();
  el.select?.();
};

export const focusEnd = (el) => (pos) => () => {
  el.focus?.();
  el.setSelectionRange?.(pos, pos);
};

export const clickEl = (el) => () => {
  el.click?.();
};

export const scrollNearest = (el) => () => {
  el.scrollIntoView?.({ block: "nearest" });
};

export const scrollCardIntoView = (el) => () => {
  const rect = el.getBoundingClientRect?.();
  if (rect && (rect.top < 56 || rect.top > window.innerHeight * 0.65)) {
    el.scrollIntoView?.({ behavior: "smooth", block: "start" });
  }
};

export const onClick = (el) => (cb) => () => {
  el.addEventListener("click", () => cb());
};

export const onClickBackdrop = (el) => (cls) => (cb) => () => {
  el.addEventListener("click", (ev) => {
    if (ev.target && ev.target.classList && ev.target.classList.contains(cls)) {
      cb();
    }
  });
};

export const onInput = (el) => (cb) => () => {
  el.addEventListener("input", (ev) => cb(String(ev.target?.value ?? el.value ?? ""))());
};

export const onChange = (el) => (cb) => () => {
  el.addEventListener("change", (ev) => cb(String(ev.target?.value ?? el.value ?? ""))());
};

export const onChangeChecked = (el) => (cb) => () => {
  el.addEventListener("change", () => cb(Boolean(el.checked))());
};

export const onBlur = (el) => (cb) => () => {
  el.addEventListener("blur", () => cb());
};

export const onMouseEnter = (el) => (cb) => () => {
  el.addEventListener("mouseenter", () => cb());
};

export const onMouseLeave = (el) => (cb) => () => {
  el.addEventListener("mouseleave", () => cb());
};

export const onEnterKey = (el) => (cb) => () => {
  el.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      ev.preventDefault?.();
      cb();
    }
  });
};

export const onFileText = (el) => (cb) => () => {
  el.addEventListener("change", (ev) => {
    const file = ev.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(String(file.name || ""))(String(reader.result ?? ""))();
    reader.readAsText(file);
  });
};

export const onWindowKeydown = (cb) => () => {
  window.addEventListener("keydown", (ev) => {
    const mod = Boolean(ev.metaKey || ev.ctrlKey);
    const key = String(ev.key || "");
    const tag = String(ev.target?.tagName || "").toLowerCase();
    if (cb(mod)(key)(tag)()) {
      ev.preventDefault?.();
    }
  });
};

export const storageGetImpl = (nothing) => (just) => (key) => () => {
  try {
    const v = localStorage.getItem(key);
    return v === null || v === undefined ? nothing : just(String(v));
  } catch (_) {
    return nothing;
  }
};

export const storageSet = (key) => (val) => () => {
  try {
    localStorage.setItem(key, val);
  } catch (_) {
    // ignore storage quota errors
  }
};

export const defaultBrowserLang = () =>
  (typeof navigator !== "undefined" && String(navigator.language || "").toLowerCase().startsWith("fr"))
    ? "fr"
    : "en";

export const nowMs = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
export const nowIso = () => new Date().toISOString();
export const genUid = (prefix) => () =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const formatIsoDate = (iso) => (lang) => {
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
};

export const formatFixed1 = (n) => Number(n).toFixed(1);

export const showToast = (msg) => () => {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("visible");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("visible"), 3000);
};

export const printPage = () => {
  window.print?.();
};

export const copyToClipboard = (txt) => (onOk) => () => {
  navigator.clipboard?.writeText(txt).then(() => onOk()).catch(() => {});
};

export const openExternalUrl = (url) => (onFallback) => () => {
  if (globalThis.__CUTLIST_EXTERNAL__ && typeof globalThis.__CUTLIST_EXTERNAL__.openUrl === "function") {
    globalThis.__CUTLIST_EXTERNAL__.openUrl(url).catch(() => onFallback());
    return;
  }
  if (typeof window.open === "function") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
};

export const downloadTextFile = (filename) => (content) => (mime) => (onOk) => (onErr) => () => {
  if (globalThis.__CUTLIST_EXPORT__ && typeof globalThis.__CUTLIST_EXPORT__.saveTextFile === "function") {
    Promise.resolve(globalThis.__CUTLIST_EXPORT__.saveTextFile(filename, content))
      .then((savedPath) => onOk(true)(String(savedPath || filename))())
      .catch((err) => onErr(String(err?.message || err))());
    return;
  }
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onOk(false)(filename)();
  } catch (err) {
    onErr(String(err?.message || err))();
  }
};

export const hasUpdater = () => Boolean(globalThis.__CUTLIST_UPDATER__);

export const updaterGetVersion = (onOk) => () => {
  const u = globalThis.__CUTLIST_UPDATER__;
  if (!u) return;
  Promise.resolve(u.getVersion())
    .then((v) => {
      if (typeof v === "string" && v.length > 0) onOk(v)();
    })
    .catch(() => {});
};

export const updaterCheck = (onOk) => (onErr) => () => {
  const u = globalThis.__CUTLIST_UPDATER__;
  if (!u) return;
  Promise.resolve(u.checkUpdate())
    .then((res) =>
      onOk({
        currentVersion: String(res?.currentVersion || ""),
        available: Boolean(res?.available),
        version: String(res?.version || ""),
        body: String(res?.body || ""),
        offline: Boolean(res?.offline),
      })()
    )
    .catch((err) => onErr(String(err?.message || err))());
};

export const updaterInstall = (onErr) => () => {
  const u = globalThis.__CUTLIST_UPDATER__;
  if (!u) return;
  Promise.resolve(u.installUpdate()).catch((err) => onErr(String(err?.message || err))());
};

// Tiny generic JSON inspection helpers (allows 100% of decoding/normalization to live in PureScript)
export const jsonParseImpl = (nothing) => (just) => (raw) => {
  try {
    return just(JSON.parse(raw));
  } catch (_) {
    return nothing;
  }
};

export const jsonFieldImpl = (nothing) => (just) => (obj) => (key) =>
  obj && typeof obj === "object" && !Array.isArray(obj) && Object.prototype.hasOwnProperty.call(obj, key) && obj[key] !== undefined && obj[key] !== null
    ? just(obj[key])
    : nothing;

export const jsonAsStringImpl = (nothing) => (just) => (v) =>
  typeof v === "string" ? just(v) : nothing;

export const jsonAsNumberImpl = (nothing) => (just) => (v) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? just(n) : nothing;
};

export const jsonAsBooleanImpl = (nothing) => (just) => (v) =>
  typeof v === "boolean" ? just(v) : nothing;

export const jsonAsArrayImpl = (nothing) => (just) => (v) =>
  Array.isArray(v) ? just(v) : nothing;

export const jsonObjValues = (v) =>
  v && typeof v === "object" && !Array.isArray(v) ? Object.values(v) : [];

export const jsonObjEntries = (v) =>
  v && typeof v === "object" && !Array.isArray(v)
    ? Object.entries(v).map(([key, value]) => ({ key, value }))
    : [];

export const jsonStringifyPretty = (v) => JSON.stringify(v, null, 2);
export const jsonSetField = (obj) => (key) => (val) => ({ ...(obj && typeof obj === "object" ? obj : {}), [key]: val });
export const jsonQuote = (s) => JSON.stringify(String(s ?? ""));
