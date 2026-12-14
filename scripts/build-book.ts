// Splits the supplied Rust Book text into one file per chapter: public/book/<chapter id>.txt
// usage: node scripts/build-book.ts [path to rust_book.txt]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const source = process.argv[2] ?? "source/rust_book.txt";
const lines = readFileSync(source, "utf8").replace(/�+/g, "").split(/\r?\n/);

// our chapter id -> the exact heading line where that chapter starts in the book
const starts: [string, string][] = [
  ["start", "Getting Started"], ["guess", "Programming a Guessing Game"], ["basics", "Common Programming Concepts"],
  ["own", "Understanding Ownership"], ["structs", "Using Structs to Structure Related Data"], ["enums", "Enums and Pattern Matching"],
  ["modules", "Managing Growing Projects with Packages,"], ["collections", "Common Collections"], ["errors", "Error Handling"],
  ["generics", "Generic Types, Traits, and Lifetimes"], ["tests", "Writing Automated Tests"], ["io", "An I/O Project: Building a Command Line"],
  ["closures", "Functional Language Features: Iterators"], ["cargo", "More About Cargo and Crates.io"], ["smart", "Smart Pointers"],
  ["concurrency", "Fearless Concurrency"], ["oop", "Object-Oriented Programming Features of"], ["patterns", "Patterns and Matching"],
  ["advanced", "Advanced Features"], ["server", "Final Project: Building a Multithreaded"],
];
const end = lines.indexOf("Appendix");
const at = starts.map(([id, heading]) => {
  const i = lines.indexOf(heading);
  if (i < 0) throw new Error(`heading not found: ${heading}`);
  return { id, i };
});
// The PDF text has a hard line break about every 90 characters. Join those prose lines so they
// wrap to the panel width. Short lines (code, headings, lists) are left alone.
function reflow(input: string[]): string {
  const out: string[] = [];
  let joined = false;
  for (const line of input) {
    const prev = out.at(-1);
    const wrapped = prev !== undefined && joined && line.trim() !== "" && !/^(•|\$|>|Listing|Filename|Note:)/.test(line);
    if (wrapped) out[out.length - 1] = `${prev} ${line.trim()}`;
    else out.push(line);
    joined = line.length >= 70 && !/[;{}:]$/.test(line.trimEnd());
  }
  return out.join("\n");
}

mkdirSync("public/book", { recursive: true });
at.forEach(({ id, i }, n) => {
  const stop = n + 1 < at.length ? at[n + 1].i : end;
  const text = reflow(lines.slice(i, stop)).replace(/\n{3,}/g, "\n\n").trim();
  writeFileSync(`public/book/${id}.txt`, text + "\n");
});
console.log(`${at.length} chapter files written`);
