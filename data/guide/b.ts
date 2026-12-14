export default String.raw`
# errors
## panic!
@flow panic! ~ print message ~ unwind the stack ~ thread ends
? What causes a panic
- Calling panic! yourself.
- Indexing past the end of a vector.
- unwrap on None or Err.
? Reading the message
- It shows the file and line of the panic.
- With a backtrace, look for the first line in your own files.
~~~text
RUST_BACKTRACE=1 cargo run
~~~
## Result
@tree Result<T, E> ~ Ok(T): success ~ Err(E): why it failed
? Matching on the error kind
- Some errors have kinds you can react to.
- For files, NotFound is a common one.
~~~
use std::fs::File;
use std::io::ErrorKind;

fn main() {
    match File::open("missing.txt") {
        Ok(_) => println!("opened"),
        Err(e) if e.kind() == ErrorKind::NotFound => println!("no such file"),
        Err(e) => println!("other: {e}"),
    }
}
~~~
## The ? operator
@flow call ~ Ok: keep the value and continue ~ Err: return it to the caller
? Your own error types
- An enum lists everything that can go wrong.
- From conversions let ? change one error into another.
~~~
use std::num::ParseIntError;

#[derive(Debug)]
enum AppError { Parse(ParseIntError), Zero }

impl From<ParseIntError> for AppError {
    fn from(e: ParseIntError) -> Self { AppError::Parse(e) }
}

fn half(s: &str) -> Result<u32, AppError> {
    let n: u32 = s.parse()?;
    if n == 0 { return Err(AppError::Zero); }
    Ok(n / 2)
}

fn main() {
    println!("{:?} {:?} {:?}", half("8"), half("0"), half("x"));
}
~~~
? Error crates
- thiserror: derive error types for libraries.
- anyhow: one flexible error type for applications.
## Panic or not?
@tree Something failed ~ expected: return Result ~ a bug: panic ~ prototype or test: unwrap
? Encode rules in types
- Check a value once in a constructor.
- Other code can then trust the type.
~~~
struct Guess(u32);

impl Guess {
    fn new(v: u32) -> Option<Self> {
        (1..=100).contains(&v).then(|| Guess(v))
    }
}

fn main() {
    println!("{}", Guess::new(500).map_or(0, |g| g.0));
}
~~~

# generics
## Generics
@flow fn id<T> ~ used with i32 and str ~ compiler writes one copy for each
? Generic structs and enums
- Option<T>, Vec<T> and Result<T, E> are generic.
- Your types can be too.
~~~
struct Pair<T> { a: T, b: T }

impl<T: std::fmt::Display> Pair<T> {
    fn show(&self) -> String {
        format!("{} {}", self.a, self.b)
    }
}

fn main() {
    println!("{}", Pair { a: 1, b: 2 }.show());
}
~~~
## Traits
@tree trait Greet ~ Cat implements it ~ Dog implements it ~ any T: Greet accepted
? Ways to write a bound
- fn f(x: &impl Display)
- fn f<T: Display>(x: &T)
- where T: Display, placed after the signature.
? The orphan rule
- You may implement a trait if the trait or the type is yours.
- This stops two crates giving conflicting implementations.
## Lifetimes
@flow data created ~ reference borrows it ~ reference last used ~ data dropped
? Why annotate
- With two input references the compiler cannot know which one is returned.
- Annotations state the relationship so it can be checked.
? When you can skip them
- One input reference: the output uses its lifetime.
- Methods: the output uses the lifetime of &self.
- A struct that stores a reference needs an annotation.
~~~
struct Excerpt<'a> { part: &'a str }

fn main() {
    let book = String::from("Call me. Later.");
    let e = Excerpt { part: book.split('.').next().unwrap() };
    println!("{}", e.part);
}
~~~

# tests
## Writing tests
@flow arrange the data ~ act: call the code ~ assert the result
? Testing failures
- should_panic can check part of the message.
- A test returning Result fails on Err.
~~~
#[cfg(test)]
mod tests {
    #[test]
    #[should_panic(expected = "boom")]
    fn explodes() {
        panic!("boom");
    }

    #[test]
    fn parses() -> Result<(), std::num::ParseIntError> {
        assert_eq!("2".parse::<u8>()?, 2);
        Ok(())
    }
}
~~~
## Running
@flow cargo test ~ compile test build ~ run in parallel ~ report pass or fail
? Reading the output
- ok means passed, FAILED means an assert or panic.
- Printed text is hidden for passing tests.
- Tests run in parallel, so do not share files between them.
## Organisation
@tree project ~ src/lib.rs: code and unit tests ~ tests/api.rs: integration tests ~ doc comments: doc tests
? Doc tests
- Code blocks in /// comments are compiled and run.
- They keep your examples correct.

# io
## Arguments and files
@flow terminal args ~ env::args() ~ read_to_string ~ search ~ print
? A small config
- Skip the first argument, which is the program name.
- Return an error when something is missing.
~~~
struct Config { query: String, path: String }

fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
    args.next();
    let query = args.next().ok_or("missing query")?;
    let path = args.next().ok_or("missing path")?;
    Ok(Config { query, path })
}

fn main() {
    match build(std::env::args()) {
        Ok(c) => println!("{} in {}", c.query, c.path),
        Err(e) => eprintln!("{e}"),
    }
}
~~~
## Structure
@tree minigrep ~ main.rs: read config and report errors ~ lib.rs: run() and search()
? Why split
- Library functions can be tested.
- main only decides what to do with errors.
## TDD and environment
@loop write a failing test ~ make it pass ~ tidy the code
? Environment variables
- Set them before the command.
- var returns Err when the variable is missing.
~~~text
IGNORE_CASE=1 cargo run -- to poem.txt
~~~
## Errors to stderr
@compare stdout: real results can be saved to a file ~ stderr: errors still show on screen
? Redirecting
- > sends only stdout to the file.
- 2> sends stderr.
~~~text
cargo run -- to poem.txt > output.txt
~~~

# closures
## Closures
@compare Fn: only reads captures ~ FnMut: changes captures ~ FnOnce: moves captures out
? How capture is chosen
- The compiler picks the gentlest way that works.
- move forces ownership, for threads or returned closures.
~~~
fn main() {
    let mut count = 0;
    let mut tick = || count += 1;
    tick();
    tick();
    println!("{count}");
}
~~~
## Iterators
@flow source: [1,2,3,4] ~ filter even ~ map +10 ~ collect: [12,14]
? The Iterator trait
- It needs one method: next, returning Option.
- Every adapter comes for free.
~~~
struct Count(u32);

impl Iterator for Count {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        (self.0 < 3).then(|| {
            self.0 += 1;
            self.0
        })
    }
}

fn main() {
    println!("{}", Count(0).sum::<u32>());
}
~~~
## Performance
@compare for loop: you manage the steps ~ iterator chain: same speed and states the intent
? Why it is fast
- Closures and adapters are inlined by the optimiser.
- Bounds checks can often be removed.
- Measure with --release, not debug builds.

# cargo
## Profiles
@compare dev: quick to build, easy to debug ~ release: slow to build, fast to run
? Changing a profile
- opt-level goes from 0 to 3.
- lto can make the program smaller and faster.
~~~text
[profile.release]
opt-level = 3
lto = true
~~~
## Publishing
@flow write /// docs ~ add description and license ~ cargo login ~ cargo publish ~ on crates.io
? Version numbers (SemVer)
- patch: bug fixes.
- minor: new features that do not break users.
- major: breaking changes.
## Workspaces and tools
@tree workspace ~ Cargo.toml: members ~ app/ ~ core/ ~ target/: shared
? Workspace file
- The root lists the member packages.
- cargo test -p core tests one member.
~~~text
[workspace]
resolver = "3"
members = ["app", "core"]
~~~
? Features
- Features switch optional code on.
- Users pick them to keep builds small.
~~~text
serde = { version = "1", features = ["derive"] }
~~~

# smart
## Box
@memory list: Cons 1, pointer => Cons 2, pointer => Nil
? When to use Box
- A type whose size would be infinite without it.
- Moving a large value cheaply.
- Holding a trait object: Box<dyn Trait>.
## Deref and Drop
@flow create value ~ use through *deref ~ leave scope ~ drop() runs
? Seeing Drop work
- Values drop in reverse order of creation.
~~~
struct Noisy(&'static str);

impl Drop for Noisy {
    fn drop(&mut self) {
        println!("bye {}", self.0);
    }
}

fn main() {
    let _a = Noisy("a");
    let b = Noisy("b");
    drop(b);
    println!("end");
}
~~~
## Rc and RefCell
@memory a: Rc => shared value, count 2 ~ b: Rc => (same value as a)
? Picking a pointer
- Box: one owner.
- Rc: many owners, one thread.
- Arc: many owners, many threads.
- RefCell or Mutex: change through a shared handle.
## Cycles
@loop node A holds B ~ node B holds A ~ count never reaches zero
? Weak in practice
- Parent owns children with Rc.
- Child points back with Weak.
- upgrade returns None if the parent is gone.
~~~
use std::rc::{Rc, Weak};

fn main() {
    let strong = Rc::new(5);
    let weak: Weak<i32> = Rc::downgrade(&strong);
    println!("{:?}", weak.upgrade());
    drop(strong);
    println!("{:?}", weak.upgrade());
}
~~~

# concurrency
## Threads
@flow main thread ~ spawn worker ~ both run ~ join: main waits
? Scoped threads
- Plain spawn needs owned data.
- A scope lets threads borrow because it waits for them.
~~~
fn main() {
    let v = vec![1, 2, 3];
    std::thread::scope(|s| {
        s.spawn(|| println!("sum {}", v.iter().sum::<i32>()));
    });
    println!("{v:?}");
}
~~~
## Message passing
@flow producer ~ send ~ channel ~ recv ~ consumer
? Receiving many messages
- Looping over the receiver ends when all senders are dropped.
~~~
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for id in 0..3 {
        let tx = tx.clone();
        thread::spawn(move || tx.send(id).unwrap());
    }
    drop(tx);
    let mut all: Vec<i32> = rx.iter().collect();
    all.sort();
    println!("{all:?}");
}
~~~
## Shared state
@loop thread asks for the lock ~ uses the data ~ guard drops and unlocks
? Counter shared by threads
- Arc shares ownership and Mutex protects the value.
- Holding two locks in different orders can deadlock.
~~~
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let n = Arc::new(Mutex::new(0));
    let hs: Vec<_> = (0..4)
        .map(|_| {
            let n = Arc::clone(&n);
            thread::spawn(move || *n.lock().unwrap() += 1)
        })
        .collect();
    for h in hs {
        h.join().unwrap();
    }
    println!("{}", *n.lock().unwrap());
}
~~~
## Send and Sync
@compare Send: may move to another thread ~ Sync: &T may be shared between threads
? Examples
- i32, String and Arc<i32> are Send and Sync.
- Rc is neither.
- RefCell is Send but not Sync.
`;
