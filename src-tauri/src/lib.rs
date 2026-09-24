use std::sync::Mutex;

use crate::advisories::{Advisory, update_advisories, get_advisories};

// =================================

mod advisories;

// =================================

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

struct AppState {
    advisories: Mutex<Vec<Advisory>>,
}
impl AppState {
    fn new() -> Self {
        Self {
            advisories: Mutex::new(Vec::new()),
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage( AppState::new() )
        .invoke_handler( tauri::generate_handler![
            greet,
            update_advisories,
            get_advisories,
            ] )
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
