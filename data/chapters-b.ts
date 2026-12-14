import { BOOK, q, type Chapter } from "./types.ts";
const r = String.raw;

export const partB: Chapter[] = [
{
  id: "errors", num: 9, title: "Error Handling", icon: "shield-warning", parent: "enums", doc: BOOK + "ch09-00-error-handling.html",
  sections: [
    { title: "panic!", points: [
      "panic! stops the thread for unrecoverable problems.",
      "Set RUST_BACKTRACE=1 to see the call trace." ] },
    { title: "Result", points: [
      "Result<T, E> is Ok(value) or Err(error).",
      "match it to handle both.",
      "unwrap and expect panic on Err. expect adds your message." ] },
    { title: "The ? operator", points: [
      "? returns the error early, or gives you the Ok value.",
      "The function must return a compatible type.",
      "main may return Result." ],
      code: r`use std::num::ParseIntError;

fn add(a: &str, b: &str) -> Result<i32, ParseIntError> {
    Ok(a.parse::<i32>()? + b.parse::<i32>()?)
}

fn main() -> Result<(), ParseIntError> {
    println!("{}", add("2", "3")?);
    Ok(())
}` },
    { title: "Panic or not?", points: [
      "Return Result when failure is expected, such as bad user input.",
      "Panic when the program is in a state that should be impossible.",
      "unwrap is fine in tests and quick prototypes." ] },
  ],
  quiz: [
    q("What does ? do on an Err?", ["Returns it from the function", "Panics", "Ignores it", "Retries"], "It propagates the error."),
    q("Which fits bad user input?", ["Return a Result", "panic!", "exit the process", "ignore it"], "The caller can recover."),
    q("What is Result's success variant?", ["Ok", "Some", "Yes", "Pass"], "Ok and Err."),
    q("How does expect differ from unwrap?", ["It adds a custom message", "It never panics", "It returns a default", "It logs only"], "Both panic on Err."),
  ],
  task: {
    prompt: "total(items) parses each string as u32 and returns the sum. Return the parse error if any item is invalid.",
    starter: r`use std::num::ParseIntError;

fn total(items: &[&str]) -> Result<u32, ParseIntError> {
    // your code here
    Ok(0)
}`,
    tests: r`assert_eq!(total(&["1", "2", "3"]), Ok(6));
assert!(total(&["1", "x"]).is_err());
assert_eq!(total(&[]), Ok(0));`,
    hints: ["Loop over items and use item.parse::<u32>()?"],
    solution: r`use std::num::ParseIntError;

fn total(items: &[&str]) -> Result<u32, ParseIntError> {
    let mut sum = 0;
    for item in items {
        sum += item.parse::<u32>()?;
    }
    Ok(sum)
}`,
  },
},
{
  id: "generics", num: 10, title: "Generics, Traits, Lifetimes", icon: "dna", parent: "errors", doc: BOOK + "ch10-00-generics.html",
  sections: [
    { title: "Generics", points: [
      "<T> lets one function or type work with many types.",
      "The compiler makes a version per type, so there is no runtime cost." ] },
    { title: "Traits", points: [
      "A trait is a set of behaviour a type can implement.",
      "Traits may provide default methods.",
      "T: Display is a trait bound. impl Trait is a shorter form.",
      "Use where for long bounds." ],
      code: r`trait Greet {
    fn name(&self) -> String;
    fn hello(&self) -> String {
        format!("Hi, {}", self.name())
    }
}

struct Cat;
impl Greet for Cat {
    fn name(&self) -> String { "Tom".into() }
}

fn main() {
    println!("{}", Cat.hello());
}` },
    { title: "Lifetimes", points: [
      "Lifetimes describe how long references stay valid.",
      "'a links the inputs and output: the result lives no longer than them.",
      "Annotations do not change how long anything lives.",
      "'static means the whole program." ],
      code: r`fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    println!("{}", longer("crab", "ant"));
}` },
  ],
  quiz: [
    q("What is a trait?", ["Shared behaviour types can implement", "A kind of struct", "A macro", "A module"], "Similar to an interface."),
    q("What does <T: Clone> require?", ["T implements Clone", "T is a clone", "T is Copy", "T is a String"], "That is a trait bound."),
    q("Do lifetime annotations extend a value's life?", ["No, they only describe it", "Yes", "Only 'a does", "Only in structs"], "They help the borrow checker verify."),
    q("What is the runtime cost of generics?", ["None, code is specialised", "A lookup per call", "Garbage collection", "Boxing every value"], "This is called monomorphisation."),
  ],
  task: {
    prompt: "largest returns the biggest item of a non-empty slice, for any comparable copy type. Then implement Area for Square.",
    starter: r`trait Area {
    fn area(&self) -> f64;
}

struct Square(f64);

fn largest<T>(items: &[T]) -> T {
    // add trait bounds and your code
    todo!()
}`,
    tests: r`assert_eq!(largest(&[3, 9, 2]), 9);
assert_eq!(largest(&['a', 'z', 'm']), 'z');
assert_eq!(Square(3.0).area(), 9.0);`,
    hints: ["Bounds: T: PartialOrd + Copy", "impl Area for Square { fn area(&self) -> f64 { self.0 * self.0 } }"],
    solution: r`trait Area {
    fn area(&self) -> f64;
}

struct Square(f64);

impl Area for Square {
    fn area(&self) -> f64 {
        self.0 * self.0
    }
}

fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for &i in items {
        if i > best {
            best = i;
        }
    }
    best
}`,
  },
},
{
  id: "tests", num: 11, title: "Automated Tests", icon: "test-tube", parent: "generics", doc: BOOK + "ch11-00-testing.html",
  sections: [
    { title: "Writing tests", points: [
      "#[test] marks a test function.",
      "assert!, assert_eq! and assert_ne! check results.",
      "#[should_panic] expects a panic.",
      "A test may return Result." ],
      code: r`pub fn add(a: i32, b: i32) -> i32 { a + b }

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds() {
        assert_eq!(add(2, 2), 4);
    }
}` },
    { title: "Running", points: [
      "cargo test runs everything.",
      "cargo test name runs tests whose names contain it.",
      "-- --show-output shows printed text. -- --test-threads=1 runs one at a time.",
      "#[ignore] skips slow tests." ] },
    { title: "Organisation", points: [
      "Unit tests live beside the code in a #[cfg(test)] module.",
      "Integration tests live in the tests/ folder and use only the public API." ] },
  ],
  quiz: [
    q("Which attribute marks a test?", ["#[test]", "#[check]", "@Test", "#[assert]"], "cargo test finds these."),
    q("Where do integration tests go?", ["tests/", "src/tests.toml", "target/", "examples/"], "Each file there is its own crate."),
    q("What does #[cfg(test)] do?", ["Compiles the code only for tests", "Runs tests on build", "Ignores a test", "Configures cargo"], "It is left out of normal builds."),
    q("Which checks two values are equal?", ["assert_eq!", "equals!", "expect!", "check!"], "It prints both values on failure."),
  ],
  task: {
    prompt: "Test-driven: write clamp_health so it satisfies the hidden tests. Health must stay between 0 and 100 after adding the change.",
    starter: r`fn clamp_health(hp: i32, change: i32) -> i32 {
    // your code here
    hp
}`,
    tests: r`assert_eq!(clamp_health(50, 20), 70);
assert_eq!(clamp_health(90, 50), 100);
assert_eq!(clamp_health(10, -30), 0);`,
    hints: ["Integers have a clamp(min, max) method."],
    solution: r`fn clamp_health(hp: i32, change: i32) -> i32 {
    (hp + change).clamp(0, 100)
}`,
  },
},
{
  id: "io", num: 12, title: "CLI Project (minigrep)", icon: "magnifier", parent: "tests", doc: BOOK + "ch12-00-an-io-project.html",
  sections: [
    { title: "Arguments and files", points: [
      "std::env::args() gives command line arguments.",
      "std::fs::read_to_string(path) reads a whole file." ] },
    { title: "Structure", points: [
      "Keep main small. Put logic in lib.rs.",
      "Collect settings into a Config struct.",
      "Return Result instead of panicking." ] },
    { title: "TDD and environment", points: [
      "Write a failing test, make it pass, then tidy up.",
      "std::env::var(\"IGNORE_CASE\") reads an environment variable." ] },
    { title: "Errors to stderr", points: [
      "eprintln! writes to standard error.",
      "So redirecting output to a file still shows errors." ],
      code: r`fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() < 2 {
        eprintln!("usage: grep <word>");
    }
}` },
  ],
  quiz: [
    q("Which reads a whole file into a String?", ["fs::read_to_string", "fs::open_text", "io::read_file", "env::read"], "It returns a Result."),
    q("Where should most logic live?", ["lib.rs", "main.rs", "Cargo.toml", "build.rs"], "Library code is testable."),
    q("What does eprintln! write to?", ["Standard error", "A log file", "Standard input", "The registry"], "Keeps errors separate from output."),
    q("What is the first item of env::args()?", ["The program name or path", "The first user argument", "The current folder", "The argument count"], "User arguments start at index 1."),
  ],
  task: {
    prompt: "search returns every line of contents that contains query, ignoring upper/lower case.",
    starter: r`fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    // your code here
    Vec::new()
}`,
    tests: r`let text = "Rust:\nsafe, fast.\nTrust me.";
assert_eq!(search("rUsT", text), vec!["Rust:", "Trust me."]);
assert!(search("xyz", text).is_empty());`,
    hints: ["contents.lines()", "Lowercase both sides with to_lowercase(), then filter and collect."],
    solution: r`fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    let query = query.to_lowercase();
    contents
        .lines()
        .filter(|l| l.to_lowercase().contains(&query))
        .collect()
}`,
  },
},
{
  id: "closures", num: 13, title: "Closures & Iterators", icon: "refresh-circle", parent: "collections", doc: BOOK + "ch13-00-functional-features.html",
  sections: [
    { title: "Closures", points: [
      "A closure is an unnamed function: |x| x + 1.",
      "It can capture variables around it.",
      "move forces it to take ownership.",
      "Traits: Fn (reads), FnMut (changes), FnOnce (may consume)." ] },
    { title: "Iterators", points: [
      "iter() borrows, iter_mut() borrows mutably, into_iter() takes ownership.",
      "Iterators are lazy: nothing happens until consumed.",
      "Adapters: map, filter, zip, take.",
      "Consumers: collect, sum, count, any, find." ],
      code: r`fn main() {
    let bonus = 10;
    let out: Vec<i32> = [1, 2, 3, 4]
        .iter()
        .filter(|&&n| n % 2 == 0)
        .map(|n| n + bonus)
        .collect();
    println!("{out:?}");
}` },
    { title: "Performance", points: [
      "Iterator chains compile to code as fast as hand written loops.",
      "This is a zero-cost abstraction." ] },
  ],
  quiz: [
    q("What happens with map alone, without a consumer?", ["Nothing runs", "It runs at once", "It panics", "It returns a Vec"], "Iterators are lazy."),
    q("Which keyword makes a closure take ownership?", ["move", "own", "take", "mut"], "Needed often with threads."),
    q("Which trait covers closures that can run only once?", ["FnOnce", "Fn", "FnMut", "Once"], "They consume what they captured."),
    q("Which turns an iterator into a Vec?", ["collect()", "build()", "to_vec_iter()", "finish()"], "collect is a consumer."),
  ],
  task: {
    prompt: "Using iterators: sum_even_squares adds the squares of even numbers. make_adder returns a closure that adds n.",
    starter: r`fn sum_even_squares(v: &[i32]) -> i32 {
    // your code here
    0
}

fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    // your code here
    |x| x
}`,
    tests: r`assert_eq!(sum_even_squares(&[1, 2, 3, 4]), 20);
let add5 = make_adder(5);
assert_eq!(add5(1), 6);`,
    hints: ["v.iter().filter(..).map(..).sum()", "move |x| x + n"],
    solution: r`fn sum_even_squares(v: &[i32]) -> i32 {
    v.iter().filter(|&&x| x % 2 == 0).map(|x| x * x).sum()
}

fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    move |x| x + n
}`,
  },
},
{
  id: "cargo", num: 14, title: "Cargo & Crates.io", icon: "delivery", parent: "modules", doc: BOOK + "ch14-00-more-about-cargo.html",
  sections: [
    { title: "Profiles", points: [
      "dev is used by cargo build. release by cargo build --release.",
      "[profile.release] in Cargo.toml changes settings such as opt-level." ] },
    { title: "Publishing", points: [
      "/// writes documentation. cargo doc --open shows it.",
      "Examples in docs are run as tests.",
      "cargo publish uploads to crates.io. A published version can never be replaced.",
      "cargo yank stops new projects from picking a bad version." ],
      code: r`/// Adds one.
///
/// # Examples
/// let x = my_crate::add_one(5);
pub fn add_one(x: i32) -> i32 {
    x + 1
}` },
    { title: "Workspaces and tools", points: [
      "A workspace shares one Cargo.lock and target folder across packages.",
      "cargo install installs binary crates.",
      "A program named cargo-foo on your PATH runs as cargo foo." ] },
  ],
  quiz: [
    q("Which flag builds an optimised program?", ["--release", "--fast", "--prod", "--optimise"], "It uses the release profile."),
    q("What does a workspace share?", ["Cargo.lock and target/", "A single main.rs", "One version number always", "All source files"], "Dependencies stay consistent."),
    q("Can you overwrite a published version?", ["No", "Yes, with --force", "Within a day", "Only the owner can"], "Publishing is permanent; you can only yank."),
    q("Which comment creates documentation?", ["///", "//", "/*", "#"], "Rendered by cargo doc."),
  ],
  task: {
    prompt: "Versions: is_compatible(have, want) mimics Cargo's caret rule for versions 1.0 and above: same major, and have is not older than want. Versions are (major, minor, patch).",
    starter: r`type Version = (u32, u32, u32);

fn is_compatible(have: Version, want: Version) -> bool {
    // your code here
    false
}`,
    tests: r`assert!(is_compatible((1, 4, 0), (1, 2, 3)));
assert!(is_compatible((1, 2, 3), (1, 2, 3)));
assert!(!is_compatible((2, 0, 0), (1, 2, 3)));
assert!(!is_compatible((1, 2, 2), (1, 2, 3)));`,
    hints: ["Tuples compare item by item, so have >= want works."],
    solution: r`type Version = (u32, u32, u32);

fn is_compatible(have: Version, want: Version) -> bool {
    have.0 == want.0 && have >= want
}`,
  },
},
{
  id: "smart", num: 15, title: "Smart Pointers", icon: "cpu-bolt", parent: "closures", doc: BOOK + "ch15-00-smart-pointers.html",
  sections: [
    { title: "Box", points: [
      "Box<T> puts a value on the heap.",
      "Needed for recursive types such as linked lists." ] },
    { title: "Deref and Drop", points: [
      "Deref lets a smart pointer act like a reference.",
      "Drop runs cleanup when a value goes out of scope.",
      "Call drop(value) to clean up early." ] },
    { title: "Rc and RefCell", points: [
      "Rc<T> allows several owners in one thread.",
      "RefCell<T> checks borrowing rules while running, and panics if broken.",
      "Rc<RefCell<T>> gives shared, changeable data." ],
      code: r`use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let a = Rc::new(RefCell::new(5));
    let b = Rc::clone(&a);
    *b.borrow_mut() += 1;
    println!("{} owners={}", a.borrow(), Rc::strong_count(&a));
}` },
    { title: "Cycles", points: [
      "Two Rc values pointing at each other are never freed.",
      "Use Weak<T> for back links." ] },
  ],
  quiz: [
    q("Why does a recursive enum need Box?", ["To give it a known size", "To make it faster", "To share it", "To make it Copy"], "A Box is pointer sized."),
    q("Which allows multiple owners in a single thread?", ["Rc<T>", "Box<T>", "RefCell<T>", "Vec<T>"], "Reference counting."),
    q("When does RefCell check borrow rules?", ["At runtime", "At compile time", "Never", "At link time"], "Breaking them panics."),
    q("What helps avoid reference cycles?", ["Weak<T>", "Box<T>", "mut", "static"], "Weak does not keep values alive."),
  ],
  task: {
    prompt: "List is a linked list. Implement sum() for it.",
    starter: r`enum List {
    Cons(i32, Box<List>),
    Nil,
}

impl List {
    fn sum(&self) -> i32 {
        // your code here
        0
    }
}`,
    tests: r`use List::{Cons, Nil};
let l = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
assert_eq!(l.sum(), 6);
assert_eq!(Nil.sum(), 0);`,
    hints: ["match self, then call sum() on the rest (recursion)."],
    solution: r`enum List {
    Cons(i32, Box<List>),
    Nil,
}

impl List {
    fn sum(&self) -> i32 {
        match self {
            List::Cons(v, rest) => v + rest.sum(),
            List::Nil => 0,
        }
    }
}`,
  },
},
{
  id: "concurrency", num: 16, title: "Fearless Concurrency", icon: "sort-horizontal", parent: "smart", doc: BOOK + "ch16-00-concurrency.html",
  sections: [
    { title: "Threads", points: [
      "thread::spawn starts a thread.",
      "join() waits for it to finish.",
      "thread::scope lets threads borrow local data safely." ] },
    { title: "Message passing", points: [
      "mpsc::channel gives a sender and a receiver.",
      "send moves the value to the other thread.",
      "Clone the sender for several producers." ],
      code: r`use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || tx.send("ping").unwrap());
    println!("{}", rx.recv().unwrap());
}` },
    { title: "Shared state", points: [
      "Mutex<T> lets one thread at a time use the data.",
      "Arc<T> is a thread safe Rc.",
      "The lock is released when the guard is dropped." ] },
    { title: "Send and Sync", points: [
      "Send: safe to move to another thread.",
      "Sync: safe to share by reference between threads.",
      "The compiler checks both, so data races do not compile." ] },
  ],
  quiz: [
    q("Which is the thread safe reference counter?", ["Arc<T>", "Rc<T>", "Box<T>", "Cell<T>"], "A stands for atomic."),
    q("What does join() do?", ["Waits for a thread to finish", "Merges two vectors", "Starts a thread", "Locks a mutex"], "It also returns the thread's result."),
    q("When is a mutex unlocked?", ["When the guard is dropped", "After one second", "Only by unlock()", "At program exit"], "RAII releases it."),
    q("What does Send mean?", ["Ownership can move across threads", "It can be printed", "It uses the network", "It is async"], "Rc is not Send."),
  ],
  task: {
    prompt: "parallel_sum: add the numbers of each inner vector on its own thread and return the grand total.",
    starter: r`use std::thread;

fn parallel_sum(chunks: Vec<Vec<u64>>) -> u64 {
    // your code here
    0
}`,
    tests: r`assert_eq!(parallel_sum(vec![vec![1, 2], vec![3], vec![4, 5]]), 15);
assert_eq!(parallel_sum(vec![]), 0);`,
    hints: ["Collect handles from thread::spawn(move || ...).", "Then add h.join().unwrap() for each."],
    solution: r`use std::thread;

fn parallel_sum(chunks: Vec<Vec<u64>>) -> u64 {
    let handles: Vec<_> = chunks
        .into_iter()
        .map(|c| thread::spawn(move || c.iter().sum::<u64>()))
        .collect();
    handles.into_iter().map(|h| h.join().unwrap()).sum()
}`,
  },
},
];
