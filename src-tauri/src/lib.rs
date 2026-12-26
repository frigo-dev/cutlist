use tauri::Manager;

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

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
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
        .invoke_handler(tauri::generate_handler![octo_dispatch])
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
