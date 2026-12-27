use serde::Serialize;
use tauri::Manager;
#[cfg(desktop)]
use tauri_plugin_updater::UpdaterExt;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct UpdateStatus {
    current_version: String,
    available: bool,
    version: String,
    date: String,
    body: String,
    offline: bool,
    error: String,
}

/// Unpacks `[op_id (i32 LE) || Octo.Wire payload]` and dispatches directly into
/// the embedded PureScript/Rust `cutlist_backend` crate.
pub fn dispatch_raw_frame(raw: &[u8]) -> Result<Vec<u8>, String> {
    if raw.len() < 4 {
        return Err("octo_dispatch payload too short (missing 4-byte op_id)".to_string());
    }
    let op_id = i32::from_le_bytes([raw[0], raw[1], raw[2], raw[3]]);
    let payload = raw[4..].to_vec();
    cutlist_backend::octo_dispatch(op_id, payload)
}

/// Verifies once per session that the loaded Browser bundle's `OCTO_SCHEMA_HASH`
/// matches the compiled Rust backend library (fails fast on frontend/backend drift).
#[tauri::command]
fn octo_verify_schema(client_hash: String) -> Result<(), String> {
    cutlist_backend::octo_verify_schema(&client_hash)
}

/// Single raw-binary IPC command bridging `globalThis.__OCTO_TRANSPORT__` directly into
/// the embedded PureScript/Rust `cutlist_backend` crate (zero JSON/Serde on custom protocol,
/// with automatic byte-array fallback if a WebView falls back to `postMessage`).
#[tauri::command(async)]
fn octo_dispatch(req: tauri::ipc::Request<'_>) -> Result<tauri::ipc::Response, String> {
    let owned_fallback: Vec<u8>;
    let raw: &[u8] = match req.body() {
        tauri::ipc::InvokeBody::Raw(bytes) => bytes.as_slice(),
        tauri::ipc::InvokeBody::Json(val) => {
            let Some(arr) = val.as_array() else {
                return Err("octo_dispatch expects raw binary Octo.Wire payload".to_string());
            };
            owned_fallback = arr
                .iter()
                .map(|v| v.as_u64().unwrap_or(0) as u8)
                .collect();
            owned_fallback.as_slice()
        }
    };
    let out = dispatch_raw_frame(raw)?;
    Ok(tauri::ipc::Response::new(out))
}

/// Returns the installed desktop app version (purely local, zero network).
#[tauri::command]
fn app_version(app: tauri::AppHandle) -> String {
    app.package_info().version.to_string()
}

fn resolve_safe_export_path(base_dir: &std::path::Path, filename: &str) -> std::path::PathBuf {
    let raw_name = std::path::Path::new(filename)
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("cutlist-export.pdf");
    let safe_name: String = raw_name
        .chars()
        .map(|c| match c {
            'a'..='z' | 'A'..='Z' | '0'..='9' | '.' | '-' | '_' => c,
            _ => '-',
        })
        .collect();
    let safe_name = if safe_name.trim_matches('.').is_empty() {
        "cutlist-export.pdf".to_string()
    } else {
        safe_name
    };

    let mut target = base_dir.join(&safe_name);
    if target.exists() {
        let p = std::path::Path::new(&safe_name);
        let stem = p.file_stem().and_then(|s| s.to_str()).unwrap_or("cutlist");
        let ext = p.extension().and_then(|s| s.to_str()).unwrap_or("");
        for n in 2..=999 {
            let candidate_name = if ext.is_empty() {
                format!("{}-{}", stem, n)
            } else {
                format!("{}-{}.{}", stem, n, ext)
            };
            let cand = base_dir.join(candidate_name);
            if !cand.exists() {
                target = cand;
                break;
            }
        }
    }
    target
}

