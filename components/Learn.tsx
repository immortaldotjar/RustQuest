"use client";
import { useEffect } from "react";
import { bookChapters } from "@/data/book";
import { markup } from "@/data/glossary";
import type { Chapter, Detail, Section } from "@/data/types";
import Diagram from "./Diagram";
import Icon from "./Icon";
import { Segs, SidePanel, SideProvider, useSide } from "./Side";

const anchor = (i: number) => `section-${i + 1}`;

function Code({ block }: { block: { code?: string; lang?: string } }) {
  if (!block.code) return null;
  return (
    <figure className="mt-3">
      <figcaption className="mb-1 text-xs opacity-70">{block.lang === "text" ? "Commands / file" : "Example"}</figcaption>
      <pre className="code">{block.code}</pre>
    </figure>
  );
}

function Dropdown({ detail, pieces }: { detail: Detail; pieces: ReturnType<typeof markup>[] }) {
  return (
    <details className="group mt-4 border-3 border-line bg-raised shadow-[4px_4px_0_var(--color-shadow)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2 font-semibold">
        {detail.title}
        <Icon name="arrow-down" size={18} className="text-accent transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t-3 border-line bg-panel px-3 py-2">
        {detail.points.length > 0 && <ul className="points">{detail.points.map((p, i) => <li key={p}><Segs pieces={pieces[i]} /></li>)}</ul>}
        <Code block={detail} />
      </div>
    </details>
  );
}

function SectionCard({ s, i }: { s: Section; i: number }) {
  const { open } = useSide();
  // each glossary word is highlighted once per section, so the page stays readable
  const seen = new Set<string>();
  const points = s.points.map((p) => markup(p, seen));
  const details = (s.details ?? []).map((d) => d.points.map((p) => markup(p, seen)));
  return (
    <section id={anchor(i)} className={`card grid scroll-mt-4 gap-6 ${open ? "" : "lg:grid-cols-[minmax(0,1fr)_360px]"}`}>
      <div className="min-w-0">
        <h2 className="mb-3 inline-block border-3 border-ink bg-grape px-3 py-0.5 text-lg text-white shadow-[3px_3px_0_var(--color-shadow)]">{i + 1}. {s.title}</h2>
        <ul className="points">{s.points.map((p, k) => <li key={p}><Segs pieces={points[k]} /></li>)}</ul>
        <Code block={s} />
        {s.details?.map((d, k) => <Dropdown key={d.title} detail={d} pieces={details[k]} />)}
      </div>
      {s.diagram && (
        <aside className={`min-w-0 border-t-4 border-line pt-4 ${open ? "" : "lg:border-t-0 lg:border-l-4 lg:pt-0 lg:pl-6"}`} aria-label={`Diagram: ${s.title}`}>
          <div className={open ? "" : "lg:sticky lg:top-4"}>
            <h3 className="mb-3 text-sm opacity-70">Diagram</h3>
            <Diagram diagram={s.diagram} />
          </div>
        </aside>
      )}
    </section>
  );
}

function Body({ chapter }: { chapter: Chapter }) {
  const side = useSide();
  const hasBook = bookChapters.has(chapter.id);
  // a link from the roadmap (/chapter/x/#section-3) lands on its section once the lesson has drawn
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [chapter.id]);
  return (
    <div className={side.open ? "grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_440px]" : ""}>
      <div className="grid min-w-0 gap-5">
        <div className="card flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 flex-1">
            <Icon name="lightbulb" className="mr-1 text-accent" />
            New to this? Click any <span className="term">highlighted word</span> to see what it means.
          </p>
          <button type="button" className="btn" onClick={() => (side.open && side.tab === "book" ? side.close() : side.showBook())}>
            <Icon name="book-2" /> {side.open && side.tab === "book" ? "Close the book" : "Open the Rust Book beside this lesson"}
          </button>
        </div>

        <nav className="card" aria-label="Chapter map">
          <h2 className="mb-3 text-sm opacity-70">Chapter map</h2>
          <div className="node inline-flex items-center gap-2 !border-ink !bg-sun font-bold text-ink"><Icon name={chapter.icon} /> {chapter.title}</div>
          <ol className="ml-4">
            {chapter.sections.map((s, i) => (
              <li key={s.title} className={`relative pt-3 pl-6 before:absolute before:top-0 before:left-0 before:w-px before:bg-accent/60 after:absolute after:top-8 after:left-0 after:h-px after:w-6 after:bg-accent/60 ${i === chapter.sections.length - 1 ? "before:h-8" : "before:h-full"}`}>
                <a href={`#${anchor(i)}`} className="node inline-block hover:!bg-sun hover:text-ink">{i + 1}. {s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {chapter.sections.map((s, i) => <SectionCard key={s.title} s={s} i={i} />)}
        {side.open && <div className="h-[55vh] lg:hidden" aria-hidden />}
      </div>
      {side.open && <SidePanel chapterId={chapter.id} hasBook={hasBook} />}
    </div>
  );
}

export default function Learn({ chapter }: { chapter: Chapter }) {
  return <SideProvider><Body chapter={chapter} /></SideProvider>;
}
