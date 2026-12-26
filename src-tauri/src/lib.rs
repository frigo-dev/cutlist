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

        // Op #10 is getDataDirOnServer (0-arg endpoint, returns Octo.Wire UTF-8 string)
        let op10 = 10i32.to_le_bytes();
        let bytes = dispatch_raw_frame(&op10).expect("op #10 getDataDir must succeed");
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