/// Saves an exported PDF, DXF, or JSON file directly into the user's OS Downloads folder
/// (with collision-safe naming so existing files are never overwritten silently).
/// Avoids WebKitGTK / WKWebView `<a download>` blob quirks across Linux, macOS, and Windows.
#[tauri::command]
fn save_export_file(
    app: tauri::AppHandle,
    filename: String,
    content: String,
) -> Result<String, String> {
    let base_dir = app
        .path()
        .download_dir()
        .or_else(|_| app.path().document_dir())
        .or_else(|_| app.path().app_data_dir())
        .map_err(|e| format!("Cannot resolve Downloads directory: {}", e))?;
    std::fs::create_dir_all(&base_dir)
        .map_err(|e| format!("Cannot create export directory: {}", e))?;

    let target = resolve_safe_export_path(&base_dir, &filename);

    std::fs::write(&target, content.as_bytes())
        .map_err(|e| format!("Failed to write {}: {}", target.display(), e))?;
    Ok(target.to_string_lossy().into_owned())
}

fn is_allowed_external_url(url: &str) -> bool {
    url == "https://ko-fi.com/frigodev"
        || url.starts_with("https://ko-fi.com/frigodev?")
        || url.starts_with("https://github.com/frigo-dev/")
}

/// Opens a strictly allowlisted project URL (Ko-fi / GitHub Releases) in the user's
/// default OS browser ONLY when explicitly clicked by the user.
#[tauri::command]
fn open_external_url(url: String) -> Result<(), String> {
    if !is_allowed_external_url(&url) {
        return Err("External URL not allowed".to_string());
    }
    #[cfg(target_os = "macos")]
    let mut cmd = {
        let mut c = std::process::Command::new("open");
        c.arg(&url);
        c
    };
    #[cfg(target_os = "linux")]
    let mut cmd = {
        let mut c = std::process::Command::new("xdg-open");
        c.arg(&url);
        c
    };
    #[cfg(target_os = "windows")]
    let mut cmd = {
        let mut c = std::process::Command::new("cmd");
        c.args(["/C", "start", "", &url]);
        c
    };
    cmd.spawn()
        .map(|_| ())
        .map_err(|e| format!("Failed to open browser: {}", e))
}

/// Explicitly checks GitHub Releases for a signed update ONLY when clicked by the user.
/// Never runs at startup so offline workshop PCs stay 100% network-free.
#[tauri::command]
async fn check_update(app: tauri::AppHandle) -> UpdateStatus {
    let current_version = app.package_info().version.to_string();
    #[cfg(desktop)]
    {
        let updater = match app.updater() {
            Ok(u) => u,
            Err(err) => {
                return UpdateStatus {
                    current_version,
                    available: false,
                    version: String::new(),
                    date: String::new(),
                    body: String::new(),
                    offline: true,
                    error: err.to_string(),
                };
            }
        };
        match updater.check().await {
            Ok(Some(update)) => UpdateStatus {
                current_version,
                available: true,
                version: update.version,
                date: update.date.map(|d| d.to_string()).unwrap_or_default(),
                body: update.body.unwrap_or_default(),
                offline: false,
                error: String::new(),
            },
            Ok(None) => UpdateStatus {
                current_version,
                available: false,
                version: String::new(),
                date: String::new(),
                body: String::new(),
                offline: false,
                error: String::new(),
            },
            Err(err) => UpdateStatus {
                current_version,
                available: false,
                version: String::new(),
                date: String::new(),
                body: String::new(),
                offline: true,
                error: err.to_string(),
            },
        }
    }
    #[cfg(not(desktop))]
    {
        UpdateStatus {
            current_version,
            available: false,
            version: String::new(),
            date: String::new(),
            body: String::new(),
            offline: false,
            error: "Updater is only supported on desktop builds".to_string(),
        }
    }
}

