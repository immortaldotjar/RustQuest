// Terms added with the roadmap chapters (same format as glossary-text.ts).
export default String.raw`
# HashSet | hash set | hash sets
: A collection that holds each value once, with no order.
- insert says whether the value was new.
- contains is fast on average.
- Offers union, intersection and difference.
@tree HashSet ~ each value once ~ no order ~ fast contains

# BTreeMap | BTreeSet | ordered map
: A map or set that keeps its keys in sorted order.
- Operations take O(log n) time.
- range(a..b) returns the keys inside a range.
- Keys must be comparable (Ord).
@compare HashMap: no order, fastest on average ~ BTreeMap: sorted, supports ranges

# BinaryHeap | binary heap | priority queue
: A collection where pop always gives back the biggest item.
- push and pop are O(log n). peek is O(1).
- Wrap values in Reverse to get the smallest first.
- Used for schedulers and shortest path search.
@flow push items in any order ~ the heap keeps the biggest on top ~ pop returns it

# VecDeque | queue | queues
: A double-ended queue stored as a ring buffer: fast to add and remove at both ends.
- push_back and pop_front make a first in, first out queue.
- A Vec is a better stack, a VecDeque is a better queue.
@compare Stack (Vec): last in, first out ~ Queue (VecDeque): first in, first out

# linked list | LinkedList
: A list where each item points to the next one, so the items are not stored side by side.
- Adding at the ends is quick, but walking the list is slow.
- A Vec or VecDeque is usually faster.
@memory head: pointer => 10 then pointer ~ node: pointer => 20 then pointer ~ node: pointer => 30 then the end

# RwLock | read-write lock
: A lock that lets many readers in at once, or one writer on its own.
- read() and write() return guards that unlock when dropped.
- Good when reads are common and writes are rare.
@compare Mutex: one thread at a time ~ RwLock: many readers or one writer

# atomic | atomics | atomic type | atomic types
: A number or flag that threads can change safely without a lock.
- Types such as AtomicUsize and AtomicBool use special processor instructions.
- Methods: load, store, fetch_add and compare_exchange.
- An Ordering argument says what other threads may see.
@flow thread A: fetch_add(1) ~ one indivisible step ~ thread B sees the new value

# memory ordering | Ordering | memory barrier
: Rules for when one thread's changes become visible to another.
- Relaxed: only the value itself is guaranteed.
- Acquire and Release: pass data from one thread to another.
- SeqCst: one global order. It is the safest choice.
@compare Relaxed: just the value ~ Acquire and Release: publish data ~ SeqCst: one global order

# declarative macro | declarative macros | macro_rules | macro_rules!
: A macro written with macro_rules! that matches patterns of code and expands them into new code.
- Fragments such as expr and ident say what each piece must be.
- Repeats are written $( ... ),*.
@flow call: square!(3) ~ matching rule found ~ code written from the template ~ compiled

# procedural macro | procedural macros | proc macro | proc macros
: A macro written as a Rust function that turns tokens into new tokens.
- Lives in its own crate marked proc-macro = true.
- Kinds: derive, attribute and function-like.
- syn parses the input and quote writes the output.
@tree Procedural macros ~ derive ~ attribute ~ function-like

# derive | derive macro | derive macros | =derive
: An attribute that writes a trait implementation for your type.
- #[derive(Debug, Clone, PartialEq)] uses built-in ones.
- Crates such as Serde add their own.
~~~
#[derive(Debug, Clone)]
struct Point {
    x: i32,
}

fn main() {
    println!("{:?}", Point { x: 1 }.clone());
}
~~~

# DSL | domain specific language | domain specific languages | domain-specific language
: A small language built for one job, often written inside Rust with macros.
- vec! and println! are tiny examples.
- Short to write, but errors can be harder to read.

# mock | mocks | mocking
: A fake stand-in for a real dependency such as a clock, database or network, used in a test.
- Rust code depends on a trait and a test passes in a fake that implements it.
- mockall can write the fake for you.
@flow code uses a trait ~ the program passes the real thing ~ the test passes a fake

# property-based testing | property test | property tests | proptest
: Testing a rule that should hold for every input, using many random inputs.
- A failing input is shrunk to the smallest example.
- Crates: proptest and quickcheck.
@loop make a random input ~ check the rule ~ repeat, or shrink a failure

# benchmark | benchmarks | benchmarking | Criterion
: A repeatable measurement of how fast code runs.
- Criterion is the standard crate and shows statistics.
- Always measure a --release build.
@flow write a benchmark ~ cargo bench ~ read the mean time and change

# rustdoc | doc test | doc tests | documentation comment | documentation comments
: The tool that turns /// comments into HTML documentation.
- cargo doc builds the pages.
- Code blocks in the comments run as tests.
@flow /// comments ~ rustdoc ~ HTML pages ~ docs.rs

# debugger | debuggers | gdb | lldb | rust-gdb | rust-lldb
: A tool that pauses a running program so you can step through it and look at values.
- rust-gdb and rust-lldb add Rust-aware printing.
- Set a breakpoint, run, step and print.
@flow set a breakpoint ~ run ~ step line by line ~ print a value

# REPL
: A prompt where you type code and see the result at once. Rust has none built in.
- Use the Rust Playground in a browser, or the evcxr tool.

# Rust Playground | Playground
: A website, play.rust-lang.org, that compiles and runs Rust in your browser.
- No setup is needed.
- It includes popular crates and can share code as a link.

# toolchain | toolchains
: One version of Rust together with its tools, such as rustc, cargo and rustfmt.
- Channels: stable, beta and nightly.
- rustup installs and switches them.

# Tokio
: The most used async runtime for Rust.
- It runs futures on a pool of threads.
- It adds timers, networking, channels and tasks.
- #[tokio::main] sets it up.
@tree Tokio ~ scheduler ~ timers ~ TCP and UDP ~ channels

# async runtime | async runtimes | executor
: A library that runs futures and wakes them when they can make progress.
- The standard library has none.
- Choices: Tokio, smol and async-std.

# smol | async-std
: Smaller async runtimes. smol is simple and light, and async-std copies the standard library's API.
- async-std's maintainers now recommend smol.

# Axum
: A web framework from the Tokio team. Handlers are plain async functions.
- Built on Tokio, Tower and hyper.
- A good first choice for APIs.

# Actix Web | Actix
: A fast, mature web framework with a large ecosystem.

# =Rocket
: A web framework known for friendly macros that declare routes.

# Leptos
: A full-stack web framework that compiles to WebAssembly and can also render on the server.

# =Loco
: A batteries-included web framework, like Ruby on Rails, built on Axum.

# reqwest
: A friendly HTTP client with async and blocking modes and JSON helpers.
- Built on hyper.

# hyper
: A fast, low-level HTTP library. Axum and reqwest use it.

# QUIC | quinn
: QUIC is the network protocol under HTTP/3. quinn is a Rust implementation of it.

# Serde | serialization | serialize | deserialization | deserialize
: The standard Rust framework for turning values into text or bytes and back.
- Derive Serialize and Deserialize.
- Format crates such as serde_json do the rest.
@flow struct ~ Serialize ~ JSON text ~ Deserialize ~ struct

# ORM
: Object-relational mapper: a library that lets you work with database rows as normal structs.
- Diesel is the main Rust ORM.

# Diesel
: A Rust ORM and query builder. Queries are written in Rust and checked at compile time.

# sqlx
: An async database toolkit. You write plain SQL and its macro checks it against a real database.

# rusqlite
: A friendly Rust wrapper around the SQLite database, which keeps everything in one file.

# SQL injection
: An attack where user text is run as part of an SQL command.
- Prevent it with query parameters, never by joining strings.

# cryptography | crypto
: The maths of keeping data secret and checking it is genuine: hashing, encryption and signatures.
- Never invent your own. Use audited crates such as RustCrypto.

# hash function | hashing
: A function that turns any data into a fixed-size fingerprint.
- The same input always gives the same hash.
- Use a slow hash such as argon2 for passwords.

# clap
: The standard Rust crate for parsing command line arguments, with --help built in.

# Tauri
: A framework for desktop apps with a web front end and a Rust back end.

# GUI | graphical user interface
: An app with windows, buttons and other things you click.
- Rust options: Tauri, Iced, gtk-rs and GPUI.

# ECS | entity component system
: A way to build games from ids (entities), plain data (components) and functions (systems).
- Bevy is built around it.
@tree ECS ~ entity: an id ~ component: data like Position ~ system: a function over components

# Bevy
: A data-driven game engine for Rust, built on an ECS.

# wgpu
: A cross-platform graphics library over Vulkan, Metal, DirectX 12 and WebGPU.

# no_std
: A mode where a program uses only the core library, with no operating system or heap.
- Used on microcontrollers.

# microcontroller | microcontrollers
: A tiny computer on one chip, used inside devices such as sensors and appliances.

# HAL | embedded-hal | hardware abstraction layer
: A layer of traits and code that hides the details of one chip behind a common interface.
- embedded-hal defines the traits. Crates such as nrf-hal implement them.
@tree HAL ~ your code ~ embedded-hal traits ~ chip HAL crate ~ hardware

# wasm-bindgen | wasm-pack
: wasm-bindgen links Rust and JavaScript. wasm-pack builds and packages a WebAssembly crate for npm.

# wasmer
: A runtime that runs WebAssembly programs outside the browser.
`;
