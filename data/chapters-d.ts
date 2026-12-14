import { BOOK, type Chapter } from "./types.ts";
const r = String.raw;

// Chapters added from the Rust roadmap. Their lessons live in data/guide/d.ts and their questions in data/quiz/d.ts.
export const partD: Chapter[] = [
{
  id: "structures", num: 23, title: "Data Structures", icon: "layers-minimalistic", parent: "collections", doc: "https://doc.rust-lang.org/std/collections/index.html",
  sections: [], quiz: [],
  task: {
    prompt: "top_k returns the k largest numbers, biggest first. Use a BinaryHeap.",
    starter: r`use std::collections::BinaryHeap;

fn top_k(nums: &[i32], k: usize) -> Vec<i32> {
    // your code here
    Vec::new()
}`,
    tests: r`assert_eq!(top_k(&[5, 1, 9, 3, 7], 3), vec![9, 7, 5]);
assert_eq!(top_k(&[2, 2, 1], 2), vec![2, 2]);
assert_eq!(top_k(&[4], 5), vec![4]);`,
    hints: ["BinaryHeap::from(nums.to_vec()) is a max-heap.", "Call pop() up to k times and stop when it returns None."],
    solution: r`use std::collections::BinaryHeap;

fn top_k(nums: &[i32], k: usize) -> Vec<i32> {
    let mut heap = BinaryHeap::from(nums.to_vec());
    let mut out = Vec::new();
    while out.len() < k {
        match heap.pop() {
            Some(n) => out.push(n),
            None => break,
        }
    }
    out
}`,
  },
},
{
  id: "macros", num: 24, title: "Macros", icon: "pen-new-square", parent: "advanced", doc: BOOK + "ch20-05-macros.html",
  sections: [], quiz: [],
  task: {
    prompt: "Write a declarative macro max_of! that returns the largest of one or more values, for example max_of!(3, 9, 4).",
    starter: r`macro_rules! max_of {
    ($x:expr) => {
        $x
    };
}`,
    tests: r`assert_eq!(max_of!(7), 7);
assert_eq!(max_of!(3, 9, 4), 9);
assert_eq!(max_of!(1, 2, 3, 2, 1), 3);`,
    hints: ["Add a second rule: ($x:expr, $($rest:expr),+).", "Call max_of! again on $($rest),+ and compare."],
    solution: r`macro_rules! max_of {
    ($x:expr) => {
        $x
    };
    ($x:expr, $($rest:expr),+) => {{
        let a = $x;
        let b = max_of!($($rest),+);
        if a > b { a } else { b }
    }};
}`,
  },
},
{
  id: "tooling", num: 25, title: "Quality Tools", icon: "bug", parent: "tests", doc: "https://doc.rust-lang.org/rustdoc/",
  sections: [], quiz: [],
  task: {
    prompt: "greeting must say \"Good morning\" before noon and \"Good day\" after. It takes a Clock, so a test can pass in a fake one (a mock).",
    starter: r`trait Clock {
    fn hour(&self) -> u32;
}

fn greeting(clock: &impl Clock) -> String {
    // your code here
    String::new()
}`,
    tests: r`struct Fake(u32);
impl Clock for Fake {
    fn hour(&self) -> u32 {
        self.0
    }
}
assert_eq!(greeting(&Fake(9)), "Good morning");
assert_eq!(greeting(&Fake(11)), "Good morning");
assert_eq!(greeting(&Fake(12)), "Good day");
assert_eq!(greeting(&Fake(20)), "Good day");`,
    hints: ["Ask the clock: clock.hour()", "Before noon means hour < 12."],
    solution: r`trait Clock {
    fn hour(&self) -> u32;
}

fn greeting(clock: &impl Clock) -> String {
    if clock.hour() < 12 {
        "Good morning".to_string()
    } else {
        "Good day".to_string()
    }
}`,
  },
},
{
  id: "web", num: 26, title: "Web and Async Crates", icon: "global", parent: "server", doc: "https://crates.io/categories/web-programming",
  sections: [], quiz: [],
  task: {
    prompt: "route is the heart of every web framework. Return (200, \"home\") for GET /, (200, \"user N\") for GET /users/N, and (404, \"not found\") for anything else.",
    starter: r`fn route(method: &str, path: &str) -> (u16, String) {
    // your code here
    (500, String::from("todo"))
}`,
    tests: r`assert_eq!(route("GET", "/"), (200, "home".to_string()));
assert_eq!(route("GET", "/users/42"), (200, "user 42".to_string()));
assert_eq!(route("GET", "/nope"), (404, "not found".to_string()));
assert_eq!(route("POST", "/"), (404, "not found".to_string()));`,
    hints: ["match (method, path) lets you check both at once.", "strip_prefix(\"/users/\") gives the rest of the path as an Option."],
    solution: r`fn route(method: &str, path: &str) -> (u16, String) {
    if method != "GET" {
        return (404, String::from("not found"));
    }
    if path == "/" {
        return (200, String::from("home"));
    }
    if let Some(id) = path.strip_prefix("/users/") {
        return (200, format!("user {id}"));
    }
    (404, String::from("not found"))
}`,
  },
},
{
  id: "datacrates", num: 27, title: "Data and Security Crates", icon: "database", parent: "web", doc: "https://crates.io/",
  sections: [], quiz: [],
  task: {
    prompt: "to_json writes (name, number) pairs as a JSON object, like serde_json would: {\"a\":1,\"b\":2}. An empty list gives {}.",
    starter: r`fn to_json(pairs: &[(&str, i32)]) -> String {
    // your code here
    String::new()
}`,
    tests: r`assert_eq!(to_json(&[]), "{}");
assert_eq!(to_json(&[("a", 1)]), "{\"a\":1}");
assert_eq!(to_json(&[("a", 1), ("b", -2)]), "{\"a\":1,\"b\":-2}");`,
    hints: ["Build one piece per pair with format!(\"\\\"{k}\\\":{v}\").", "Collect the pieces into a Vec<String> and join(\",\")."],
    solution: r`fn to_json(pairs: &[(&str, i32)]) -> String {
    let parts: Vec<String> = pairs.iter().map(|(k, v)| format!("\"{k}\":{v}")).collect();
    format!("{{{}}}", parts.join(","))
}`,
  },
},
{
  id: "apps", num: 28, title: "CLI, GUI and Games", icon: "monitor-smartphone", parent: "datacrates", doc: "https://crates.io/categories/command-line-interface",
  sections: [], quiz: [],
  task: {
    prompt: "parse_flags reads command line arguments the way clap does. It returns (verbose, name): --verbose sets the first, and --name followed by a value sets the second.",
    starter: r`fn parse_flags(args: &[&str]) -> (bool, Option<String>) {
    // your code here
    (false, None)
}`,
    tests: r`assert_eq!(parse_flags(&[]), (false, None));
assert_eq!(parse_flags(&["--verbose"]), (true, None));
assert_eq!(parse_flags(&["--name", "Ferris"]), (false, Some("Ferris".to_string())));
assert_eq!(parse_flags(&["--name", "Ana", "--verbose"]), (true, Some("Ana".to_string())));`,
    hints: ["Walk through the arguments with an iterator.", "When you see --name, take the next item with iter.next()."],
    solution: r`fn parse_flags(args: &[&str]) -> (bool, Option<String>) {
    let mut verbose = false;
    let mut name = None;
    let mut iter = args.iter();
    while let Some(arg) = iter.next() {
        match *arg {
            "--verbose" => verbose = true,
            "--name" => name = iter.next().map(|s| s.to_string()),
            _ => {}
        }
    }
    (verbose, name)
}`,
  },
},
{
  id: "systems", num: 29, title: "Embedded and WebAssembly", icon: "cpu", parent: "apps", doc: "https://docs.rust-embedded.org/book/",
  sections: [], quiz: [],
  task: {
    prompt: "Embedded code flips single bits in hardware registers. Write set_bit, clear_bit and is_set for a u8 register (bit 0 is the lowest).",
    starter: r`fn set_bit(reg: u8, bit: u8) -> u8 {
    // your code here
    reg
}

fn clear_bit(reg: u8, bit: u8) -> u8 {
    reg
}

fn is_set(reg: u8, bit: u8) -> bool {
    false
}`,
    tests: r`assert_eq!(set_bit(0b0000, 2), 0b0100);
assert_eq!(set_bit(0b0100, 2), 0b0100);
assert_eq!(clear_bit(0b0111, 1), 0b0101);
assert!(is_set(0b1000, 3));
assert!(!is_set(0b1000, 2));`,
    hints: ["1 << bit makes a mask with one bit on.", "OR (|) sets, AND with the inverted mask (& !mask) clears, AND (&) tests."],
    solution: r`fn set_bit(reg: u8, bit: u8) -> u8 {
    reg | (1 << bit)
}

fn clear_bit(reg: u8, bit: u8) -> u8 {
    reg & !(1 << bit)
}

fn is_set(reg: u8, bit: u8) -> bool {
    reg & (1 << bit) != 0
}`,
  },
},
];
