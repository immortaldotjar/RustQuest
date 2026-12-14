// Draws a fresh set of questions on every attempt: spread across the lesson's sections,
// preferring questions this learner has not seen yet, with shuffled answer order.
import type { Chapter, Question } from "../data/types.ts";
import { generators, type Rng } from "./generators.ts";

export type Drawn = { id: string; section: string; q: string; options: string[]; answer: string; why: string; code?: string };

export const quizSize = (mode: "easy" | "medium" | "hard") => ({ easy: 5, medium: 6, hard: 8 })[mode];

export function shuffle<T>(list: T[], r: Rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const seen = new Map<string, Set<string>>(); // lives until the page is reloaded

export function draw(chapter: Chapter, size: number, r: Rng = Math.random): Drawn[] {
  const used = seen.get(chapter.id) ?? new Set<string>();
  const groups = new Map<string, Question[]>();
  chapter.quiz.forEach((x, i) => {
    const key = x.section ?? "core";
    const item = { ...x, id: x.id ?? `${chapter.id}-core-${i}` };
    groups.set(key, [...(groups.get(key) ?? []), item]);
  });
  const picked: Question[] = [];
  // one generated question about half the time when the chapter has some
  const gens = generators[chapter.id];
  if (gens && size >= 5 && r() < 0.6) picked.push(gens[Math.floor(r() * gens.length)](r));
  const order = shuffle([...groups.keys()], r);
  const queues = new Map<string, Question[]>(order.map((k) => {
    const list = shuffle(groups.get(k)!, r);
    return [k, [...list.filter((x) => !used.has(x.id!)), ...list.filter((x) => used.has(x.id!))]] as [string, Question[]];
  }));
  while (picked.length < size && [...queues.values()].some((l) => l.length)) {
    for (const k of order) {
      const next = queues.get(k)!.shift();
      if (next && picked.length < size) picked.push(next);
    }
  }
  for (const x of picked) used.add(x.id!);
  seen.set(chapter.id, used);
  return shuffle(picked, r).map((x) => ({
    id: x.id!, section: x.section ?? "", q: x.q, answer: x.options[0], why: x.why, code: x.code,
    options: shuffle(x.options, r),
  }));
}
