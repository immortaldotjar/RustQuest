"use client";
import { useState } from "react";
import Editor from "@/components/Editor";
import Icon from "@/components/Icon";
import { runRust } from "@/lib/run";

const start = `fn main() {
    let words = ["rust"; 3].join(" ");
    println!("{words}");
}`;

export default function Playground() {
  const [code, setCode] = useState(start);
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="card">
      <h1 className="mb-2 text-xl"><Icon name="gamepad" className="mr-2 text-accent" />Playground</h1>
      <p className="mb-3">Try anything. Code runs on the official Rust Playground (stable, edition 2024).</p>
      <Editor value={code} onChange={setCode} />
      <button className="btn btn-primary my-3" disabled={busy} onClick={async () => { setBusy(true); setOut((await runRust(code)).output); setBusy(false); }}>
        <Icon name="play" /> {busy ? "Running…" : "Run"}
      </button>
      {out && <pre className="code max-h-80 overflow-y-auto">{out}</pre>}
    </div>
  );
}
