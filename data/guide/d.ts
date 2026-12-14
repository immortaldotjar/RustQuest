export default String.raw`
# start
## IDEs, toolchains and the Playground
- rust-analyzer is the language server behind most Rust editors: it shows errors as you type, completes code and jumps to definitions.
- It works in VS Code, Zed, Neovim, Helix and Emacs. RustRover is JetBrains' own Rust IDE.
- A toolchain is one Rust version with its tools. The channels are stable, beta and nightly.
- rustup installs and switches toolchains. A rust-toolchain.toml file pins one for a project.
- Rust has no built-in REPL. Use the Rust Playground in your browser, or the evcxr tool, to try small ideas.
@flow Pick an editor with rust-analyzer ~ errors show as you type ~ cargo check and cargo run in the terminal ~ try small ideas in the Rust Playground
? Managing toolchains
- rustup toolchain install nightly adds a toolchain.
- rustup override set nightly uses it only in the current folder.
- rustup component add clippy rustfmt adds extra tools.
- rustup target add wasm32-unknown-unknown lets you build for another platform.
~~~text
rustup toolchain install nightly
rustup override set nightly
rustup component add clippy rustfmt
cargo +stable build
~~~
? The Rust Playground
- play.rust-lang.org runs code on a server. It has no setup.
- It can share a link, show the expanded macros and run tests.
- It includes the most popular crates, so you can try serde or rand.
- This site uses the same Playground to run your coding tasks.

# structures
## Sets
- HashSet<T> stores each value once and has no order.
- insert returns true when the value was new and false when it was already there.
- contains checks for a value quickly, in constant time on average.
- Set maths comes built in: union, intersection, difference and symmetric_difference.
@tree HashSet<T> ~ every value appears once ~ no guaranteed order ~ fast contains and insert
? Set operations
- a.union(&b): everything in either set.
- a.intersection(&b): only what both have.
- a.difference(&b): what is in a but not in b.
- These return iterators, so collect them to keep the result.
~~~
use std::collections::HashSet;

fn main() {
    let a: HashSet<i32> = [1, 2, 3].into();
    let b: HashSet<i32> = [2, 3, 4].into();
    let mut common: Vec<_> = a.intersection(&b).copied().collect();
    common.sort();
    println!("{common:?} {}", a.contains(&1));
}
~~~
? Removing duplicates
- Collect a vector into a HashSet to drop repeats.
- The order is lost, so sort afterwards if you need one.
## Ordered collections
- BTreeMap and BTreeSet keep their keys sorted, so iterating gives ascending order.
- Lookups, inserts and removals cost O(log n).
- range(a..b) returns just the keys inside a range.
- Keys need Ord. A HashMap needs Hash and Eq instead.
@compare HashMap and HashSet: no order, fastest lookups on average, need Hash and Eq ~ BTreeMap and BTreeSet: sorted order, range queries, need Ord
? Range queries
- first_key_value and last_key_value give the smallest and largest entries.
- Use a BTreeMap for a leaderboard, a calendar or a timeline.
~~~
use std::collections::BTreeMap;

fn main() {
    let mut m = BTreeMap::new();
    for (k, v) in [(3, "c"), (1, "a"), (2, "b"), (5, "e")] {
        m.insert(k, v);
    }
    let mid: Vec<_> = m.range(2..5).collect();
    println!("{mid:?}");
}
~~~
## Stacks and queues
- A stack is last in, first out. A Vec is a stack: push adds and pop removes the last item.
- A queue is first in, first out. VecDeque is a queue: push_back adds and pop_front removes.
- VecDeque is a ring buffer, so both ends are fast.
- Vec::remove(0) is slow because every other item shifts along.
@compare Stack (Vec): push and pop at the end, last in first out ~ Queue (VecDeque): push_back and pop_front, first in first out
? Where each is used
- Stacks: undo history, depth first search, matching brackets.
- Queues: waiting lists, breadth first search, work to do in order.
~~~
use std::collections::VecDeque;

fn main() {
    let mut stack = vec![1, 2, 3];
    let mut queue = VecDeque::from([1, 2, 3]);
    println!("{:?} {:?}", stack.pop(), queue.pop_front());
}
~~~
## Binary heap
- BinaryHeap<T> is a priority queue: pop always returns the largest item.
- push and pop cost O(log n). peek looks at the largest in O(1).
- Wrap values in std::cmp::Reverse to get a min-heap.
- into_sorted_vec returns the items in ascending order.
@tree BinaryHeap (max-heap) ~ push: add the item, then move it up ~ pop: removes the largest ~ peek: look at the largest without removing
? Smallest first with Reverse
- A heap is how you build a task scheduler or Dijkstra's shortest path.
- Items must implement Ord, so floats need a wrapper.
~~~
use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut h = BinaryHeap::new();
    for n in [5, 1, 8] {
        h.push(Reverse(n));
    }
    println!("{:?}", h.pop().map(|Reverse(n)| n));
}
~~~
## Linked lists
- LinkedList<T> is a doubly linked list in std::collections.
- Adding at either end is O(1), but every item sits in its own place in memory.
- That makes it slow to walk. The standard docs say Vec or VecDeque is almost always faster.
- Its real strength is append, which joins two lists without copying.
@memory head: pointer to node 1 => node 1 holds 10 and points to node 2 ~ node 2: pointer => node 2 holds 20 and points to node 3 ~ node 3: pointer => node 3 holds 30 and ends the list
? Hand-written lists
- Writing your own list in Rust is a famous exercise because ownership makes it hard.
- Singly linked lists use Option<Box<Node>>.
- Doubly linked lists need Rc and RefCell, or unsafe code.
~~~
use std::collections::LinkedList;

fn main() {
    let mut l = LinkedList::new();
    l.push_back(2);
    l.push_front(1);
    l.push_back(3);
    println!("{l:?} {}", l.len());
}
~~~
## Choosing a collection
- A growable list: Vec. A fixed list of known size: an array.
- Look up by key: HashMap. Sorted keys or ranges: BTreeMap.
- Unique values: HashSet, or BTreeSet if they must be sorted.
- First in, first out: VecDeque. Always take the biggest or smallest: BinaryHeap.
@tree Which collection? ~ a list of items: Vec ~ key to value: HashMap or BTreeMap ~ unique values: HashSet or BTreeSet ~ a queue: VecDeque ~ a priority: BinaryHeap
? Speed at a glance
- Vec: push O(1), find by index O(1), search O(n).
- HashMap and HashSet: insert and lookup O(1) on average.
- BTreeMap and BTreeSet: O(log n), sorted.
- BinaryHeap: push and pop O(log n).
- Start with Vec and HashMap. Change only when you measure a problem.

# macros
## Declarative macros
- macro_rules! matches the shape of the code you pass in and writes new code from a template.
- A rule looks like (pattern) => { template };
- Fragment specifiers say what a piece must be: expr, ident, ty, pat, literal, block, tt.
- You call a macro with !. Unlike a function it can take any number of arguments.
@flow You write square!(2 + 1) ~ the compiler matches a rule ~ the template becomes Rust code ~ that code is compiled like the rest
? Expressions keep their grouping
- A $x:expr fragment is one whole expression.
- So square!(2 + 1) is (2 + 1) * (2 + 1), which is 9, not 5.
~~~
macro_rules! square {
    ($x:expr) => {
        $x * $x
    };
}

fn main() {
    println!("{}", square!(2 + 1));
}
~~~
? Macros versus functions
- Macros run before type checking, so they can write any code and take any number of arguments.
- Functions are easier to read, debug and reuse. Use a function when one will do.
## Repetition and recursion
- $( ... ),* repeats a pattern. * means zero or more, + means one or more, ? means zero or one.
- The separator, such as a comma, sits before the repeat sign.
- The template repeats with the same $( ... )* shape.
- A rule can call its own macro again, which is how max_of! in this chapter's task works.
- Hygiene: variables a macro creates do not clash with your own names.
@loop match one item ~ expand it ~ continue with the rest of the list
? A simple vector macro
- This is a small version of vec!.
- The double braces make the macro one block that returns v.
~~~
macro_rules! my_vec {
    ( $( $x:expr ),* ) => {{
        let mut v = Vec::new();
        $( v.push($x); )*
        v
    }};
}

fn main() {
    let v: Vec<i32> = my_vec![1, 2, 3];
    println!("{v:?}");
}
~~~
## Procedural macros
- A procedural macro is a Rust function that reads code as tokens and returns new tokens.
- It must live in its own crate with proc-macro = true in Cargo.toml.
- There are three kinds: derive macros, attribute macros and function-like macros.
- The helper crates syn (parse the input), quote (write the output) and proc-macro2 do most of the work.
@tree Procedural macros ~ derive: #[derive(Serialize)] adds an impl ~ attribute: #[route(GET, "/")] changes an item ~ function-like: sql!(...) looks like a call
? A tiny function-like macro
- It returns the tokens for the number 42.
- Real macros parse the input with syn.
~~~text
# my_macros/Cargo.toml
[lib]
proc-macro = true

// my_macros/src/lib.rs
use proc_macro::TokenStream;

#[proc_macro]
pub fn answer(_input: TokenStream) -> TokenStream {
    "42".parse().unwrap()
}
~~~
? Why a separate crate
- The macro must be compiled and run before your code is, so it is its own crate.
- Slow proc macros slow down every build, so keep them small.
## Custom derive
- #[derive(Trait)] writes the impl for you. Debug, Clone and PartialEq are built in.
- A custom derive is a procedural macro marked #[proc_macro_derive(Name)].
- It receives your struct, reads the field names and returns an impl block.
- Serde, clap and thiserror all work this way.
@flow #[derive(Hello)] on a struct ~ the compiler passes the struct's tokens ~ your function parses them with syn ~ quote! builds the impl ~ the impl joins your code
? Writing one
~~~text
#[proc_macro_derive(Hello)]
pub fn hello(input: TokenStream) -> TokenStream {
    let ast = syn::parse_macro_input!(input as syn::DeriveInput);
    let name = &ast.ident;
    quote::quote! {
        impl Hello for #name {
            fn hello() {
                println!("Hello from {}", stringify!(#name));
            }
        }
    }
    .into()
}
~~~
? What the built-in derives give you
- Debug prints with {:?}. Clone makes copies. PartialEq lets you use ==.
- Default, Hash, Eq, Ord and Copy work the same way.
~~~
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

fn main() {
    let a = Point { x: 1, y: 2 };
    let b = a.clone();
    println!("{:?} {}", b, a == b);
}
~~~
## Domain specific languages
- A DSL is a small language for one job, written inside Rust with macros.
- You already use some: vec![...] and println!(...).
- Others: json!({...}) in serde_json, view! in Leptos and query! in sqlx.
- Declarative macros build simple DSLs. Procedural macros handle richer syntax.
- The trade-off: short and readable code, but harder error messages and slower builds.
@compare Plain functions: easy to read, debug and test ~ DSL macros: short syntax for one domain, harder error messages
? A map-building DSL
- The $(,)? at the end allows a trailing comma.
~~~
macro_rules! hashmap {
    ( $( $k:expr => $v:expr ),* $(,)? ) => {{
        let mut m = std::collections::HashMap::new();
        $( m.insert($k, $v); )*
        m
    }};
}

fn main() {
    let m = hashmap! { "a" => 1, "b" => 2 };
    println!("{}", m["a"] + m["b"]);
}
~~~

# tooling
## Mocking
- A mock is a fake stand-in for something slow or unreliable, such as a clock, a database or the network.
- The Rust way: depend on a trait. Pass the real thing in your program and a fake in your tests.
- Crates help: mockall writes mocks from traits and mockito fakes an HTTP server.
- Mocks make tests fast and repeatable. Do not mock everything, or the tests stop proving much.
@flow Code depends on trait Clock ~ the program passes SystemClock ~ the test passes a fixed fake ~ same code, controlled behaviour
? A hand-written fake
- No crate is needed for simple cases.
- This is the idea behind the task in this chapter.
~~~
trait Clock {
    fn hour(&self) -> u32;
}

struct Fixed(u32);

impl Clock for Fixed {
    fn hour(&self) -> u32 {
        self.0
    }
}

fn is_morning(c: &impl Clock) -> bool {
    c.hour() < 12
}

fn main() {
    println!("{}", is_morning(&Fixed(8)));
}
~~~
? Generating mocks with mockall
~~~text
use mockall::{automock, predicate::*};

#[automock]
trait Store {
    fn get(&self, id: u32) -> Option<String>;
}

let mut mock = MockStore::new();
mock.expect_get().with(eq(1)).times(1).returning(|_| Some("Ana".into()));
~~~
## Property-based testing
- A normal test checks a few examples. A property test states a rule that must hold for every input.
- The tool makes hundreds of random inputs and tries to break the rule.
- When it finds a failure it shrinks the input to the smallest case that still fails.
- The main crates are proptest and quickcheck.
@loop generate a random input ~ run the property ~ it holds: try another ~ it fails: shrink to the smallest example
? Properties worth testing
- Round trip: decode(encode(x)) equals x.
- Reversing twice gives the original.
- Sorting never changes the length.
~~~
fn reverse(v: &[i32]) -> Vec<i32> {
    v.iter().rev().copied().collect()
}

fn main() {
    let mut seed: u32 = 7;
    for _ in 0..100 {
        let mut v = Vec::new();
        for _ in 0..(seed % 10) {
            seed = seed.wrapping_mul(1103515245).wrapping_add(12345);
            v.push((seed >> 16) as i32 % 100);
        }
        assert_eq!(reverse(&reverse(&v)), v);
    }
    println!("100 cases passed");
}
~~~
? With proptest
~~~text
use proptest::prelude::*;

proptest! {
    #[test]
    fn reverse_twice(v in prop::collection::vec(any::<i32>(), 0..50)) {
        let mut w = v.clone();
        w.reverse();
        w.reverse();
        prop_assert_eq!(v, w);
    }
}
~~~
## Benchmarks and profiling
- Measure before you optimise, and always measure with --release.
- Criterion.rs is the standard benchmarking crate. It runs code many times, reports statistics and warns about slowdowns.
- Benchmarks go in the benches folder and run with cargo bench.
- A profiler shows where the time goes: cargo flamegraph, perf and samply for speed, dhat and heaptrack for memory.
- std::hint::black_box stops the compiler from removing the work you are measuring.
@flow Write a benchmark in benches/ ~ cargo bench runs it many times ~ Criterion reports the mean time and any change ~ a flame graph shows which function is hot
? A Criterion benchmark
~~~toml
# Cargo.toml
[dev-dependencies]
criterion = "0.5"

[[bench]]
name = "fib"
harness = false
~~~
~~~text
// benches/fib.rs
use criterion::{black_box, criterion_group, criterion_main, Criterion};

fn fib(n: u64) -> u64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

fn bench(c: &mut Criterion) {
    c.bench_function("fib 20", |b| b.iter(|| fib(black_box(20))));
}

criterion_group!(benches, bench);
criterion_main!(benches);
~~~
? Quick timing without a crate
- Instant measures a span of time.
- One run is noisy, so use Criterion for decisions.
~~~
use std::time::Instant;

fn main() {
    let start = Instant::now();
    let total: u64 = (0..1000u64).sum();
    let _took = start.elapsed();
    println!("{total}");
}
~~~
## Documenting with rustdoc
- /// documents the item below it. //! documents the crate or module it sits inside.
- Write Markdown. Common headings are # Examples, # Panics and # Errors.
- cargo doc --open builds HTML pages with search. docs.rs does the same for every published crate.
- Code blocks in doc comments are doc tests: cargo test compiles and runs them, so examples never go stale.
- Link to other items with [Vec] and hide helpers with #[doc(hidden)].
@flow /// comments next to your code ~ cargo doc runs rustdoc ~ HTML pages with search and links ~ cargo test also runs the examples
? A documented function
- The three backticks open a code block that becomes a test.
~~~
/// Adds two numbers.
///
/// # Examples
///
/// ${"```"}
/// assert_eq!(my_crate::add(1, 2), 3);
/// ${"```"}
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    println!("{}", add(1, 2));
}
~~~
## Debugging
- Start simple: dbg!(value) prints the file, line, expression and value, and returns the value.
- {:?} prints with Debug. RUST_BACKTRACE=1 shows the call trace of a panic.
- A normal cargo build is a debug build and keeps the names a debugger needs.
- rust-gdb and rust-lldb are wrappers around GDB and LLDB that add Rust-aware printing.
- Editors can run the same debuggers with a click: VS Code with CodeLLDB, or RustRover.
@flow cargo build (debug) ~ rust-gdb target/debug/app ~ break main, then run ~ next, step and print x ~ find the wrong value
? A first debugger session
- break sets a stop point. run starts the program.
- next runs one line. step goes into a call. print shows a value.
~~~text
cargo build
rust-gdb target/debug/app
(gdb) break main
(gdb) run
(gdb) next
(gdb) print total
~~~
? dbg! in code
- dbg! writes to standard error, so normal output stays clean.
- Remove it before you commit.
~~~
fn main() {
    let a = 2;
    let b = dbg!(a * 3) + 1;
    println!("{b}");
}
~~~

