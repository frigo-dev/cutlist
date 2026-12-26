#![allow(non_snake_case)]

use std::collections::HashMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use std::time::{SystemTime, UNIX_EPOCH};

const FIELD_SEP: char = '\x1f';
const RECORD_SEP: char = '\x1e';

static DISK_LOCK: Mutex<()> = Mutex::new(());
static ID_SEQ: AtomicU64 = AtomicU64::new(1);

#[derive(Clone)]
struct MetaRow {
    id: String,
    name: String,
    updated_at: String,
    summary: String,
}

fn resolve_data_dir() -> PathBuf {
    if let Ok(explicit) = std::env::var("CUTLIST_DATA_DIR") {
        let trimmed = explicit.trim();
        if !trimmed.is_empty() {
            return PathBuf::from(trimmed);
        }
    }
    #[cfg(target_os = "windows")]
    {
        if let Ok(appdata) = std::env::var("APPDATA") {
            let trimmed = appdata.trim();
            if !trimmed.is_empty() {
                return PathBuf::from(trimmed).join("CutList");
            }
        }
    }
    #[cfg(target_os = "macos")]
    {
        if let Ok(home) = std::env::var("HOME") {
            let trimmed = home.trim();
            if !trimmed.is_empty() {
                return PathBuf::from(trimmed)
                    .join("Library")
                    .join("Application Support")
                    .join("dev.frigo.cutlist");
            }
        }
    }
    if let Ok(xdg) = std::env::var("XDG_DATA_HOME") {
        let trimmed = xdg.trim();
        if !trimmed.is_empty() {
            return PathBuf::from(trimmed).join("cutlist");
        }
    }
    if let Ok(home) = std::env::var("HOME") {
        let trimmed = home.trim();
        if !trimmed.is_empty() {
            return PathBuf::from(trimmed)
                .join(".local")
                .join("share")
                .join("cutlist");
        }
    }
    std::env::temp_dir().join("cutlist-data")
}

fn kind_ext(kind: &str) -> &'static str {
    if kind == "stocks" {
        ".stock.json"
    } else {
        ".cutlist.json"
    }
}

fn kind_dir(kind: &str) -> PathBuf {
    let sub = if kind == "stocks" { "stocks" } else { "projects" };
    resolve_data_dir().join(sub)
}

fn is_windows_reserved(stem: &str) -> bool {
    let upper = stem.to_ascii_uppercase();
    matches!(
        upper.as_str(),
        "CON"
            | "PRN"
            | "AUX"
            | "NUL"
            | "COM1"
            | "COM2"
            | "COM3"
            | "COM4"
            | "COM5"
            | "COM6"
            | "COM7"
            | "COM8"
            | "COM9"
            | "LPT1"
            | "LPT2"
            | "LPT3"
            | "LPT4"
            | "LPT5"
            | "LPT6"
            | "LPT7"
            | "LPT8"
            | "LPT9"
    )
}

pub fn sanitize_id(raw: &str) -> String {
    let mut out = String::new();
    let mut prev_dash = false;
    for ch in raw.chars() {
        let mapped = match ch {
            'a'..='z' | '0'..='9' | '_' => Some(ch),
            'A'..='Z' => Some(ch.to_ascii_lowercase()),
            'à' | 'á' | 'â' | 'ä' | 'ã' | 'å' | 'À' | 'Á' | 'Â' | 'Ä' => Some('a'),
            'ç' | 'Ç' => Some('c'),
            'è' | 'é' | 'ê' | 'ë' | 'È' | 'É' | 'Ê' | 'Ë' => Some('e'),
            'ì' | 'í' | 'î' | 'ï' | 'Ì' | 'Í' | 'Î' | 'Ï' => Some('i'),
            'ñ' | 'Ñ' => Some('n'),
            'ò' | 'ó' | 'ô' | 'ö' | 'õ' | 'Ò' | 'Ó' | 'Ô' | 'Ö' => Some('o'),
            'ù' | 'ú' | 'û' | 'ü' | 'Ù' | 'Ú' | 'Û' | 'Ü' => Some('u'),
            'ý' | 'ÿ' | 'Ý' => Some('y'),
            _ => None,
        };
        if let Some(c) = mapped {
            out.push(c);
            prev_dash = false;
        } else if !prev_dash && !out.is_empty() {
            out.push('-');
            prev_dash = true;
        }
        if out.len() >= 48 {
            break;
        }
    }
    let trimmed = out.trim_matches('-').to_string();
    if trimmed.is_empty() || trimmed == "." || trimmed == ".." {
        String::new()
    } else if is_windows_reserved(&trimmed) {
        format!("item-{}", trimmed)
    } else {
        trimmed
    }
}

