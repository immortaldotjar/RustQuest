import { BOOK, q, type Chapter } from "./types.ts";
const r = String.raw;

export const partA: Chapter[] = [
{
  id: "start", num: 1, title: "Getting Started", icon: "rocket-2", parent: null, doc: BOOK + "ch01-00-getting-started.html",
  sections: [
    { title: "New to programming? Start here", points: [
      "A program is a list of instructions that a computer follows, one step at a time.",
      "You write those instructions as source code, using a programming language.",
      "A computer cannot read source code directly. A compiler translates it into machine code, which is the 1s and 0s a processor runs.",
      "Once translated, you can run the program as many times as you like.",
      "Rust is one programming language. These lessons start from zero, so no experience is needed.",
      "Tip: every highlighted word is explained on the right when you click it." ] },
    { title: "Why Rust?", points: [
      "Fast like C and C++. Rust is compiled to native machine code, so the processor runs your program directly with nothing in between.",
      "Memory safe without a garbage collector. Programs keep their data in memory. Rust's compiler checks the rules for using it, so there are no memory crashes and no cleaner running in the background to slow things down.",
      "The compiler catches many bugs before the program runs. Mistakes show up as errors while you build, not later for your users.",
      "Used for command line tools, web servers, games, embedded devices and operating systems. For example, parts of Firefox, Android, Linux and Cloudflare are written in Rust." ] },
    { title: "Install", points: [
      "You will type commands in a terminal, a text window found on every computer.",
      "Install with rustup, the official toolchain manager.",
      "rustc is the compiler. cargo is the build tool and package manager.",
      "Update with: rustup update.",
      "Check your version with: rustc --version." ] },
    { title: "Hello, world", points: [
      "A first program traditionally prints a greeting, to prove that everything works.",
      "Every program starts in the main function.",
      "println! ends with ! because it is a macro, not a function.",
      "Statements end with a semicolon.",
      "Compile with rustc main.rs, then run the produced file." ],
      code: r`fn main() {
    println!("Hello, world!");
}` },
    { title: "Hello, Cargo", points: [
      "cargo new hello creates a project.",
      "Cargo.toml holds the name, edition and dependencies. Code lives in src/.",
      "cargo run builds and runs. cargo check only checks for errors and is faster.",
      "cargo build --release makes an optimised build." ] },
  ],
  quiz: [
    q("Which command creates a new Rust project?", ["cargo new", "rustc new", "rustup create", "cargo init-new"], "cargo new makes the folder, Cargo.toml and src/main.rs."),
    q("What does the ! in println! mean?", ["It is a macro", "It is unsafe", "It can panic", "It is async"], "Macros are called with !."),
    q("Which command checks code without producing a program?", ["cargo check", "cargo run", "cargo test", "rustup check"], "cargo check skips code generation, so it is quick."),
    q("Where is the project's configuration?", ["Cargo.toml", "main.rs", "rust.json", "Cargo.lock only"], "Cargo.toml is the manifest. Cargo.lock records exact versions."),
  ],
  task: {
    prompt: "Make greeting() return exactly: Hello, Rustacean!",
    starter: r`fn greeting() -> String {
    // your code here
    String::new()
}`,
    tests: r`assert_eq!(greeting(), "Hello, Rustacean!");`,
    hints: ["String::from(\"...\") turns text into a String.", "The last line without a semicolon is returned."],
    solution: r`fn greeting() -> String {
    String::from("Hello, Rustacean!")
}`,
  },
},
{
  id: "guess", num: 2, title: "Guessing Game", icon: "gamepad", parent: "start", doc: BOOK + "ch02-00-guessing-game-tutorial.html",
  sections: [
    { title: "Reading input", points: [
      "use std::io; brings input and output tools into scope.",
      "let mut guess = String::new(); makes an empty, changeable string.",
      "io::stdin().read_line(&mut guess) reads one line into it.",
      "read_line returns a Result. Handle it, for example with expect." ] },
    { title: "Crates", points: [
      "A crate is a package of Rust code.",
      "Add a dependency with: cargo add rand.",
      "Cargo.lock keeps builds repeatable." ] },
    { title: "Parse and compare", points: [
      "trim() removes spaces and the newline.",
      "parse() turns text into a number. You must say which type.",
      "cmp returns Ordering::Less, Greater or Equal.",
      "match runs the arm that fits the value.",
      "loop repeats forever until break." ],
      code: r`use std::cmp::Ordering;

fn main() {
    let guess: u32 = "42 ".trim().parse().expect("not a number");
    match guess.cmp(&50) {
        Ordering::Less => println!("Too small!"),
        Ordering::Greater => println!("Too big!"),
        Ordering::Equal => println!("You win!"),
    }
}` },
  ],
  quiz: [
    q("What does trim() do to input?", ["Removes surrounding whitespace", "Converts to a number", "Cuts it to 10 characters", "Lowercases it"], "read_line keeps the newline, so trim removes it."),
    q("What does parse() return?", ["A Result", "Always a number", "A bool", "An Option<String>"], "Parsing can fail, so it returns Result."),
    q("How do you leave a loop?", ["break", "stop", "exit loop", "end"], "break ends the nearest loop."),
    q("Which command adds the rand crate?", ["cargo add rand", "cargo get rand", "rustup add rand", "rustc --crate rand"], "cargo add writes it into Cargo.toml."),
  ],
  task: {
    prompt: "check(guess, secret) takes the guess as text. Return \"small\", \"big\", \"win\", or \"invalid\" if the text is not a number. Ignore surrounding spaces.",
    starter: r`fn check(guess: &str, secret: u32) -> &'static str {
    // your code here
    ""
}`,
    tests: r`assert_eq!(check("10\n", 50), "small");
assert_eq!(check(" 90 ", 50), "big");
assert_eq!(check("50", 50), "win");
assert_eq!(check("cat", 50), "invalid");`,
    hints: ["match guess.trim().parse::<u32>() { Ok(n) => ..., Err(_) => ... }", "n.cmp(&secret) gives an Ordering."],
    solution: r`use std::cmp::Ordering;

fn check(guess: &str, secret: u32) -> &'static str {
    match guess.trim().parse::<u32>() {
        Err(_) => "invalid",
        Ok(n) => match n.cmp(&secret) {
            Ordering::Less => "small",
            Ordering::Greater => "big",
            Ordering::Equal => "win",
        },
    }
}`,
  },
},
{
  id: "basics", num: 3, title: "Common Concepts", icon: "widget", parent: "guess", doc: BOOK + "ch03-00-common-programming-concepts.html",
  sections: [
    { title: "Variables", points: [
      "let makes a variable. It cannot change unless you write let mut.",
      "const needs a type and is fixed at compile time.",
      "Shadowing: a new let with the same name replaces the old one and may change type." ],
      code: r`fn main() {
    let x = 5;
    let x = x + 1; // shadowing
    let mut score = 0;
    score += x;
    const MAX: u32 = 100;
    println!("{x} {score} {MAX}");
}` },
    { title: "Data types", points: [
      "Integers: i8 to i128, u8 to u128, isize, usize. Default is i32.",
      "Floats: f32 and f64. Default is f64.",
      "bool is true or false. char is one Unicode character in single quotes.",
      "Tuple: mixed types, fixed size. Array: one type, fixed size.",
      "Out of range array access stops the program instead of reading bad memory." ] },
    { title: "Functions and comments", points: [
      "Declare with fn. Parameter types are required.",
      "-> gives the return type.",
      "An expression without a semicolon is the value of the block.",
      "Comments start with //. Doc comments start with ///." ] },
    { title: "Control flow", points: [
      "if conditions must be bool. if is also an expression.",
      "loop can return a value with break value.",
      "while repeats while a condition is true.",
      "for goes through a range or collection. 1..5 skips 5, 1..=5 includes it." ],
      code: r`fn main() {
    for i in 1..=3 {
        let kind = if i % 2 == 0 { "even" } else { "odd" };
        println!("{i} is {kind}");
    }
}` },
  ],
  quiz: [
    q("What makes a variable changeable?", ["mut", "var", "const", "ref"], "Variables are immutable by default."),
    q("Which numbers does 1..4 give?", ["1, 2, 3", "1, 2, 3, 4", "2, 3, 4", "1, 4"], "The end is excluded without =."),
    q("What is the default integer type?", ["i32", "i64", "u32", "usize"], "i32 is chosen when nothing else decides."),
    q("What does a block's last expression without ; do?", ["Becomes the block's value", "Causes an error", "Is ignored", "Prints it"], "Rust is expression based."),
  ],
  task: {
    prompt: "fizz_sum(n): add all numbers from 1 to n (inclusive) that divide by 3 or 5.",
    starter: r`fn fizz_sum(n: u32) -> u32 {
    // your code here
    0
}`,
    tests: r`assert_eq!(fizz_sum(10), 33);
assert_eq!(fizz_sum(15), 60);
assert_eq!(fizz_sum(2), 0);`,
    hints: ["Start with let mut total = 0;", "for i in 1..=n, and test i % 3 == 0 || i % 5 == 0."],
    solution: r`fn fizz_sum(n: u32) -> u32 {
    let mut total = 0;
    for i in 1..=n {
        if i % 3 == 0 || i % 5 == 0 {
            total += i;
        }
    }
    total
}`,
  },
},
{
  id: "own", num: 4, title: "Ownership", icon: "key", parent: "basics", doc: BOOK + "ch04-00-understanding-ownership.html",
  sections: [
    { title: "The three rules", points: [
      "Each value has an owner.",
      "There is only one owner at a time.",
      "When the owner goes out of scope, the value is dropped." ] },
    { title: "Move, clone, copy", points: [
      "Assigning or passing a String moves it. The old name can no longer be used.",
      "clone() makes a deep copy.",
      "Simple types such as integers, bool and char are Copy, so they stay usable." ],
      code: r`fn main() {
    let a = String::from("hi");
    let b = a.clone();
    let c = a; // a is moved into c
    println!("{b} {c}");
}` },
    { title: "References and borrowing", points: [
      "&value borrows without taking ownership.",
      "You can have many & references, OR one &mut reference, at a time.",
      "A reference must never outlive the value it points to." ],
      code: r`fn add_bang(s: &mut String) {
    s.push('!');
}

fn main() {
    let mut s = String::from("go");
    add_bang(&mut s);
    println!("{s}");
}` },
    { title: "Slices", points: [
      "A slice borrows part of a collection.",
      "&s[0..3] is a string slice of type &str.",
      "Prefer &str over &String in parameters.",
      "String slice positions are bytes and must fall on character boundaries." ] },
  ],
  quiz: [
    q("After let b = a; where a is a String, can you use a?", ["No, it was moved", "Yes, both own it", "Only to read", "Only inside println!"], "A String is moved, not copied."),
    q("How many mutable references to a value can be active at once?", ["One", "Two", "Unlimited", "None"], "This rule prevents data races."),
    q("Which of these is Copy?", ["i32", "String", "Vec<i32>", "Box<i32>"], "Plain stack values are Copy."),
    q("What is the type of a string literal?", ["&str", "String", "char", "[u8]"], "Literals are slices into the program binary."),
  ],
  task: {
    prompt: "first_word returns the first word (up to a space) without copying. shout adds \"!\" to the given String in place.",
    starter: r`fn first_word(s: &str) -> &str {
    // your code here
    ""
}

fn shout(s: &mut String) {
    // your code here
}`,
    tests: r`assert_eq!(first_word("hello world"), "hello");
assert_eq!(first_word("rust"), "rust");
let mut s = String::from("go");
shout(&mut s);
assert_eq!(s, "go!");`,
    hints: ["s.split(' ').next() gives an Option<&str>.", "String has a push method."],
    solution: r`fn first_word(s: &str) -> &str {
    s.split(' ').next().unwrap_or("")
}

fn shout(s: &mut String) {
    s.push('!');
}`,
  },
},
{
  id: "structs", num: 5, title: "Structs", icon: "box", parent: "own", doc: BOOK + "ch05-00-structs.html",
  sections: [
    { title: "Defining structs", points: [
      "A struct groups named fields.",
      "Create one with Name { field: value }.",
      "Field shorthand: write name instead of name: name.",
      "..other copies the remaining fields from another value.",
      "Tuple structs have no field names: struct Point(i32, i32);" ] },
    { title: "Printing", points: [
      "#[derive(Debug)] lets you print with {:?} or {:#?}.",
      "dbg!(value) prints the file, line and value." ] },
    { title: "Methods", points: [
      "Write methods inside impl blocks.",
      "&self reads, &mut self changes, self consumes.",
      "Functions without self are associated functions: Name::new()." ],
      code: r`#[derive(Debug)]
struct Hero { name: String, hp: u32 }

impl Hero {
    fn new(name: &str) -> Self {
        Self { name: name.to_string(), hp: 100 }
    }
    fn hit(&mut self, dmg: u32) {
        self.hp = self.hp.saturating_sub(dmg);
    }
}

fn main() {
    let mut h = Hero::new("Ferris");
    h.hit(30);
    println!("{} {:?}", h.name, h);
}` },
  ],
  quiz: [
    q("Where are methods defined?", ["In an impl block", "Inside the struct body", "In a class", "In a trait only"], "Data goes in struct, behaviour in impl."),
    q("Which receiver lets a method change the struct?", ["&mut self", "&self", "Self", "mut Self::new"], "&mut self borrows mutably."),
    q("What enables {:?} printing?", ["#[derive(Debug)]", "#[derive(Print)]", "impl Show", "#[debug]"], "Debug can be derived."),
    q("How do you call an associated function new on Hero?", ["Hero::new()", "Hero.new()", "new Hero()", "Hero->new()"], "Use :: for items on a type."),
  ],
  task: {
    prompt: "Give Rect a new(w, h) function, an area() method and a can_hold(&other) method (true if self is strictly bigger in both sides).",
    starter: r`struct Rect {
    w: u32,
    h: u32,
}

impl Rect {
    // your code here
}`,
    tests: r`let a = Rect::new(8, 7);
let b = Rect::new(5, 1);
assert_eq!(a.area(), 56);
assert!(a.can_hold(&b));
assert!(!b.can_hold(&a));`,
    hints: ["fn new(w: u32, h: u32) -> Self { Self { w, h } }", "can_hold takes (&self, other: &Rect) -> bool."],
    solution: r`struct Rect {
    w: u32,
    h: u32,
}

impl Rect {
    fn new(w: u32, h: u32) -> Self {
        Self { w, h }
    }
    fn area(&self) -> u32 {
        self.w * self.h
    }
    fn can_hold(&self, other: &Rect) -> bool {
        self.w > other.w && self.h > other.h
    }
}`,
  },
},
{
  id: "enums", num: 6, title: "Enums & Match", icon: "routing-2", parent: "structs", doc: BOOK + "ch06-00-enums.html",
  sections: [
    { title: "Enums", points: [
      "An enum is one of several variants.",
      "Each variant can carry its own data.",
      "Enums can have methods too." ] },
    { title: "Option", points: [
      "Rust has no null.",
      "Option<T> is either Some(value) or None.",
      "You must handle None before using the value." ] },
    { title: "match", points: [
      "match must cover every case.",
      "Arms can bind the data inside a variant.",
      "_ catches everything else." ],
      code: r`enum Coin { Penny, Dime, Quarter(String) }

fn value(c: &Coin) -> u32 {
    match c {
        Coin::Penny => 1,
        Coin::Dime => 10,
        Coin::Quarter(state) => {
            println!("from {state}");
            25
        }
    }
}

fn main() {
    let coins = [Coin::Penny, Coin::Dime, Coin::Quarter("Ohio".into())];
    let total: u32 = coins.iter().map(value).sum();
    println!("{total}");
}` },
    { title: "if let and let else", points: [
      "if let handles one pattern and ignores the rest.",
      "let ... else binds on success, otherwise the else block must leave (return, break, panic)." ],
      code: r`fn double(input: Option<u32>) -> u32 {
    let Some(n) = input else {
        return 0;
    };
    n * 2
}

fn main() {
    println!("{}", double(Some(4)));
}` },
  ],
  quiz: [
    q("What does Rust use instead of null?", ["Option<T>", "nil", "Result<null>", "void"], "Absence is part of the type."),
    q("What must a match be?", ["Exhaustive", "Sorted", "At most 3 arms", "Inside a loop"], "Every possible value needs an arm."),
    q("Which pattern matches anything?", ["_", "*", "else", "any"], "_ is the catch-all."),
    q("What must the else block of let...else do?", ["Leave the current flow", "Return a new value for the binding", "Be empty", "Print an error"], "It has to diverge."),
  ],
  task: {
    prompt: "Implement apply: Move(n) adds n to the position, Reset returns 0, Stay keeps it. safe_div returns None when dividing by zero.",
    starter: r`enum Cmd {
    Move(i32),
    Reset,
    Stay,
}

fn apply(pos: i32, cmd: Cmd) -> i32 {
    // your code here
    pos
}

fn safe_div(a: i32, b: i32) -> Option<i32> {
    // your code here
    None
}`,
    tests: r`assert_eq!(apply(1, Cmd::Move(4)), 5);
assert_eq!(apply(9, Cmd::Reset), 0);
assert_eq!(apply(3, Cmd::Stay), 3);
assert_eq!(safe_div(10, 2), Some(5));
assert_eq!(safe_div(1, 0), None);`,
    hints: ["match cmd { Cmd::Move(n) => pos + n, ... }", "if b == 0 { None } else { Some(a / b) }"],
    solution: r`enum Cmd {
    Move(i32),
    Reset,
    Stay,
}

fn apply(pos: i32, cmd: Cmd) -> i32 {
    match cmd {
        Cmd::Move(n) => pos + n,
        Cmd::Reset => 0,
        Cmd::Stay => pos,
    }
}

fn safe_div(a: i32, b: i32) -> Option<i32> {
    if b == 0 { None } else { Some(a / b) }
}`,
  },
},
{
  id: "modules", num: 7, title: "Packages & Modules", icon: "folder-with-files", parent: "enums", doc: BOOK + "ch07-00-managing-growing-projects-with-packages-crates-and-modules.html",
  sections: [
    { title: "Packages and crates", points: [
      "A crate is a binary (has main) or a library.",
      "A package has a Cargo.toml and one or more crates.",
      "src/main.rs is the binary root. src/lib.rs is the library root." ] },
    { title: "Modules and privacy", points: [
      "mod groups related code.",
      "Items are private by default. pub makes them public.",
      "Struct fields need their own pub." ] },
    { title: "Paths and use", points: [
      "crate:: starts at the crate root. super:: goes to the parent. self:: is the current module.",
      "use shortens a path. as renames it.",
      "pub use re-exports an item." ],
      code: r`mod bank {
    pub mod account {
        pub fn open() -> &'static str { "opened" }
    }
}

use crate::bank::account;

fn main() {
    println!("{}", account::open());
}` },
    { title: "Files", points: [
      "mod garden; loads src/garden.rs (or src/garden/mod.rs).",
      "Declare a module once, then refer to it with use." ] },
  ],
  quiz: [
    q("What is the default visibility of items?", ["Private", "Public", "Crate-wide public", "Protected"], "Add pub to expose them."),
    q("What does super:: refer to?", ["The parent module", "The crate root", "The std library", "The current module"], "Like .. in a file path."),
    q("What is the library crate root file?", ["src/lib.rs", "src/main.rs", "src/root.rs", "lib.toml"], "Cargo finds it by convention."),
    q("What does mod garden; do?", ["Loads the module from a file", "Imports a crate", "Creates an empty folder", "Makes garden public"], "The compiler looks for garden.rs."),
  ],
  task: {
    prompt: "Make geometry::square::area(side) reachable from outside and returning side * side.",
    starter: r`mod geometry {
    mod square {
        fn area(side: u32) -> u32 {
            0
        }
    }
}`,
    tests: r`assert_eq!(geometry::square::area(4), 16);
assert_eq!(geometry::square::area(9), 81);`,
    hints: ["Both the inner module and the function need pub."],
    solution: r`mod geometry {
    pub mod square {
        pub fn area(side: u32) -> u32 {
            side * side
        }
    }
}`,
  },
},
{
  id: "collections", num: 8, title: "Collections", icon: "bag-4", parent: "own", doc: BOOK + "ch08-00-common-collections.html",
  sections: [
    { title: "Vectors", points: [
      "Vec<T> is a growable list. Make one with Vec::new() or vec![1, 2].",
      "push adds, pop removes the last item.",
      "v[i] panics if out of range. v.get(i) returns an Option.",
      "You cannot push while holding a reference to an element." ] },
    { title: "Strings", points: [
      "String is growable UTF-8 text.",
      "push_str adds text. format! joins values.",
      "You cannot index with s[0]. Use chars() or bytes()." ] },
    { title: "Hash maps", points: [
      "HashMap<K, V> stores key and value pairs. Import from std::collections.",
      "insert overwrites. get returns Option<&V>.",
      "entry(key).or_insert(value) adds only when missing." ],
      code: r`use std::collections::HashMap;

fn main() {
    let mut count = HashMap::new();
    for word in "a b a".split_whitespace() {
        *count.entry(word).or_insert(0) += 1;
    }
    println!("{}", count["a"]);
}` },
  ],
  quiz: [
    q("What does v.get(10) return on a short vector?", ["None", "It panics", "0", "An empty vector"], "get is the safe lookup."),
    q("Why can't you write s[0] on a String?", ["UTF-8 characters vary in byte length", "Strings are private", "It is too slow to compile", "Strings are read only"], "One character may take several bytes."),
    q("What does entry().or_insert() do?", ["Inserts only if the key is missing", "Always overwrites", "Deletes the key", "Sorts the map"], "It returns a mutable reference to the value."),
    q("Which macro builds a vector?", ["vec!", "list!", "array!", "new!"], "vec![1, 2, 3]."),
  ],
  task: {
    prompt: "word_counts counts how often each word appears (words are separated by whitespace).",
    starter: r`use std::collections::HashMap;

fn word_counts(text: &str) -> HashMap<String, u32> {
    // your code here
    HashMap::new()
}`,
    tests: r`let m = word_counts("to be or not to be");
assert_eq!(m.get("to"), Some(&2));
assert_eq!(m.get("or"), Some(&1));
assert_eq!(m.len(), 4);`,
    hints: ["text.split_whitespace()", "*map.entry(w.to_string()).or_insert(0) += 1;"],
    solution: r`use std::collections::HashMap;

fn word_counts(text: &str) -> HashMap<String, u32> {
    let mut map = HashMap::new();
    for w in text.split_whitespace() {
        *map.entry(w.to_string()).or_insert(0) += 1;
    }
    map
}`,
  },
},
];
