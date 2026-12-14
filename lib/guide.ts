// Parser for data/guide/*.ts: detail dropdowns, diagrams and extra sections.
//   # chapterId            ## Section title        @flow|@loop|@tree|@compare|@memory  a ~ b ~ c
//   - point                ? Dropdown title        ~~~ (Rust code) or ~~~text (not compiled)
import type { Chapter, Detail, Diagram, Section } from "../data/types.ts";

export function applyGuide(chapters: Chapter[], text: string) {
  let chapter: Chapter | undefined, section: Section | undefined, detail: Detail | undefined;
  let fence: { lang: string; lines: string[] } | null = null;
  for (const line of text.split("\n")) {
    if (fence) {
      if (line === "~~~") {
        const target = detail ?? section!;
        target.code = fence.lines.join("\n");
        target.lang = fence.lang;
        fence = null;
      } else fence.lines.push(line);
    } else if (line.startsWith("~~~")) fence = { lang: line.slice(3) || "rust", lines: [] };
    else if (line.startsWith("## ")) {
      const title = line.slice(3);
      section = chapter!.sections.find((s) => s.title === title);
      if (!section) chapter!.sections.push((section = { title, points: [] }));
      detail = undefined;
    } else if (line.startsWith("# ")) {
      chapter = chapters.find((c) => c.id === line.slice(2));
      if (!chapter) throw new Error(`guide: unknown chapter ${line}`);
    } else if (line.startsWith("@")) {
      const space = line.indexOf(" ");
      section!.diagram = { kind: line.slice(1, space) as Diagram["kind"], items: line.slice(space + 1).split(" ~ ") };
    } else if (line.startsWith("? ")) {
      (section!.details ??= []).push((detail = { title: line.slice(2), points: [] }));
    } else if (line.startsWith("- ")) (detail ?? section!).points.push(line.slice(2));
    else if (line.trim()) throw new Error(`guide: cannot read line "${line}"`);
  }
}