# web
## Web frameworks
- A web framework gives you routing, request and response types, middleware and JSON handling.
- Axum comes from the Tokio team. Handlers are plain async functions and it builds on Tokio, Tower and hyper. It is a common first choice.
- Actix Web is very fast, mature and has a large ecosystem.
- Rocket is friendly and uses macros to declare routes.
- Leptos is a full-stack framework that compiles to WebAssembly for the browser and can render on the server.
- Loco is a batteries-included framework in the style of Ruby on Rails, built on Axum.
@tree Web frameworks ~ Axum: Tokio team, async function handlers ~ Actix Web: fast and mature ~ Rocket: friendly route macros ~ Leptos: full-stack, WebAssembly front end ~ Loco: batteries included, built on Axum
? Hello world in Axum
~~~text
use axum::{routing::get, Router};

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(|| async { "Hello, world!" }));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
~~~
? How to choose
- Start with Axum or Actix Web for an API.
- Choose Leptos when you want Rust on the front end too.
- Choose Loco when you want a full app with a database, background jobs and generators.
- Every framework is a router plus handlers. The task in this chapter builds that router by hand.
## Async runtimes
- An async fn needs a runtime to run. The standard library does not include one.
- Tokio is the most used. It has a multi-threaded scheduler, timers, TCP and UDP, channels and #[tokio::main].
- async-std copies the std API with async versions. Its maintainers now recommend smol for new projects.
- smol is small and simple, with few dependencies, so it is easy to read and learn from.
- Choose one runtime per application. Most crates expect Tokio.
@compare Tokio: biggest ecosystem, work-stealing threads, what most crates expect ~ async-std: std-like API, now in maintenance mode ~ smol: small and simple, good for learning
? Spawning with Tokio
~~~text
#[tokio::main]
async fn main() {
    let task = tokio::spawn(async { 1 + 2 });
    println!("{}", task.await.unwrap());
}
~~~
? Adding a runtime
~~~toml
[dependencies]
tokio = { version = "1", features = ["full"] }
~~~
## HTTP clients and networking
- reqwest is the friendly HTTP client. It has an async API, a blocking mode and JSON helpers, and it is built on hyper.
- hyper is the fast, low-level HTTP library for HTTP/1 and HTTP/2. Axum and reqwest both use it.
- quinn implements QUIC, the transport under HTTP/3, on top of Tokio.
- The standard library already has TcpStream and UdpSocket for raw sockets.
@flow your code ~ reqwest (friendly API) ~ hyper (the HTTP protocol) ~ tokio (async input and output) ~ the network
? A GET request with reqwest
~~~text
#[tokio::main]
async fn main() -> Result<(), reqwest::Error> {
    let body = reqwest::get("https://www.rust-lang.org").await?.text().await?;
    println!("{} bytes", body.len());
    Ok(())
}
~~~
? What a request looks like on the wire
- An HTTP request is text: a request line, headers and a blank line.
~~~
fn main() {
    let req = format!("GET {} HTTP/1.1\r\nHost: {}\r\n\r\n", "/", "example.com");
    println!("{}", req.lines().next().unwrap());
}
~~~

