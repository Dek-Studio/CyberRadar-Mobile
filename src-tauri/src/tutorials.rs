use std::error::Error;

use serde::{Deserialize, Serialize};

use crate::AppState;

// ===============================

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct Tutorial {
    pub title: String,
    pub slug: String,
    pub description: String,
    pub difficulty: i32,
    pub content: String,
}
#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct TutorialData {
    pub title: String,
    pub slug: String,
    pub description: String,
    pub difficulty: i32,
}

#[tauri::command]
pub async fn update_tutorials( app_state: tauri::State<'_, AppState>, client: tauri::State<'_, reqwest::Client> ) -> Result<(), String> {
    let tutorials = fetch_tutorials(&client).await?;
    println!("{tutorials:#?}");
    match app_state.tutorials.lock() {
        Ok(mut guard) => {
            *guard = tutorials;
            Ok(())
        },
        Err(e) => {
            Err( format!("Failed to acquire write lock on tutorials with error: {e}") )
        },
    }
}

pub async fn fetch_tutorials(client: &reqwest::Client) -> Result<Vec<Tutorial>, String> {
    let root_url = "https://raw.githubusercontent.com/Dek-Studio/CyberRadar-Tutorials/master";
    let index_url = format!("{root_url}/index.json");
    let mut tutorials: Vec<Tutorial> = Vec::new();

    let index: Vec<String> = get_tutorials_index(&index_url, client).await.map_err(|e| format!("Couldn't fetch index of tutorials with error: {e}"))?;
    
    for slug in index {
        tutorials.push(
            {
                let tutorial_dir_url = format!("{root_url}/{slug}");
                let content = get_tutorial_content(&tutorial_dir_url, client).await.map_err(|e| format!("Couldn't fetch tutorial content {slug} with error: {e}"))?;
                let data = get_tutorial_data(&tutorial_dir_url, client).await.map_err(|e| format!("Couldnt't fetch tutorial data {slug} with error: {e}"))?;
                Tutorial {
                    title: data.title,
                    slug:data.slug,
                    description: data.description,
                    difficulty: data.difficulty,
                    content: content,
                }
            }
        );
    }

    Ok( tutorials )
}

async fn get_tutorials_index(index_url: &str, client: &reqwest::Client) -> Result<Vec<String>, Box<dyn Error>> {
    let response = client.get(index_url).send().await?;
    let response_string = response.text().await?;
    Ok( serde_json::from_str(&response_string)? )
}
async fn get_tutorial_content(dir_url: &str, client: &reqwest::Client) -> Result<String, Box<dyn Error>> {
    let response = client.get( format!("{dir_url}/content.md") ).send().await?;
    Ok( response.text().await? )
}
async fn get_tutorial_data(dir_url: &str , client: &reqwest::Client) -> Result<TutorialData, Box<dyn Error>> {
    let response = client.get( format!("{dir_url}/data.json") ).send().await?;
    let response_string = response.text().await?;
    Ok( serde_json::from_str(&response_string)? )
}

#[tauri::command]
pub async fn get_tutorials(app_state: tauri::State<'_, AppState>,) -> Result<Vec<Tutorial>, String> {
    match app_state.tutorials.lock() {
        Ok(guard) => {
            let tutorials = guard.clone();
            Ok(tutorials)
        }
        Err(e) => Err(format!(
            "Failed to acquire read lock on advisories with error: {e}"
        )),
    }
}
