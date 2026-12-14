mod runner;

use serde::Serialize;
use std::time::Duration;

#[derive(Serialize)]
struct RunOutput {
    success: bool,
    stdout: String,
    stderr: String,
}

/// Compile and run the learner's code with the Rust installed on this computer.
/// The website calls this instead of the online Rust Playground when it runs inside the app.
/// An error of "no_compiler" means no Rust is installed (or this is a phone); the site then falls back to the Playground.
#[tauri::command]
async fn run_rust(code: String) -> Result<RunOutput, String> {
    tauri::async_runtime::spawn_blocking(move || runner::run_rust(&code, Duration::from_secs(60), Duration::from_secs(10)))
        .await
        .map_err(|e| e.to_string())?
        .map(|o| RunOutput { success: o.success, stdout: o.stdout, stderr: o.stderr })
        .map_err(|e| match e {
            runner::RunError::NoCompiler => "no_compiler".to_string(),
            runner::RunError::Io(message) => message,
        })
}

/// Is a Rust compiler available on this device?
#[tauri::command]
fn toolchain_status() -> bool {
    runner::find_rustc().is_some()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![run_rust, toolchain_status])
        .run(tauri::generate_context!())
        .expect("error while running Rust Quest");
}
