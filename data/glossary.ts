import { parseGlossary, type Term } from "../lib/glossary.ts";
import text from "./glossary-text.ts";
import more from "./glossary-more.ts";

export const terms: Term[] = parseGlossary(text + "\n" + more);
export const termById = new Map(terms.map((t) => [t.id, t]));

const lookup = new Map<string, { term: Term; exact: string | null }>();
for (const term of terms) {
  for (const a of term.aliases) {
    const key = a.text.toLowerCase();
    if (!lookup.has(key)) lookup.set(key, { term, exact: a.exact ? a.text : null });
  }
}
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const words = [...lookup.keys()].sort((a, b) => b.length - a.length).map(escape);
const matcher = new RegExp(`(?<![\\w.-])(${words.join("|")})(?![\\w-])`, "gi");

export type Piece = string | { term: Term; text: string };

/** Split text into plain pieces and glossary terms. With `seen`, each term is marked once only. */
export function markup(text: string, seen?: Set<string>, skip?: string): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(matcher)) {
    const hit = lookup.get(m[0].toLowerCase())!;
    if (hit.exact && hit.exact !== m[0]) continue;
    if (hit.term.id === skip || seen?.has(hit.term.id)) continue;
    seen?.add(hit.term.id);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ term: hit.term, text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
