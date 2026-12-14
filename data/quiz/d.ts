export default String.raw`
# start
## IDEs, toolchains and the Playground
Q What does rust-analyzer do for your editor? @@ It shows errors and completions as you type @@ It compiles release builds for you @@ It publishes crates to the registry @@ It replaces cargo for running tests @@ It is a language server that many editors use.
Q Which command makes only the current folder use the nightly toolchain? @@ rustup override set nightly @@ rustup default nightly @@ cargo use nightly @@ rustup install --global nightly @@ default changes it for every folder.
Q What are Rust's three release channels? @@ stable, beta and nightly @@ debug, release and test @@ alpha, gamma and omega @@ lts, current and edge @@ You normally use stable.
Q Does Rust have a REPL built in? @@ No, so people use the Playground or evcxr @@ Yes, started with cargo repl @@ Yes, started with rustc -i @@ Yes, but only on nightly @@ play.rust-lang.org runs code in the browser.
Q How do you pin a toolchain for one project? @@ Add a rust-toolchain.toml file @@ Edit Cargo.lock by hand @@ Set a flag in main.rs @@ Rename the target folder @@ rustup reads that file in the project.

# structures
## Sets
Q What does HashSet::insert return when the value is already in the set? @@ false @@ true @@ A panic @@ The old value @@ It tells you whether the value was new.
Q Which methods give set maths on two HashSets? @@ union, intersection and difference @@ merge, overlap and subtract @@ add, and and sub @@ join, meet and drop @@ They return iterators.
Q How do you remove duplicates from a vector the quick way? @@ Collect it into a HashSet @@ Call v.unique() @@ Call v.dedupe_all() @@ Sort it in reverse @@ Sets keep each value once.
P What does this program print? @@ true false 1 @@ true true 2 @@ false false 0 @@ true false 2 @@ The second insert of 3 finds it already there.
~~~
use std::collections::HashSet;

fn main() {
    let mut s = HashSet::new();
    let a = s.insert(3);
    let b = s.insert(3);
    println!("{a} {b} {}", s.len());
}
~~~
## Ordered collections
Q What does iterating a BTreeMap give you? @@ Keys in sorted order @@ Keys in insertion order @@ Keys in random order @@ Keys in reverse order @@ The tree keeps them ordered.
Q Which trait must BTreeMap keys implement? @@ Ord @@ Hash @@ Display @@ Default @@ HashMap needs Hash and Eq instead.
Q When is a BTreeMap the better choice than a HashMap? @@ When you need ranges or sorted output @@ When you need the fastest lookups @@ When keys are not comparable @@ When you want random order @@ range(a..b) only exists on the ordered types.
Q What is the cost of a lookup in a BTreeMap? @@ O(log n) @@ O(1) always @@ O(n) always @@ O(n log n) @@ A HashMap is O(1) on average.
P What does this program print? @@ {1, 2, 3} @@ {3, 1, 2} @@ {1, 2, 3, 3} @@ [1, 2, 3] @@ A set drops the repeat and a BTreeSet sorts what remains.
~~~
use std::collections::BTreeSet;

fn main() {
    let s: BTreeSet<_> = [3, 1, 2, 3].into_iter().collect();
    println!("{s:?}");
}
~~~
## Stacks and queues
Q Which std type is the usual stack? @@ Vec @@ VecDeque @@ BinaryHeap @@ HashSet @@ push and pop work at the end.
Q Which type is the usual queue? @@ VecDeque @@ Vec @@ BTreeMap @@ HashMap @@ It is fast at both ends.
Q Why is Vec::remove(0) a poor way to take from the front? @@ Every other item has to shift @@ It always panics @@ It copies the whole heap @@ It is not allowed @@ VecDeque::pop_front avoids that.
Q What order does a stack give back its items? @@ Last in, first out @@ First in, first out @@ Smallest first @@ Random order @@ A queue is first in, first out.
P What does this program print? @@ Some(0) Some(2) @@ Some(1) Some(2) @@ Some(0) Some(1) @@ Some(2) Some(0) @@ push_front puts 0 first, push_back puts 2 last.
~~~
use std::collections::VecDeque;

fn main() {
    let mut q = VecDeque::new();
    q.push_back(1);
    q.push_back(2);
    q.push_front(0);
    println!("{:?} {:?}", q.pop_front(), q.pop_back());
}
~~~
## Binary heap
Q What does BinaryHeap::pop return by default? @@ The largest item @@ The smallest item @@ The oldest item @@ The newest item @@ It is a max-heap.
Q How do you make a min-heap? @@ Wrap items in std::cmp::Reverse @@ Call heap.invert() @@ Use BinaryHeap::min() @@ Sort the vector first @@ Reverse flips the ordering.
Q What does peek cost on a BinaryHeap? @@ O(1) @@ O(log n) @@ O(n) @@ O(n log n) @@ The largest item is always on top.
Q Which problem fits a BinaryHeap well? @@ A task scheduler that always runs the most urgent job @@ Looking up a word by its key @@ Keeping text in sorted lines @@ Storing exactly two values @@ It is a priority queue.
P What does this program print? @@ Some(9) 2 @@ Some(3) 2 @@ Some(9) 3 @@ Some(4) 2 @@ pop takes the largest and leaves two items.
~~~
use std::collections::BinaryHeap;

fn main() {
    let mut h = BinaryHeap::from(vec![3, 9, 4]);
    println!("{:?} {}", h.pop(), h.len());
}
~~~
## Linked lists
Q What kind of list is std::collections::LinkedList? @@ Doubly linked @@ Singly linked @@ A sorted array @@ A hash table @@ Each node points both ways.
Q Why is a LinkedList usually slower to walk than a Vec? @@ Its items are scattered in memory @@ It checks every index twice @@ It sorts on each step @@ It locks every node @@ Vec keeps items side by side.
Q Which operation is a real strength of LinkedList? @@ Joining two lists with append @@ Looking up by index @@ Sorting @@ Binary search @@ append moves the nodes without copying.
Q Which type usually makes a hand-written singly linked list in Rust? @@ Option<Box<Node>> @@ Vec<Node> @@ HashMap<Node> @@ &Node @@ Ownership makes the list tricky.
P What does this program print? @@ 3 0 @@ 2 1 @@ 3 1 @@ 1 2 @@ append empties the second list into the first.
~~~
use std::collections::LinkedList;

fn main() {
    let mut a = LinkedList::from([1, 2]);
    let mut b = LinkedList::from([3]);
    a.append(&mut b);
    println!("{} {}", a.len(), b.len());
}
~~~
## Choosing a collection
Q Which collection fits "look up a price by product name"? @@ HashMap @@ VecDeque @@ BinaryHeap @@ LinkedList @@ It maps keys to values.
Q Which collection fits "always process the highest priority job next"? @@ BinaryHeap @@ HashSet @@ Vec @@ BTreeSet @@ pop gives the biggest item.
Q Which collection fits "each name only once, in alphabetical order"? @@ BTreeSet @@ HashSet @@ VecDeque @@ Vec @@ Sorted and unique.
Q What is a sensible default when unsure? @@ Vec for lists and HashMap for lookups @@ LinkedList for lists and BTreeMap for lookups @@ BinaryHeap for everything @@ Arrays of fixed size @@ Change only when you measure a problem.

# macros
## Declarative macros
Q What does macro_rules! do? @@ Matches code patterns and expands them into new code @@ Runs code only at runtime @@ Declares a new type @@ Imports a crate @@ It runs at compile time.
Q What does the fragment specifier expr match? @@ A whole expression @@ A type name @@ A single character @@ A file path @@ ident matches a name.
Q How do you call a macro? @@ With a ! after its name @@ With a # before its name @@ With :: after its name @@ With a @ after its name @@ println! is one example.
Q Why can a macro take any number of arguments when a function cannot? @@ Macros match patterns of code before type checking @@ Macros are compiled to assembly @@ Macros ignore the borrow checker @@ Functions are always variadic @@ Rules can repeat.
P What does this program print? @@ 9 @@ 5 @@ 7 @@ 3 @@ The expr fragment keeps its grouping, so it is (2 + 1) * (2 + 1).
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
## Repetition and recursion
Q What does $( ... ),* mean in a macro pattern? @@ Repeat zero or more times, separated by commas @@ Repeat exactly once @@ Repeat one or more times @@ Make the pattern optional @@ + means one or more.
Q Which repeat sign means one or more? @@ + @@ * @@ ? @@ & @@ ? means zero or one.
Q What does macro hygiene mean? @@ Names a macro creates do not clash with yours @@ The macro cleans unused code @@ The macro formats the output @@ Macros cannot use variables @@ It stops accidental name capture.
Q How can a macro handle a list of any length? @@ A rule calls the macro again on the rest @@ It loops with while @@ It stores the list in a vector @@ It cannot @@ This is recursion.
P What does this program print? @@ 3 @@ 2 @@ 0 @@ 9 @@ The macro counts its arguments with recursion.
~~~
macro_rules! count {
    () => (0usize);
    ($h:expr $(, $t:expr)*) => (1usize + count!($($t),*));
}

fn main() {
    println!("{}", count!(7, 8, 9));
}
~~~
## Procedural macros
Q What does a procedural macro receive and return? @@ Token streams @@ Strings only @@ Compiled functions @@ Raw bytes @@ It reads code and writes code.
Q What must a crate with procedural macros declare in Cargo.toml? @@ proc-macro = true @@ macros = "all" @@ type = "plugin" @@ edition = "macro" @@ It is its own crate.
Q Which are the three kinds of procedural macro? @@ derive, attribute and function-like @@ simple, complex and nested @@ safe, unsafe and const @@ item, block and loop @@ Each is used in a different way.
Q Which crates help you parse and generate tokens? @@ syn and quote @@ serde and rand @@ clap and tokio @@ rayon and regex @@ syn parses, quote writes.
## Custom derive
Q What does #[derive(Debug)] do? @@ Writes an impl of Debug for the type @@ Prints the type at runtime @@ Makes the type public @@ Turns off warnings @@ It is a built-in derive macro.
Q What attribute marks a custom derive function? @@ #[proc_macro_derive(Name)] @@ #[custom_derive] @@ #[derive_macro] @@ #[macro_rules(Name)] @@ It lives in a proc-macro crate.
Q What does a derive macro read to do its job? @@ The struct's tokens, such as its name and fields @@ Your Cargo.lock @@ The running program's memory @@ The test results @@ Then it returns an impl block.
Q Which well-known crates use derive macros? @@ Serde, clap and thiserror @@ Only the standard library @@ None of them @@ Tokio only @@ #[derive(Serialize)] is one.
P What does this program print? @@ Point { x: 1, y: 2 } true @@ Point { x: 1, y: 2 } false @@ Point(1, 2) true @@ true @@ Debug prints the fields and the clone is equal.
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
Q What is a DSL? @@ A small language made for one kind of job @@ A way to compile Rust faster @@ A type of database @@ A set of lifetimes @@ vec! is a tiny one.
Q Which of these is a DSL-style macro? @@ json!({...}) in serde_json @@ fn main() @@ let x = 5 @@ struct Point @@ The braces hold JSON syntax.
Q What is a cost of a heavy macro DSL? @@ Error messages are harder to read @@ The program runs slower @@ It cannot be tested @@ It needs unsafe @@ Builds can also take longer.
Q When is a plain function better than a macro? @@ When one will do the job @@ When you need variable arguments @@ When you need new syntax @@ Never @@ Functions are easier to read and debug.
P What does this program print? @@ 6 @@ 3 @@ 0 @@ 123 @@ The macro expands to 0 + 1 + 2 + 3.
~~~
macro_rules! sum {
    ($($x:expr),*) => {
        0 $(+ $x)*
    };
}

fn main() {
    println!("{}", sum!(1, 2, 3));
}
~~~

# tooling
## Mocking
Q What is a mock in testing? @@ A fake stand-in for a real dependency @@ A slower copy of the code @@ A failing test on purpose @@ A kind of benchmark @@ It makes tests fast and repeatable.
Q What is the usual Rust way to make code easy to mock? @@ Depend on a trait and pass in a fake @@ Use global variables @@ Edit the code during the test @@ Use unsafe pointers @@ The test passes a different type.
Q Which crate generates mocks from traits? @@ mockall @@ clap @@ itertools @@ rayon @@ #[automock] writes the fake.
Q What is the danger of mocking too much? @@ The tests stop proving that the real parts work together @@ Mocks cannot be removed @@ The compiler rejects them @@ They slow the program down @@ Keep some integration tests.
P What does this program print? @@ false @@ true @@ 14 @@ morning @@ The fake clock says 14, which is not before 12.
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
    println!("{}", is_morning(&Fixed(14)));
}
~~~
## Property-based testing
Q What does a property-based test check? @@ A rule that must hold for many random inputs @@ One fixed example @@ Only the slowest input @@ The size of the binary @@ proptest and quickcheck do this.
Q What does shrinking do after a failure? @@ Finds the smallest input that still fails @@ Deletes the failing test @@ Removes the random seed @@ Reduces the build size @@ Small failures are easier to understand.
Q Which is a good property for a sort function? @@ The output has the same length as the input @@ It returns 0 @@ It is faster than before @@ It prints a message @@ A rule that holds for any list.
Q What is a round trip property? @@ decode(encode(x)) equals x @@ A test that loops forever @@ Running a test twice @@ Comparing two files @@ It is common for serializers.
## Benchmarks and profiling
Q Which build mode must you use when you measure speed? @@ --release @@ debug @@ check @@ doc @@ Debug builds are not optimised.
Q Which crate is the standard for benchmarks? @@ Criterion @@ Serde @@ Clap @@ Tokio @@ It reports statistics and slowdowns.
Q Where do Criterion benchmarks live? @@ In the benches folder @@ In the src/bin folder @@ In the target folder @@ In Cargo.lock @@ cargo bench runs them.
Q What does std::hint::black_box prevent? @@ The compiler removing the work you measure @@ A panic in the benchmark @@ Data races @@ Slow compile times @@ It hides the value from the optimiser.
Q What does a flame graph show? @@ Which functions the time is spent in @@ Which lines failed to compile @@ How much disk is used @@ Which crates are outdated @@ cargo flamegraph makes one.
## Documenting with rustdoc
Q Which comment style documents the item below it? @@ /// @@ // @@ /* @@ #! @@ //! documents the item it sits inside.
Q What happens to code blocks in documentation comments? @@ cargo test runs them as doc tests @@ They are ignored @@ They run only in release builds @@ They are deleted @@ Examples stay correct.
Q Which command builds and opens the HTML docs? @@ cargo doc --open @@ cargo read @@ cargo book @@ cargo help --html @@ rustdoc does the work.
Q Where are the docs of every published crate hosted? @@ docs.rs @@ play.rust-lang.org @@ lib.rs/docs @@ rustup.rs @@ It builds them on publish.
## Debugging
Q What does dbg!(x) do? @@ Prints the file, line, expression and value, and returns the value @@ Starts a debugger window @@ Removes the variable @@ Stops the program @@ It writes to standard error.
Q What are rust-gdb and rust-lldb? @@ Wrappers that add Rust-aware printing to GDB and LLDB @@ Compilers for debug builds @@ Package managers @@ Test runners @@ They ship with the toolchain.
Q Which kind of build keeps names the debugger needs? @@ A debug build (cargo build) @@ A release build only @@ A doc build @@ A check build @@ Debug is the default profile.
Q Which setting shows the call trace of a panic? @@ RUST_BACKTRACE=1 @@ RUST_TRACE=on @@ DEBUG=true @@ CARGO_TRACE=1 @@ Look for the first line in your own files.
P What does this program print on standard output? @@ 7 @@ 6 @@ [src/main.rs] 7 @@ 8 @@ dbg! writes to standard error and returns 6, then 1 is added.
~~~
fn main() {
    let b = dbg!(2 * 3) + 1;
    println!("{b}");
}
~~~

# web
## Web frameworks
Q Which framework comes from the Tokio team? @@ Axum @@ Rocket @@ Loco @@ Leptos @@ It builds on Tokio, Tower and hyper.
Q Which framework compiles to WebAssembly for the browser? @@ Leptos @@ Actix Web @@ Loco @@ Rocket @@ It can also render on the server.
Q Which framework is a batteries-included, Rails-style one built on Axum? @@ Loco @@ Rocket @@ Actix Web @@ hyper @@ It adds a database, jobs and generators.
Q What do almost all web frameworks have in common? @@ A router that sends each request to a handler @@ A built-in database @@ A graphical editor @@ A garbage collector @@ This chapter's task builds one by hand.
## Async runtimes
Q Why does an async program need a runtime crate? @@ The standard library has no executor @@ Async is a separate language @@ Futures are threads @@ The compiler cannot await @@ Something must poll the futures.
Q Which runtime is the most widely used? @@ Tokio @@ smol @@ async-std @@ rayon @@ Most crates expect it.
Q What does #[tokio::main] do? @@ Sets up the runtime around an async main @@ Makes main run on the GPU @@ Declares a macro @@ Starts a web server @@ main itself cannot be async by default.
Q Which runtime is small and simple, and recommended over async-std for new projects? @@ smol @@ actix @@ mio @@ crossbeam @@ It has few dependencies.
## HTTP clients and networking
Q Which crate is the friendly HTTP client? @@ reqwest @@ hyper @@ quinn @@ Axum @@ It is built on hyper.
Q What is hyper? @@ A low-level HTTP library for HTTP/1 and HTTP/2 @@ A JSON parser @@ A database driver @@ A GUI toolkit @@ Axum and reqwest use it.
Q What does quinn implement? @@ QUIC, the transport under HTTP/3 @@ FTP @@ SMTP @@ DNS @@ It runs on Tokio.
Q What does a raw HTTP request start with? @@ A request line such as GET / HTTP/1.1 @@ A JSON object @@ A binary header @@ The HTML page @@ Headers and a blank line follow.

# datacrates
## Serialization
Q What is serialization? @@ Turning a value into text or bytes @@ Running tasks in order @@ Compressing a file only @@ Checking types @@ Deserialization turns it back.
Q Which traits do you derive to use Serde? @@ Serialize and Deserialize @@ Read and Write @@ Encode and Decode @@ Parse and Print @@ Format crates then do the rest.
Q Which crate reads and writes TOML? @@ toml @@ serde_json @@ clap @@ regex @@ Cargo.toml is TOML.
Q Why is Serde called format agnostic? @@ One derived type works with JSON, TOML and more @@ It only supports JSON @@ It guesses the format at runtime @@ It needs a different struct per format @@ Format crates plug in.
## Databases and ORMs
Q Which crate is an ORM with queries checked at compile time? @@ Diesel @@ rusqlite @@ reqwest @@ Rocket @@ It is synchronous.
Q Which crate is async and checks plain SQL against a real database? @@ sqlx @@ Diesel @@ rusqlite @@ ring @@ Its query! macro does the check.
Q Which crate wraps SQLite for small apps? @@ rusqlite @@ sqlx @@ Diesel @@ Loco @@ Everything lives in one file.
Q Why use query parameters instead of joining strings into SQL? @@ To prevent SQL injection @@ To make the query shorter @@ To skip migrations @@ To avoid connection pools @@ User text cannot change the query.
## Cryptography
Q What is the first rule of cryptography in your own code? @@ Never invent your own @@ Write it from scratch for speed @@ Hide the algorithm @@ Use short keys @@ Use audited crates.
Q Which crate offers fast primitives such as HMAC and AES-GCM in one package? @@ ring @@ clap @@ Serde @@ Bevy @@ It comes from BoringSSL code.
Q How should you store passwords? @@ With a slow password hash such as argon2 @@ As plain text @@ With plain SHA-256 @@ With base64 @@ Slowness makes guessing expensive.
Q Which crate is now unmaintained and best avoided for new work? @@ sodiumoxide @@ ring @@ sha2 @@ argon2 @@ Choose ring or RustCrypto.

# apps
## CLI utilities
Q Which crate is the standard parser for command line arguments? @@ clap @@ termion @@ Serde @@ hyper @@ It handles --help for you.
Q What happened to structopt? @@ Its ideas were merged into clap's derive @@ It replaced clap @@ It became part of std @@ It parses JSON now @@ Use clap directly.
Q What does termion control? @@ The terminal: colours, cursor and key presses @@ Network sockets @@ Databases @@ Web pages @@ It is a low-level terminal library.
Q Where should a command line tool print its error messages? @@ To standard error @@ To standard output @@ To a log file only @@ Nowhere @@ eprintln! writes to it.
## GUI applications
Q Which GUI framework uses a web front end with a Rust back end? @@ Tauri @@ Iced @@ gtk-rs @@ GPUI @@ It uses the system web view.
Q Which GUI library follows the Elm architecture? @@ Iced @@ gtk-rs @@ Tauri @@ wgpu @@ State, messages, update and view.
Q Who makes GPUI? @@ The team behind the Zed editor @@ The Tokio team @@ The Bevy team @@ Mozilla @@ It is GPU accelerated.
Q What do gtk-rs bindings give you? @@ Native GTK widgets in Rust @@ A web view @@ A game engine @@ An HTTP client @@ GTK is a C toolkit.
P What does this program print? @@ 1 @@ 3 @@ 2 @@ 0 @@ Two Inc messages and one Dec message leave the count at 1.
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
Q What does ECS stand for in Bevy? @@ Entity Component System @@ Event Control Signal @@ Engine Core Server @@ Easy Compiled Script @@ Data lives in components.
Q Which crate is a graphics layer rather than an engine? @@ wgpu @@ Bevy @@ ggez @@ Fyrox @@ It runs over Vulkan, Metal, DirectX 12 and WebGPU.
Q Which engine ships with a scene editor? @@ Fyrox @@ macroquad @@ ggez @@ wgpu @@ It is a full engine.
Q Which crate is small, quick to compile and can run in a browser? @@ macroquad @@ Bevy @@ Fyrox @@ gtk-rs @@ It targets WebAssembly too.
P What does this program print? @@ 6 7 @@ 2 -1 @@ 6 -3 @@ 0 10 @@ After three steps, 0 + 3 * 2 and 10 + 3 * -1.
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

# systems
## Embedded Rust
Q What does #![no_std] mean? @@ Only the core library is available @@ The program has no main function @@ Standard output is faster @@ The code is unsafe @@ There is no operating system underneath.
Q What is embedded-hal? @@ A set of traits that abstract hardware such as pins and buses @@ A compiler for chips @@ A flashing tool @@ A web framework @@ Drivers work on any chip that implements it.
Q Which crate controls GPIO pins on a Raspberry Pi running Linux? @@ rppal @@ nrf-hal @@ wasmer @@ clap @@ nrf-hal is for Nordic chips.
Q Why does an embedded main often have the return type !? @@ It loops forever and never returns @@ It returns an error @@ It returns nothing useful @@ It is async @@ There is nowhere to return to.
P What does this program print? @@ 1000 @@ 1001 @@ 0001 @@ 1111 @@ Bit 3 is set and bit 0 is cleared.
~~~
fn main() {
    let mut reg: u8 = 0b0001;
    reg |= 1 << 3;
    reg &= !1;
    println!("{reg:04b}");
}
~~~
## WebAssembly
Q What is WebAssembly? @@ A compact binary format that runs in browsers and other runtimes @@ A JavaScript framework @@ A Rust compiler @@ A database format @@ It runs at close to native speed.
Q Which tool creates the glue between Rust and JavaScript? @@ wasm-bindgen @@ wasmer @@ clap @@ hyper @@ It passes strings and objects across.
Q Which tool builds and packages a crate for npm? @@ wasm-pack @@ wasmer @@ cargo audit @@ rustfmt @@ It uses wasm-bindgen.
Q Which tool runs .wasm files outside the browser? @@ wasmer @@ wasm-pack @@ wasm-bindgen @@ criterion @@ It is a standalone runtime.
Q Which target builds Rust for the browser? @@ wasm32-unknown-unknown @@ x86_64-pc-windows-msvc @@ thumbv7em-none-eabihf @@ aarch64-apple-darwin @@ Add it with rustup target add.

# concurrency
## RwLock and atomics
Q How many readers can hold an RwLock at once? @@ Many, as long as no writer holds it @@ Exactly one @@ None @@ Two at most @@ A writer needs it alone.
Q When does RwLock beat Mutex? @@ When reads are common and writes are rare @@ When every access writes @@ When there is one thread @@ Never @@ A Mutex lets only one thread in.
Q What does an atomic like AtomicUsize avoid? @@ A lock for a single shared value @@ Heap allocation @@ The borrow checker @@ Integer overflow @@ It uses a hardware instruction.
Q Which memory ordering is the safest default? @@ SeqCst @@ Relaxed @@ Acquire @@ Release @@ It gives one global order.
P What does this program print? @@ 5 8 @@ 8 8 @@ 5 5 @@ 8 5 @@ fetch_add returns the old value and then the counter holds 8.
~~~
use std::sync::atomic::{AtomicUsize, Ordering};

fn main() {
    let n = AtomicUsize::new(5);
    let old = n.fetch_add(3, Ordering::SeqCst);
    println!("{old} {}", n.load(Ordering::SeqCst));
}
~~~

# generics
## Lifetime elision and variance
Q What does lifetime elision do? @@ Lets the compiler fill in lifetimes by fixed rules @@ Removes lifetimes from the program @@ Makes references live forever @@ Turns references into copies @@ There are three rules.
Q What does elision rule 3 say? @@ With &self, the output gets the lifetime of self @@ Every output is 'static @@ Each input gets 'a @@ The longest input wins @@ Methods are the common case.
Q Why does longest(a: &str, b: &str) -> &str need annotations? @@ Two inputs, so no rule picks the output's lifetime @@ Strings are special @@ Return values are always generic @@ It is a method @@ You write <'a> yourself.
Q What does it mean that &'a T is covariant in 'a? @@ A longer-lived reference can stand in for a shorter one @@ It cannot be copied @@ It must be 'static @@ It cannot be returned @@ That is usually safe and invisible.
Q Which of these is invariant, which can cause "may not live long enough" errors? @@ &mut T in T @@ &T @@ Box<T> for a plain T @@ A string literal @@ The type cannot be swapped for a shorter one.
P What does this program print? @@ hello @@ hello world @@ world @@ h @@ One input reference, so rule 2 gives the output the same lifetime.
~~~
fn first_word(s: &str) -> &str {
    s.split(' ').next().unwrap_or("")
}

fn main() {
    println!("{}", first_word("hello world"));
}
~~~

# errors
## Custom error types
Q What should a custom error type implement so it fits the rest of Rust? @@ Display and std::error::Error @@ Copy and Clone @@ Default and Hash @@ Iterator and Drop @@ Then Box<dyn Error> accepts it.
Q Why implement From<ParseIntError> for your error? @@ So the ? operator converts it for you @@ So the error can be copied @@ So the error prints in colour @@ So the program never panics @@ ? calls From on the error.
Q Which crate is aimed at applications and gives one flexible error with context? @@ anyhow @@ thiserror @@ serde @@ clap @@ thiserror suits libraries.
Q Which crate writes the Display and Error code for a library's enum? @@ thiserror @@ anyhow @@ itertools @@ rayon @@ It uses #[error("...")].
P What does this program print? @@ missing key port @@ Missing("port") @@ port @@ error @@ Display uses the write! text, not the Debug form.
~~~
use std::fmt;

enum E {
    Missing(String),
}

impl fmt::Display for E {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            E::Missing(k) => write!(f, "missing key {k}"),
        }
    }
}

fn main() {
    println!("{}", E::Missing("port".into()));
}
~~~

# cargo
## Dependencies and features
Q What does the version "1.0" mean in Cargo.toml? @@ Any compatible 1.x release @@ Exactly 1.0.0 @@ Any version at all @@ Only the newest release @@ It means ^1.0.
Q Which section lists crates used only by tests and benchmarks? @@ [dev-dependencies] @@ [dependencies] @@ [build-dependencies] @@ [features] @@ They are not shipped to users.
Q What does Cargo.lock hold? @@ The exact versions that were built @@ Your source code @@ Your API keys @@ The list of features @@ Commit it for applications.
Q What is a Cargo feature? @@ A switch that turns optional code on @@ A kind of crate @@ A compiler error @@ A profile @@ Example: features = ["derive"].
Q Which command shows the tree of dependencies? @@ cargo tree @@ cargo graph @@ cargo deps @@ cargo list @@ It shows who depends on what.
`;
