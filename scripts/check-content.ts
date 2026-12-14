// Compiles every task solution, starter, theory program and side quest with the local rustc.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chapters } from "../data/chapters.ts";
import { projects } from "../data/projects.ts";
import { terms } from "../data/glossary.ts";
import { quests } from "../data/quests.ts";
import { generators } from "../lib/generators.ts";
import { draw } from "../lib/quiz.ts";

const dir = mkdtempSync(join(tmpdir(), "rq-"));
function run(code: string, lib = false) {
  const src = join(dir, "m.rs"), bin = join(dir, "m.bin");
  writeFileSync(src, code);
  const c = spawnSync("rustc", ["--edition", "2024", "--crate-name", "m", ...(lib ? ["--crate-type", "lib"] : []), src, "-o", bin], { encoding: "utf8" });
  if (c.status !== 0) return { ok: false, out: "", err: c.stderr };
  if (lib) return { ok: true, out: "", err: "" };
  try { return { ok: true, out: execFileSync(bin, { encoding: "utf8", stdio: "pipe", timeout: 10000 }), err: "" }; }
  catch (e) { return { ok: false, out: "", err: String(e) }; }
}

let failures = 0, examples = 0, programs = 0, generated = 0;
const fail = (m: string) => { failures++; console.log("FAIL", m); };
const ids = new Set(chapters.map((c) => c.id));
for (const c of chapters) {
  if (c.parent && !ids.has(c.parent)) fail(`${c.id}: bad parent`);
  const texts = new Set<string>();
  for (const x of c.quiz) {
    if (new Set(x.options).size !== 4) fail(`${c.id}: quiz options "${x.q}"`);
    const key = x.q + (x.code ?? "");
    if (texts.has(key)) fail(`${c.id}: duplicate question "${x.q}"`);
    texts.add(key);
    if (x.runnable) {
      programs++;
      const res = run(x.code!);
      if (!res.ok || res.out.trim() !== x.options[0]) fail(`${c.id} quiz program "${x.q}" -> ${JSON.stringify(res.out)} expected ${JSON.stringify(x.options[0])}\n${res.err}`);
    }
  }
  for (const s of c.sections) if (c.quiz.filter((x) => x.section === s.title).length < 3) fail(`${c.id} "${s.title}": fewer than 3 quiz questions`);
  for (let k = 0; k < 3; k++) {
    const set = draw(c, 8);
    if (set.length !== 8 || new Set(set.map((x) => x.q + (x.code ?? ""))).size !== 8) fail(`${c.id}: bad draw`);
  }
  const wrap = (code: string) => `${code}\nfn main() {\n${c.task.tests}\n}\n`;
  const sol = run(wrap(c.task.solution));
  if (!sol.ok) fail(`${c.id} solution\n${sol.err}`);
  if (run(wrap(c.task.starter)).ok) fail(`${c.id}: starter already passes`);
  for (const s of c.sections) {
    if (!s.diagram) fail(`${c.id} "${s.title}": no diagram`);
    if (!s.details?.length) fail(`${c.id} "${s.title}": no dropdown details`);
    if (!s.points.length) fail(`${c.id} "${s.title}": no key points`);
    for (const block of [s, ...(s.details ?? [])]) {
      if (!block.code || (block.lang && block.lang !== "rust")) continue;
      examples++;
      const server = block.code.includes("TcpListener"); // would listen forever
      const isLib = server || !/fn main\(/.test(block.code);
      const res = run(server ? block.code.replace("fn main()", "pub fn serve()") : block.code, isLib);
      if (!res.ok) fail(`${c.id} example "${s.title}"\n${res.err}`);
    }
  }
}
for (const x of quests) {
  const res = run(x.code);
  if (!res.ok || res.out.trim() !== x.answer) fail(`quest ${x.id}: got ${JSON.stringify(res.out)} ${res.err}`);
  if (!ids.has(x.after)) fail(`quest ${x.id}: bad chapter`);
}
for (const t of terms) {
  if (!t.code || (t.lang && t.lang !== "rust")) continue;
  examples++;
  const res = run(t.code, !/fn main\(/.test(t.code));
  if (!res.ok) fail(`glossary ${t.id}\n${res.err}`);
}
let seed = 7;
const rng = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
for (const [cid, list] of Object.entries(generators)) {
  if (!ids.has(cid)) fail(`generator for unknown chapter ${cid}`);
  list.forEach((g, gi) => {
    for (let k = 0; k < 12; k++) {
      const x = g(rng);
      generated++;
      if (new Set(x.options).size !== 4) fail(`generator ${cid}#${gi}: options ${JSON.stringify(x.options)}`);
      const res = run(x.code!);
      if (!res.ok || res.out.trim() !== x.options[0]) fail(`generator ${cid}#${gi} ${x.id}: got ${JSON.stringify(res.out)} expected ${JSON.stringify(x.options[0])}\n${x.code}\n${res.err}`);
    }
  });
}
if (projects.length !== 20) fail(`projects: ${projects.length}`);
console.log(`${chapters.length} chapters, ${examples} examples, ${quests.length} quests, ${projects.length} projects, ${terms.length} terms, ${chapters.reduce((n, c) => n + c.quiz.length, 0)} quiz questions (${programs} programs checked, ${generated} generated samples), ${failures} failures`);
process.exit(failures ? 1 : 0);
