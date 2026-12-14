// Questions built from random numbers and words, so they are different every attempt.
// Each one carries a Rust program whose printed output is the correct answer
// (scripts/check-content.ts compiles and runs samples of every generator).
import type { Question } from "../data/types.ts";

export type Rng = () => number;
const int = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const pick = <T,>(r: Rng, xs: T[]) => xs[Math.floor(r() * xs.length)];

function make(id: string, section: string, q: string, code: string, answer: string, wrong: string[], why: string): Question {
  const options = [answer];
  for (const w of wrong) if (!options.includes(w) && options.length < 4) options.push(w);
  for (let i = 1; options.length < 4; i++) { const f = `${answer} + ${i}`; if (!options.includes(f)) options.push(f); }
  return { id, section, q, options, why, code, runnable: true };
}

type Gen = (r: Rng) => Question;

export const generators: Record<string, Gen[]> = {
  basics: [
    (r) => {
      const a = int(r, 0, 9), b = a + int(r, 3, 9), inc = r() < 0.5;
      const n = b - a + (inc ? 1 : 0);
      return make("g-range", "Control flow", "How many times does this loop run?",
        `fn main() {\n    let mut n = 0;\n    for _ in ${a}${inc ? "..=" : ".."}${b} {\n        n += 1;\n    }\n    println!("{n}");\n}`,
        String(n), [String(n + 1), String(n - 1), String(b)], inc ? "A..=B includes the end, so it runs B - A + 1 times." : "A..B stops before B, so it runs B - A times.");
    },
    (r) => {
      const x = int(r, 150, 250), y = int(r, 20, 120), sum = x + y;
      const ans = sum > 255 ? "None" : `Some(${sum})`;
      return make("g-checked", "Data types", "What does this program print?",
        `fn main() {\n    let x: u8 = ${x};\n    println!("{:?}", x.checked_add(${y}));\n}`,
        ans, ans === "None" ? [`Some(${sum % 256})`, `Some(255)`, "0"] : ["None", `Some(${sum % 256})`, `Some(${sum + 1})`],
        "A u8 holds 0 to 255. checked_add gives None when the sum does not fit instead of wrapping or panicking.");
    },
    (r) => {
      const a = int(r, 1, 9), b = int(r, 1, 9), c = int(r, 1, 9);
      return make("g-tuple", "Data types", "What does this program print?",
        `fn main() {\n    let t = (${a}, ${b}, ${c});\n    println!("{}", t.0 + t.2);\n}`,
        String(a + c), [String(a + b), String(b + c), String(a + b + c)], "Tuple fields are counted from 0, so t.0 is the first and t.2 the third.");
    },
  ],
  collections: [
    (r) => {
      const start = int(r, 2, 5), pushes = int(r, 1, 4), pops = int(r, 1, 2);
      const n = start + pushes - pops;
      return make("g-vec", "Vectors", "What length does this vector have at the end?",
        `fn main() {\n    let mut v: Vec<i32> = (0..${start}).collect();\n${"    v.push(1);\n".repeat(pushes)}${"    v.pop();\n".repeat(pops)}    println!("{}", v.len());\n}`,
        String(n), [String(n + 1), String(start + pushes), String(n - 1)], "Each push adds one item and each pop removes one.");
    },
  ],
  closures: [
    (r) => {
      const k = int(r, 2, 5), xs = [int(r, 1, 4), int(r, 1, 4), int(r, 1, 4)];
      const total = xs.reduce((s, x) => s + x * k, 0);
      return make("g-closure", "Iterators", "What does this program print?",
        `fn main() {\n    let k = ${k};\n    let total: i32 = [${xs.join(", ")}].iter().map(|x| x * k).sum();\n    println!("{total}");\n}`,
        String(total), [String(total / k), String(total + k), String(xs.reduce((s, x) => s + x, 0))], "The closure captures k, map multiplies each item by it and sum adds the results.");
    },
  ],
  patterns: [
    (r) => {
      const n = int(r, 0, 20);
      const label = n === 0 ? "zero" : n <= 5 ? "small" : n < 15 ? "medium" : "large";
      return make("g-match", "Syntax", "Which word does this program print?",
        `fn main() {\n    let n = ${n};\n    let word = match n {\n        0 => "zero",\n        1..=5 => "small",\n        6..=14 => "medium",\n        _ => "large",\n    };\n    println!("{word}");\n}`,
        label, ["zero", "small", "medium", "large"].filter((w) => w !== label), "Arms are checked top to bottom. A range with = includes its end.");
    },
  ],
  errors: [
    (r) => {
      const s = pick(r, ["42", "7", "-3", "abc", "12x", "", "99"]);
      const ok = /^-?\d+$/.test(s);
      const ans = ok ? `Ok(${Number(s)})` : s === "" ? "Err(ParseIntError { kind: Empty })" : "Err(ParseIntError { kind: InvalidDigit })";
      return make("g-parse", "Result", "What does this program print?",
        `fn main() {\n    println!("{:?}", "${s}".parse::<i32>());\n}`,
        ans, [ok ? "Err(ParseIntError { kind: InvalidDigit })" : `Ok(${parseInt(s) || 0})`, "Some(0)", "None", "Err(ParseIntError { kind: Empty })"],
        "parse returns a Result. Debug output shows Ok(number) or an Err with the kind of failure.");
    },
  ],
  own: [
    (r) => {
      const w = pick(r, ["ferris", "cargo", "borrow", "crates", "thread"]);
      const a = int(r, 0, 2), b = a + int(r, 2, 3);
      return make("g-slice", "Slices", "What does this program print?",
        `fn main() {\n    let s = String::from("${w}");\n    println!("{}", &s[${a}..${b}]);\n}`,
        w.slice(a, b), [w.slice(a, b + 1), w.slice(a + 1, b), w.slice(0, a + 1)], "A slice a..b starts at index a and stops before index b.");
    },
  ],
  enums: [
    (r) => {
      const n = r() < 0.5 ? int(r, 1, 9) : null, d = int(r, 10, 20), k = int(r, 2, 4);
      const ans = String(n === null ? d : n * k);
      return make("g-option", "Option", "What does this program print?",
        `fn main() {\n    let x: Option<i32> = ${n === null ? "None" : `Some(${n})`};\n    println!("{}", x.map(|v| v * ${k}).unwrap_or(${d}));\n}`,
        ans, [String(n === null ? 0 : d), String(n ?? k), String(d + k)], "map changes the value inside Some and leaves None alone. unwrap_or supplies the fallback for None.");
    },
  ],
};