/// Downloads, cryptographically verifies (Ed25519), installs the update, and restarts CutList.
#[tauri::command]
async fn install_update(app: tauri::AppHandle) -> Result<bool, String> {
    #[cfg(desktop)]
    {
        let updater = app.updater().map_err(|e| e.to_string())?;
        let Some(update) = updater.check().await.map_err(|e| e.to_string())? else {
            return Ok(false);
        };
        update
            .download_and_install(|_, _| {}, || {})
            .await
            .map_err(|e| e.to_string())?;
        app.restart();
    }
    #[cfg(not(desktop))]
    {
        let _ = app;
        Err("Updater is only supported on desktop builds".to_string())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_updater::Builder::new().build());

    builder
        .setup(|app| {
            if std::env::var_os("CUTLIST_DATA_DIR").is_none() {
                if let Ok(dir) = app.path().app_data_dir() {
                    let _ = std::fs::create_dir_all(&dir);
                    std::env::set_var("CUTLIST_DATA_DIR", dir);
                }
            }
            cutlist_backend::octo_init();
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            octo_dispatch,
            octo_verify_schema,
            app_version,
            save_export_file,
            open_external_url,
            check_update,
            install_update
        ])
        .run(tauri::generate_context!())
        .expect("error while running CutList desktop application");
}

