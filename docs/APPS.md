# Desktop and Android apps

Rust Quest also ships as a downloadable app built with [Tauri 2](https://tauri.app) (a Rust app that wraps the same website).

| | Desktop (Windows, macOS, Linux) | Android |
|---|---|---|
| Lessons, quizzes, roadmap, progress | Offline | Offline |
| Running code tasks | **Offline**, using the Rust installed on the computer | Needs internet (Rust Playground) |
| Offline code tasks | Checked on the spot | "Save and check later", verified when online |

A phone cannot hold a Rust compiler, so Android uses the same save-and-check-later flow as the website.

## How code runs in the app
`src-tauri/src/runner.rs` writes the learner's code to a temporary folder, compiles it with `rustc --edition 2024`
(timeout 60 s), runs it (timeout 10 s, output capped at 64 KB) and deletes the folder.
`lib/run.ts` calls it through the `run_rust` command when it runs inside the app, and falls back to the Playground
when no `rustc` is found. The learner needs Rust 1.85 or newer: <https://rustup.rs>.

## Build it yourself
Install the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your system, then:

    npm install
    npx tauri icon public/logo.png     # makes all icon sizes from the logo (run once)
    npm run tauri dev                  # opens the desktop app with hot reload
    npm run tauri build                # installer for your own system

Android (needs Android Studio, the SDK/NDK and `JAVA_HOME`):

    npx tauri android init
    npm run tauri android dev
    npm run tauri android build -- --apk

## Release for everyone
Push a tag such as `v1.0.0`. `.github/workflows/release.yml` builds Windows, macOS and Linux installers and an
Android APK and attaches them to a draft GitHub release. The APK is unsigned; Google Play and a normal install need
you to [sign it](https://tauri.app/distribute/sign/android/). macOS builds are unsigned unless you add Apple certificates.
