export default String.raw`
# start
## New to programming? Start here
@flow You write source code ~ a compiler translates it ~ machine code ~ the processor runs it ~ you see the result
? A program in plain words
- Imagine giving a very fast but very literal helper a recipe.
- It follows every step exactly and cannot guess what you meant.
- That is why programming languages have strict rules.
~~~text
1. Ask the user for two numbers
2. Add them together
3. Show the answer
~~~
? The same idea written in Rust
- fn main is where the program starts.
- let creates a named box (a variable) holding a value.
- println! shows text on the screen.
~~~
fn main() {
    let first = 2;
    let second = 3;
    let answer = first + second;
    println!("{first} + {second} = {answer}");
}
~~~
? What you need to start
- A computer with Windows, macOS or Linux.
- A text editor. VS Code with the rust-analyzer extension is a popular free choice.
- A terminal and an internet connection for the install.
- Patience: errors are normal, and the Rust compiler explains them.
## Why Rust?
@compare C and C++: fast, manual memory, bugs found while running ~ Java and Python: garbage collector, easier memory, pauses and overhead ~ Rust: fast, ownership rules, bugs found while compiling
? What "memory safe" means
- No use after free: you cannot read a value that has already been dropped.
- No dangling references: a reference always points to live data.
- No data races: two threads cannot change the same data unsynchronised.
- These checks apply to safe Rust. Code inside unsafe is checked by you.
? Where Rust is used
- Operating systems: parts of the Linux kernel and Android.
- Web back ends: services and APIs with low memory use.
- Command line tools: ripgrep, bat and fd.
- WebAssembly: running Rust inside the browser.
## Why Rust?
? Compiled or interpreted: how Rust differs
- An interpreter (Python, JavaScript) reads your code and runs it line by line while the program is running.
- A compiler (Rust, C) reads all of it first and produces a finished program.
- So a mistake on line 50 is found before anything runs in Rust, but only when line 50 runs in an interpreted language.
- The finished Rust program is machine code, so it starts fast and needs no helper program installed.
~~~text
Python:  run -> line 1 ok -> line 2 ok -> ... -> line 50 crashes in front of the user
Rust:    build -> compiler finds the mistake on line 50 -> you fix it -> run
~~~
? How the Rust compiler works
- It reads your source code and checks the syntax (the grammar).
- It checks the data types: you cannot add a number to a word.
- It checks ownership and borrowing: the rules that keep memory safe.
- Only when every check passes does it optimise and write the machine code.
- It is stricter than most compilers. That strictness is what gives Rust its safety and speed.
? A bug Rust stops before it happens
- Here a String is handed to a second variable. The first name can no longer be used.
- In C a similar mistake could crash or open a security hole. In Rust the build stops with an explanation.
~~~text
fn main() {
    let name = String::from("Ferris");
    let other = name;        // ownership moves to other
    println!("{name}");      // ERROR: name was moved
}

error[E0382]: borrow of moved value: name
~~~
? What each kind of program is
- Command line tool: a program you run by typing its name in the terminal. It has no windows. Example: a tool that searches files.
- Web server: a program that waits for browsers to ask for pages and sends them back. Example: the code behind a website.
- Game: a program that redraws the screen many times per second, so speed matters.
- Embedded device: a tiny computer inside a machine, such as a watch or a car part, with very little memory.
- Operating system: the software that runs all other programs on a computer, such as Linux or Android.
## Install
@flow rustup (installer) ~ toolchain: stable ~ rustc + cargo + std ~ your program
? What is rustup?
- The official installer and version manager for Rust.
- Keeps several toolchains side by side.
- Adds extra targets, for example WebAssembly.
~~~text
rustup update            # get the newest stable
rustup show              # list installed toolchains
rustup component add clippy rustfmt
rustup target add wasm32-unknown-unknown
~~~
? What is rustc?
- The Rust compiler. It turns .rs files into a native program.
- Its error messages point at the line and often suggest the fix.
- rustc --explain E0382 prints a long explanation of an error code.
- You rarely call it directly because cargo does it for you.
## Hello, world
@flow main.rs ~ rustc ~ binary file ~ run ~ Hello, world!
? Reading the program line by line
- fn declares a function.
- main is the entry point and takes no arguments here.
- { } holds the body of the function.
- println! formats text and adds a new line.
? Printing values
- {} prints a value in its user-facing form.
- {name} prints a variable by name.
- {:?} prints the debug form.
- {:>6} right-aligns in 6 characters.
~~~
fn main() {
    let name = "crab";
    let n = 7;
    println!("{name} has {n} points");
    println!("{:?} {:>6}", (1, 2), n);
}
~~~
## Hello, Cargo
@tree hello/ ~ Cargo.toml: name, edition, dependencies ~ Cargo.lock: exact versions ~ src/: main.rs ~ target/: build output
? What is Cargo?
- Cargo is Rust's build tool and package manager.
- It downloads dependencies and compiles them in the right order.
- It runs your program, tests and documentation.
- It is installed together with Rust.
? What is Cargo.toml?
- A text file in TOML format that describes your package.
- [package] holds name, version and edition.
- [dependencies] lists the libraries you use.
~~~text
[package]
name = "hello"
version = "0.1.0"
edition = "2024"

[dependencies]
~~~
? Everyday commands
- cargo new name: create a project.
- cargo run: build and run.
- cargo check: fast error check.
- cargo test: run tests.
- cargo add name: add a dependency.
- cargo doc --open: build and open the documentation.
## Crates and crates.io
- A crate is the unit of Rust code that gets compiled.
- crates.io is the public registry of shared crates.
- docs.rs hosts the documentation of published crates.
@flow crates.io registry ~ cargo downloads ~ your Cargo.toml ~ compiled into your program
? Binary and library crates
- A binary crate has a main function and produces a program.
- A library crate offers code for other crates to use.
- A package can contain both.
? Popular crates
- serde: turn data into JSON and back.
- tokio: async runtime.
- clap: command line arguments.
- rand: random numbers.
- axum: web servers.
## The Rust toolbox
- rustfmt formats code in the standard style.
- clippy points out mistakes and better ways to write code.
- rust-analyzer gives completion and errors inside your editor.
@tree Rust toolbox ~ cargo fmt: rustfmt ~ cargo clippy: lints ~ cargo doc: rustdoc ~ editor: rust-analyzer
? When to run which
- While typing: rust-analyzer shows errors.
- Before saving work: cargo fmt.
- Before sharing: cargo clippy and cargo test.
~~~text
cargo fmt
cargo clippy
cargo test
~~~
## Editions and releases
- A new stable version of Rust ships every six weeks.
- Editions are opt-in sets of language changes: 2015, 2018, 2021, 2024.
- Crates of different editions work together.
@flow nightly (every night) ~ beta (6 weeks of testing) ~ stable (what you use)
? Do updates break my code?
- Stable Rust aims to keep old code compiling.
- Changes that could break code wait for a new edition.
- cargo fix --edition helps move a project to a newer edition.

# guess
## Reading input
@flow keyboard ~ stdin ~ read_line(&mut guess) ~ String in memory
? Why &mut guess?
- read_line writes into your String instead of returning a new one.
- &mut lends it with permission to change it.
- It appends, so clear the String before reusing it.
? The Result from read_line
- Ok holds the number of bytes read.
- Err holds what went wrong.
- expect stops the program with your message on Err.
~~~
use std::io;

fn main() {
    let mut name = String::new();
    io::stdin().read_line(&mut name).expect("could not read");
    println!("Hi {}", name.trim());
}
~~~
## Crates
@flow cargo add rand ~ Cargo.toml updated ~ cargo build downloads ~ use rand in code
? Version numbers
- Versions look like major.minor.patch.
- "0.9" means any compatible 0.9.x release.
- Cargo.lock keeps the exact version until you run cargo update.
? Using a random number
- rand is not part of the standard library.
- The function names change between major versions, so read the docs for yours.
~~~text
// with rand 0.9
let secret = rand::random_range(1..=100);
~~~
## Parse and compare
@loop read the guess ~ trim and parse ~ compare with secret ~ too small or too big: try again
? Handling bad input without crashing
- match on the Result from parse.
- On Err, use continue to ask again.
- continue skips to the next turn of the loop.
~~~
fn main() {
    for text in ["abc", "7"] {
        let n: u32 = match text.trim().parse() {
            Ok(n) => n,
            Err(_) => continue,
        };
        println!("got {n}");
    }
}
~~~

# basics
## Variables
@compare let: cannot change, can be shadowed ~ let mut: can change, same type ~ const: needs a type, fixed at compile time
? Why immutable by default?
- Readers know the value will not change under them.
- The compiler can catch accidental changes.
- You opt in to change with mut, so it is visible.
? Shadowing or mut?
- Shadowing creates a new variable and may change the type.
- mut changes the same variable and keeps the type.
~~~
fn main() {
    let spaces = "   ";
    let spaces = spaces.len(); // new type: fine with shadowing
    println!("{spaces}");
}
~~~
## Data types
@tree types ~ scalar: integer, float, bool, char ~ compound: tuple, array
? Integer sizes
- The number is the width in bits: u8 holds 0 to 255.
- i means signed, u means unsigned.
- usize matches the pointer size and is used for indexing.
- Overflow panics in debug builds and wraps in release builds.
- checked_add returns None instead of overflowing.
~~~
fn main() {
    let a: u8 = 250;
    println!("{:?} {}", a.checked_add(10), a.wrapping_add(10));
}
~~~
? Tuples and arrays
- Read a tuple with .0 and .1, or destructure it.
- An array type is written [type; length].
- [0; 5] makes five zeros.
~~~
fn main() {
    let (x, y) = (3, 4);
    let zeros = [0; 5];
    println!("{x} {y} {}", zeros.len());
}
~~~
## Functions and comments
@flow arguments ~ function body ~ last expression ~ returned value
? Statements and expressions
- A statement does something and gives no value: let x = 1;
- An expression produces a value: x + 1 or a block.
- Adding ; turns an expression into a statement.
~~~
fn area(w: u32, h: u32) -> u32 {
    w * h // no semicolon: this is returned
}

fn main() {
    println!("{}", area(3, 4));
}
~~~
## Control flow
@loop check the condition ~ run the body ~ update the value
? Which loop should I use?
- for: you have a range or a collection.
- while: you repeat until a condition changes.
- loop: you repeat until you decide to break.
? Loop labels
- A label names a loop: 'outer.
- break 'outer leaves that loop from inside another.
~~~
fn main() {
    'outer: for x in 1..5 {
        for y in 1..5 {
            if x * y == 6 {
                println!("{x} {y}");
                break 'outer;
            }
        }
    }
}
~~~

# own
## The three rules
@flow value created ~ one owner holds it ~ owner leaves scope ~ memory freed
? Stack and heap
- Stack: fixed size values, very fast, last in first out.
- Heap: data whose size can grow, reached through a pointer.
- Ownership mainly decides who frees heap data.
? Drop at the end of scope
- Rust calls drop automatically at the closing brace.
- No garbage collector and no manual free.
~~~
fn main() {
    {
        let s = String::from("temporary");
        println!("{s}");
    } // s is dropped here
}
~~~
## Move, clone, copy
@memory s1 (moved into s2) => none ~ s2 = s1: ptr, len 2 => h i ~ s3 = s2.clone() => h i (a second copy)
? What a move really does
- The pointer, length and capacity are copied to the new name.
- The heap data is not copied.
- The old name is disabled so memory is not freed twice.
? Moves into and out of functions
- Passing a String to a function moves it.
- Returning it moves it back.
- Borrow instead when you only need to look.
~~~
fn take(s: String) -> usize {
    s.len()
}

fn main() {
    let a = String::from("abc");
    let n = take(a); // a is gone after this
    println!("{n}");
}
~~~
## References and borrowing
@compare &T: read only, many at once ~ &mut T: read and write, only one at a time
? The error you will meet
- You cannot change a value while a read borrow is still in use.
- A borrow ends after its last use, not at the end of the block.
~~~
fn main() {
    let mut s = String::from("a");
    let r = &s;
    println!("{r}"); // last use of r
    s.push('b');     // allowed now
    println!("{s}");
}
~~~
## Slices
@memory word: ptr, len 4 => points at "rust" inside "rustacean" ~ s: ptr, len 9 => r u s t a c e a n
? Array slices
- &a[1..3] borrows items 1 and 2.
- Functions taking &[i32] accept arrays and vectors.
~~~
fn main() {
    let a = [1, 2, 3, 4];
    let middle: &[i32] = &a[1..3];
    println!("{middle:?}");
}
~~~

# structs
## Defining structs
@tree Hero ~ name: String ~ hp: u32 ~ alive: bool
? Three kinds of struct
- Named fields: the usual kind.
- Tuple struct: fields by position.
- Unit struct: no data, useful for traits.
~~~
struct User { name: String, age: u8 }
struct Rgb(u8, u8, u8);
struct Marker;

fn main() {
    let u = User { name: "Mia".into(), age: 20 };
    let c = Rgb(1, 2, 3);
    let _m = Marker;
    println!("{} {} {}", u.name, u.age, c.0 + c.1 + c.2);
}
~~~
## Printing
@flow struct value ~ derive(Debug) ~ {:?} ~ readable text
? What derive means
- derive asks the compiler to write the trait code for you.
- Common ones: Debug, Clone, Copy, PartialEq, Default.
~~~
#[derive(Debug, Clone, PartialEq, Default)]
struct Score { value: u32 }

fn main() {
    let a = Score::default();
    println!("{a:#?} {}", a == a.clone());
}
~~~
## Methods
@tree impl Hero ~ new(): builds one ~ &self: reads ~ &mut self: changes ~ self: consumes
? Automatic referencing
- hero.hit(5) works even when hit needs &mut self.
- Rust adds & or &mut for you on method calls.
- The variable must be mut for a &mut self method.

# enums
## Enums
@tree Message ~ Quit: no data ~ Move: x and y ~ Write: String ~ Color: three numbers
? One type, many shapes
- A function that takes Message accepts every variant.
- Memory is sized for the largest variant plus a tag.
~~~
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
}

fn run(m: Message) {
    match m {
        Message::Quit => println!("bye"),
        Message::Move { x, y } => println!("to {x},{y}"),
        Message::Write(t) => println!("{t}"),
    }
}

fn main() {
    run(Message::Move { x: 1, y: 2 });
    run(Message::Write("hi".into()));
    run(Message::Quit);
}
~~~
## Option
@tree Option<T> ~ Some(T): there is a value ~ None: nothing there
? Handy Option methods
- unwrap_or(default): value or a fallback.
- map: change the value if present.
- is_some and is_none: just check.
- ? works inside functions that return Option.
~~~
fn main() {
    let v = [10, 20];
    let doubled = v.get(1).map(|n| n * 2).unwrap_or(0);
    println!("{doubled}");
}
~~~
## match
@flow value ~ try first arm ~ try next arm ~ first fit runs
? Match is an expression
- Each arm gives a value and all must have the same type.
- A missing case is a compile error, so new variants are never forgotten.
## if let and let else
@compare if let: run a block when it fits ~ let else: keep going when it fits or leave
? Choosing
- Use if let for an optional extra step.
- Use let else to handle the bad case early and avoid nesting.

# modules
## Packages and crates
@tree package ~ Cargo.toml ~ src/lib.rs: library crate ~ src/main.rs: binary crate ~ src/bin/: more binaries
? Limits
- A package has at most one library crate.
- It can have many binary crates.
- cargo run --bin name picks one.
## Modules and privacy
@tree crate ~ mod front: pub fn greet, fn secret ~ mod back: pub struct Order
? Privacy rules
- Children can see private items of their parents.
- Parents need pub to see into children.
- pub(crate) means visible anywhere in this crate only.
~~~
mod shop {
    pub struct Item {
        pub name: &'static str,
        cost: u32,
    }
    impl Item {
        pub fn new(name: &'static str) -> Self {
            Item { name, cost: 5 }
        }
        pub fn cost(&self) -> u32 {
            self.cost
        }
    }
}

fn main() {
    let i = shop::Item::new("pen");
    println!("{} {}", i.name, i.cost());
}
~~~
## Paths and use
@flow crate ~ bank ~ account ~ open()
? use tips
- Import the parent module for functions: account::open().
- Import the type itself for structs and enums.
- Group with braces.
~~~
use std::collections::{BTreeMap, HashSet};
use std::fmt::Result as FmtResult;

fn show() -> FmtResult {
    Ok(())
}

fn main() {
    let _a: BTreeMap<u8, u8> = BTreeMap::new();
    let _b: HashSet<u8> = HashSet::new();
    println!("{:?}", show());
}
~~~
## Files
@tree src/ ~ main.rs: mod garden; ~ garden.rs: mod plants; ~ garden/plants.rs
? Common mistake
- mod is not like include or import.
- Declare each module once in its parent.
- Everywhere else, reach it with use.

# collections
## Vectors
@memory v: ptr, len 3, capacity 4 => 1 2 3 and one free slot
? Capacity
- When full, the vector moves to a bigger block.
- That is why a reference to an element blocks push.
- Vec::with_capacity(n) reserves room in advance.
~~~
fn main() {
    let mut v = Vec::with_capacity(4);
    v.extend([3, 1, 2]);
    v.sort();
    println!("{v:?} {}", v.contains(&2));
}
~~~
## Strings
@compare String: owned, can grow, on the heap ~ &str: borrowed view, fixed length
? Characters and bytes
- len() counts bytes, not letters.
- chars() walks Unicode scalar values.
- A visible symbol may be made of several chars.
~~~
fn main() {
    let s = format!("{}-{}", "héllo", 1);
    println!("{} {}", s.len(), s.chars().count());
}
~~~
## Hash maps
@tree HashMap ~ "red": 10 ~ "blue": 50
? Ownership and order
- Owned keys such as String are moved into the map.
- Iteration order is random. Use BTreeMap for sorted keys.
~~~
use std::collections::BTreeMap;

fn main() {
    let mut m = BTreeMap::new();
    m.insert("b", 2);
    m.insert("a", 1);
    for (k, v) in &m {
        println!("{k}={v}");
    }
}
~~~
`;