fn generate_id(kind: &str, name: &str) -> String {
    let base = sanitize_id(name);
    let prefix = if base.is_empty() {
        if kind == "stocks" { "stock" } else { "projet" }.to_string()
    } else {
        base
    };
    let ms = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0);
    let seq = ID_SEQ.fetch_add(1, Ordering::Relaxed);
    format!("{}-{:x}{:x}", prefix, ms & 0xffff_ffff, seq & 0xffff)
}

fn clean_field(s: &str) -> String {
    s.chars()
        .filter(|&c| c != FIELD_SEP && c != RECORD_SEP && c != '\n' && c != '\r')
        .collect()
}

/// Pure portable UTC ISO-8601 timestamp (`YYYY-MM-DDTHH:MM:SSZ`) using Howard Hinnant's civil-from-days formula.
fn now_iso_utc() -> String {
    let secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0);
    let days = secs.div_euclid(86_400);
    let rem = secs.rem_euclid(86_400);
    let hour = rem / 3600;
    let minute = (rem % 3600) / 60;
    let second = rem % 60;

    let z = days + 719_468;
    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
    let doe = (z - era * 146_097) as u64;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146_096) / 365;
    let y = (yoe as i64) + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let year = if m <= 2 { y + 1 } else { y };

    format!(
        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}Z",
        year, m, d, hour, minute, second
    )
}

fn write_atomic(path: &Path, bytes: &[u8]) -> std::io::Result<()> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }
    let seq = ID_SEQ.fetch_add(1, Ordering::Relaxed);
    let pid = std::process::id();
    let tmp_name = format!(
        ".{}.tmp.{}.{}",
        path.file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("cutlist"),
        pid,
        seq
    );
    let tmp_path = path.with_file_name(tmp_name);
    fs::write(&tmp_path, bytes)?;
    match fs::rename(&tmp_path, path) {
        Ok(()) => Ok(()),
        Err(_) => {
            // Windows does not always allow rename() over an existing destination file.
            let _ = fs::remove_file(path);
            match fs::rename(&tmp_path, path) {
                Ok(()) => Ok(()),
                Err(_) => {
                    let res = fs::write(path, bytes);
                    let _ = fs::remove_file(&tmp_path);
                    res
                }
            }
        }
    }
}

fn index_path(dir: &Path) -> PathBuf {
    dir.join(".index.txt")
}

fn entry_file_path(dir: &Path, kind: &str, safe_id: &str) -> PathBuf {
    dir.join(format!("{}{}", safe_id, kind_ext(kind)))
}

fn read_index(dir: &Path) -> HashMap<String, MetaRow> {
    let mut map = HashMap::new();
    let Ok(raw) = fs::read_to_string(index_path(dir)) else {
        return map;
    };
    for line in raw.lines() {
        let mut parts = line.split(FIELD_SEP);
        let Some(id) = parts.next() else { continue };
        let Some(name) = parts.next() else { continue };
        let Some(updated_at) = parts.next() else { continue };
        let summary = parts.next().unwrap_or("");
        if !id.is_empty() {
            map.insert(
                id.to_string(),
                MetaRow {
                    id: id.to_string(),
                    name: name.to_string(),
                    updated_at: updated_at.to_string(),
                    summary: summary.to_string(),
                },
            );
        }
    }
    map
}

fn write_index(dir: &Path, map: &HashMap<String, MetaRow>) {
    let mut rows: Vec<&MetaRow> = map.values().collect();
    rows.sort_by(|a, b| b.updated_at.cmp(&a.updated_at).then_with(|| a.id.cmp(&b.id)));
    let mut buf = String::new();
    for r in rows {
        buf.push_str(&clean_field(&r.id));
        buf.push(FIELD_SEP);
        buf.push_str(&clean_field(&r.name));
        buf.push(FIELD_SEP);
        buf.push_str(&clean_field(&r.updated_at));
        buf.push(FIELD_SEP);
        buf.push_str(&clean_field(&r.summary));
        buf.push('\n');
    }
    let _ = write_atomic(&index_path(dir), buf.as_bytes());
}

fn encode_meta_row(r: &MetaRow) -> String {
    format!(
        "{}{}{}{}{}{}{}",
        clean_field(&r.id),
        FIELD_SEP,
        clean_field(&r.name),
        FIELD_SEP,
        clean_field(&r.updated_at),
        FIELD_SEP,
        clean_field(&r.summary)
    )
}

