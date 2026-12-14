"use client";
import { useState } from "react";
import { useGame } from "@/components/Game";
import Icon from "@/components/Icon";
import { projects } from "@/data/projects";

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function Projects() {
  const { ready, save, update } = useGame();
  const [level, setLevel] = useState("All");

  const toggle = (id: string, i: number) => update((s) => {
    const have = s.steps[id] ?? [];
    return { ...s, steps: { ...s.steps, [id]: have.includes(i) ? have.filter((x) => x !== i) : [...have, i] } };
  });

  return (
    <>
      <div className="card mb-5">
        <h1 className="text-xl"><Icon name="case-round" className="mr-2 text-accent" />20 Rust project ideas</h1>
        <p>Pick one, create it with <code>cargo new</code>, and tick off the milestones.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {levels.map((l) => <button key={l} className={`btn ${level === l ? "btn-on" : "btn-alt"}`} onClick={() => setLevel(l)}>{l}</button>)}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.filter((p) => level === "All" || p.level === level).map((p) => {
          const have = save.steps[p.id] ?? [];
          return (
            <article key={p.id} className={`card ${have.length === p.steps.length ? "!bg-good text-ink" : ""}`}>
              <h2 className="text-lg">{p.name}</h2>
              <p><b>{p.level}</b> · {have.length}/{p.steps.length} done</p>
              <p>{p.idea}</p>
              <p className="my-2 flex flex-wrap gap-1">{p.uses.map((u) => <span key={u} className="border-2 border-line bg-raised px-2 text-sm text-text">{u}</span>)}</p>
              {p.steps.map((s, i) => (
                <label key={s} className="flex cursor-pointer gap-2">
                  <input type="checkbox" disabled={!ready} checked={have.includes(i)} onChange={() => toggle(p.id, i)} />
                  {s}
                </label>
              ))}
            </article>
          );
        })}
      </div>
    </>
  );
}
