export default String.raw`
# program | programs
: A list of instructions that tells a computer what to do, step by step.
- Examples: a calculator app, a game, the code behind a website.
- A computer does exactly what the instructions say, nothing more and nothing less.
- You write programs in a programming language.
@flow You write instructions ~ the computer follows them one by one ~ you see a result
~~~text
A program in plain words:
1. Ask the user for two numbers
2. Add them together
3. Show the answer
~~~

# C and C++ | =C++ | =C
: Older, very fast languages used for operating systems, games and browsers.
- You manage memory by hand, so small mistakes become crashes and security holes.
- Rust aims for the same speed with the compiler checking memory for you.

# source code
: The text of a program, written by a person in a programming language.
- Saved in plain text files. Rust source files end in .rs.
- People can read it. A processor cannot.
- A compiler or an interpreter turns it into something the computer can run.
@flow main.rs: the source code you write ~ compiler ~ a program file the computer can run

# programming language | programming languages | language
: A set of words and rules for writing instructions that a computer can understand.
- Like human languages, each one has its own grammar, called syntax.
- Examples: Rust, Python, JavaScript, C, Java.
- Languages make different trade-offs between speed, safety and how easy they are to learn.
@compare Python: easy to start, slower to run ~ C: very fast, easy to make memory mistakes ~ Rust: very fast and checks memory safety

# syntax
: The grammar rules of a language: where the brackets, semicolons and keywords must go.
- A syntax error means the code is written in a way the language does not allow.
- Example: forgetting the closing brace } of a function.
- The compiler reports syntax errors with the line number.

# machine code | native code | native machine code
: The 1s and 0s that a processor understands and runs directly.
- Each family of processors (Intel, AMD, Apple, ARM) has its own machine code.
- Nobody writes it by hand. A compiler produces it from source code.
- "Compiles to native machine code" means the result runs straight on the processor with no helper program in between. That is why it is fast.
@flow Source code ~ compiler ~ machine code: 1s and 0s ~ processor runs it directly
~~~text
Source code:   let total = 2 + 3;
Machine code:  a long list of numbers such as 10110000 00000101 ...
~~~

# processor | CPU
: The chip in a computer that actually carries out instructions.
- It does very simple steps (add, move, compare) billions of times per second.
- It only understands machine code.
- Modern CPUs have several cores that can work on different tasks at the same time.

# memory | RAM
: The computer's short-term workspace where running programs keep their data.
- Fast, but temporary: it is cleared when the program ends or the computer turns off.
- Every variable, piece of text and list your program uses lives in memory.
- Memory is limited, so a program must give it back when it is finished with it.
@compare Memory (RAM): fast, temporary, holds data while a program runs ~ Disk (SSD): slower, permanent, holds files and installed programs

# memory safe | memory safety
: Code that can never read, write or reuse memory it should not touch.
- Memory mistakes cause crashes and security holes that attackers can use.
- Common mistakes: using data after it was freed, reading past the end of a list, two threads changing the same data.
- Rust checks the rules while compiling, so these bugs cannot happen in safe Rust code.
@compare Memory unsafe (C and C++ mistakes): the program can read freed memory or go past a list's end ~ Memory safe (Rust): the compiler refuses to build the program until the mistake is fixed
~~~text
Dangerous in C, rejected by Rust:
  free the memory
  then read it anyway     <- reads garbage or crashes
~~~

# dangling pointer | dangling reference
: A pointer or reference to data that has already been freed.
- Using it is a classic memory bug.
- Rust's borrow checker and lifetimes make it impossible in safe code.

# buffer overflow
: Writing past the end of a block of memory, over data that belongs to something else.
- A major source of security holes in C and C++.
- Rust checks list positions, so going past the end stops the program instead of corrupting memory.

# garbage collector | garbage collection | GC
: A helper that runs next to a program and automatically frees memory nobody uses any more.
- Used by Java, Python, JavaScript, Go and C#.
- Convenient: you never free memory yourself.
- The cost is extra CPU and memory, and short pauses while it cleans up.
- Rust has no garbage collector. Ownership rules decide at compile time when memory is freed.
@compare Manual (C): you free memory yourself, fast but easy to get wrong ~ Garbage collector (Java Python Go): a helper frees it for you, safe but costs time and memory ~ Rust ownership: the compiler places the free in the right spot with no runtime cost

# compiler | compile | compiles | compiled | compiling | compilation
: A program that translates source code into machine code and checks it for mistakes on the way.
- It runs once, before your program runs, when you build it.
- If it finds an error you get a message with the line number, and often a suggestion. No program is produced until it is fixed.
- The result is a file you can run as many times as you like without the compiler.
@flow Source code ~ compiler checks and translates ~ errors? fix them and try again ~ executable file ~ run it

# interpreter
: A program that reads source code and runs it line by line while the program is running.
- Python and JavaScript are usually run this way.
- Easy to start because there is no build step. Slower to run, and many mistakes only appear when that line runs.
@compare Interpreter (Python and JavaScript): reads and runs line by line, mistakes appear while running ~ Compiler (Rust and C): translates everything first, mistakes appear before running

# Rust compiler | rustc
: The Rust compiler is called rustc. It is stricter than most compilers, and that is the point.
- It checks types, ownership and borrowing before it produces any program.
- Its error messages show the line, explain the problem and often suggest the fix.
- You rarely run it directly. Cargo runs it for you.
@flow Read your source code ~ check the syntax ~ check the data types ~ check ownership and borrowing ~ optimise the code ~ write machine code
@compare Interpreted languages (Python JavaScript): no checks until a line runs ~ Virtual machine languages (Java C#): compile to bytecode then a runtime and garbage collector run it ~ Rust: compiles to native machine code after proving memory safety

# bug | bugs
: A mistake in a program that makes it behave wrongly.
- Three kinds: syntax errors (not valid code), logic errors (valid code, wrong answer) and crashes.
- Rust's compiler catches a large group of bugs before the program ever runs.

# crash | crashes
: When a program stops suddenly because of a serious problem.
- In many languages a memory mistake can corrupt data silently and crash later.
- In Rust a problem it cannot fix becomes a panic that stops the program with a clear message.

# runtime | run time | at runtime
: The time while a program is running, as opposed to compile time.
- Also the name for extra helper code that runs with your program, such as a garbage collector.
- Rust has almost no runtime, so programs start fast and stay small.
@compare Compile time: you build the program and compiler errors appear ~ Runtime: the program runs and crashes or wrong answers appear

# operating system | operating systems | OS
: The main software of a computer that manages the hardware and runs other programs, such as Windows, macOS, Linux and Android.
- It controls memory, files, the screen and the network.
- It has to be extremely fast and reliable, so it is written in C, C++ and now partly in Rust.
@tree Operating system ~ Kernel: talks to the hardware ~ Drivers: control screens keyboards and disks ~ Your programs: run on top of it

# terminal | command line | command prompt | shell
: A text window where you type commands instead of clicking buttons.
- Windows: PowerShell or Command Prompt. macOS and Linux: Terminal.
- Commands you will meet: cd (change folder), ls or dir (list files), cargo run.
- Programmers use it daily because commands can be repeated and automated.
~~~text
$ cargo new hello     # make a project
$ cd hello            # go into its folder
$ cargo run           # build and run it
~~~

# command line tool | command line tools | command-line tools | command-line tool | CLI
: A program you start by typing its name in the terminal. It has no windows or buttons.
- Examples: git (saves versions of your code), ripgrep (fast text search) and cargo.
- Quick to build, so they are great first projects.
@flow You type: tool and options ~ the tool runs ~ text appears in the terminal
~~~text
$ rg "fn main" src/     # ripgrep: search for text inside files
~~~

# web server | web servers | server
: A program that waits for requests from browsers and sends back pages or data.
- When you open a website, your browser (the client) asks a server and the server answers.
- A server handles many users at once, so speed and safety matter.
@flow Browser asks: GET /home ~ web server receives the request ~ finds or builds the page ~ sends the response ~ browser shows it

# embedded device | embedded devices | embedded
: A small computer built into another machine: a watch, a car, a washing machine or a drone.
- Very little memory and power, and sometimes no operating system.
- A garbage collector is too heavy there. Rust's small, predictable programs fit well.

# WebAssembly | wasm
: A format that lets code written in languages like Rust run inside the browser at near-native speed.
- Compile Rust to WebAssembly, then call it from JavaScript.
- Used for games, image tools and other heavy work on web pages.

# library | libraries
: Ready-made code that you use in your own program so you do not write everything from scratch.
- Examples: code to read JSON, draw graphics or talk to a database.
- In Rust a library is shared as a crate.

# crate | crates
: Rust's word for a unit of code: either a program or a library.
- A package (a project folder with Cargo.toml) contains one or more crates.
@tree Crate ~ Binary crate: has a main function and becomes a program ~ Library crate: code that other crates use

# crates.io | registry
: The public website where Rust libraries are shared.
- cargo downloads from it when you list a dependency.
- docs.rs shows the documentation of every published crate.
@flow An author publishes a crate ~ crates.io stores it ~ cargo downloads it ~ you use it in your code

# dependency | dependencies
: A library that your project needs in order to work.
- Listed under [dependencies] in Cargo.toml.
- cargo downloads them and compiles them for you.
- cargo add rand adds one.

# package manager
: A tool that downloads, installs and updates libraries for you.
- Cargo for Rust, npm for JavaScript, pip for Python.

# Cargo | cargo
: Rust's build tool and package manager. It is installed together with Rust.
- Creates projects, downloads libraries, compiles, runs tests and builds documentation.
- You will use it for almost everything.
@tree cargo ~ cargo new: start a project ~ cargo run: build and run ~ cargo check: find errors quickly ~ cargo test: run the tests ~ cargo add: add a library

# rustup
: The official installer and updater for Rust.
- Installs rustc and cargo and keeps them up to date.
- rustup update gets the newest stable version.

# Cargo.toml | TOML
: The settings file of a Rust project, written in a simple format called TOML.
- [package] holds the name, version and edition.
- [dependencies] lists the libraries you use.
~~~text
[package]
name = "hello"
version = "0.1.0"
edition = "2024"

[dependencies]
rand = "0.9"
~~~

# executable | executable file | binary file
: A file that you can run, such as an .exe file on Windows.
- It is the result of compiling and linking your program.
- Rust puts it in the target folder.

# build | builds | building
: Turning source code into a runnable program.
- cargo build compiles your code and every library it uses.
- cargo build --release gives a slower to build, faster to run version.

# linker
: A tool that joins compiled pieces of code into one executable file.
- cargo and rustc call it for you.

# rust-analyzer
: A helper in your code editor that shows errors, suggestions and documentation while you type.

# linter | clippy
: A tool that reads your code and warns about mistakes and better ways to write it.
- Rust's linter is called clippy: run cargo clippy.

# formatter | rustfmt
: A tool that lays out your code in the standard style.
- Rust's formatter is called rustfmt: run cargo fmt.
- Everyone's code then looks the same, which makes it easier to read.

# variable | variables
: A named box in memory that holds a value.
- Create one with let: let age = 20;
- You use the name later to read the value.
@memory age: 20 => none ~ name: pointer => the text Ferris
~~~
fn main() {
    let age = 20;
    let name = "Ferris";
    println!("{name} is {age}");
}
~~~

# immutable | immutability
: Cannot be changed after it is set.
- Rust variables are immutable by default.
- It stops accidental changes and makes code easier to follow.
- Add mut to allow changes.

# mutable | mut
: Allowed to change.
- Write let mut score = 0; to be able to change score later.
~~~
fn main() {
    let mut score = 0;
    score += 10;
    println!("{score}");
}
~~~

# shadowing
: Declaring a new variable with the same name as an earlier one. The new one hides the old one.
- Unlike mut, it can even change the type.
~~~
fn main() {
    let x = "5";
    let x: i32 = x.parse().unwrap();
    println!("{}", x + 1);
}
~~~

# data type | data types | types
: The kind of value something is: a whole number, a decimal, text, true or false.
- Rust checks types while compiling, so you cannot add a number to a word by mistake.
@tree Data types ~ Scalar: integer float bool char ~ Compound: tuple array

# integer | integers
: A whole number with no decimal part, like 7 or -3.
- Types: i32 (signed, can be negative) and u32 (unsigned, zero or more). The number is the size in bits.
- i32 is the default.

# floating point | float | floats
: A number with a decimal part, like 3.14.
- Types: f32 and f64. f64 is the default.

# boolean | bool
: A value that is either true or false.
- Used in conditions: if score > 10 { ... }

# char | character
: One single character such as 'a' or '7'. Written in single quotes.
- A Rust char can hold any Unicode character, including emoji.

# string | strings | =String | text
: Text. Rust has two main kinds.
- &str is a borrowed view of text that already exists, like "hello" in your code.
- String is owned text that can grow and change.
@compare String: owned and growable, lives on the heap ~ &str: a borrowed view that cannot grow

# tuple | tuples
: A fixed group of values that can have different types.
- Written (1, "a", true). Read with .0 .1 .2.
~~~
fn main() {
    let player = ("Ferris", 3);
    println!("{} has {} lives", player.0, player.1);
}
~~~

# array | arrays
: A fixed-size list where every item has the same type.
- Written [1, 2, 3]. Its length cannot change.
- Use a vector for a list that can grow.

# function | functions
: A named, reusable block of code that can take inputs and give back a result.
- Declared with fn. main is the function where every program starts.
@flow call add(2, 3) ~ the function body runs ~ the result 5 comes back
~~~
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    println!("{}", add(2, 3));
}
~~~

# expression | expressions
: Code that produces a value, such as 2 + 3 or a block ending without a semicolon.
- The last expression of a function is its return value.

# statement | statements
: An instruction that does something but produces no value, such as let x = 5;
- Statements end with a semicolon.

# scope
: The part of the code where a name exists.
- A variable exists from where it is created until the closing brace of its block.
- When it leaves scope, Rust cleans it up.

# loop | loops
: Code that repeats.
- for: go through a range or a list. while: repeat while something is true. loop: repeat until you break.
@loop check the condition ~ run the body ~ go back to the start
~~~
fn main() {
    for i in 1..=3 {
        println!("round {i}");
    }
}
~~~

# ownership | owner
: Rust's rule that every value has exactly one owner, and the value is freed when the owner goes away.
- This is how Rust manages memory without a garbage collector.
- Assigning or passing a value to another name can move ownership.
@flow A value is created ~ one variable owns it ~ the owner leaves scope ~ the memory is freed automatically

# move | moves | moved
: Handing ownership of a value to another name. The old name can no longer be used.
- Prevents two owners freeing the same memory.
- Simple numbers are copied instead of moved.
@memory s1: moved and unusable => none ~ s2: now the owner => the text hi

# borrow | borrows | borrowed | borrowing | borrow checker
: Letting code use a value without taking ownership. You borrow with &.
- Many readers (&) at once, or one writer (&mut), never both.
- The borrow checker is the part of the compiler that enforces this.
@compare &value: read only, many at the same time ~ &mut value: read and change, only one at a time

# reference | references
: A way to point at a value without owning it. Written &value.
- Always valid: Rust never lets a reference outlive the value it points to.

# slice | slices
: A view of part of a list or text, without copying it.
- &text[0..4] is the first four bytes of text.
@memory word: pointer and length 4 => the first 4 letters of the longer text

# stack
: A fast, organised area of memory for values whose size is known, such as numbers.
- Last in, first out, like a pile of plates.
- Freed automatically when a function ends.
@compare Stack: fixed size values, very fast, cleaned up automatically ~ Heap: values that can grow, reached through a pointer, slower

# heap
: A larger area of memory for data that can grow or whose size is not known in advance, such as a String.
- You reach it through a pointer.
- Someone must free it. In Rust the owner does that when it leaves scope.
@memory name: pointer, length, capacity => the letters of the text on the heap

# pointer | pointers
: A value that holds the address of another value in memory.
- Like a page number that tells you where to find the data.
- Rust references and Box are safe pointers.

# struct | structs
: A custom type that groups named fields together.
@tree struct Player ~ name: String ~ health: u32 ~ alive: bool
~~~
struct Player {
    name: String,
    health: u32,
}

fn main() {
    let p = Player { name: String::from("Ferris"), health: 100 };
    println!("{} {}", p.name, p.health);
}
~~~

# method | methods
: A function that belongs to a type and is called with a dot: player.heal().
- Written inside an impl block. The first parameter is self.

# enum | enums | enumeration
: A type that can be exactly one of several named variants.
- Each variant can carry its own data.
@tree enum Shape ~ Circle: radius ~ Square: side ~ Point: nothing

# =Option
: A type for "maybe a value". Either Some(value) or None.
- Rust has no null, so you must handle the empty case.
@tree Option<T> ~ Some(T): there is a value ~ None: nothing there

# null
: A special "nothing" value that many languages allow in any variable.
- Using it by mistake causes famous crashes.
- Rust has no null. It uses Option instead.

# match | match expression
: Compares a value against several patterns and runs the first one that fits.
- It must cover every possible case, so you cannot forget one.
@flow value ~ check the first pattern ~ check the next pattern ~ the first fit runs

# pattern | patterns
: A shape that a value is compared with, like 1 | 2, Some(x) or (a, b).
- Used in match, if let, let and function parameters.
- Patterns can pull values out of the thing they match.

# module | modules
: A named box that groups related code and controls what is public.
- Declared with mod. Items are private unless marked pub.
@tree crate ~ mod shop: pub fn buy ~ mod bank: pub fn pay

# vector | vectors | =Vec
: A growable list of values of the same type, written Vec<T>.
- Make one with vec![1, 2, 3]. Add with push.
@memory v: pointer, length 3, capacity 4 => 1 2 3 and one free slot

# hash map | =HashMap
: A collection that stores key and value pairs and finds a value quickly by its key.
- Like a phone book: look up a name, get a number.
@tree HashMap ~ "red": 10 ~ "blue": 50

# panic | panics | panic!
: What Rust does when a problem cannot be recovered: print a message and stop the thread.
- Examples: indexing past the end of a list, unwrap on None.
@flow something impossible happens ~ panic! prints a message ~ the program stops

# =Result
: A type for "worked or failed". Either Ok(value) or Err(error).
- Lets the caller decide how to react to failures.
@tree Result<T, E> ~ Ok(T): it worked ~ Err(E): why it failed

# error handling
: Deciding what your program does when something goes wrong, such as a missing file.
- Rust uses Result for expected failures and panic for bugs.

# generics | generic
: Code written once that works with many types. Written <T>.
- Vec<i32> and Vec<String> come from one generic Vec<T>.
@flow write the code once with T ~ the compiler creates a version for each type you use

# trait | traits
: A set of behaviour that types can promise to have. Similar to an interface.
@tree trait Speak ~ Dog implements it ~ Cat implements it ~ any type with Speak can be used

# trait object | dyn
: A value of any type that implements a trait, chosen while the program runs. Written Box<dyn Trait>.
- Lets one list hold different types.
- Slightly slower than generics.

# lifetime | lifetimes
: How long a reference is valid. Rust checks that no reference outlives its data.
- Written 'a. Usually the compiler works them out for you.
@flow data is created ~ a reference borrows it ~ the reference is last used ~ the data is dropped

# test | tests | automated tests | unit test
: Code that checks other code gives the right answer.
- Mark with #[test] and run with cargo test.
@flow write the test ~ cargo test runs it ~ pass or fail is reported

# closure | closures
: A small unnamed function you can store in a variable. Written |x| x + 1.
- It can use variables from the place where it was created.

# iterator | iterators
: Something that gives you items one at a time.
- Chain steps like filter and map, then finish with collect or sum.
@flow a list ~ filter ~ map ~ collect into a new list

# zero-cost abstraction
: High-level code that is compiled so well that it runs as fast as hand-written low-level code.
- Iterator chains are an example.

# smart pointer | smart pointers
: A pointer that also owns its data and has extra abilities, such as cleaning up.
- Examples: Box, Rc, Arc.

# =Box
: Puts a value on the heap and keeps a pointer to it on the stack.
- Needed for types that would otherwise have infinite size, and for trait objects.

# =Rc
: A reference-counted pointer that lets several owners share one value in a single thread.
- The value is freed when the last owner is gone.

# =Arc
: Like Rc but safe to share between threads.
- A stands for atomic.

# thread | threads
: A separate path of execution. A program can run several at the same time.
@flow main thread starts workers ~ workers run at the same time ~ join waits for them to finish

# =Mutex
: A lock that lets only one thread use some data at a time.
- Lock it, use the data, and the lock opens again when the guard is dropped.
@loop a thread asks for the lock ~ it uses the data ~ it lets go of the lock

# data race
: Two threads using the same data at the same time with at least one changing it.
- Causes unpredictable bugs in other languages. Rust does not compile code that could do it.

# async | await | future | futures
: A way to start work that takes time, such as downloading, and let other work run while waiting.
- An async function returns a future. .await waits for its result without blocking the thread.
- Needs a runtime such as tokio.
@flow call an async function ~ you get a future ~ .await waits for it ~ the result arrives

# unsafe
: A block where you promise Rust that you are following the memory rules yourself.
- Needed for a few low-level tasks.
- Keep it small and wrap it in safe code.

# macro | macros
: Code that writes other code. Called with a ! after the name, like println!
- Can take any number of arguments, which normal functions cannot.

# edition | editions
: A set of language changes you opt in to with edition = "2024" in Cargo.toml.
- Old and new editions work together in one project.

# API
: The set of functions and types a piece of code offers for other code to use.
- A web API lets programs ask a server for data.

# HTTP
: The language browsers and servers use to talk. A request asks, a response answers.
~~~text
GET /home HTTP/1.1          <- request line
HTTP/1.1 200 OK             <- response status
~~~

# TCP
: The network protocol that carries data reliably between two computers, in order.
- HTTP is sent over TCP.

# JSON
: A text format for data written as keys and values, for example {"name": "Ferris"}.
- Used by almost every web API.
`;
