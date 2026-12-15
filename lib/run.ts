// Code is compiled and run in one of two places:
//  1. the desktop app (Tauri) compiles it with the Rust installed on the learner's computer, no internet needed;
//  2. otherwise (website, Android app, or no Rust installed) it runs on the official Rust Playground.
import { useEffect, useState } from "react";

export type RunResult = { ok: boolean; output: string; offline?: boolean };

type Invoke = (cmd: string, args?: Record<string, unknown>) => Promise<unknown>;

/** Tauri's bridge to the app's Rust code. Only exists inside the downloaded app. */
function tauriInvoke(): Invoke | null {
  if (typeof window === "undefined") return null;
  const internals = (window as unknown as { __TAURI_INTERNALS__?: { invoke?: Invoke } }).__TAURI_INTERNALS__;
  return typeof internals?.invoke === "function" ? internals.invoke : null;
}

/** True when the app can compile Rust on this device (desktop app with Rust installed). */
export async function hasLocalCompiler(): Promise<boolean> {
  const invoke = tauriInvoke();
  if (!invoke) return false;
  try {
    return (await invoke("toolchain_status")) === true;
  } catch {
    return false;
  }
}

export function useLocalCompiler() {
  const [yes, setYes] = useState(false);
  useEffect(() => { hasLocalCompiler().then(setYes); }, []);
  return yes;
}

async function runLocal(code: string): Promise<RunResult | null> {
  const invoke = tauriInvoke();
  if (!invoke) return null;
  try {
    const r = (await invoke("run_rust", { code })) as { success: boolean; stdout: string; stderr: string };
    let output = [r.stderr, r.stdout].filter(Boolean).join("\n");
    if (!r.success && /edition.*2024|unknown edition|2024.*(unstable|not supported)/i.test(output)) {
      output += "\n\nYour Rust is too old for these lessons. Update it with: rustup update";
    }
    return { ok: r.success, output };
  } catch (e) {
    if (String(e) === "no_compiler") return null; // no Rust installed here: use the Playground instead
    return { ok: false, output: `Could not run your code on this computer: ${String(e)}` };
  }
}

export async function runRust(code: string): Promise<RunResult> {
  const local = await runLocal(code);
  if (local) return local;
  try {
    const res = await fetch("https://play.rust-lang.org/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: "stable", mode: "debug", edition: "2024", crateType: "bin", tests: false, backtrace: false, code }),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return { ok: false, output: `The Rust Playground returned an error (${res.status}). Try again in a moment.` };
    const r = (await res.json()) as { success: boolean; stdout: string; stderr: string };
    return { ok: r.success, output: [r.stderr, r.stdout].filter(Boolean).join("\n") };
  } catch {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      return { ok: false, offline: true, output: "You are offline. Running Rust code needs the internet (it runs on the official Rust Playground). Save your code to be checked later, or run it when you are back online. Lessons, quizzes and the roadmap keep working offline." };
    }
    return { ok: false, offline: true, output: "Could not reach the Rust Playground. Check your internet connection and try again, or save your code to be checked later." };
  }
}

/** Run the learner's code against the chapter's hidden tests. */
export async function checkTask(code: string, tests: string) {
  const token = `RQ_PASS_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  const res = await runRust(`#![allow(unused)] ${code}\n\nfn main() {\n${tests}\nprintln!("${token}");\n}\n`);
  const passed = res.ok && res.output.includes(token);
  return { passed, offline: Boolean(res.offline), output: res.output.replace(token, "").trim() };
}