# datacrates
## Serialization
- Serialization turns a value into text or bytes. Deserialization turns it back.
- Serde is the standard framework: derive Serialize and Deserialize and any format crate can read or write your type.
- serde_json handles JSON and the toml crate handles TOML, the format of Cargo.toml.
- The json crate (json-rust) is a small, fast alternative for plain JSON.
- One struct can go to JSON, TOML, YAML or a binary format without changes.
@flow a struct User ~ #[derive(Serialize)] ~ a format crate such as serde_json ~ text like {"name":"Ana"} ~ and back with Deserialize
? Serde in practice
~~~text
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug)]
struct User {
    name: String,
    age: u32,
}

fn main() {
    let u = User { name: "Ana".into(), age: 30 };
    let json = serde_json::to_string(&u).unwrap();
    let back: User = serde_json::from_str(&json).unwrap();
    println!("{json} {back:?}");
}
~~~
? What serde does for you
- It writes the conversion code at compile time, so there is no slow runtime guessing.
- Attributes such as #[serde(rename = "id")] and #[serde(default)] adjust the shape.
~~~
fn main() {
    let (name, age) = ("Ana", 30);
    println!("{{\"name\":\"{name}\",\"age\":{age}}}");
}
~~~
## Databases and ORMs
- Diesel is an ORM and query builder. Queries are written in Rust and checked at compile time against your schema. It is synchronous.
- sqlx is async and not an ORM. You write plain SQL and its query! macro checks it against a real database. It supports Postgres, MySQL and SQLite.
- rusqlite is a small, friendly wrapper around SQLite, good for apps that keep data in one file.
- Use migrations to change the schema, a connection pool in web apps, and parameters instead of building SQL text.
- Building SQL by joining strings invites SQL injection.
@compare Diesel: an ORM with Rust-typed queries checked at compile time ~ sqlx: plain SQL, async, checked against your database ~ rusqlite: SQLite only, simple and direct
? A query with rusqlite
~~~text
use rusqlite::{params, Connection};

