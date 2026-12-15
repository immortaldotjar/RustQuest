"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { chapterById, chapters } from "@/data/chapters";
import { stages } from "@/data/stages";
import { projects } from "@/data/projects";
import { quests } from "@/data/quests";
import { isComplete, isUnlocked, isWaiting } from "@/lib/progress";
import { useGame } from "./Game";
import Icon from "./Icon";

type State = "done" | "waiting" | "open" | "locked";

function Row({ side, node, children, rail = true }: { side: "left" | "right"; node: React.ReactNode; children: React.ReactNode; rail?: boolean }) {
  return (
    <li className="rm-row">
      <div className="rm-mid">{node}</div>
      <div className="rm-side" data-side={side}>
        <div className="rm-group" data-rail={rail ? "" : undefined}>{children}</div>
      </div>
    </li>
  );
}

export default function Roadmap() {
  const { ready, save } = useGame();
  const stateOf = (id: string): State => (isComplete(save, id) ? "done" : isWaiting(save, id) ? "waiting" : isUnlocked(save, id) ? "open" : "locked");
  const next = chapters.find((c) => stateOf(c.id) === "open");

  // on a return visit, bring the learner to the chapter they are on
  const first = useRef(true);
  useEffect(() => {
    if (!ready || !first.current) return;
    first.current = false;
    if (next && next.id !== chapters[0].id) document.getElementById("you-are-here")?.scrollIntoView({ block: "center" });
  }, [ready, next]);

  let index = 0;
  const colour = (s: State) => (s === "done" ? "bg-good text-ink" : s === "waiting" ? "bg-warn text-ink" : s === "open" ? "bg-sun text-ink" : "bg-locked text-lockedtext");

  return (
    <ol aria-label="Rust roadmap, from the first chapter at the top" className="list-none">
      {stages.map(([title, ids]) => (
        <li key={title} className="contents">
          <p className="rm-title" aria-hidden><span>{title}</span></p>
          <ol className="list-none">
            {ids.map((id) => {
              const c = chapterById.get(id)!;
              const state = stateOf(id);
              const side = index++ % 2 === 0 ? "right" : "left";
              const parent = c.parent ? chapterById.get(c.parent) : null;
              const body = (
                <>
                  <Icon name={state === "done" ? "check-circle" : state === "waiting" ? "clock-circle" : state === "locked" ? "lock-keyhole-minimalistic" : c.icon} size={22} />
                  <span>
                    <small>Chapter {c.num}{state === "locked" && parent ? ` · after ${parent.title}` : state === "waiting" ? " · waiting for check" : ""}</small>
                    {c.title}
                  </span>
                </>
              );
              const node = state === "locked"
                ? <div className={`rm-node ${colour(state)}`} title={`Locked: finish ${parent?.title} first`}>{body}</div>
                : <Link href={`/chapter/${id}/`} id={next?.id === id ? "you-are-here" : undefined} className={`rm-node ${colour(state)}`}>{body}{next?.id === id && <span className="rm-here">YOU ARE HERE</span>}</Link>;
              return (
                <Row key={id} side={side} node={<>{node}</>}>
                  {c.sections.map((s, i) => state === "locked"
                    ? <span key={s.title} className="rm-box" data-state="locked">{s.title}</span>
                    : <Link key={s.title} href={`/chapter/${id}/#section-${i + 1}`} className="rm-box" data-state={state}>{s.title}</Link>)}
                </Row>
              );
            })}
          </ol>
        </li>
      ))}

      <li className="contents">
        <p className="rm-title" aria-hidden><span>Practice and projects</span></p>
        <ol className="list-none">
          <Row side="right" rail={false} node={<Link href="/quests/" className="rm-node bg-sun text-ink"><Icon name="compass" size={22} /><span><small>{quests.length} side quests</small>Side Quests</span></Link>}>
            {quests.map((q) => {
              const open = isComplete(save, q.after);
              return open
                ? <Link key={q.id} href="/quests/" className="rm-box" data-state={save.quests.includes(q.id) ? "done" : "open"}>{q.title}</Link>
                : <span key={q.id} className="rm-box" data-state="locked" title={`Unlocks after ${chapterById.get(q.after)?.title}`}>{q.title}</span>;
            })}
          </Row>
          <Row side="left" rail={false} node={<Link href="/projects/" className="rm-node bg-sun text-ink"><Icon name="folder-with-files" size={22} /><span><small>{projects.length} project ideas</small>Projects</span></Link>}>
            {projects.map((p) => <Link key={p.id} href="/projects/" className="rm-box">{p.name}</Link>)}
          </Row>
          <Row side="right" rail={false} node={<Link href="/playground/" className="rm-node bg-sun text-ink"><Icon name="code-square" size={22} /><span><small>Run any Rust</small>Playground</span></Link>}>
            <Link href="/playground/" className="rm-box">Write and run code</Link>
          </Row>
        </ol>
      </li>
    </ol>
  );
}
