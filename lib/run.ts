// Code is compiled and run by the official Rust Playground (needs internet).
export type RunResult = { ok: boolean; output: string };

export async function runRust(code: string): Promise<RunResult> {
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
    return { ok: false, output: "Could not reach the Rust Playground. Check your internet connection and try again." };
  }
}

/** Run the learner's code against the chapter's hidden tests. */
export async function checkTask(code: string, tests: string) {
  const token = `RQ_PASS_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  const res = await runRust(`#![allow(unused)] ${code}\n\nfn main() {\n${tests}\nprintln!("${token}");\n}\n`);
  const passed = res.ok && res.output.includes(token);
  return { passed, output: res.output.replace(token, "").trim() };
}