fn main() -> rusqlite::Result<()> {
    let conn = Connection::open("app.db")?;
    conn.execute("CREATE TABLE IF NOT EXISTS users (name TEXT)", [])?;
    conn.execute("INSERT INTO users (name) VALUES (?1)", params!["Ana"])?;
    Ok(())
}
~~~
? Picking one
- Want typed queries and a mature ORM: Diesel.
- Want async and plain SQL: sqlx.
- Want the smallest setup for a local file: rusqlite.
## Cryptography
- Never invent your own cryptography. Use well-reviewed crates.
- ring offers fast primitives in one crate: hashing, HMAC, AES-GCM and signatures.
- RustCrypto is a family of small, pure Rust crates such as sha2, aes-gcm and argon2. The old crate named rust-crypto is no longer maintained.
- sodiumoxide wraps the libsodium library. It is no longer maintained, so new projects choose ring or RustCrypto.
- Store passwords with a slow password hash such as argon2, never a plain SHA-256.
@tree Cryptography crates ~ ring: fast primitives in one crate ~ RustCrypto: many small pure Rust crates ~ sodiumoxide: libsodium wrapper, unmaintained
? Hashing with sha2
~~~text
use sha2::{Digest, Sha256};

fn main() {
    let hash = Sha256::digest(b"hello");
    println!("{:x}", hash);
}
~~~
? Comparing secrets
- A normal == can stop at the first difference, which leaks timing.
- Compare secrets in constant time. The subtle crate does this.
~~~
fn same(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() {
        return false;
    }
    let mut diff = 0u8;
    for (x, y) in a.iter().zip(b) {
        diff |= x ^ y;
    }
    diff == 0
}

