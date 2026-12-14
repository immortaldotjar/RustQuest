// Glossary format (data/glossary-text.ts), one block per term:
//   # Name | alias | =CaseSensitiveAlias      : one line summary     - point
//   @flow|@loop|@tree|@compare|@memory a ~ b   (diagram, may repeat)     ~~~ or ~~~text  code fence
import type { Diagram } from "../data/types.ts";

export type Term = {
  id: string; name: string; aliases: { text: string; exact: boolean }[];
  summary: string; points: string[]; diagrams: Diagram[]; code?: string; lang?: string;
};

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function parseGlossary(text: string): Term[] {
  const terms: Term[] = [];
  let term: Term | undefined, fence: { lang: string; lines: string[] } | null = null;
  for (const line of text.split("\n")) {
    if (fence) {
      if (line === "~~~") { term!.code = fence.lines.join("\n"); term!.lang = fence.lang; fence = null; }
      else fence.lines.push(line);
    } else if (line.startsWith("~~~")) fence = { lang: line.slice(3) || "rust", lines: [] };
    else if (line.startsWith("# ")) {
      const names = line.slice(2).split(" | ").map((n) => n.trim());
      const clean = (n: string) => n.replace(/^=/, "");
      terms.push((term = {
        id: slug(clean(names[0])), name: clean(names[0]),
        aliases: names.map((n) => ({ text: clean(n), exact: n.startsWith("=") })),
        summary: "", points: [], diagrams: [],
      }));
    } else if (line.startsWith(": ")) term!.summary = line.slice(2);
    else if (line.startsWith("- ")) term!.points.push(line.slice(2));
    else if (line.startsWith("@")) {
      const space = line.indexOf(" ");
      term!.diagrams.push({ kind: line.slice(1, space) as Diagram["kind"], items: line.slice(space + 1).split(" ~ ") });
    } else if (line.trim()) throw new Error(`glossary: cannot read line "${line}"`);
  }
  for (const t of terms) if (!t.summary) throw new Error(`glossary: ${t.name} is incomplete`);
  return terms;
}