#[cfg(test)]
#[allow(dead_code)]
#[path = "../../desktop/src/Cutlist/Desktop/Disk.rs"]
mod disk_ffi;

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::Mutex;

    static ENV_LOCK: Mutex<()> = Mutex::new(());

    // Minimal Octo.Wire encoder/decoder helpers matching Octo.Runtime
    struct WireWriter {
        buf: Vec<u8>,
    }
    impl WireWriter {
        fn new_op(op_id: i32) -> Self {
            Self {
                buf: op_id.to_le_bytes().to_vec(),
            }
        }
        fn bool(&mut self, v: bool) {
            self.buf.push(if v { 1 } else { 0 });
        }
        fn i32(&mut self, v: i32) {
            self.buf.extend_from_slice(&v.to_le_bytes());
        }
        fn f64(&mut self, v: f64) {
            self.buf.extend_from_slice(&v.to_le_bytes());
        }
        fn str(&mut self, s: &str) {
            let b = s.as_bytes();
            self.i32(b.len() as i32);
            self.buf.extend_from_slice(b);
        }
    }

    struct WireReader<'a> {
        buf: &'a [u8],
        pos: usize,
    }
    impl<'a> WireReader<'a> {
        fn new(buf: &'a [u8]) -> Self {
            Self { buf, pos: 0 }
        }
        fn bool(&mut self) -> bool {
            let b = self.buf[self.pos];
            self.pos += 1;
            b != 0
        }
        fn i32(&mut self) -> i32 {
            let arr = [
                self.buf[self.pos],
                self.buf[self.pos + 1],
                self.buf[self.pos + 2],
                self.buf[self.pos + 3],
            ];
            self.pos += 4;
            i32::from_le_bytes(arr)
        }
        fn f64(&mut self) -> f64 {
            let mut arr = [0u8; 8];
            arr.copy_from_slice(&self.buf[self.pos..self.pos + 8]);
            self.pos += 8;
            f64::from_le_bytes(arr)
        }
        fn str(&mut self) -> String {
            let n = self.i32() as usize;
            let s = String::from_utf8(self.buf[self.pos..self.pos + n].to_vec()).expect("valid utf8");
            self.pos += n;
            s
        }
    }

    fn write_sample_2d_input(w: &mut WireWriter) {
        // JsSolveInput fields alphabetically: parts, render, settings, stocks, unit
        // 4 parts from Bookshelf (11 total instances)
        let parts: &[(&str, &str, i32, i32, i32, bool)] = &[
            ("side", "Side Panel", 16000, 3000, 2, true),
            ("shelf", "Shelf", 7640, 2850, 5, true),
            ("topbot", "Top / Bottom", 7640, 3000, 2, true),
            ("plinth", "Plinth", 7640, 800, 2, false),
        ];
        w.i32(parts.len() as i32);
        for &(id, label, len, wid, qty, top_band) in parts {
            // banding: bottom, left, right, top
            w.bool(false);
            w.bool(false);
            w.bool(false);
            w.bool(top_band);
            // canRotate, grain, id, label, length, qty, width
            w.bool(false);
            w.str("length");
            w.str(id);
            w.str(label);
            w.i32(len);
            w.i32(qty);
            w.i32(wid);
        }
        // render: showBanding, showCuts, showGrain, showOffcuts, trimPrefix
        w.bool(true);
        w.bool(true);
        w.bool(true);
        w.bool(true);
        w.str("D");
        // settings: kerf, minOffcutDim, prioritizeCutSimplicity, trim, trimOffcuts
        w.i32(32);
        w.i32(1500);
        w.bool(false);
        w.i32(100);
        w.bool(false);
        // stocks: 1 sheet (Birch Plywood 2440x1220)
        w.i32(1);
        // cost, hasGrain, id, isOffcut, label, length, qty, width
        w.f64(68.0);
        w.bool(true);
        w.str("ply-18");
        w.bool(false);
        w.str("Birch Plywood 18mm");
        w.i32(24400);
        w.i32(0);
        w.i32(12200);
        // unit
        w.str("metric");
    }

    fn write_sample_1d_input(w: &mut WireWriter) {
        // JsSolve1DInput fields alphabetically: parts, settings, stocks, trimPrefix, unit
        // parts: id, label, length, qty
        w.i32(2);
        w.str("m");
        w.str("Montant");
        w.i32(11200);
        w.i32(2);
        w.str("t");
        w.str("Traverse");
        w.i32(6400);
        w.i32(2);
        // settings: kerf, minOffcutDim, trim, trimOffcuts
        w.i32(32);
        w.i32(3000);
        w.i32(100);
        w.bool(false);
        // stocks: cost, id, isOffcut, label, length, qty
        w.i32(2);
        w.f64(0.0);
        w.str("off-1d");
        w.bool(true);
        w.str("Chute 1150");
        w.i32(11500);
        w.i32(1);
        w.f64(6.0);
        w.str("bar-2400");
        w.bool(false);
        w.str("Tasseau 2400");
        w.i32(24000);
        w.i32(0);
        // trimPrefix, unit
        w.str("D");
        w.str("metric");
    }

    fn assert_valid_pdf_xref(pdf: &str) {
        assert!(pdf.is_ascii(), "PDF must be pure 7-bit ASCII");
        assert!(pdf.starts_with("%PDF-1.4\n"), "missing %PDF-1.4 header");
        assert!(pdf.contains("\n%%EOF\n"), "missing %%EOF");
        let sx_pos = pdf.find("\nstartxref\n").expect("missing startxref");
        let after = &pdf[sx_pos + 11..];
        let off_line = after.lines().next().expect("missing startxref number");
        let xref_off: usize = off_line.parse().expect("valid startxref usize");
        let at_xref = &pdf[xref_off..];
        assert!(at_xref.starts_with("xref\n"), "startxref must point at xref");
        let lines: Vec<&str> = at_xref.lines().collect();
        let total: usize = lines[1]
            .split_whitespace()
            .nth(1)
            .expect("xref count")
            .parse()
            .expect("valid count");
        assert_eq!(lines[2], "0000000000 65535 f ");
        for obj_id in 1..total {
            let row = lines[obj_id + 2];
            let obj_off: usize = row[..10].parse().expect("10-digit xref offset");
            let expected = format!("{} 0 obj\n", obj_id);
            assert!(
                pdf[obj_off..].starts_with(&expected),
                "xref obj {} offset {} points to {:?}, expected {:?}",
                obj_id,
                obj_off,
                &pdf[obj_off..std::cmp::min(pdf.len(), obj_off + 16)],
                expected
            );
        }
    }

    #[test]
    fn rejects_short_frame() {
        let err = dispatch_raw_frame(&[1, 2, 3]).unwrap_err();
        assert!(err.contains("too short"));
    }

    #[test]
    fn external_url_allowlist_blocks_arbitrary_urls() {
        assert!(is_allowed_external_url("https://ko-fi.com/frigodev"));
        assert!(is_allowed_external_url("https://github.com/frigo-dev/cutlist-releases/releases/latest"));
        assert!(!is_allowed_external_url("https://evil.example.com/"));
        assert!(!is_allowed_external_url("file:///etc/passwd"));
        assert!(!is_allowed_external_url("https://ko-fi.com/other"));
    }

    #[test]
    fn export_path_sanitizes_and_avoids_collisions() {
        let tmp = std::env::temp_dir().join("cutlist-export-path-test");
        let _ = std::fs::remove_dir_all(&tmp);
        std::fs::create_dir_all(&tmp).unwrap();

        let p1 = resolve_safe_export_path(&tmp, "../../Bibliothèque (2026)!.pdf");
        assert_eq!(p1.parent().unwrap(), tmp.as_path());
        assert!(p1.file_name().unwrap().to_str().unwrap().ends_with(".pdf"));
        assert!(!p1.to_string_lossy().contains(".."));

        // Collision-safe suffixing
        let base = resolve_safe_export_path(&tmp, "plan.pdf");
        assert_eq!(base.file_name().unwrap(), "plan.pdf");
        std::fs::write(&base, b"1").unwrap();
        let second = resolve_safe_export_path(&tmp, "plan.pdf");
        assert_eq!(second.file_name().unwrap(), "plan-2.pdf");
        std::fs::write(&second, b"2").unwrap();
        let third = resolve_safe_export_path(&tmp, "plan.pdf");
        assert_eq!(third.file_name().unwrap(), "plan-3.pdf");

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn disk_sanitize_id_accents_traversal_and_windows_reserved() {
        assert_eq!(disk_ffi::sanitize_id("Étagères Chêne & Pin"), "etageres-chene-pin");
        assert_eq!(disk_ffi::sanitize_id("Ça va à l'atelier!"), "ca-va-a-l-atelier");
        // Path traversal must never retain slashes or dots
        let trav = disk_ffi::sanitize_id("../../etc/passwd");
        assert!(!trav.contains('/'));
        assert!(!trav.contains(".."));
        assert_eq!(disk_ffi::sanitize_id("../evil"), "evil");
        assert_eq!(disk_ffi::sanitize_id(".."), "");
        assert_eq!(disk_ffi::sanitize_id("."), "");
        // Windows reserved device names must be safely prefixed
        assert_eq!(disk_ffi::sanitize_id("CON"), "item-con");
        assert_eq!(disk_ffi::sanitize_id("nul"), "item-nul");
        assert_eq!(disk_ffi::sanitize_id("COM1"), "item-com1");
        assert_eq!(disk_ffi::sanitize_id("LPT9"), "item-lpt9");
    }

    #[test]
    fn disk_crud_rename_discovery_pruning_and_atomic_overwrite() {
        let _guard = ENV_LOCK.lock().unwrap_or_else(|e| e.into_inner());
        let tmp = std::env::temp_dir().join("cutlist-disk-ffi-unit-test");
        let _ = std::fs::remove_dir_all(&tmp);
        std::env::set_var("CUTLIST_DATA_DIR", &tmp);

        // 1. Projects CRUD + rename + atomic overwrite (zero .tmp. leftovers)
        let saved = disk_ffi::saveKindImpl("projects", "", "Étagère Salon", "11 pièces", "{\"v\":1}");
        let id = saved.split('\x1f').next().unwrap().to_string();
        assert!(id.starts_with("etagere-salon-"), "unexpected id: {}", id);
        let proj_file = tmp.join("projects").join(format!("{}.cutlist.json", id));
        assert!(proj_file.exists());

        // Atomic overwrite & rename on same ID
        let renamed = disk_ffi::saveKindImpl("projects", &id, "Bibliothèque Chêne", "12 pièces", "{\"v\":2}");
        assert!(renamed.contains("Bibliothèque Chêne"));
        let loaded = disk_ffi::loadKindImpl("projects", &id);
        assert!(loaded.starts_with("1\x1f"));
        assert!(loaded.ends_with("{\"v\":2}"));
        for ent in std::fs::read_dir(tmp.join("projects")).unwrap().flatten() {
            let name = ent.file_name().to_string_lossy().to_string();
            assert!(!name.contains(".tmp."), "leftover temp file found: {}", name);
        }

        // 2. Manual external file auto-discovery
        let manual_file = tmp.join("projects").join("caisson-externe.cutlist.json");
        std::fs::write(&manual_file, "{\"manual\":true}").unwrap();
        let listed = disk_ffi::listKindImpl("projects");
        assert!(listed.contains("caisson-externe"), "manual file must be discovered");
        assert!(listed.contains(&id));

        // 3. Stale index pruning when file is manually deleted on disk
        std::fs::remove_file(&proj_file).unwrap();
        let listed_after_rm = disk_ffi::listKindImpl("projects");
        assert!(!listed_after_rm.contains(&id), "deleted file must be pruned from list");
        assert!(listed_after_rm.contains("caisson-externe"));

        // 4. Stocks CRUD (.stock.json)
        let stk_saved = disk_ffi::saveKindImpl("stocks", "", "Tasseaux 45x45", "1D · 2 lignes", "{\"mode\":\"1d\"}");
        let stk_id = stk_saved.split('\x1f').next().unwrap().to_string();
        assert!(tmp.join("stocks").join(format!("{}.stock.json", stk_id)).exists());
        assert!(disk_ffi::listKindImpl("stocks").contains(&stk_id));
        assert!(disk_ffi::loadKindImpl("stocks", &stk_id).ends_with("{\"mode\":\"1d\"}"));
        assert!(disk_ffi::deleteKindImpl("stocks", &stk_id));
        assert!(!disk_ffi::listKindImpl("stocks").contains(&stk_id));

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn dispatches_get_data_dir_and_rejects_unknown_op() {
        let _guard = ENV_LOCK.lock().unwrap_or_else(|e| e.into_inner());
        cutlist_backend::octo_init();
        assert_eq!(cutlist_backend::OCTO_DEFAULT_STACK_BYTES, 16 * 1024 * 1024);
        assert_eq!(cutlist_backend::OCTO_SCHEMA_HASH.len(), 64);
        assert_eq!(cutlist_backend::OCTO_ENDPOINTS.len(), 13);
        assert!(cutlist_backend::octo_verify_schema(cutlist_backend::OCTO_SCHEMA_HASH).is_ok());
        assert!(cutlist_backend::octo_verify_schema("stale-bundle-hash")
            .unwrap_err()
            .contains("schema hash mismatch"));

        let tmp = std::env::temp_dir().join("cutlist-tauri-unit-test");
        let _ = std::fs::remove_dir_all(&tmp);
        std::env::set_var("CUTLIST_DATA_DIR", &tmp);

        let bytes = dispatch_raw_frame(&cutlist_backend::ops::GET_DATA_DIR_ON_SERVER.to_le_bytes())
            .expect("getDataDirOnServer must succeed");
        let mut r = WireReader::new(&bytes);
        let dir_str = r.str();
        assert_eq!(dir_str, tmp.to_string_lossy());
        assert!(tmp.exists(), "CUTLIST_DATA_DIR should be created on disk");

        // Unknown op ID must return a clean Err string (no process abort)
        let err = dispatch_raw_frame(&9999i32.to_le_bytes()).unwrap_err();
        assert!(err.contains("unknown endpoint opId"));

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn dispatches_disk_crud_roundtrip_projects_and_stocks() {
        let _guard = ENV_LOCK.lock().unwrap_or_else(|e| e.into_inner());
        cutlist_backend::octo_init();
        let tmp = std::env::temp_dir().join("cutlist-wire-crud-test");
        let _ = std::fs::remove_dir_all(&tmp);
        std::env::set_var("CUTLIST_DATA_DIR", &tmp);

        // saveProjectOnServer({ id, name, payload, summary })
        let mut w_save = WireWriter::new_op(cutlist_backend::ops::SAVE_PROJECT_ON_SERVER);
        w_save.str("");
        w_save.str("Projet Atelier");
        w_save.str("{\"version\":1,\"mode\":\"2d\"}");
        w_save.str("4 pièces");
        let res_save = dispatch_raw_frame(&w_save.buf).expect("saveProjectOnServer");
        let mut r = WireReader::new(&res_save);
        let saved_id = r.str();
        let saved_name = r.str();
        let _summary = r.str();
        let _updated = r.str();
        assert_eq!(saved_name, "Projet Atelier");
        assert!(!saved_id.is_empty());

        // listProjectsOnServer()
        let res_list =
            dispatch_raw_frame(&cutlist_backend::ops::LIST_PROJECTS_ON_SERVER.to_le_bytes())
                .expect("listProjectsOnServer");
        let mut rl = WireReader::new(&res_list);
        assert_eq!(rl.i32(), 1);
        assert_eq!(rl.str(), saved_id);

        // loadProjectOnServer(id)
        let mut w_load = WireWriter::new_op(cutlist_backend::ops::LOAD_PROJECT_ON_SERVER);
        w_load.str(&saved_id);
        let res_load = dispatch_raw_frame(&w_load.buf).expect("loadProjectOnServer");
        let load_text = String::from_utf8_lossy(&res_load);
        assert!(load_text.contains("\"version\":1"));

        // deleteProjectOnServer(id)
        let mut w_del = WireWriter::new_op(cutlist_backend::ops::DELETE_PROJECT_ON_SERVER);
        w_del.str(&saved_id);
        let res_del = dispatch_raw_frame(&w_del.buf).expect("deleteProjectOnServer");
        assert_eq!(WireReader::new(&res_del).bool(), true);

        // Stock CRUD roundtrip (save -> list -> load -> delete)
        let mut w_ss = WireWriter::new_op(cutlist_backend::ops::SAVE_STOCK_ON_SERVER);
        w_ss.str("");
        w_ss.str("Stock Massif");
        w_ss.str("{\"version\":1,\"mode\":\"1d\",\"stocks\":[]}");
        w_ss.str("1D · 0 lignes");
        let res_ss = dispatch_raw_frame(&w_ss.buf).expect("saveStockOnServer");
        let stk_id = WireReader::new(&res_ss).str();

        let res_sl = dispatch_raw_frame(&cutlist_backend::ops::LIST_STOCKS_ON_SERVER.to_le_bytes())
            .expect("listStocksOnServer");
        assert_eq!(WireReader::new(&res_sl).i32(), 1);

        let mut w_sload = WireWriter::new_op(cutlist_backend::ops::LOAD_STOCK_ON_SERVER);
        w_sload.str(&stk_id);
        let res_sload = dispatch_raw_frame(&w_sload.buf).expect("loadStockOnServer");
        assert!(String::from_utf8_lossy(&res_sload).contains("\"mode\":\"1d\""));

        let mut w_sdel = WireWriter::new_op(cutlist_backend::ops::DELETE_STOCK_ON_SERVER);
        w_sdel.str(&stk_id);
        let res_sdel = dispatch_raw_frame(&w_sdel.buf).expect("deleteStockOnServer");
        assert_eq!(WireReader::new(&res_sdel).bool(), true);

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn dispatches_2d_solve_and_vector_pdf_with_xref_parity() {
        cutlist_backend::octo_init();

        // 2D Bookshelf solve (exact parity check with Web purjs)
        let mut w1 = WireWriter::new_op(cutlist_backend::ops::SOLVE_ON_SERVER);
        write_sample_2d_input(&mut w1);
        let res1 = dispatch_raw_frame(&w1.buf).expect("solveOnServer");
        let res1_text = String::from_utf8_lossy(&res1);
        assert!(res1_text.contains("<svg"), "2D Rust result must include SVG");
        assert!(res1_text.contains("SECTION") && res1_text.contains("PARTS"), "2D Rust result must include DXF");
        // Verify metrics fields (alphabetical inside JsPlanResult: metrics, sheets, strategy, unplaced)
        let mut r = WireReader::new(&res1);
        let eff_pct = r.f64();
        let _eff_txt = r.str();
        let fresh = r.i32();
        let offcuts = r.i32();
        let _reus_txt = r.str();
        let sheets_used = r.i32();
        let _cost = r.f64();
        let _cost_txt = r.str();
        let total_cuts = r.i32();
        let _cut_len_txt = r.str();
        let _band_txt = r.str();
        let placed = r.i32();
        let requested = r.i32();
        let unplaced = r.i32();
        assert_eq!(sheets_used, 1, "Bookshelf must fit on 1 sheet in Rust backend");
        assert_eq!(fresh, 1);
        assert_eq!(offcuts, 0);
        assert_eq!(requested, 11);
        assert_eq!(placed, 11);
        assert_eq!(unplaced, 0);
        assert_eq!(total_cuts, 19);
        assert!(eff_pct > 85.0 && eff_pct < 92.0);

        // 2D Vector PDF export with French WinAnsi accents
        let mut w3 = WireWriter::new_op(cutlist_backend::ops::EXPORT_PDF_2D_ON_SERVER);
        write_sample_2d_input(&mut w3);
        w3.str("fr");
        w3.str("Bibliothèque chêne (18mm) à 25€");
        let res3 = dispatch_raw_frame(&w3.buf).expect("exportPdf2DOnServer");
        let pdf = WireReader::new(&res3).str();
        assert_valid_pdf_xref(&pdf);
        assert!(pdf.len() < 40_000, "2D PDF should stay lightweight, got {} bytes", pdf.len());
        assert!(pdf.contains("\\350") && pdf.contains("\\352") && pdf.contains("\\340") && pdf.contains("\\200"));
        assert!(pdf.contains("\\(18mm\\)"));
    }

    #[test]
    fn dispatches_1d_solve_and_vector_pdf_with_xref_parity() {
        cutlist_backend::octo_init();

        // 1D Linear solve (uses offcut first + 1 fresh bar)
        let mut w2 = WireWriter::new_op(cutlist_backend::ops::SOLVE_1D_ON_SERVER);
        write_sample_1d_input(&mut w2);
        let res2 = dispatch_raw_frame(&w2.buf).expect("solve1DOnServer");
        let res2_text = String::from_utf8_lossy(&res2);
        assert!(res2_text.contains("<svg"), "1D Rust result must include bar SVG");
        assert!(res2_text.contains("Chute 1150"), "1D Rust solver must prioritize shop offcut");

        // 1D Vector PDF export
        let mut w4 = WireWriter::new_op(cutlist_backend::ops::EXPORT_PDF_1D_ON_SERVER);
        write_sample_1d_input(&mut w4);
        w4.str("fr");
        w4.str("Ossature tasseaux 45×45");
        let res4 = dispatch_raw_frame(&w4.buf).expect("exportPdf1DOnServer");
        let pdf = WireReader::new(&res4).str();
        assert_valid_pdf_xref(&pdf);
        assert!(pdf.len() < 30_000, "1D PDF should stay lightweight, got {} bytes", pdf.len());
    }
}