fn main() {
    println!("{}", same(b"abc", b"abc"));
}
~~~

# apps
## CLI utilities
- clap is the standard argument parser. It handles flags, options, subcommands and --help.
- structopt was the older derive-based parser. Its ideas moved into clap, so use clap's derive.
- termion controls the terminal directly: colours, cursor position, raw mode and key presses.
- For full terminal screens look at ratatui and crossterm.
- A good tool prints results on standard output, errors on standard error, and sets an exit code.
@flow you type: app --name Ana ~ clap parses the arguments ~ your struct is filled in ~ your logic runs ~ results go to stdout and errors to stderr
? A clap program
~~~text
use clap::Parser;

#[derive(Parser)]
struct Args {
    #[arg(short, long)]
    name: String,
    #[arg(short, long, default_value_t = 1)]
    count: u8,
}

fn main() {
    let args = Args::parse();
    for _ in 0..args.count {
        println!("Hello {}", args.name);
    }
}
~~~
? Arguments by hand
- std::env::args gives the raw arguments. clap saves you from parsing them yourself.
~~~
fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    println!("{} arguments", args.len());
}
~~~
## GUI applications
- Tauri builds desktop apps with a web front end and a Rust back end. Apps are small because they use the system web view.
- gtk-rs gives Rust bindings to GTK for native-looking windows.
- Iced is a cross-platform GUI library inspired by the Elm architecture.
- GPUI is a GPU-accelerated UI framework from the team behind the Zed editor.
- Others worth knowing: egui, Slint and Dioxus.
@compare Tauri: web front end and Rust back end, small apps ~ gtk-rs: native GTK widgets ~ Iced: pure Rust, Elm architecture ~ GPUI: drawn on the GPU, from the Zed team
? The Elm architecture
- State holds the data. A Message says what happened. update changes the state. view draws the state.
- Iced uses this loop.
~~~
enum Msg {
    Inc,
    Dec,
}

