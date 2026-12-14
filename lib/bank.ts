// Question bank format (data/quiz/*.ts):
//   # chapterId        ## Section title (must match the lesson)
//   Q question @@ correct answer @@ wrong @@ wrong @@ wrong @@ why it is correct
//   P same as Q, followed by a ~~~ fenced Rust program: its printed output must equal the correct answer
import type { Chapter } from "../data/types.ts";

export function applyBank(chapters: Chapter[], text: string) {
  let chapter: Chapter | undefined, section = "", pending: import("../data/types.ts").Question | null = null, fence: string[] | null = null;
  let n = 0;
  for (const line of text.split("\n")) {
    if (fence) {
      if (line === "~~~") { pending!.code = fence.join("\n"); pending!.runnable = true; fence = null; pending = null; }
      else fence.push(line);
    } else if (line === "~~~") fence = [];
    else if (line.startsWith("## ")) {
      section = line.slice(3);
      if (!chapter!.sections.some((s) => s.title === section)) throw new Error(`bank: ${chapter!.id} has no section "${section}"`);
    } else if (line.startsWith("# ")) {
      chapter = chapters.find((c) => c.id === line.slice(2));
      if (!chapter) throw new Error(`bank: unknown chapter ${line}`);
    } else if (line.startsWith("Q ") || line.startsWith("P ")) {
      const parts = line.slice(2).split(" @@ ").map((p) => p.trim());
      if (parts.length !== 6) throw new Error(`bank: need 6 parts in "${line.slice(0, 60)}"`);
      const [q, ...options] = parts.slice(0, 5), why = parts[5];
      const item = { id: `${chapter!.id}-${++n}`, section, q, options, why };
      const dup = chapter!.quiz.find((x) => x.q === q && !x.code);
      if (dup && line[0] === "Q") { if (!dup.section) { dup.section = section; dup.id = item.id; } pending = null; continue; }
      chapter!.quiz.push(item);
      pending = line[0] === "P" ? item : null;
    } else if (line.trim()) throw new Error(`bank: cannot read line "${line.slice(0, 60)}"`);
  }
}
