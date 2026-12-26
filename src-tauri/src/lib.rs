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
    cutlist_backend::octo_dispatch_with_stack(16 * 1024 * 1024, op_id, payload)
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

    let raw_name = std::path::Path::new(&filename)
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

    std::fs::write(&target, content.as_bytes())
        .map_err(|e| format!("Failed to write {}: {}", target.display(), e))?;
    Ok(target.to_string_lossy().into_owned())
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
            app_version,
            save_export_file,
            check_update,
            install_update
        ])
        .run(tauri::generate_context!())
        .expect("error while running CutList desktop application");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_short_frame() {
        let err = dispatch_raw_frame(&[1, 2, 3]).unwrap_err();
        assert!(err.contains("too short"));
    }

    #[test]
    fn dispatches_get_data_dir_and_rejects_unknown_op() {
        cutlist_backend::octo_init();
        assert_eq!(cutlist_backend::OCTO_SCHEMA_HASH.len(), 64);

        let tmp = std::env::temp_dir().join("cutlist-tauri-unit-test");
        let _ = std::fs::remove_dir_all(&tmp);
        std::env::set_var("CUTLIST_DATA_DIR", &tmp);

        // Op #13 is getDataDirOnServer (0-arg endpoint, returns Octo.Wire UTF-8 string)
        let op13 = 13i32.to_le_bytes();
        let bytes = dispatch_raw_frame(&op13).expect("op #13 getDataDir must succeed");
        let expected = tmp.to_string_lossy();
        let text = String::from_utf8_lossy(&bytes);
        assert!(
            text.contains(expected.as_ref()),
            "expected encoded response to contain {}, got {:?}",
            expected,
            text
        );
        assert!(tmp.exists(), "CUTLIST_DATA_DIR should be created on disk");

        // Unknown op ID must return a clean Err string (no process abort)
        let bad_op = 9999i32.to_le_bytes();
        let err = dispatch_raw_frame(&bad_op).unwrap_err();
        assert!(err.contains("unknown endpoint opId"));

        let _ = std::fs::remove_dir_all(&tmp);
    }
}
