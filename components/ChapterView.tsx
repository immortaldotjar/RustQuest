"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { chapterById, chapters } from "@/data/chapters";
import type { Chapter } from "@/data/types";
import { checkTask, useLocalCompiler } from "@/lib/run";
import { draw, quizSize } from "@/lib/quiz";
import { isComplete, isUnlocked, isWaiting, MODES, XP, type Mode, type Part } from "@/lib/progress";
import { useOnline } from "./Offline";
import Editor from "./Editor";
import { useGame } from "./Game";
import Icon from "./Icon";
import Learn from "./Learn";

export default function ChapterView({ id }: { id: string }) {
  const { ready, save } = useGame();
  const chapter = chapterById.get(id)!;
  if (!ready) {
    return (
      <div className="card">
        <p>Loading your save…</p>
        {/* shown by CSS alone, in case the page's scripts never arrive */}
        <p className="late mt-2 text-accent">Still loading? The page&apos;s scripts did not run. Refresh the page, or open the site at http://localhost:3000.</p>
      </div>
    );
  }
  if (!isUnlocked(save, id)) {
    const parent = chapterById.get(chapter.parent!)!;
    return (
      <div className="card text-center">
        <Icon name="lock-keyhole-minimalistic" size={48} className="text-muted" />
        <h1 className="my-3 text-xl">{chapter.title} is locked</h1>
        <p className="mb-4">Finish “{parent.title}” to unlock it.</p>
        <Link className="btn" href="/tree/">Back to the roadmap</Link>
      </div>
    );
  }
  // a new key per chapter and mode resets quiz answers, code and any trial
  return <Open key={`${id}-${save.mode}`} chapter={chapter} />;
}

