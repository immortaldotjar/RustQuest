//! Compiles and runs a learner's Rust program with the Rust toolchain installed on their computer,
//! so code tasks work with no internet. Uses only the standard library. Desktop only: phones
//! cannot ship a compiler, so there it reports `NoCompiler` and the site falls back to the Playground.

use std::io::Read;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::atomic::{AtomicU64, Ordering};
use std::thread;
use std::time::{Duration, Instant};

const MAX_OUTPUT: usize = 64 * 1024;

pub struct Output {
    pub success: bool,
    pub stdout: String,
    pub stderr: String,
}

#[derive(Debug)]
pub enum RunError {
    /// No `rustc` was found on this device.
    NoCompiler,
    Io(String),
}

fn home() -> Option<PathBuf> {
    std::env::var_os("HOME").or_else(|| std::env::var_os("USERPROFILE")).map(PathBuf::from)
}

/// Finds `rustc`: on PATH, in the rustup folder (apps started from a menu often lack the shell PATH), or in common install folders.
pub fn find_rustc() -> Option<PathBuf> {
    if cfg!(any(target_os = "android", target_os = "ios")) {
        return None;
    }
    let exe = if cfg!(windows) { "rustc.exe" } else { "rustc" };
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Some(path) = std::env::var_os("PATH") {
        candidates.extend(std::env::split_paths(&path).map(|d| d.join(exe)));
    }
    let cargo_home = std::env::var_os("CARGO_HOME").map(PathBuf::from).or_else(|| home().map(|h| h.join(".cargo")));
    if let Some(c) = cargo_home {
        candidates.push(c.join("bin").join(exe));
    }
    for dir in ["/usr/local/bin", "/opt/homebrew/bin", "/usr/bin"] {
        candidates.push(Path::new(dir).join(exe));
    }
    candidates.into_iter().find(|p| p.is_file())
}

fn truncate(mut bytes: Vec<u8>) -> String {
    let cut = bytes.len() > MAX_OUTPUT;
    bytes.truncate(MAX_OUTPUT);
    let mut text = String::from_utf8_lossy(&bytes).into_owned();
    if cut {
        text.push_str("\n… output cut off …");
    }
    text
}

/// Runs a command, collects its output and stops it if it takes too long.
fn run_with_timeout(mut cmd: Command, limit: Duration) -> Result<(bool, String, String, bool), String> {
    let mut child = cmd
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| e.to_string())?;
    let mut out = child.stdout.take().unwrap();
    let mut err = child.stderr.take().unwrap();
    // read both pipes on their own threads so a chatty program cannot fill a pipe and hang
    let out_thread = thread::spawn(move || {
        let mut buf = Vec::new();
        let _ = out.by_ref().take(MAX_OUTPUT as u64 + 1).read_to_end(&mut buf);
        let _ = std::io::copy(&mut out, &mut std::io::sink());
        buf
    });
    let err_thread = thread::spawn(move || {
        let mut buf = Vec::new();
        let _ = err.by_ref().take(MAX_OUTPUT as u64 + 1).read_to_end(&mut buf);
        let _ = std::io::copy(&mut err, &mut std::io::sink());
        buf
    });
    let start = Instant::now();
    let mut timed_out = false;
    let status = loop {
        match child.try_wait().map_err(|e| e.to_string())? {
            Some(status) => break status,
            None if start.elapsed() >= limit => {
                timed_out = true;
                let _ = child.kill();
                break child.wait().map_err(|e| e.to_string())?;
            }
            None => thread::sleep(Duration::from_millis(15)),
        }
    };
    let stdout = truncate(out_thread.join().unwrap_or_default());
    let stderr = truncate(err_thread.join().unwrap_or_default());
    Ok((status.success(), stdout, stderr, timed_out))
}

static COUNTER: AtomicU64 = AtomicU64::new(0);

/// Compile `code` as a program and run it. Output matches what the Rust Playground returns:
/// on a compile error `success` is false and `stderr` holds the compiler message.
pub fn run_rust(code: &str, compile_limit: Duration, run_limit: Duration) -> Result<Output, RunError> {
    let rustc = find_rustc().ok_or(RunError::NoCompiler)?;
    let dir = std::env::temp_dir().join(format!("rust-quest-{}-{}", std::process::id(), COUNTER.fetch_add(1, Ordering::Relaxed)));
    std::fs::create_dir_all(&dir).map_err(|e| RunError::Io(e.to_string()))?;
    let result = (|| {
        let source = dir.join("main.rs");
        let binary = dir.join(if cfg!(windows) { "main.exe" } else { "main" });
        std::fs::write(&source, code).map_err(|e| RunError::Io(e.to_string()))?;

        let mut compile = Command::new(&rustc);
        compile.args(["--edition", "2024", "--crate-name", "main", "-C", "debuginfo=0", "-o"]).arg(&binary).arg(&source);
        let (ok, _, stderr, timed_out) = run_with_timeout(compile, compile_limit).map_err(RunError::Io)?;
        if timed_out {
            return Ok(Output { success: false, stdout: String::new(), stderr: "Compiling took too long and was stopped.".into() });
        }
        if !ok {
            return Ok(Output { success: false, stdout: String::new(), stderr });
        }
        let (ok, stdout, mut stderr, timed_out) = run_with_timeout(Command::new(&binary), run_limit).map_err(RunError::Io)?;
        if timed_out {
            stderr.push_str(&format!("\nYour program ran for more than {} seconds and was stopped.", run_limit.as_secs()));
        }
        Ok(Output { success: ok && !timed_out, stdout, stderr })
    })();
    let _ = std::fs::remove_dir_all(&dir); // always tidy up the temporary folder
    result
}
