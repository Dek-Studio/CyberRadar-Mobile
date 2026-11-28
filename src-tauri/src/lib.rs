use std::sync::Mutex;

use crate::{
    advisories::{Advisory, get_advisories, update_advisories},
    tutorials::{Tutorial, update_tutorials, get_tutorials},
    verifier::{check_msg,  check_url},
};

// =================================

mod advisories;
mod tutorials;
mod verifier;

// =================================

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

struct AppState {
    advisories: Mutex<Vec<Advisory>>,
    tutorials: Mutex<Vec<Tutorial>>,
}
impl AppState {
    fn new() -> Self {
        Self {
            advisories: Mutex::new(Vec::new()),
            tutorials: Mutex::new(Vec::new()),
        }
    }
}

fn make_client() -> Result<reqwest::Client, reqwest::Error> {
    let certs: Vec<reqwest::Certificate> = webpki_root_certs::TLS_SERVER_ROOT_CERTS
        .iter()
        .filter_map(|c| reqwest::Certificate::from_der(c.as_ref()).ok())
        .collect();

    reqwest::Client::builder().tls_certs_only(certs).build()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let client = make_client().expect("Failed to create reqwest HTTP client");

    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_opener::init())
        .manage(AppState::new())
        .manage(client)
        .invoke_handler(tauri::generate_handler![
            greet,
            update_advisories,
            get_advisories,
            update_tutorials,
            get_tutorials,
            check_url,
            check_msg,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