function Open({ chapter }: { chapter: Chapter }) {
  const { save, update, trial, setTrial } = useGame();
  const mode = save.mode;
  const hard = mode === "hard";
  const [tab, setTab] = useState<"learn" | Part>("learn");
  const [attempt, setAttempt] = useState(0);
  const [voided, setVoided] = useState("");
  const done = save.done[chapter.id] ?? {};
  const next = chapters.filter((c) => c.parent === chapter.id);

  const endTrial = useCallback((reason = "") => {
    setTrial(false);
    setVoided(reason);
    setTab("learn");
    setAttempt((n) => n + 1);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, [setTrial]);

  useEffect(() => () => { setTrial(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }, [setTrial]);

  // Hard mode watchdog
  useEffect(() => {
    if (!trial) return;
    const fail = () => endTrial("Trial failed: you left the game window. Review the lesson and try again.");
    const onVisibility = () => { if (document.hidden) fail(); };
    const onFullscreen = () => { if (!document.fullscreenElement) fail(); };
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && ["f", "k", "l", "e", "g"].includes(e.key.toLowerCase())) e.preventDefault(); };
    const onMenu = (e: Event) => e.preventDefault();
    window.addEventListener("blur", fail);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreen);
    window.addEventListener("keydown", onKey);
    document.addEventListener("contextmenu", onMenu);
    return () => {
      window.removeEventListener("blur", fail);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreen);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("contextmenu", onMenu);
    };
  }, [trial, endTrial]);

  async function startTrial() {
    setVoided("");
    try { await document.documentElement.requestFullscreen(); } catch { /* not supported, e.g. iPhone */ }
    setTrial(true);
    setTab("quiz");
  }

  function pass(part: Part) {
    update((s) => {
      const old = s.done[chapter.id]?.[part];
      const best: Mode = old && MODES.indexOf(old) > MODES.indexOf(mode) ? old : mode;
      return { ...s, done: { ...s.done, [chapter.id]: { ...s.done[chapter.id], [part]: best } } };
    });
  }

  const showTabs: ("learn" | Part)[] = trial ? ["quiz", "code"] : hard ? ["learn"] : ["learn", "quiz", "code"];
  const label = {
    learn: <><Icon name="book-2" /> Learn</>,
    quiz: <><Icon name="question-circle" /> Quiz {done.quiz && <Icon name="check-circle" />}</>,
    code: <><Icon name="code-square" /> Code {done.code && <Icon name="check-circle" />}</>,
  };

  return (
    <div className={trial ? "no-select" : ""} onCopy={(e) => { if (trial) e.preventDefault(); }}>
      <div className="card mb-4 !bg-grape text-white">
        {!trial && <Link href="/tree/" className="text-sm underline"><Icon name="arrow-left" size={16} /> Roadmap</Link>}
        <h1 className="my-1 text-2xl"><Icon name={chapter.icon} size={28} className="mr-2 text-sun" />Chapter {chapter.num}: {chapter.title}</h1>
        <p>Pass the quiz and the code task to unlock what comes next. Worth {XP[mode] * 2} XP in {mode} mode.</p>
        {!trial && mode !== "hard" && <a className="underline" href={chapter.doc} target="_blank" rel="noreferrer">Official docs for this chapter <Icon name="square-top-down" size={16} /></a>}
      </div>

      {voided && <p role="alert" className="card mb-4 !bg-bad text-ink font-semibold"><Icon name="danger-triangle" className="mr-2" />{voided}</p>}

      {isComplete(save, chapter.id) && !trial && (
        <div className="card mb-4 !bg-good text-ink">
          <Icon name="cup-star" className="mr-2" /><b>Chapter complete!</b>{" "}
          {next.length ? <>Unlocked: {next.map((n) => <Link key={n.id} className="btn m-1" href={`/chapter/${n.id}/`}><Icon name={n.icon} /> {n.title}</Link>)}</> : "You finished this branch."}
        </div>
      )}

      {isWaiting(save, chapter.id) && !trial && (
        <div className="card mb-4 !bg-warn text-ink">
          <Icon name="clock-circle" className="mr-2" /><b>Waiting for your code to be checked.</b> It runs on its own when you are online, and XP is added if it passes.{" "}
          {next.length ? <>Open now: {next.map((n) => <Link key={n.id} className="btn m-1" href={`/chapter/${n.id}/`}><Icon name={n.icon} /> {n.title}</Link>)}</> : null}
        </div>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {showTabs.map((t) => (
          <button key={t} className={`btn ${tab === t ? "btn-on" : "btn-alt"}`} onClick={() => setTab(t)}>{label[t]}</button>
        ))}
        {hard && !trial && <button className="btn !bg-bad" onClick={startTrial}><Icon name="fire" /> Start hard trial</button>}
        {trial && <button className="btn" onClick={() => endTrial()}>End trial</button>}
      </div>

      {hard && !trial && (
        <p className="card mb-4">Trial rules: the lesson is hidden, copy and paste are off, you need every quiz answer right, and switching tab or app or leaving full screen (including Esc) fails the attempt.</p>
      )}

      {/* quiz and code stay mounted so answers survive switching tabs */}
      {tab === "learn" && <Learn chapter={chapter} />}
      <div hidden={tab !== "quiz"} key={`q${attempt}`}><Quiz chapter={chapter} mode={mode} onPass={() => pass("quiz")} /></div>
      <div hidden={tab !== "code"} key={`c${attempt}`}><Challenge chapter={chapter} mode={mode} onPass={() => pass("code")} /></div>
    </div>
  );
}

function Quiz({ chapter, mode, onPass }: { chapter: Chapter; mode: Mode; onPass: () => void }) {
  const size = quizSize(mode);
  const [set, setSet] = useState(() => draw(chapter, size));
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const need = mode === "hard" ? set.length : set.length - 1;
  const score = set.filter((x, i) => picks[i] === x.answer).length;
  const passed = checked && score >= need;
  const fresh = () => { setSet(draw(chapter, size)); setPicks({}); setChecked(false); };

  return (
    <div className="grid gap-4">
      <p className="card">Every attempt draws new questions from a bank of {chapter.quiz.length}+ that covers each section of the lesson, so memorising answers will not work. Some programs are built with random numbers.</p>
      {set.map((x, i) => (
        <fieldset key={x.id + i} className="card">
          <legend className="sr-only">{x.q}</legend>
          <p className="mb-2 font-bold">{i + 1}. {x.q}</p>
          {x.code && <pre className="code mb-2">{x.code}</pre>}
          {x.options.map((o) => (
            <label key={o} className={`my-1 flex cursor-pointer gap-2 border-3 px-2 py-1 ${picks[i] === o ? "border-ink bg-sun text-ink" : "border-transparent"}`}>
              <input type="radio" name={`${chapter.id}-${i}`} checked={picks[i] === o} onChange={() => { setPicks({ ...picks, [i]: o }); setChecked(false); }} />
              {o}
            </label>
          ))}
          {checked && (picks[i] === x.answer
            ? <p className="mt-2 text-goodtext"><Icon name="check-circle" /> Correct. {x.why}</p>
            : <p className="mt-2 text-badtext"><Icon name="close-circle" /> Not quite.
                {mode === "easy" && ` Hint: ${x.why}`}
                {mode === "medium" && x.section && ` Review the section "${x.section}".`}</p>)}
        </fieldset>
      ))}
      <div className="card">
        <button className="btn" disabled={Object.keys(picks).length < set.length}
          onClick={() => { setChecked(true); if (score >= need) onPass(); }}>Check answers</button>
        {mode !== "hard" && <button className="btn ml-3" onClick={fresh}>New questions</button>}
        <span className="ml-3">Need {need} of {set.length}.</span>
        {checked && <p role="status" className="mt-2 font-bold">{passed ? `Passed with ${score}!` : `You got ${score}. Try again with new questions.`}</p>}
      </div>
    </div>
  );
}

const isCompleteQuiz = (d?: Partial<Record<Part, Mode>>) => Boolean(d?.quiz);

function Challenge({ chapter, mode, onPass }: { chapter: Chapter; mode: Mode; onPass: () => void }) {
  const { save, update } = useGame();
  const local = useLocalCompiler();
  const online = useOnline() || local; // a compiler on this computer works with no internet
  const { task, id } = chapter;
  const hard = mode === "hard";
  const job = save.pending[id];
  const alreadyDone = Boolean(save.done[id]?.code);
  const [code, setCode] = useState(() => (hard ? task.starter : save.drafts[id] ?? task.starter));
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ passed: boolean; output: string; offline?: boolean } | null>(null);
  const [offlineRun, setOfflineRun] = useState(false);
  const [hints, setHints] = useState(0);
  const [fails, setFails] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  function edit(v: string) {
    setCode(v);
    if (hard) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update((s) => ({ ...s, drafts: { ...s.drafts, [id]: v } })), 500);
  }

  async function run() {
    setBusy(true);
    setResult(null);
    const r = await checkTask(code, task.tests);
    if (!alive.current) return; // the trial was voided while compiling
    setBusy(false);
    setResult(r);
    setOfflineRun(Boolean(r.offline));
    if (r.passed) {
      update((s) => { const { [id]: _gone, ...rest } = s.pending; return { ...s, pending: rest }; });
      onPass();
    } else if (!r.offline) setFails((n) => n + 1);
  }

  // Offline: keep the code to be checked later. The next chapter opens once the quiz is passed.
  function saveForLater() {
    update((s) => ({ ...s, pending: { ...s.pending, [id]: { code, mode } } }));
    setResult(null);
  }
  const canSaveForLater = !alreadyDone && (!online || offlineRun) && !(job && job.code === code && job.failed === undefined);

  return (
    <div className="card">
      <h2 className="mb-2 text-lg">Your mission</h2>
      <p className="mb-3">{task.prompt}</p>
      <p className="mb-2 text-sm text-muted">Don&apos;t write a <code>main</code> function. Hidden tests add their own.</p>
      <Editor value={code} onChange={edit} locked={hard} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={run} disabled={busy}><Icon name="play" /> {busy ? "Compiling…" : "Run tests"}</button>
        {canSaveForLater && <button className="btn" onClick={saveForLater}><Icon name="clock-circle" /> Save and check later</button>}
        <button className="btn btn-alt" onClick={() => { edit(task.starter); setResult(null); }}><Icon name="restart" /> Reset code</button>
        {mode === "easy" && <button className="btn" disabled={hints >= task.hints.length} onClick={() => setHints(hints + 1)}><Icon name="lightbulb" /> Hint ({hints}/{task.hints.length})</button>}
      </div>
      {mode === "easy" && task.hints.slice(0, hints).map((h) => <p key={h} className="mt-2 border-3 border-ink bg-warn px-3 py-1 text-ink">{h}</p>)}
      {mode === "easy" && fails >= 2 && (
        <details className="mt-3"><summary className="cursor-pointer font-bold">Show a solution</summary><pre className="code mt-2">{task.solution}</pre></details>
      )}
      {job && !alreadyDone && (
        <p role="status" className={`mt-3 border-3 border-ink px-3 py-2 text-ink ${job.failed === undefined ? "bg-warn" : "bg-bad"}`}>
          {job.failed === undefined
            ? <><Icon name="clock-circle" className="mr-2" />Saved. This code will be checked automatically when you are online. {isCompleteQuiz(save.done[id]) ? "The next chapter is open." : "Pass the quiz to open the next chapter."}</>
            : <><Icon name="danger-triangle" className="mr-2" />The last check did not pass. Fix the code and press Run tests.<pre className="code mt-2 max-h-48 overflow-y-auto">{job.failed}</pre></>}
        </p>
      )}
      {result && (
        <div role="status" className="mt-3">
          <p className="font-bold">{result.passed ? "All tests passed!" : "Not yet. Read the compiler message:"}</p>
          {result.output && <pre className="code max-h-64 overflow-y-auto">{result.output}</pre>}
        </div>
      )}
    </div>
  );
}
