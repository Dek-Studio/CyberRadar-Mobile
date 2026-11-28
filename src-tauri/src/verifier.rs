use serde_json::Value;

#[tauri::command]
pub async fn check_url(client: tauri::State<'_, reqwest::Client>, payload: String) -> Result<String, String> {
    let response = client
        .post("https://api.cyberradar.fyi/check_url")
        .header("Content-Type", "text/plain")
        .body(payload)
        .send()
        .await
        .map_err(|e| e.to_string())?;
    
    let response_string = response
        .text()
        .await
        .map_err(|e| e.to_string())?;
    
    let v: Value = serde_json::from_str(&response_string)
        .map_err(|e| e.to_string())?;
    
    let status: String = v["status"]
        .as_str()
        .ok_or("missing or non-string 'status' field")?
        .to_string();
    
    Ok(status)
}

#[tauri::command]
pub async fn check_msg(client: tauri::State<'_, reqwest::Client>, payload: String) -> Result<(Vec<String>, i64), String> {
    let response = client
        .post("https://api.cyberradar.fyi/check_msg")
        .header("Content-Type", "text/plain")
        .body(payload)
        .send()
        .await
        .map_err(|e| e.to_string())?;
    
    let response_string = response
        .text()
        .await
        .map_err(|e| e.to_string())?;
    
    let v: Value = serde_json::from_str(&response_string)
        .map_err(|e| e.to_string())?;

    dbg!(&v);

    let categories: Vec<String> = match &v["categories"] {
        serde_json::Value::Array(arr) => arr
            .iter()
            .filter_map(|item| item.as_str().map(str::to_string))
            .collect(),
        serde_json::Value::String(s) => s
            .split(',')
            .map(str::trim)
            .filter(|item| !item.is_empty())
            .map(str::to_string)
            .collect(),
        _ => return Err("missing or invalid 'categories' field".into()),

    };
    let score: i64 = v["score"]
        .as_i64()
        .ok_or("missing or non-integer 'score' field")?;

    Ok((categories, score))
}