fn update(count: i32, msg: Msg) -> i32 {
    match msg {
        Msg::Inc => count + 1,
        Msg::Dec => count - 1,
    }
}

fn main() {
    let mut count = 0;
    for m in [Msg::Inc, Msg::Inc, Msg::Dec] {
        count = update(count, m);
    }
    println!("{count}");
}
~~~
## Game development
- Bevy is a data-driven engine built on an ECS: entities, components and systems.
- Fyrox is a full engine with a scene editor.
- ggez is a small 2D framework inspired by LÖVE.
- macroquad is simple and quick to compile, and it can run in the browser through WebAssembly.
- wgpu is not an engine. It is the cross-platform graphics layer under many of them, over Vulkan, Metal, DirectX 12 and WebGPU.
@tree Game development ~ Bevy: ECS engine ~ Fyrox: full engine with an editor ~ ggez: simple 2D ~ macroquad: tiny and fast to build ~ wgpu: graphics layer below engines
? ECS in miniature
- An entity is just an id. Components are plain data such as Position. Systems are functions that run over components.
~~~
struct Pos {
    x: i32,
}

struct Vel {
    dx: i32,
}

fn main() {
    let mut items = vec![(Pos { x: 0 }, Vel { dx: 2 }), (Pos { x: 10 }, Vel { dx: -1 })];
    for _ in 0..3 {
        for (p, v) in items.iter_mut() {
            p.x += v.dx;
        }
    }
    println!("{} {}", items[0].0.x, items[1].0.x);
}
~~~
? A Bevy app
~~~text
use bevy::prelude::*;

