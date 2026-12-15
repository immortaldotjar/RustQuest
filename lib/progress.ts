import { chapters } from "@/data/chapters";
import { projects } from "@/data/projects";
import { quests } from "@/data/quests";

export type Mode = "easy" | "medium" | "hard";
export type Part = "quiz" | "code";
/** Code written while offline, waiting for the Rust Playground to check it once the device is online. */
export type PendingCheck = { code: string; mode: Mode; failed?: string };
export type Save = {
  mode: Mode;
  done: Record<string, Partial<Record<Part, Mode>>>;
  pending: Record<string, PendingCheck>;
  quests: string[];
  steps: Record<string, number[]>;
  drafts: Record<string, string>;
};

export const MODES: Mode[] = ["easy", "medium", "hard"];
export const XP: Record<Mode, number> = { easy: 50, medium: 75, hard: 125 };
export const emptySave = (): Save => ({ mode: "easy", done: {}, pending: {}, quests: [], steps: {}, drafts: {} });

export const isComplete = (s: Save, id: string) => Boolean(s.done[id]?.quiz && s.done[id]?.code);
/** Quiz passed and code saved for checking later (offline): the next chapters open, but nothing is earned until the check passes. */
export const isWaiting = (s: Save, id: string) => !isComplete(s, id) && Boolean(s.done[id]?.quiz && s.pending[id]);
export const isCleared = (s: Save, id: string) => isComplete(s, id) || isWaiting(s, id);
export const isUnlocked = (s: Save, id: string) => {
  const parent = chapters.find((c) => c.id === id)?.parent;
  return !parent || isCleared(s, parent);
};
export const xpOf = (s: Save) =>
  Object.values(s.done).reduce((sum, d) => sum + Object.values(d).reduce((a, m) => a + XP[m!], 0), 0) + s.quests.length * 25;

/** Drop anything that could not have been earned in the app. */
export function sanitize(raw: unknown): Save {
  const out = emptySave();
  const s = (raw ?? {}) as Partial<Save>;
  if (MODES.includes(s.mode as Mode)) out.mode = s.mode as Mode;
  // chapters are listed with parents before children
  for (const c of chapters) {
    const d = s.done?.[c.id];
    if (!d || !isUnlocked(out, c.id)) continue;
    const clean: Partial<Record<Part, Mode>> = {};
    for (const part of ["quiz", "code"] as const) if (MODES.includes(d[part] as Mode)) clean[part] = d[part];
    out.done[c.id] = clean;
    const w = s.pending?.[c.id];
    if (w && !clean.code && typeof w.code === "string" && w.code.length <= 20000 && MODES.includes(w.mode)) {
      out.pending[c.id] = { code: w.code, mode: w.mode, ...(typeof w.failed === "string" ? { failed: w.failed.slice(0, 4000) } : {}) };
    }
  }
  out.quests = quests.filter((q) => s.quests?.includes(q.id) && isComplete(out, q.after)).map((q) => q.id);
  for (const p of projects) {
    const st = s.steps?.[p.id];
    if (Array.isArray(st)) out.steps[p.id] = st.filter((i) => Number.isInteger(i) && i >= 0 && i < p.steps.length);
  }
  for (const c of chapters) if (typeof s.drafts?.[c.id] === "string") out.drafts[c.id] = s.drafts[c.id];
  return out;
}
