import { chapters } from "@/data/chapters";
import { projects } from "@/data/projects";
import { quests } from "@/data/quests";

export type Mode = "easy" | "medium" | "hard";
export type Part = "quiz" | "code";
export type Save = {
  mode: Mode;
  done: Record<string, Partial<Record<Part, Mode>>>;
  quests: string[];
  steps: Record<string, number[]>;
  drafts: Record<string, string>;
};

export const MODES: Mode[] = ["easy", "medium", "hard"];
export const XP: Record<Mode, number> = { easy: 50, medium: 75, hard: 125 };
export const emptySave = (): Save => ({ mode: "easy", done: {}, quests: [], steps: {}, drafts: {} });

export const isComplete = (s: Save, id: string) => Boolean(s.done[id]?.quiz && s.done[id]?.code);
export const isUnlocked = (s: Save, id: string) => {
  const parent = chapters.find((c) => c.id === id)?.parent;
  return !parent || isComplete(s, parent);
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
  }
  out.quests = quests.filter((q) => s.quests?.includes(q.id) && isComplete(out, q.after)).map((q) => q.id);
  for (const p of projects) {
    const st = s.steps?.[p.id];
    if (Array.isArray(st)) out.steps[p.id] = st.filter((i) => Number.isInteger(i) && i >= 0 && i < p.steps.length);
  }
  for (const c of chapters) if (typeof s.drafts?.[c.id] === "string") out.drafts[c.id] = s.drafts[c.id];
  return out;
}