fn main() {
    App::new().add_plugins(DefaultPlugins).add_systems(Update, hello).run();
}

fn hello() {
    println!("each frame");
}
~~~

# systems
## Embedded Rust
- Embedded programs run on small chips with no operating system and very little memory.
- They use #![no_std] and #![no_main], so only the core library is available and there is no heap unless you add one.
- embedded-hal defines traits such as OutputPin, I2c and SpiBus, so a sensor driver works on any chip.
- A HAL crate implements them for one chip family: nrf-hal for Nordic nRF chips, rp-hal for the Raspberry Pi Pico.
- rppal is different: it controls the GPIO, I2C and SPI pins on a Raspberry Pi that runs Linux.
@tree Embedded stack ~ your application ~ driver crates for sensors, using embedded-hal ~ embedded-hal: the shared traits ~ a HAL crate such as nrf-hal ~ the chip's hardware registers
? A minimal program
- The loop never returns, which is why main has the type !.
~~~text
#![no_std]
#![no_main]

use cortex_m_rt::entry;
use panic_halt as _;

#[entry]
fn main() -> ! {
    loop {
        // toggle an LED pin here
    }
}
~~~
? Setting and clearing bits
- Hardware registers are numbers where each bit means something.
- | sets a bit, & with ! clears it. The task in this chapter practises this.
~~~
fn main() {
    let mut reg: u8 = 0;
    reg |= 1 << 2;
    reg &= !(1 << 0);
    println!("{reg:08b}");
}
~~~
## WebAssembly
- WebAssembly (WASM) is a compact binary format that runs in browsers and other runtimes at close to native speed.
- Build for the browser with the target wasm32-unknown-unknown. Outside the browser use wasm32-wasip1.
- wasm-bindgen creates the glue that lets Rust and JavaScript call each other and pass strings and objects.
- wasm-pack builds, tests and packages your crate for npm, using wasm-bindgen.
- wasmer is a runtime that runs .wasm files outside the browser.
@flow Rust code ~ cargo build for the wasm32 target ~ wasm-bindgen writes the JavaScript glue ~ wasm-pack makes an npm package ~ the browser or wasmer runs it
? Exporting a function
~~~text
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}
~~~
? Build and run
~~~text
rustup target add wasm32-unknown-unknown
cargo install wasm-pack
wasm-pack build --target web
~~~
? The same code as a normal program
- The function does not change. Only the build target and the glue do.
~~~
fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

fn main() {
    println!("{}", greet("web"));
}
~~~

# concurrency
## RwLock and atomics
- RwLock<T> allows many readers at once or one writer. read() and write() return guards.
- It beats a Mutex when reads are common and writes are rare.
- Atomic types such as AtomicUsize and AtomicBool change one value without a lock, using fetch_add, load, store and compare_exchange.
- Ordering controls what other threads see. Relaxed only guarantees the value. Acquire and Release pass data between threads. SeqCst gives one global order.
- A fence is a memory barrier that orders memory operations. Start with SeqCst and relax only when you have measured a need.
@compare Mutex: one thread at a time, even to read ~ RwLock: many readers or one writer ~ Atomic: one value, no lock, a single hardware instruction
? Both in one program
- Arc shares the counter between threads.
- Two read guards can exist at the same time.
~~~
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, RwLock};
use std::thread;

fn main() {
    let hits = Arc::new(AtomicUsize::new(0));
    let handles: Vec<_> = (0..4)
        .map(|_| {
            let h = Arc::clone(&hits);
            thread::spawn(move || {
                h.fetch_add(10, Ordering::SeqCst);
            })
        })
        .collect();
    for h in handles {
        h.join().unwrap();
    }
    let cfg = RwLock::new(String::from("v1"));
    {
        let r1 = cfg.read().unwrap();
        let r2 = cfg.read().unwrap();
        println!("{r1} {r2}");
    }
    cfg.write().unwrap().push('!');
    println!("{} {}", hits.load(Ordering::SeqCst), cfg.read().unwrap());
}
~~~
? Picking the ordering
- Relaxed: counters where only the total matters.
- Release when you store, Acquire when you load: one thread publishes data and another reads it.
- SeqCst: when unsure.

