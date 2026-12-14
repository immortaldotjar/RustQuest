"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { chapters } from "@/data/chapters";
import { MODES, xpOf } from "@/lib/progress";
import { useGame } from "./Game";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";

const links = [["/tree/", "Roadmap"], ["/quests/", "Side Quests"], ["/projects/", "Projects"], ["/playground/", "Playground"]];

export default function Header() {
  const { ready, save, update, trial } = useGame();
  const path = usePathname();

  if (path === "/") return null; // the landing page stays clean
  if (trial) {
    return <header className="border-b-4 border-ink bg-bad p-3 text-center font-bold text-ink"><Icon name="lock-keyhole-minimalistic" /> Hard trial in progress</header>;
  }
  const active = { easy: "bg-good text-ink", medium: "bg-warn text-ink", hard: "bg-bad text-ink" };
  return (
    <header className="border-b-4 border-line bg-panel">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold"><img src="/logo.png" alt="" width={32} height={32} className="h-8 w-8" style={{ imageRendering: "pixelated" }} /> Learn Rust</Link>
        <nav className="flex flex-wrap gap-1">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={`px-2.5 py-1 font-bold ${path === href ? "bg-text text-contrast" : "hover:bg-sun hover:text-ink"}`}>{label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <span className="border-3 border-ink bg-good px-2 font-bold text-ink shadow-[3px_3px_0_var(--color-shadow)]"><Icon name="star" /> {ready ? xpOf(save) : 0} XP</span>
          <div role="group" aria-label="Difficulty mode" className="flex border-3 border-line bg-raised shadow-[3px_3px_0_var(--color-shadow)]">
            {MODES.map((m) => (
              <button key={m} aria-pressed={save.mode === m} disabled={!ready} onClick={() => update((s) => ({ ...s, mode: m }))}
                className={`cursor-pointer px-3 py-1 text-sm capitalize ${save.mode === m ? `font-semibold ${active[m]}` : "text-muted"}`}>
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-3 text-sm text-muted">
        {save.mode === "easy" && <Search />}
        {save.mode === "medium" && (
          <p><Icon name="book-2" /> Docs only:{" "}
            <a className="underline" target="_blank" rel="noreferrer" href="https://doc.rust-lang.org/stable/book/">The Book</a>{" · "}
            <a className="underline" target="_blank" rel="noreferrer" href="https://doc.rust-lang.org/stable/std/">Standard library</a>
          </p>
        )}
        {save.mode === "hard" && <p><Icon name="fire" className="text-badtext" /> Hard mode: no search, no docs, no hints during trials.</p>}
      </div>
    </header>
  );
}

function Search() {
  const [text, setText] = useState("");
  const term = text.trim().toLowerCase();
  const hits = term.length < 2 ? [] : chapters
    .flatMap((c) => c.sections.flatMap((s) => [s.title, ...s.points, ...(s.details ?? []).flatMap((d) => [d.title, ...d.points])].map((line) => ({ c, line }))))
    .filter((h) => h.line.toLowerCase().includes(term))
    .slice(0, 6);
  return (
    <div>
      <input className="field w-full text-text" type="search" value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Search the lessons (easy mode)" aria-label="Search the lessons" />
      {term.length >= 2 && (
        <ul className="card mt-2">
          {hits.map((h, i) => (
            <li key={i}><Link className="hover:text-accent" href={`/chapter/${h.c.id}/`} onClick={() => setText("")}><b>{h.c.title}:</b> {h.line}</Link></li>
          ))}
          {!hits.length && <li>No lesson matches.</li>}
          <li className="mt-2">
            <a className="underline" target="_blank" rel="noreferrer" href={`https://duckduckgo.com/?q=${encodeURIComponent("rust " + text)}`}>Search the web for “{text}” <Icon name="square-top-down" size={16} /></a>
          </li>
        </ul>
      )}
    </div>
  );
}
