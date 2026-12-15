"use client";
import Link from "next/link";
import { useGame } from "@/components/Game";
import Icon from "@/components/Icon";
import Roadmap from "@/components/Roadmap";
import { chapters } from "@/data/chapters";
import { isComplete, isUnlocked } from "@/lib/progress";

const modes = [
  ["Easy", "Lesson search, web search, docs, hints and solutions.", "!bg-good"],
  ["Medium", "Lessons and official docs only. No search or hints.", "!bg-warn"],
  ["Hard", "Locked-down trial: nothing to look up, no paste, no leaving.", "!bg-bad"],
];

export default function TreePage() {
  const { save } = useGame();
  const done = chapters.filter((c) => isComplete(save, c.id)).length;
  const next = chapters.find((c) => !isComplete(save, c.id) && isUnlocked(save, c.id));
  return (
    <>
      <section className="card mb-6">
        <h1 className="mb-1 text-2xl">Rust roadmap</h1>
        <p>Every chapter and every section of Rust in one map. Click a yellow chapter to open it, or a small box to jump straight to that section.</p>
        <div className="my-3 h-6 border-4 border-line bg-raised" role="progressbar" aria-label="Chapters completed" aria-valuenow={done} aria-valuemin={0} aria-valuemax={chapters.length}>
          <div className="h-full bg-good" style={{ width: `${(done / chapters.length) * 100}%` }} />
        </div>
        <p className="mb-3">{done} of {chapters.length} chapters complete.</p>
        {next && <Link className="btn" href={`/chapter/${next.id}/`}><Icon name="play" /> {done ? "Continue" : "Start"}: {next.title}</Link>}
      </section>
      <div className="mb-8 grid gap-5 md:grid-cols-3">
        {modes.map(([name, text, color]) => (
          <div key={name} className={`card !p-3 text-ink ${color}`}><b>{name}</b><p>{text}</p></div>
        ))}
      </div>
      <h2 className="mb-2 text-lg">Roadmap</h2>
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label="Legend">
        <li><span className="mr-1 inline-block h-3 w-3 border-2 border-ink bg-good align-middle" /> Complete</li>
        <li><span className="mr-1 inline-block h-3 w-3 border-2 border-ink bg-sun align-middle" /> Open</li>
        <li><span className="mr-1 inline-block h-3 w-3 border-2 border-ink bg-warn align-middle" /> Waiting for an offline code check</li>
        <li><span className="mr-1 inline-block h-3 w-3 border-2 border-line bg-locked align-middle" /> Locked: finish the chapter it follows</li>
      </ul>
      <Roadmap />
    </>
  );
}
