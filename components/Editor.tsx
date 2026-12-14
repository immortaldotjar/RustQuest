"use client";
import { useRef, type KeyboardEvent } from "react";

export default function Editor({ value, onChange, locked = false }: { value: string; onChange: (v: string) => void; locked?: boolean }) {
  const gutter = useRef<HTMLPreElement>(null);
  const lines = value.split("\n").length;

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    let insert = "";
    if (e.key === "Tab" && !e.shiftKey) insert = "    ";
    else if (e.key === "Enter") {
      const line = value.slice(0, el.selectionStart).split("\n").pop()!;
      insert = "\n" + line.match(/^ */)![0] + (line.trimEnd().endsWith("{") ? "    " : "");
    } else return;
    e.preventDefault();
    const start = el.selectionStart;
    onChange(value.slice(0, start) + insert + value.slice(el.selectionEnd));
    requestAnimationFrame(() => el.setSelectionRange(start + insert.length, start + insert.length));
  }

  const block = (e: { preventDefault: () => void }) => { if (locked) e.preventDefault(); };
  return (
    <div className="code flex h-80 !overflow-hidden !p-0">
      <pre ref={gutter} aria-hidden className="select-none overflow-hidden px-2 py-3 text-right opacity-50">{Array.from({ length: lines }, (_, i) => i + 1).join("\n")}</pre>
      <textarea
        aria-label="Rust code editor" value={value} wrap="off" spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off"
        className="flex-1 resize-none bg-transparent p-3 outline-none"
        onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
        onScroll={(e) => { if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop; }}
        onPaste={block} onDrop={block} onCopy={block} onCut={block}
      />
    </div>
  );
}