pub fn getDataDirImpl() -> String {
    let dir = resolve_data_dir();
    let _ = fs::create_dir_all(&dir);
    dir.to_string_lossy().into_owned()
}

pub fn listKindImpl(kind: &str) -> String {
    let _guard = DISK_LOCK.lock().unwrap_or_else(|e| e.into_inner());
    let dir = kind_dir(kind);
    let _ = fs::create_dir_all(&dir);
    let ext = kind_ext(kind);
    let mut index = read_index(&dir);
    let mut discovered_ids: Vec<String> = Vec::new();

    if let Ok(entries) = fs::read_dir(&dir) {
        for ent in entries.flatten() {
            let path = ent.path();
            if !path.is_file() {
                continue;
            }
            let Some(fname) = path.file_name().and_then(|s| s.to_str()) else {
                continue;
            };
            if fname.starts_with('.') {
                continue;
            }
            if let Some(stem) = fname.strip_suffix(ext) {
                if !stem.is_empty() {
                    discovered_ids.push(stem.to_string());
                    index.entry(stem.to_string()).or_insert_with(|| MetaRow {
                        id: stem.to_string(),
                        name: stem.replace('-', " "),
                        updated_at: String::new(),
                        summary: String::new(),
                    });
                }
            }
        }
    }

    // Prune stale index entries whose file was manually deleted on disk
    let before_len = index.len();
    index.retain(|id, _| discovered_ids.iter().any(|d| d == id));
    if index.len() != before_len {
        write_index(&dir, &index);
    }

    let mut rows: Vec<MetaRow> = index.into_values().collect();
    rows.sort_by(|a, b| b.updated_at.cmp(&a.updated_at).then_with(|| a.name.cmp(&b.name)));

    let encoded: Vec<String> = rows.iter().map(encode_meta_row).collect();
    encoded.join(&RECORD_SEP.to_string())
}

pub fn loadKindImpl(kind: &str, id: &str) -> String {
    let _guard = DISK_LOCK.lock().unwrap_or_else(|e| e.into_inner());
    let safe_id = sanitize_id(id);
    if safe_id.is_empty() {
        return String::new();
    }
    let dir = kind_dir(kind);
    let path = entry_file_path(&dir, kind, &safe_id);
    let Ok(payload) = fs::read_to_string(&path) else {
        return String::new();
    };
    let index = read_index(&dir);
    let meta = index.get(&safe_id).cloned().unwrap_or_else(|| MetaRow {
        id: safe_id.clone(),
        name: safe_id.replace('-', " "),
        updated_at: String::new(),
        summary: String::new(),
    });
    format!(
        "1{}{}{}{}",
        FIELD_SEP,
        encode_meta_row(&meta),
        FIELD_SEP,
        payload
    )
}

pub fn saveKindImpl(kind: &str, id: &str, name: &str, summary: &str, payload: &str) -> String {
    let _guard = DISK_LOCK.lock().unwrap_or_else(|e| e.into_inner());
    let dir = kind_dir(kind);
    let _ = fs::create_dir_all(&dir);
    let safe_id = {
        let cleaned = sanitize_id(id);
        if cleaned.is_empty() {
            generate_id(kind, name)
        } else {
            cleaned
        }
    };
    let path = entry_file_path(&dir, kind, &safe_id);
    if let Err(err) = write_atomic(&path, payload.as_bytes()) {
        panic!("CutList disk write failed ({}): {}", path.display(), err);
    }
    let row = MetaRow {
        id: safe_id.clone(),
        name: {
            let trimmed = name.trim();
            if trimmed.is_empty() {
                safe_id.clone()
            } else {
                trimmed.to_string()
            }
        },
        updated_at: now_iso_utc(),
        summary: summary.to_string(),
    };
    let mut index = read_index(&dir);
    index.insert(safe_id, row.clone());
    write_index(&dir, &index);
    encode_meta_row(&row)
}

pub fn deleteKindImpl(kind: &str, id: &str) -> bool {
    let _guard = DISK_LOCK.lock().unwrap_or_else(|e| e.into_inner());
    let safe_id = sanitize_id(id);
    if safe_id.is_empty() {
        return false;
    }
    let dir = kind_dir(kind);
    let path = entry_file_path(&dir, kind, &safe_id);
    let removed_file = fs::remove_file(&path).is_ok();
    let mut index = read_index(&dir);
    let removed_idx = index.remove(&safe_id).is_some();
    if removed_idx {
        write_index(&dir, &index);
    }
    removed_file || removed_idx
}
