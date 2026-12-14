"use client";
import { useState } from "react";
import { useGame } from "@/components/Game";
import Icon from "@/components/Icon";
import { chapterById, chapters } from "@/data/chapters";
import { quests, type Quest } from "@/data/quests";
import { isComplete, xpOf, type Save } from "@/lib/progress";

const count = (s: Save) => chapters.filter((c) => isComplete(s, c.id)).length;
const badges: [string, string, string, (s: Save) => boolean][] = [
  ["leaf", "Seedling", "Finish 1 chapter", (s) => count(s) >= 1],
  ["key", "Owner", "Finish Ownership", (s) => isComplete(s, "own")],
  ["map-arrow-up", "Explorer", "Finish 11 chapters", (s) => count(s) >= 11],
  ["fire", "Iron Will", "Finish a chapter fully in hard mode", (s) => Object.values(s.done).some((d) => d.quiz === "hard" && d.code === "hard")],
  ["compass", "Quester", "Solve 6 side quests", (s) => s.quests.length >= 6],
  ["diamond", "1000 XP", "Earn 1000 XP", (s) => xpOf(s) >= 1000],
  ["crown", "Rust Master", "Finish every chapter", (s) => count(s) === chapters.length],
];

export default function Quests() {
  const { save } = useGame();
  return (
    <>
      <h1 className="card mb-6 !bg-grape text-xl text-white"><Icon name="compass" className="mr-2 text-accent" />Side Quests</h1>
      <h2 className="mb-3 text-lg">Badges</h2>
      <ul className="mb-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {badges.map(([icon, name, how, has]) => (
          <li key={name} className={`card !p-3 ${has(save) ? "!bg-warn text-ink" : "opacity-60"}`}><b><Icon name={icon} className="mr-2" />{name}</b><br /><span className="text-sm">{how}</span></li>
        ))}
      </ul>
      <h2 className="mb-3 text-lg">Predict the output (+25 XP each)</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {quests.map((q) => <QuestCard key={q.id} quest={q} />)}
      </div>
    </>
  );
}

function QuestCard({ quest }: { quest: Quest }) {
  const { save, update } = useGame();
  const [text, setText] = useState("");
  const [wrong, setWrong] = useState(false);
  const open = isComplete(save, quest.after);
  const solved = save.quests.includes(quest.id);

  if (!open) return <div className="card opacity-55"><Icon name="lock-keyhole-minimalistic" className="mr-2" /><b>{quest.title}</b><p>Finish “{chapterById.get(quest.after)!.title}” first.</p></div>;
  return (
    <div className={`card min-w-0 ${solved ? "!bg-good text-ink" : ""}`}>
      <b><Icon name={solved ? "check-circle" : "question-circle"} className={`mr-2 ${solved ? "" : "text-accent"}`} />{quest.title}</b>
      <pre className="code my-2">{quest.code}</pre>
      {solved ? <p>Output: <code>{quest.answer}</code>. {quest.why}</p> : (
        <form className="flex gap-2" onSubmit={(e) => {
          e.preventDefault();
          if (text.trim().replace(/\s+/g, " ") === quest.answer) update((s) => ({ ...s, quests: [...new Set([...s.quests, quest.id])] }));
          else setWrong(true);
        }}>
          <input className="field min-w-0 flex-1" aria-label="What does it print?" placeholder="What does it print?" value={text} onChange={(e) => { setText(e.target.value); setWrong(false); }} />
          <button className="btn">Check</button>
        </form>
      )}
      {wrong && <p role="status" className="mt-2 text-badtext">Not that. Trace it again.</p>}
    </div>
  );
}