# generics
## Lifetime elision and variance
- Lifetime elision lets you leave lifetimes out because the compiler fills them in with three rules.
- Rule 1: every reference parameter gets its own lifetime.
- Rule 2: if there is exactly one input lifetime, the output gets it.
- Rule 3: if there is &self or &mut self, the output gets the lifetime of self.
- If no rule settles it, you must write the lifetimes yourself, as in longest(a, b).
- Variance describes how lifetimes carry through types. &'a T is covariant, so a longer-lived reference works where a shorter one is wanted.
- &mut T is invariant in T and so is Cell<T>. fn(T) is contravariant in T. Invariance is behind many "may not live long enough" errors.
@tree Lifetime elision ~ rule 1: each input reference gets its own lifetime ~ rule 2: a single input lifetime goes to the output ~ rule 3: the lifetime of &self goes to the output ~ none fits: you annotate
? Elision at work
- first_word has one input, so rule 2 applies.
- name has &self, so rule 3 applies and the other argument does not matter.
~~~
fn first_word(s: &str) -> &str {
    s.split(' ').next().unwrap_or("")
}

struct Person {
    name: String,
}

impl Person {
    fn name(&self, _other: &str) -> &str {
        &self.name
    }
}

fn main() {
    let p = Person { name: String::from("Ferris") };
    println!("{} {}", first_word("hello world"), p.name("x"));
}
~~~
? Covariance in practice
- Both arguments are shortened to the common, shorter lifetime. That is safe, so it compiles.
~~~
fn pick<'a>(a: &'a str, _b: &'a str) -> &'a str {
    a
}

fn main() {
    let long = String::from("long lived");
    let n;
    {
        let short = String::from("short");
        n = pick(&long, &short).len();
    }
    println!("{n}");
}
~~~

# errors
## Custom error types
- A good error type is an enum with one variant for each way things can fail.
- Implement Display for the message and std::error::Error so it works with the rest of Rust.
- Implement From for the errors you wrap, so ? converts them for you.
- Box<dyn Error> is a quick catch-all error for applications.
- thiserror writes the Display and Error code for libraries. anyhow gives applications one flexible error with context.
@flow a low-level error such as ParseIntError ~ ? converts it with From ~ your own ConfigError enum ~ the caller matches the variant or prints it
? A full custom error
~~~
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError {
    Missing(String),
    BadNumber(ParseIntError),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ConfigError::Missing(k) => write!(f, "missing key {k}"),
            ConfigError::BadNumber(e) => write!(f, "bad number: {e}"),
        }
    }
}

impl std::error::Error for ConfigError {}

impl From<ParseIntError> for ConfigError {
    fn from(e: ParseIntError) -> Self {
        ConfigError::BadNumber(e)
    }
}

fn port(s: Option<&str>) -> Result<u16, ConfigError> {
    let s = s.ok_or_else(|| ConfigError::Missing("port".into()))?;
    Ok(s.parse()?)
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("{}", port(Some("8080"))?);
    if let Err(e) = port(None) {
        println!("{e}");
    }
    if let Err(e) = port(Some("x")) {
        println!("{e}");
    }
    Ok(())
}
~~~
? thiserror and anyhow
- thiserror is for libraries: callers get a clear enum to match on.
- anyhow is for applications: you only want to print the error with context.
~~~text
#[derive(thiserror::Error, Debug)]
enum ConfigError {
    #[error("missing key {0}")]
    Missing(String),
    #[error("bad number")]
    BadNumber(#[from] std::num::ParseIntError),
}
~~~

# cargo
## Dependencies and features
- cargo add serde adds a dependency. You can also edit the [dependencies] table.
- The version "1.0" means ^1.0: any compatible 1.x release. "=1.2.3" pins one exact version.
- Cargo.lock records the exact versions that were built. Commit it for applications. cargo update refreshes it.
- [dev-dependencies] are for tests and benchmarks. [build-dependencies] are for build.rs.
- A dependency can also come from a folder (path) or a git repository.
- Features switch optional code on, for example serde = { version = "1", features = ["derive"] }.
@tree Cargo.toml ~ [dependencies]: used by your program ~ [dev-dependencies]: tests and benchmarks only ~ [build-dependencies]: build.rs only ~ [features]: switch optional code on
? A manifest with several kinds
~~~toml
[dependencies]
serde = { version = "1", features = ["derive"] }
rand = "0.8"
my_helper = { path = "../my_helper" }

[dev-dependencies]
criterion = "0.5"

[features]
default = []
fast = []
~~~
? Looking at your dependencies
- cargo tree shows who depends on what.
- cargo audit (an extra tool) checks for known security problems.
- Fewer dependencies mean faster builds and less to trust.
`;
