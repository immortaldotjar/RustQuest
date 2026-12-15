"use client";
import { useEffect, useRef, useState } from "react";
import { chapterById } from "@/data/chapters";
import { MODES, type Mode } from "@/lib/progress";
import { checkTask, useLocalCompiler } from "@/lib/run";
import { useGame } from "./Game";
import Icon from "./Icon";
import { useOnline } from "./Offline";

/**
 * Checks code that was saved offline. When the device is back online it runs each saved task on the
 * Rust Playground, one after another. A pass completes the chapter and earns its XP; a fail keeps the
 * code and tells the learner what to fix. Nothing is earned until a check passes.
 */
export function PendingChecker() {
  const { ready, save, update, trial } = useGame();
  const local = useLocalCompiler();
  const online = useOnline() || local;
  const busy = useRef(false);
  const [message, setMessage] = useState("");
  const waiting = Object.entries(save.pending).filter(([, p]) => p.failed === undefined).map(([id]) => id).join(",");

  useEffect(() => {
    if (!ready || !online || trial || !waiting || busy.current) return;
    busy.current = true;
    let cancelled = false;
    (async () => {
      for (const id of waiting.split(",")) {
        if (cancelled) break;
        const chapter = chapterById.get(id);
        const job = save.pending[id];
        if (!chapter || !job) continue;
        setMessage(`Checking your saved code for “${chapter.title}”…`);
        const r = await checkTask(job.code, chapter.task.tests);
        if (r.offline) break; // still no connection: try again later
        if (r.passed) {
          update((s) => {
            const { [id]: _gone, ...rest } = s.pending;
            const old = s.done[id]?.code;
            const mode: Mode = old && MODES.indexOf(old) > MODES.indexOf(job.mode) ? old : job.mode;
            return { ...s, pending: rest, done: { ...s.done, [id]: { ...s.done[id], code: mode } } };
          });
          setMessage(`Your code for “${chapter.title}” passed. Chapter complete!`);
        } else {
          update((s) => (s.pending[id] ? { ...s, pending: { ...s.pending, [id]: { ...s.pending[id], failed: r.output || "The tests did not pass." } } } : s));
          setMessage(`Your saved code for “${chapter.title}” did not pass. Open the chapter to fix it.`);
        }
        await new Promise((res) => setTimeout(res, 1500)); // be gentle with the Playground
      }
      busy.current = false;
      setTimeout(() => !cancelled && setMessage(""), 6000);
    })();
    return () => { cancelled = true; busy.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, online, trial, waiting]);

  if (!message) return null;
  return (
    <p role="status" className="card fixed left-1/2 top-3 z-50 w-[min(92vw,34rem)] -translate-x-1/2 !bg-good text-ink">
      <Icon name="check-circle" className="mr-2" />{message}
    </p>
  );
}
