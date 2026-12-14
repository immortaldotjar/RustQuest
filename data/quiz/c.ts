export default String.raw`
# async
## Futures
Q What is a future? @@ A value that will be ready later @@ A thread @@ A file @@ A macro @@ It is polled until it is ready.
Q What does .await do inside an async function? @@ Waits for the future without blocking the thread @@ Blocks the whole thread @@ Starts a new thread @@ Cancels the future @@ Other tasks can run while it waits.
Q What does calling an async fn do by itself? @@ Returns a future that has not run yet @@ Runs it at once @@ Spawns a thread @@ Panics @@ Futures are lazy.
Q What does poll return? @@ Ready or Pending @@ Ok or Err @@ Some or None @@ True or False @@ Pending means try again after a wake-up.
P What does this program print? @@ 6 @@ 3 @@ 0 @@ 12 @@ Both awaited calls return 3, so the block gives 6.
~~~
use std::future::Future;
use std::pin::pin;
use std::task::{Context, Poll, Waker};

async fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn block_on<F: Future>(f: F) -> F::Output {
    let mut f = pin!(f);
    let mut cx = Context::from_waker(Waker::noop());
    loop {
        if let Poll::Ready(v) = f.as_mut().poll(&mut cx) {
            return v;
        }
    }
}

fn main() {
    println!("{}", block_on(async { add(1, 2).await + add(1, 2).await }));
}
~~~
## Runtimes
Q Why does Rust need a runtime crate for async? @@ The standard library has no executor @@ Async is not part of the language @@ Futures are threads @@ It is a licence issue @@ Crates such as tokio provide one.
Q What does an executor do? @@ Polls futures until they finish @@ Compiles code @@ Opens files @@ Formats code @@ It also handles wake-ups.
Q Which attribute starts a tokio program? @@ #[tokio::main] @@ #[async_main] @@ #[runtime] @@ #[start] @@ It sets up the runtime around main.
Q Can you use .await in a normal fn? @@ No, only inside async code @@ Yes @@ Only in main @@ Only with unsafe @@ The function must be async.
## Many futures and streams
Q What does spawning a task do? @@ Runs a future in the background @@ Blocks the caller @@ Creates an OS thread always @@ Cancels the others @@ The runtime schedules it.
Q What does join! do with futures? @@ Waits for all of them @@ Waits for the first one @@ Cancels them @@ Sorts them @@ select! waits for the first.
Q What is a stream? @@ An async version of an iterator @@ A file handle @@ A thread @@ A socket @@ It yields items over time.
Q Why not hold a std mutex guard across an await? @@ The task may be paused while the lock is held @@ It is too slow @@ It is not allowed to compile @@ It leaks memory @@ Other tasks may then block.
## Under the hood
Q What does the compiler turn an async fn into? @@ A state machine @@ A thread @@ A closure only @@ A macro @@ Each await is a possible pause point.
Q What does Pin do? @@ Keeps a value from moving in memory @@ Pins a thread to a core @@ Copies a value @@ Frees memory @@ Self-referencing futures need it.
Q What is a waker for? @@ Telling the executor a future can make progress @@ Starting a program @@ Dropping a value @@ Locking a mutex @@ The executor polls it again.
Q Which is cheaper, a task or an OS thread? @@ A task @@ An OS thread @@ They cost the same @@ Neither uses memory @@ So you can run thousands of tasks.

# oop
## What Rust has
Q Does Rust have inheritance of fields from a parent struct? @@ No @@ Yes @@ Only with derive @@ Only for enums @@ Traits and composition do the job.
Q How do you hide a struct field from other modules? @@ Leave it without pub @@ Add private @@ Use hidden @@ Use mut @@ Fields are private by default.
Q Which feature gives shared behaviour across types? @@ Traits @@ Classes @@ Static @@ Unions @@ Types implement the trait.
Q Why is encapsulation useful? @@ You can change the inside without breaking users @@ It makes code shorter @@ It avoids borrowing @@ It speeds up compile @@ Only the public methods are the contract.
## Trait objects
Q What does dyn Trait mean? @@ The exact type is found at runtime @@ The type is known at compile time @@ A dynamic library @@ A macro @@ It uses a vtable.
Q Why is Vec<Box<dyn Shape>> useful? @@ It holds different types that share a trait @@ It is faster than Vec<T> @@ It avoids the heap @@ It copies items @@ The items need not be one type.
Q What is the cost of dynamic dispatch? @@ A lookup at call time @@ None @@ A garbage collector @@ Extra threads @@ Generics are resolved at compile time.
Q What makes a trait not object safe? @@ A method that returns Self @@ A method with &self @@ A default method @@ A doc comment @@ The size would be unknown.
P What does this program print? @@ 90 @@ 60 @@ 30 @@ 16 @@ The areas 30 and 60 are added.
~~~
trait Shape {
    fn area(&self) -> u32;
}

struct Rect {
    w: u32,
    h: u32,
}

impl Shape for Rect {
    fn area(&self) -> u32 {
        self.w * self.h
    }
}

fn main() {
    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Rect { w: 6, h: 5 }), Box::new(Rect { w: 10, h: 6 })];
    println!("{}", shapes.iter().map(|s| s.area()).sum::<u32>());
}
~~~
## State pattern
Q What does the state pattern change when a post is approved? @@ The object swaps to another state value @@ The code is recompiled @@ The type name @@ The crate @@ Behaviour follows the current state.
Q What does self: Box<Self> let a method do? @@ Consume the state and return a new one @@ Borrow it @@ Copy it @@ Print it @@ The old state cannot be used again.
Q Which is an alternative to state objects? @@ Encoding states as types @@ Global variables @@ Panics @@ Macros only @@ Invalid actions then fail to compile.
P What does this program print? @@ hi @@ (empty line) @@ hihi @@ draft @@ The draft hides the text, the published state shows it.
~~~
trait State {
    fn approve(self: Box<Self>) -> Box<dyn State>;
    fn show<'a>(&self, text: &'a str) -> &'a str;
}

struct Draft;
struct Published;

impl State for Draft {
    fn approve(self: Box<Self>) -> Box<dyn State> {
        Box::new(Published)
    }
    fn show<'a>(&self, _text: &'a str) -> &'a str {
        ""
    }
}

impl State for Published {
    fn approve(self: Box<Self>) -> Box<dyn State> {
        self
    }
    fn show<'a>(&self, text: &'a str) -> &'a str {
        text
    }
}

fn main() {
    let s: Box<dyn State> = Box::new(Draft);
    print!("{}", s.show("hi"));
    let s = s.approve();
    println!("{}", s.show("hi"));
}
~~~

# patterns
## Where patterns appear
Q Which of these accept a pattern? @@ let, match arms, function parameters and for loops @@ Only match @@ Only let @@ Only functions @@ Patterns are everywhere.
Q What does while let do? @@ Loops while the pattern matches @@ Loops forever @@ Loops once @@ Declares a variable @@ Often used with pop().
Q What does let (a, b) = pair; do? @@ Destructures the tuple @@ Copies it @@ Sorts it @@ Fails to compile @@ Each name gets a field.
P What does this program print? @@ [2, 1] @@ [1, 2] @@ (2, 1) @@ 2 1 @@ The pair is split, then swapped into an array.
~~~
fn main() {
    let (a, b) = (1, 2);
    println!("{:?}", [b, a]);
}
~~~
## Refutability
Q What is an irrefutable pattern? @@ One that always matches @@ One that may fail @@ One with a guard @@ One using _ only @@ let needs this kind.
Q Why does let Some(x) = opt; fail to compile? @@ The pattern can fail @@ Some is private @@ x is unused @@ opt is mutable @@ Use if let or let else.
Q What does let else allow? @@ A refutable pattern with a diverging else block @@ A second let @@ A default value @@ A macro @@ The else must return, break or panic.
Q What does if let do when the pattern does not match? @@ Skips the block @@ Panics @@ Returns an error @@ Matches anyway @@ An else block may handle it.
## Syntax
Q What does 1 | 2 mean in a pattern? @@ Either 1 or 2 @@ Bit OR @@ 1 and 2 @@ Range @@ It is an or-pattern.
Q What does 1..=5 match? @@ 1 through 5 @@ 1 through 4 @@ Only 5 @@ A slice @@ The end is included.
Q What does the @ binding do? @@ Names a value while testing it @@ Declares a macro @@ Marks a lifetime @@ Imports a crate @@ n @ 1..=5 binds n.
Q What does .. do in a pattern? @@ Ignores the rest of the fields @@ Makes a range only @@ Repeats the value @@ Ends the match @@ _ ignores a single value.
Q What does a match guard add? @@ An extra if condition on an arm @@ A new arm @@ A default value @@ A loop @@ The arm runs only if the guard is true.
P What does this program print? @@ on axis at 7 @@ off @@ on axis at 0 @@ on axis at (0, 7) @@ The first arm matches because x is 0, and y is 7.
~~~
fn main() {
    let p = (0, 7);
    match p {
        (0, y) | (y, 0) => println!("on axis at {y}"),
        _ => println!("off"),
    }
}
~~~

# advanced
## Unsafe Rust
Q What does unsafe allow? @@ Dereferencing raw pointers and calling unsafe functions @@ Turning off the borrow checker everywhere @@ Skipping the compiler @@ Removing types @@ You promise the rules still hold.
Q Which is NOT an unsafe superpower? @@ Ignoring lifetimes in safe code @@ Dereferencing a raw pointer @@ Calling an unsafe function @@ Accessing a mutable static @@ Safe code stays checked.
Q Why wrap unsafe code in a safe function? @@ Users get a safe interface @@ It runs faster @@ It is required by rustc @@ It removes warnings @@ The unsafe part stays small.
Q What does extern "C" help with? @@ Calling code in other languages @@ Compiling C @@ Printing @@ Threads @@ It describes the foreign ABI.
P What does this program print? @@ Some(9) @@ Some(2) @@ None @@ Some(3) @@ The raw pointer writes 9 into the second slot.
~~~
fn main() {
    let mut v = [1, 2, 3];
    let p = v.as_mut_ptr();
    unsafe {
        *p.add(1) = 9;
    }
    println!("{:?}", v.get(1));
}
~~~
## Advanced traits and types
Q What is an associated type? @@ A type named inside a trait @@ A type alias for numbers @@ A macro @@ A lifetime @@ Iterator has Item.
Q Which trait overloads the + operator? @@ std::ops::Add @@ Plus @@ Sum @@ AddOp @@ Implement it for your type.
Q What is the newtype pattern? @@ Wrapping a type in a tuple struct @@ Renaming a crate @@ A new keyword @@ A macro @@ It lets you implement foreign traits.
Q What does type Km = u32; make? @@ An alias, not a new type @@ A new type @@ A trait @@ A struct @@ Km and u32 are interchangeable.
P What does this program print? @@ V(4, 6) @@ V(3, 4) @@ V(1, 2) @@ (4, 6) @@ Adding two V values adds each field.
~~~
use std::ops::Add;

#[derive(Debug, Clone, Copy)]
struct V(i32, i32);

impl Add for V {
    type Output = V;
    fn add(self, o: V) -> V {
        V(self.0 + o.0, self.1 + o.1)
    }
}

fn main() {
    println!("{:?}", V(1, 2) + V(3, 4));
}
~~~
## Functions and macros
Q What does a function pointer type look like? @@ fn(i32) -> i32 @@ Fn(i32) @@ &fn @@ ptr(i32) @@ Closures that capture nothing coerce to it.
Q How is a macro different from a function? @@ It works on code before compilation @@ It runs slower @@ It cannot take arguments @@ It is a type @@ macro_rules! matches patterns of code.
Q Which kind of macro is #[derive(Debug)]? @@ Procedural @@ Declarative only @@ A function @@ A comment @@ Procedural macros take tokens in and give tokens out.
P What does this program print? @@ 6 @@ 3 @@ 9 @@ 2 @@ The macro expands to 3 * 2.
~~~
macro_rules! double {
    ($x:expr) => {
        $x * 2
    };
}

fn main() {
    println!("{}", double!(3));
}
~~~

# server
## Single threaded
Q Which type listens for TCP connections? @@ TcpListener @@ TcpServer @@ HttpListener @@ Socket::new @@ bind takes an address.
Q What does an HTTP request start with? @@ A request line such as GET / HTTP/1.1 @@ A JSON body @@ A binary header @@ The HTML @@ Then come headers and a blank line.
Q What status line means success? @@ HTTP/1.1 200 OK @@ HTTP/1.1 404 NOT FOUND @@ HTTP/1.1 500 @@ GET 200 @@ 404 means not found.
Q Why is one thread a problem for a server? @@ A slow request blocks all the others @@ Threads are not supported @@ It uses too much memory @@ It cannot read files @@ Everyone queues behind it.
P What does this program print? @@ GET / HTTP/1.1 @@ Host: x @@ GET @@ HTTP/1.1 @@ The first line of a request is the request line.
~~~
fn main() {
    let req = "GET / HTTP/1.1\r\nHost: x\r\n\r\n";
    println!("{}", req.lines().next().unwrap());
}
~~~
## Thread pool
Q Why use a thread pool? @@ To limit the number of threads and reuse them @@ To make one thread @@ To avoid channels @@ To skip locks @@ Unlimited threads could overload the server.
Q How do workers receive jobs? @@ Through a shared channel receiver @@ By polling a file @@ From the compiler @@ By signals @@ The receiver is wrapped in Arc<Mutex<_>>.
Q What type is a job? @@ Box<dyn FnOnce() + Send + 'static> @@ A String @@ i32 @@ A thread @@ It is a boxed closure.
P What does this program print? @@ working @@ nothing @@ job @@ It panics @@ The worker thread runs the job it received.
~~~
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<Box<dyn FnOnce() + Send>>();
    let h = thread::spawn(move || {
        for job in rx {
            job();
        }
    });
    tx.send(Box::new(|| println!("working"))).unwrap();
    drop(tx);
    h.join().unwrap();
}
~~~
## Graceful shutdown
Q What does implementing Drop on the pool let you do? @@ Wait for workers when the pool goes away @@ Make it faster @@ Skip threads @@ Hide errors @@ Cleanup runs automatically.
Q How can workers learn it is time to stop? @@ The sender is dropped so recv returns an error @@ A global flag only @@ They cannot @@ The OS kills them @@ The loop then ends.
Q Why join the worker threads? @@ So jobs finish before the program exits @@ To start them @@ To rename them @@ To lock them @@ Otherwise work could be cut off.
Q Why is Option<JoinHandle> used in a worker? @@ take() lets you move the handle out in drop @@ It is faster @@ It hides the thread @@ It is required by rustc @@ join needs ownership.

# latest
## Edition 2024
Q How do you move a project to edition 2024? @@ cargo fix --edition, then set edition = "2024" @@ Rewrite it @@ Install a new OS @@ Delete Cargo.lock @@ cargo fix migrates the code.
Q Can crates of different editions work together? @@ Yes @@ No @@ Only on Linux @@ Only in release @@ Editions are per crate.
Q What are async closures? @@ Closures written async || {} @@ Closures run in threads @@ A kind of macro @@ Closures with no body @@ They can borrow across await.
Q Where is the edition chosen? @@ In Cargo.toml @@ In main.rs only @@ In rustup @@ In the terminal @@ edition = "2024".
## Let chains (1.88, edition 2024)
Q What do let chains let you do? @@ Join if let conditions with && @@ Chain threads @@ Chain files @@ Chain macros @@ They replace nested ifs.
Q What happens when one condition in a let chain fails? @@ The whole block is skipped @@ The next one still runs @@ It panics @@ It returns an error @@ The chain is evaluated left to right.
Q Which edition do let chains need? @@ 2024 @@ 2015 @@ 2018 @@ Any @@ They arrived in 1.88 with edition 2024.
P What does this program print? @@ big 42 @@ small @@ big @@ 42 @@ Some matches and 42 is greater than 10.
~~~
fn main() {
    let n = Some(42);
    if let Some(x) = n && x > 10 {
        println!("big {x}");
    }
}
~~~
## if let guards (1.95)
Q What can a match guard now contain? @@ if let @@ Only plain conditions @@ A loop @@ A macro only @@ It matches a second pattern.
Q What happens if the guard's pattern fails? @@ Matching moves to the next arm @@ The program panics @@ The arm still runs @@ The match ends @@ Like a normal failed guard.
Q Which names can the arm body use? @@ Names from both the pattern and the guard @@ Only the pattern's @@ Only the guard's @@ None @@ Both are bound.
P What does this program print? @@ number 7 @@ other @@ number @@ 7 @@ The guard parses "7" into a number.
~~~
fn main() {
    let v = Some("7");
    match v {
        Some(s) if let Ok(n) = s.parse::<i32>() => println!("number {n}"),
        _ => println!("other"),
    }
}
~~~
## Recent library additions
Q Which macro for checking patterns arrived in 1.96? @@ assert_matches! @@ assert_pattern! @@ matches_all! @@ check! @@ It asserts that a value matches a pattern.
Q What does bool::toggle do? @@ Flips the value @@ Prints it @@ Parses it @@ Counts it @@ true becomes false.
Q What do trim_prefix and trim_suffix do? @@ Remove one given prefix or suffix @@ Trim all spaces @@ Add text @@ Sort text @@ Unlike trim_start_matches they remove it once.
Q How do you get newer methods? @@ rustup update @@ cargo yank @@ cargo clean @@ Edit Cargo.lock @@ Check with rustc --version.
## Never type (1.100)
Q What is the never type written as? @@ ! @@ ? @@ _ @@ () @@ It has no values.
Q Which of these has the type !? @@ panic! @@ println! @@ vec! @@ format! @@ It never returns.
Q Why can a match arm with panic! sit beside an arm returning a number? @@ ! can stand in for any type @@ panic! returns zero @@ Types are ignored @@ It is a macro rule @@ So all arms agree.
P What does this program print? @@ 5 @@ not a number @@ 0 @@ It panics @@ The parse succeeds, so the panic arm is never reached.
~~~
fn main() {
    let n: u32 = match "5".parse() {
        Ok(v) => v,
        Err(_) => panic!("not a number"),
    };
    println!("{n}");
}
~~~
`;
