"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { markup, termById, type Piece } from "@/data/glossary";
import Diagram from "./Diagram";
import Icon from "./Icon";

type Tab = "term" | "book";
type Side = {
  open: boolean; tab: Tab; current?: string; canGoBack: boolean;
  showTerm: (id: string) => void; showBook: () => void; setTab: (t: Tab) => void; back: () => void; close: () => void;
};
const Ctx = createContext<Side | null>(null);
export const useSide = () => useContext(Ctx)!;

export function SideProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("term");
  const [history, setHistory] = useState<string[]>([]);
  const value = useMemo<Side>(() => ({
    open, tab, current: history.at(-1), canGoBack: history.length > 1,
    showTerm: (id) => { setOpen(true); setTab("term"); setHistory((h) => (h.at(-1) === id ? h : [...h, id].slice(-20))); },
    showBook: () => { setOpen(true); setTab("book"); },
    setTab, back: () => setHistory((h) => h.slice(0, -1)), close: () => setOpen(false),
  }), [open, tab, history]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Text with glossary words turned into buttons. */
export function Segs({ pieces }: { pieces: Piece[] }) {
  const side = useSide();
  return (
    <>
      {pieces.map((p, i) => typeof p === "string" ? p : (
        <button key={i} type="button" className="term" aria-pressed={side.open && side.tab === "term" && side.current === p.term.id}
          onClick={() => side.showTerm(p.term.id)}>{p.text}</button>
      ))}
    </>
  );
}

export function SidePanel({ chapterId, hasBook }: { chapterId: string; hasBook: boolean }) {
  const side = useSide();
  return (
    <aside aria-label="Side panel" className="card fixed inset-x-0 bottom-0 z-30 flex max-h-[62vh] flex-col !p-0 lg:sticky lg:top-4 lg:inset-auto lg:max-h-[calc(100vh-2rem)] lg:self-start">
      <div className="flex items-center gap-2 border-b-4 border-line p-2">
        {(["term", "book"] as const).map((t) => (
          <button key={t} type="button" className={`btn ${side.tab === t ? "btn-on" : "btn-alt"}`} onClick={() => side.setTab(t)}>
            <Icon name={t === "term" ? "question-circle" : "book-2"} /> {t === "term" ? "Word meaning" : "Rust Book"}
          </button>
        ))}
        <button type="button" className="btn btn-alt ml-auto !px-2" aria-label="Close side panel" onClick={side.close}><Icon name="close-circle" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {side.tab === "term" ? <TermView /> : <BookView chapterId={chapterId} hasBook={hasBook} />}
      </div>
    </aside>
  );
}

function TermView() {
  const side = useSide();
  const term = side.current ? termById.get(side.current) : undefined;
  if (!term) {
    return (
      <div>
        <h2 className="mb-2 text-lg">Click a highlighted word</h2>
        <p>Words with a <span className="term">yellow underline</span> in the lesson are technical terms. Click one and its meaning, a diagram and an example show up here.</p>
      </div>
    );
  }
  return (
    <article>
      {side.canGoBack && <button type="button" className="btn btn-alt mb-3" onClick={side.back}><Icon name="arrow-left" size={16} /> Back</button>}
      <h2 className="mb-2 text-xl">{term.name}</h2>
      <p className="mb-3 text-lg font-semibold"><Segs pieces={markup(term.summary, undefined, term.id)} /></p>
      <ul className="points">
        {term.points.map((p) => <li key={p}><Segs pieces={markup(p, undefined, term.id)} /></li>)}
      </ul>
      {term.code && (
        <figure className="mt-3">
          <figcaption className="mb-1 text-xs opacity-70">Example</figcaption>
          <pre className="code">{term.code}</pre>
        </figure>
      )}
      {term.diagrams.map((d, i) => (
        <div key={i} className="mt-4">
          <h3 className="mb-2 text-sm opacity-70">Diagram</h3>
          <Diagram diagram={d} />
        </div>
      ))}
    </article>
  );
}

const MAX_MARKS = 300;

function BookView({ chapterId, hasBook }: { chapterId: string; hasBook: boolean }) {
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const marks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!hasBook) return;
    let live = true;
    setText(null); setError(false);
    fetch(`/book/${chapterId}.txt`).then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((t) => live && setText(t)).catch(() => live && setError(true));
    return () => { live = false; };
  }, [chapterId, hasBook]);

  const { pieces, count } = useMemo(() => {
    const q = query.trim();
    if (!text || q.length < 2) return { pieces: [text ?? ""], count: 0 };
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const out: (string | { hit: string })[] = [];
    let last = 0, n = 0;
    for (const m of text.matchAll(re)) {
      if (n >= MAX_MARKS) break;
      out.push(text.slice(last, m.index), { hit: m[0] });
      last = m.index + m[0].length; n++;
    }
    out.push(text.slice(last));
    return { pieces: out, count: n };
  }, [text, query]);

  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    const el = marks.current[index], b = box.current;
    if (el && b) b.scrollTo({ top: el.offsetTop - b.clientHeight / 3 });
  }, [index, pieces]);

  if (!hasBook) {
    return <p>This chapter has no matching part in the supplied book. It covers features newer than that edition. See the official docs link at the top of the page.</p>;
  }
  marks.current = [];
  let seen = -1;
  return (
    <div className="flex h-full min-h-0 flex-col">
      <p className="mb-2 text-sm opacity-80">
        <b>The Rust Programming Language</b> by Steve Klabnik and Carol Nichols (MIT or Apache-2.0). This copy is for Rust 1.65 (2022), so newer features appear in the lessons but not here.
      </p>
      <div className="mb-2 flex gap-2">
        <input className="field min-w-0 flex-1" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find in this chapter" aria-label="Find in this chapter" />
        <button type="button" className="btn btn-alt !px-2" disabled={!count} aria-label="Previous match" onClick={() => setIndex((i) => (i - 1 + count) % count)}><Icon name="arrow-left" size={16} /></button>
        <button type="button" className="btn btn-alt !px-2" disabled={!count} aria-label="Next match" onClick={() => setIndex((i) => (i + 1) % count)}><Icon name="arrow-right" size={16} /></button>
      </div>
      {query.trim().length >= 2 && <p role="status" className="mb-2 text-sm">{count ? `${index + 1} of ${count}${count >= MAX_MARKS ? "+" : ""}` : "No matches"}</p>}
      {error && <p role="alert">The book text could not be loaded. Refresh the page and try again.</p>}
      {text === null && !error && <p>Loading the book…</p>}
      <div ref={box} className="code relative min-h-[40vh] flex-1 !overflow-y-auto whitespace-pre-wrap break-words !text-[13px]" tabIndex={0} aria-label="Book text">
        {pieces.map((p, i) => typeof p === "string" ? p : (
          <mark key={i} ref={(el) => { marks.current[++seen] = el; }} className={`term ${seen === index ? "!bg-good !text-ink" : ""}`}>{p.hit}</mark>
        ))}
      </div>
    </div>
  );
}
