export default String.raw`
# async
## Futures
@flow call async fn ~ get a future ~ .await ~ result
? Blocking versus awaiting
- A blocking call holds the whole thread.
- await gives the thread to other tasks while waiting.
- Never use thread::sleep inside async code.
## Runtimes
@tree runtime (tokio) ~ executor: polls tasks ~ reactor: watches I/O and timers ~ your tasks
? Starting with tokio
- Add it with the features you need.
- The macro builds the runtime around main.
~~~text
cargo add tokio --features full

#[tokio::main]
async fn main() {
    println!("{}", double(2).await);
}
~~~
## Many futures and streams
@compare join: wait for all ~ select: first one wins ~ stream: many values over time
? Tasks
- A spawned task runs on its own inside the runtime.
- Tasks are far cheaper than threads.
~~~text
let handle = tokio::spawn(async { 40 + 2 });
let answer = handle.await?;
~~~
## Under the hood
@loop executor calls poll ~ Pending: register a waker ~ waker signals ~ poll again until Ready
? The state machine
- Each await point becomes a state.
- Local variables are stored inside the future.
- That is why Pin matters: some of them point at each other.

# oop
## What Rust has
@compare Classes elsewhere: data plus methods plus inheritance ~ Rust: struct plus impl plus traits
? Composition
- Put one struct inside another.
- Share behaviour with traits and default methods.
~~~
struct Engine { hp: u32 }
struct Car { engine: Engine }

impl Car {
    fn power(&self) -> u32 { self.engine.hp }
}

fn main() {
    println!("{}", Car { engine: Engine { hp: 90 } }.power());
}
~~~
## Trait objects
@memory item: data pointer, vtable pointer => the value, and a table of its methods
? Static or dynamic
- Generics: chosen at compile time and fastest.
- dyn: chosen while running and allows mixed types.
- A trait with generic methods cannot be used as dyn.
## State pattern
@flow Draft ~ request_review() ~ PendingReview ~ approve() ~ Published
? Type states
- Methods that make no sense in a state do not exist on it.
~~~
struct Draft(String);
struct Published(String);

impl Draft {
    fn publish(self) -> Published { Published(self.0) }
}

fn main() {
    let post = Draft("hi".into()).publish();
    println!("{}", post.0);
}
~~~

# patterns
## Where patterns appear
@tree patterns ~ match arms ~ if let and while let ~ for loops ~ let and parameters
? Examples
~~~
fn show(&(x, y): &(i32, i32)) {
    println!("{x},{y}");
}

fn main() {
    for (i, c) in "ab".chars().enumerate() {
        println!("{i}:{c}");
    }
    let mut stack = vec![1, 2];
    while let Some(top) = stack.pop() {
        println!("{top}");
    }
    show(&(3, 4));
}
~~~
## Refutability
@compare irrefutable: always matches, use in let and for ~ refutable: may fail, use in if let and match
? The compiler message
- "refutable pattern in local binding" means add else or use if let.
## Syntax
@flow value ~ shape fits? ~ guard true? ~ bind names and run
? Destructuring and @
~~~
struct P { x: i32, y: i32 }

fn main() {
    let p = P { x: 0, y: 7 };
    match p {
        P { x: 0, y: n @ 1..=9 } => println!("on axis at {n}"),
        P { x, .. } => println!("x is {x}"),
    }
}
~~~

# advanced
## Unsafe Rust
@tree unsafe powers ~ dereference raw pointers ~ call unsafe functions ~ mutable statics ~ unsafe traits and unions
? A safe wrapper
- Keep the unsafe block small.
- Write a SAFETY comment explaining why it is correct.
~~~
fn first(v: &[u8]) -> Option<u8> {
    if v.is_empty() {
        return None;
    }
    // SAFETY: the slice has at least one item.
    Some(unsafe { *v.as_ptr() })
}

fn main() {
    println!("{:?}", first(&[9]));
}
~~~
## Advanced traits and types
@compare type alias: another name for the same type ~ newtype: a distinct new type
? Never type and Sized
- A function returning ! never comes back.
- str and dyn Trait have no fixed size, so use them behind a pointer.
- ?Sized relaxes the default size requirement.
## Functions and macros
@flow macro call ~ pattern matches tokens ~ code is generated ~ compiler checks it
? Macros or functions?
- Macros accept any number of arguments.
- They can create new items.
- Prefer a function when one is enough, since it is easier to read.

# server
## Single threaded
@flow browser request ~ TcpListener accepts ~ read request line ~ write response
? Reading the request
- The first line holds the method and path.
- Wrap the stream in a BufReader to read lines.
~~~
use std::io::{BufRead, BufReader};

fn request_line(input: impl std::io::Read) -> String {
    BufReader::new(input)
        .lines()
        .next()
        .and_then(Result::ok)
        .unwrap_or_default()
}

fn main() {
    println!("{}", request_line("GET / HTTP/1.1\r\n\r\n".as_bytes()));
}
~~~
## Thread pool
@tree ThreadPool ~ sender: jobs go in ~ shared receiver ~ worker 1 ~ worker 2 ~ worker 3
? The job type
- A boxed closure that runs once and can cross threads.
~~~
type Job = Box<dyn FnOnce() + Send + 'static>;

fn main() {
    let job: Job = Box::new(|| println!("working"));
    std::thread::spawn(job).join().unwrap();
}
~~~
## Graceful shutdown
@flow pool dropped ~ sender dropped ~ workers see closed channel ~ join each worker
? Why it matters
- Requests in progress get to finish.
- The program does not exit with half-written responses.

# latest
## Edition 2024
@flow edition 2021 project ~ cargo fix --edition ~ set edition = "2024" ~ cargo test
? Async closures
- Written async || {}.
- They can borrow from their surroundings across await.
## Let chains (1.88, edition 2024)
@flow Some(input)? ~ parses? ~ greater than 10? ~ run the block
? Before and after
- Before: three nested if blocks.
- Now: one condition joined with &&.
## if let guards (1.95)
@tree arm ~ pattern: Some(s) ~ guard: if let Ok(n) ~ body uses s and n
? Fall through
- If the guard fails, matching moves to the next arm.
## Recent library additions
@tree recent additions ~ assert_matches! (1.96) ~ bool::toggle (1.100) ~ trim_prefix and trim_suffix (1.100) ~ Vec::from_fn (1.100)
? Check your version
- Newer methods need a newer toolchain.
- rustup update gets the latest stable.
~~~text
rustc --version
rustup update
~~~
## Never type (1.100)
@compare normal type: has values ~ never type !: has no values so it never returns
? Where you see it
- panic!, loop without break, and process::exit.
- It can stand in for any type, which lets match arms differ.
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
