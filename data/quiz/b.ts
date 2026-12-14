export default String.raw`
# collections
## Vectors
Q What does v.get(10) return on a vector with three items? @@ None @@ A panic @@ 0 @@ An empty vector @@ get is the safe lookup, v[10] would panic.
Q Why can you not push to a vector while holding a reference to one of its items? @@ The vector may move to a bigger block of memory @@ Vectors are read only @@ References are slow @@ push is private @@ The reference would dangle.
Q Which macro builds a vector? @@ vec! @@ list! @@ array! @@ new! @@ vec![1, 2, 3].
Q What does Vec::with_capacity(n) do? @@ Reserves room in advance @@ Fills it with n zeros @@ Fixes the length @@ Limits the maximum size @@ It avoids moving to bigger blocks.
P What does this program print? @@ [1, 2, 3] true @@ [3, 1, 2] true @@ [1, 2, 3] false @@ [1, 2] true @@ sort puts the items in order.
~~~
fn main() {
    let mut v = Vec::with_capacity(4);
    v.extend([3, 1, 2]);
    v.sort();
    println!("{v:?} {}", v.contains(&2));
}
~~~
## Strings
Q Why can you not write s[0] on a String? @@ UTF-8 characters vary in byte length @@ Strings are private @@ It is too slow to compile @@ Strings are read only @@ Use chars() or bytes().
Q What does len() count on a String? @@ Bytes @@ Letters @@ Words @@ Lines @@ A visible letter can take several bytes.
Q Which macro joins values into a new String? @@ format! @@ join! @@ concat_all! @@ build! @@ It works like println! but returns a String.
Q What is the difference between String and &str? @@ String is owned and growable, &str is a borrowed view @@ They are identical @@ &str can grow @@ String is a number @@ String lives on the heap.
P What does this program print? @@ 8 7 @@ 7 7 @@ 8 8 @@ 6 6 @@ The é takes two bytes, so there are 8 bytes but 7 characters.
~~~
fn main() {
    let s = format!("{}-{}", "héllo", 1);
    println!("{} {}", s.len(), s.chars().count());
}
~~~
## Hash maps
Q What does entry(key).or_insert(value) do? @@ Inserts only if the key is missing @@ Always overwrites @@ Deletes the key @@ Sorts the map @@ It returns a mutable reference to the value.
Q What does insert do when the key already exists? @@ Overwrites the old value @@ Keeps the old value @@ Panics @@ Adds a second entry @@ Use entry to avoid overwriting.
Q What order does a HashMap iterate in? @@ No guaranteed order @@ Insertion order @@ Sorted order @@ Reverse order @@ Use BTreeMap for sorted keys.
Q Which map keeps its keys sorted? @@ BTreeMap @@ HashMap @@ VecMap @@ SortMap @@ It is in std::collections too.
P What does this program print? @@ ["a", "b"] @@ ["b", "a"] @@ [1, 2] @@ ["a"] @@ BTreeMap iterates keys in sorted order.
~~~
use std::collections::BTreeMap;

fn main() {
    let mut m = BTreeMap::new();
    m.insert("b", 2);
    m.insert("a", 1);
    let keys: Vec<_> = m.keys().collect();
    println!("{keys:?}");
}
~~~

# errors
## panic!
Q What does panic! do? @@ Stops the thread with a message @@ Retries the code @@ Ignores the problem @@ Returns an error value @@ It is for unrecoverable problems.
Q Which of these causes a panic? @@ Indexing past the end of a vector @@ Calling push @@ Printing text @@ Declaring a variable @@ Bad indexes are caught instead of reading bad memory.
Q What does RUST_BACKTRACE=1 do? @@ Shows the call trace of a panic @@ Makes the program faster @@ Disables panics @@ Saves a log file @@ Look for the first line in your own files.
Q What is printed with a panic message? @@ The file and line where it happened @@ Only the word error @@ The whole source file @@ Nothing @@ That helps you find the cause.
## Result
Q What are the variants of Result? @@ Ok and Err @@ Some and None @@ Yes and No @@ True and False @@ Ok holds the value, Err holds the error.
Q What does unwrap do on an Err? @@ Panics @@ Returns the error @@ Returns a default @@ Retries @@ expect panics too, with your message.
Q How does expect differ from unwrap? @@ It adds your own message @@ It never panics @@ It returns a default @@ It only logs @@ Both panic on Err.
P What does this program print? @@ no such file @@ opened @@ other: missing @@ It panics @@ The error kind NotFound matches the second arm.
~~~
use std::fs::File;
use std::io::ErrorKind;

fn main() {
    match File::open("definitely-missing-file.txt") {
        Ok(_) => println!("opened"),
        Err(e) if e.kind() == ErrorKind::NotFound => println!("no such file"),
        Err(e) => println!("other: {e}"),
    }
}
~~~
## The ? operator
Q What does ? do when it meets an Err? @@ Returns the error from the function @@ Panics @@ Ignores it @@ Retries @@ On Ok it gives you the value.
Q What must a function using ? return? @@ A compatible Result or Option @@ Nothing @@ A number @@ A String @@ The error has to be passed on somewhere.
Q Which trait lets ? convert one error type into another? @@ From @@ Into only @@ Display @@ Clone @@ You implement From for your error type.
P What does this program print? @@ Ok(4) Err(Zero) Err(Parse(ParseIntError { kind: InvalidDigit })) @@ Ok(4) Err(Zero) Err(Zero) @@ Ok(4) Ok(0) Err(Parse(ParseIntError { kind: InvalidDigit })) @@ Ok(8) Err(Zero) Ok(0) @@ half("x") fails to parse, and ? turns that error into AppError::Parse.
~~~
use std::num::ParseIntError;

#[derive(Debug)]
enum AppError {
    Parse(ParseIntError),
    Zero,
}

impl From<ParseIntError> for AppError {
    fn from(e: ParseIntError) -> Self {
        AppError::Parse(e)
    }
}

fn half(s: &str) -> Result<u32, AppError> {
    let n: u32 = s.parse()?;
    if n == 0 {
        return Err(AppError::Zero);
    }
    Ok(n / 2)
}

fn main() {
    println!("{:?} {:?} {:?}", half("8"), half("0"), half("x"));
}
~~~
## Panic or not?
Q What fits bad user input best? @@ Return a Result @@ panic! @@ Exit the process @@ Ignore it @@ The caller can recover.
Q When is a panic appropriate? @@ When the program is in a state that should be impossible @@ For every error @@ For missing files @@ For typing mistakes @@ It signals a bug.
Q Where is unwrap fine to use? @@ In tests and quick prototypes @@ Everywhere in libraries @@ Only in release builds @@ Never @@ It can panic, so avoid it in robust code.
Q Why check a value once in a constructor? @@ Other code can then trust the type @@ It makes the code shorter @@ It avoids all errors @@ It is required by rustc @@ The check lives in one place.

# generics
## Generics
Q What is the runtime cost of generics? @@ None, the compiler makes a version per type @@ A lookup on every call @@ Garbage collection @@ Boxing every value @@ This is called monomorphisation.
Q What does <T> declare? @@ A type parameter @@ A trait @@ A lifetime @@ A macro @@ T stands for any type.
Q Which of these are generic types? @@ Option<T>, Vec<T> and Result<T, E> @@ i32 and bool @@ Only your own structs @@ Only functions @@ Many standard types are generic.
P What does this program print? @@ 1 2 @@ 12 @@ a b @@ 1, 2 @@ show formats both fields with a space between.
~~~
struct Pair<T> {
    a: T,
    b: T,
}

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
Q What is a trait? @@ Shared behaviour that types can implement @@ A kind of struct @@ A macro @@ A module @@ Similar to an interface.
Q What does <T: Display> require? @@ T implements Display @@ T is a String @@ T is Copy @@ T is a struct @@ It is a trait bound.
Q What does the orphan rule say? @@ You may implement a trait only if the trait or the type is yours @@ Every trait needs a parent @@ Traits cannot be generic @@ Structs must be public @@ It stops conflicting implementations from two crates.
Q What can a trait provide besides required methods? @@ Default methods @@ Variables @@ Modules @@ Crates @@ Types can reuse or override them.
## Lifetimes
Q Do lifetime annotations make a value live longer? @@ No, they only describe it @@ Yes @@ Only 'a does @@ Only in structs @@ They let the borrow checker verify.
Q Why does longer(a, b) need a lifetime annotation? @@ The compiler cannot tell which input is returned @@ Strings are special @@ Functions cannot return references otherwise @@ It speeds up the program @@ The annotation states the relationship.
Q What does 'static mean? @@ The reference is valid for the whole program @@ The value never changes @@ It is stored on disk @@ It is a static method @@ String literals have it.
Q When does a struct need a lifetime annotation? @@ When it stores a reference @@ Always @@ Never @@ When it has methods @@ The struct cannot outlive the data.
P What does this program print? @@ Call me @@ Call me. Later. @@ Later. @@ Call @@ The excerpt holds the text up to the first full stop.
~~~
struct Excerpt<'a> {
    part: &'a str,
}

fn main() {
    let book = String::from("Call me. Later.");
    let e = Excerpt { part: book.split('.').next().unwrap() };
    println!("{}", e.part);
}
~~~

# tests
## Writing tests
Q Which attribute marks a test? @@ #[test] @@ #[check] @@ @Test @@ #[assert] @@ cargo test finds these.
Q What does #[should_panic] do? @@ Passes the test only if it panics @@ Ignores the test @@ Makes the test fail @@ Runs the test twice @@ You can check part of the message too.
Q What does #[cfg(test)] do? @@ Compiles the code only for tests @@ Runs tests on build @@ Ignores a test @@ Configures cargo @@ It is left out of normal builds.
Q Which macro checks that two values differ? @@ assert_ne! @@ assert_eq! @@ assert_less! @@ differ! @@ assert_eq! checks they are equal.
## Running
Q What does cargo test do? @@ Runs all the tests @@ Runs only the first test @@ Builds a release @@ Publishes the crate @@ It compiles a test build and runs it.
Q What does cargo test name do? @@ Runs tests whose names contain it @@ Creates a test @@ Renames a test @@ Deletes a test @@ It filters by name.
Q How do tests run by default? @@ In parallel @@ One at a time @@ Only in release @@ Only when ignored @@ Use --test-threads=1 for one at a time.
Q Why do you not see a passing test's printed text? @@ It is hidden unless you use --show-output @@ Printing is not allowed @@ The test did not run @@ It goes to a file @@ The harness captures it.
## Organisation
Q Where do integration tests live? @@ In the tests/ folder @@ In src/tests.toml @@ In target/ @@ In examples/ @@ Each file there is its own crate.
Q Where do unit tests usually live? @@ Beside the code in a #[cfg(test)] module @@ Only in tests/ @@ In Cargo.toml @@ In main.rs only @@ They can test private functions.
Q What are doc tests? @@ Code examples in /// comments that are compiled and run @@ Tests of the documentation website @@ Tests written in prose @@ Tests that need no code @@ They keep examples correct.
P What does this program print? @@ 100 @@ 140 @@ 50 @@ 0 @@ clamp limits the value to the range 0 to 100.
~~~
fn main() {
    println!("{}", (90i32 + 50).clamp(0, 100));
}
~~~

# io
## Arguments and files
Q What is the first item of env::args()? @@ The program name or path @@ The first user argument @@ The current folder @@ The argument count @@ User arguments start at index 1.
Q What does fs::read_to_string return? @@ A Result holding the file's text @@ A String directly @@ A list of lines @@ An iterator @@ It can fail, for example if the file is missing.
Q What does ok_or do? @@ Turns an Option into a Result @@ Turns a Result into an Option @@ Checks a file @@ Unwraps a value @@ None becomes your error value.
P What does this program print? @@ to in poem.txt @@ missing query @@ prog in to @@ poem.txt in to @@ The first item is skipped, then query and path are read.
~~~
struct Config {
    query: String,
    path: String,
}

fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
    args.next();
    let query = args.next().ok_or("missing query")?;
    let path = args.next().ok_or("missing path")?;
    Ok(Config { query, path })
}

fn main() {
    let args = ["prog", "to", "poem.txt"].into_iter().map(String::from);
    match build(args) {
        Ok(c) => println!("{} in {}", c.query, c.path),
        Err(e) => println!("{e}"),
    }
}
~~~
## Structure
Q Where should most of the logic live? @@ lib.rs @@ main.rs @@ Cargo.toml @@ build.rs @@ Library code can be tested.
Q What should main be responsible for? @@ Reading config and deciding what to do with errors @@ All the search logic @@ Nothing at all @@ Defining tests @@ Keep main small.
Q Why return a Result instead of panicking in run()? @@ main can decide how to report the error @@ Panics are not allowed @@ It is faster @@ It uses less memory @@ The error reaches the right place.
Q What does a Config struct do? @@ Collects the program's settings in one value @@ Compiles the code @@ Reads files @@ Prints errors @@ It makes parameters easier to pass around.
## TDD and environment
Q What is the order of test-driven development? @@ Write a failing test, make it pass, then tidy @@ Write the code, then never test @@ Tidy first @@ Publish first @@ Each step is small.
Q What does std::env::var return when the variable is missing? @@ An Err @@ An empty String @@ A panic @@ Zero @@ It returns a Result.
Q How do you set an environment variable for one command? @@ IGNORE_CASE=1 cargo run @@ cargo run --IGNORE_CASE @@ set cargo IGNORE_CASE @@ env cargo.toml @@ Put the name and value before the command.
## Errors to stderr
Q What does eprintln! write to? @@ Standard error @@ A log file @@ Standard input @@ The registry @@ It keeps errors apart from normal output.
Q Why use standard error for errors? @@ Redirecting output to a file still shows the errors @@ It is faster @@ It is required by Rust @@ It hides them @@ Output and errors are separate streams.
Q What does > redirect in a shell command? @@ Only standard output @@ Only standard error @@ Both @@ Standard input @@ 2> redirects standard error.

# closures
## Closures
Q How do you write a closure that adds one? @@ |x| x + 1 @@ fn(x) => x + 1 @@ (x) -> x + 1 @@ lambda x: x + 1 @@ Pipes hold the parameters.
Q Which closure trait is used when the closure changes what it captured? @@ FnMut @@ Fn @@ FnOnce @@ Copy @@ Fn only reads, FnOnce may consume.
Q What does move do before a closure? @@ Makes it take ownership of what it uses @@ Moves it to another file @@ Makes it run faster @@ Makes it mutable @@ Needed for threads and returned closures.
P What does this program print? @@ 2 @@ 0 @@ 1 @@ 3 @@ The closure changes count each time it is called.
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
Q What happens with map alone and no consumer? @@ Nothing runs @@ It runs at once @@ It panics @@ It returns a Vec @@ Iterators are lazy.
Q What is the difference between iter() and into_iter()? @@ iter borrows, into_iter takes ownership @@ They are the same @@ iter is mutable @@ into_iter copies @@ iter_mut borrows mutably.
Q Which of these consumes an iterator? @@ collect @@ map @@ filter @@ take @@ collect, sum and count are consumers.
Q What does the Iterator trait require? @@ A next method @@ A len method @@ A sort method @@ A clone method @@ Adapters like map come for free.
P What does this program print? @@ [12, 14] @@ [2, 4] @@ [1, 2, 3, 4] @@ [11, 12, 13, 14] @@ filter keeps the even numbers, map adds 10.
~~~
fn main() {
    let bonus = 10;
    let out: Vec<i32> = [1, 2, 3, 4]
        .iter()
        .filter(|&&n| n % 2 == 0)
        .map(|n| n + bonus)
        .collect();
    println!("{out:?}");
}
~~~
## Performance
Q How fast are iterator chains compared with hand-written loops? @@ About the same @@ Much slower @@ Twice as fast always @@ Only fast in debug builds @@ This is a zero-cost abstraction.
Q Which build should you use to measure speed? @@ --release @@ Debug @@ Either one @@ cargo check @@ Debug builds are not optimised.
Q What does zero-cost abstraction mean? @@ High-level code compiles to code as fast as low-level code @@ The code is free @@ No compile time @@ No memory is used @@ You pay nothing at runtime for the abstraction.

# cargo
## Profiles
Q Which profile does cargo build use by default? @@ dev @@ release @@ test @@ bench @@ cargo build --release uses release.
Q What does the release profile give you? @@ An optimised program that is slower to build @@ A faster build with no optimisation @@ A smaller source file @@ Extra debugging @@ opt-level goes up to 3.
Q Where do you change profile settings? @@ [profile.release] in Cargo.toml @@ main.rs @@ Cargo.lock @@ target/ @@ For example opt-level or lto.
## Publishing
Q Which comment style writes documentation? @@ /// @@ // @@ /* @@ # @@ cargo doc --open shows it.
Q Can you overwrite a version you published? @@ No @@ Yes, with --force @@ Within a day @@ Only the owner can @@ You can only yank it.
Q What does cargo yank do? @@ Stops new projects from picking that version @@ Deletes the crate @@ Deletes your account @@ Publishes a new version @@ Existing users keep it.
Q What does a minor version bump mean in SemVer? @@ New features that do not break users @@ Bug fixes only @@ Breaking changes @@ A rename @@ patch is bug fixes, major is breaking.
## Workspaces and tools
Q What does a workspace share? @@ Cargo.lock and the target folder @@ One main.rs @@ Every file @@ A single version number only @@ Dependencies stay consistent.
Q What does cargo test -p core do? @@ Tests one workspace member @@ Publishes core @@ Prints core @@ Profiles core @@ -p picks the package.
Q What are Cargo features for? @@ Switching optional code on @@ Making comments @@ Naming crates @@ Formatting @@ Users pick them to keep builds small.
Q What does cargo install do? @@ Installs binary crates @@ Installs libraries into your project @@ Installs Rust @@ Updates Cargo.lock @@ For tools such as ripgrep.
Q How do you run a program named cargo-foo on your PATH? @@ cargo foo @@ cargo run foo @@ foo cargo @@ cargo --foo @@ Cargo finds custom subcommands.

# smart
## Box
Q Why does a recursive enum need Box? @@ To give it a known size @@ To make it faster @@ To share it @@ To make it Copy @@ A Box is pointer sized.
Q Where does a Box<T> keep its value? @@ On the heap @@ On the stack @@ In Cargo.toml @@ In a file @@ The pointer is on the stack.
Q What does Box<dyn Trait> hold? @@ A trait object @@ A closure only @@ A number @@ A module @@ Any type that implements the trait.
P What does this program print? @@ 6 @@ 5 @@ A memory address @@ Box(6) @@ Deref lets you use *b to reach the value.
~~~
fn main() {
    let b = Box::new(5);
    println!("{}", *b + 1);
}
~~~
## Deref and Drop
Q When does Drop run? @@ When the value goes out of scope @@ When the program starts @@ Only when you call it @@ Every second @@ It is cleanup code.
Q In which order are values dropped? @@ Reverse order of creation @@ Order of creation @@ Random @@ Alphabetical @@ The last created goes first.
Q What does drop(x) do? @@ Cleans up x early @@ Prints x @@ Copies x @@ Borrows x @@ You cannot call the Drop method directly.
P What does this program print? @@ bye b end bye a @@ end bye a bye b @@ bye a bye b end @@ end bye b bye a @@ b is dropped early, a at the end of main.
~~~
struct Noisy(&'static str);

impl Drop for Noisy {
    fn drop(&mut self) {
        print!("bye {} ", self.0);
    }
}

fn main() {
    let _a = Noisy("a");
    let b = Noisy("b");
    drop(b);
    print!("end ");
}
~~~
## Rc and RefCell
Q What does Rc<T> allow? @@ Several owners in one thread @@ Several threads @@ Mutable access without checks @@ Heap allocation only @@ It counts the owners.
Q When does RefCell check the borrowing rules? @@ At runtime @@ At compile time @@ Never @@ At link time @@ Breaking the rules panics.
Q Which pointer is for sharing between threads? @@ Arc<T> @@ Rc<T> @@ Box<T> @@ Cell<T> @@ A stands for atomic.
P What does this program print? @@ 6 owners=2 @@ 5 owners=1 @@ 6 owners=1 @@ 5 owners=2 @@ b and a share one value, so the change is visible to both.
~~~
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let a = Rc::new(RefCell::new(5));
    let b = Rc::clone(&a);
    *b.borrow_mut() += 1;
    println!("{} owners={}", a.borrow(), Rc::strong_count(&a));
}
~~~
## Cycles
Q What helps avoid reference cycles? @@ Weak<T> @@ Box<T> @@ mut @@ static @@ Weak does not keep a value alive.
Q What happens to two Rc values that point at each other? @@ They are never freed @@ They are freed twice @@ The compiler rejects them @@ They merge @@ Their counts never reach zero.
Q What does upgrade on a Weak return? @@ An Option @@ A Result @@ A Box @@ A number @@ None if the value is gone.
P What does this program print? @@ Some(5) None @@ None None @@ Some(5) Some(5) @@ None Some(5) @@ After the strong owner is dropped, upgrade gives None.
~~~
use std::rc::{Rc, Weak};

fn main() {
    let strong = Rc::new(5);
    let weak: Weak<i32> = Rc::downgrade(&strong);
    print!("{:?} ", weak.upgrade());
    drop(strong);
    println!("{:?}", weak.upgrade());
}
~~~

# concurrency
## Threads
Q Which function starts a new thread? @@ thread::spawn @@ thread::new @@ thread::start @@ spawn::thread @@ It takes a closure.
Q What does join() do on a thread handle? @@ Waits for the thread to finish @@ Starts the thread @@ Locks a mutex @@ Merges two vectors @@ It also returns the thread's result.
Q Why can scoped threads borrow local data? @@ The scope waits for them before returning @@ They are faster @@ They ignore the borrow checker @@ They own everything @@ So the data outlives them.
P What does this program print? @@ 6 @@ 3 @@ 0 @@ [1, 2, 3] @@ The thread's result is read with join.
~~~
fn main() {
    let v = vec![1, 2, 3];
    let total = std::thread::scope(|s| s.spawn(|| v.iter().sum::<i32>()).join().unwrap());
    println!("{total}");
}
~~~
## Message passing
Q What does mpsc::channel give you? @@ A sender and a receiver @@ A mutex @@ A thread @@ A lock guard @@ mpsc means multiple producer, single consumer.
Q What does send do with the value? @@ Moves it to the other thread @@ Copies it always @@ Borrows it @@ Deletes it @@ You cannot use it afterwards.
Q How do you get several producers? @@ Clone the sender @@ Clone the receiver @@ Use two channels only @@ Use a mutex @@ Each producer gets its own sender.
Q When does a loop over the receiver end? @@ When all senders are dropped @@ After one message @@ After one second @@ Never @@ The channel closes.
P What does this program print? @@ [0, 1, 2] @@ [2, 1, 0] @@ [0] @@ [] @@ Messages may arrive in any order, so the program sorts them.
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
Q What is Arc<Mutex<T>> used for? @@ Sharing changeable data between threads @@ Faster loops @@ Reading files @@ Compiling @@ Arc shares ownership, Mutex protects the value.
Q When is a mutex unlocked? @@ When the guard is dropped @@ After one second @@ Only by unlock() @@ At program exit @@ The lock is released automatically.
Q What can cause a deadlock? @@ Two threads taking two locks in different orders @@ Using one thread @@ Using channels @@ Using Arc @@ Each waits for the other forever.
P What does this program print? @@ 4 @@ 1 @@ 0 @@ It varies @@ The mutex makes the four increments safe.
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
Q What does Send mean? @@ Ownership can move to another thread @@ The type can be printed @@ It uses the network @@ It is async @@ Rc is not Send.
Q What does Sync mean? @@ A reference to it can be shared between threads @@ It is synchronised with the clock @@ It is Copy @@ It is on the heap @@ &T is Send when T is Sync.
Q Which type is neither Send nor Sync? @@ Rc<T> @@ Arc<i32> @@ String @@ i32 @@ Use Arc across threads.
Q What happens if you try to share non-thread-safe data across threads? @@ It does not compile @@ It runs with a warning @@ It panics later @@ It is slow @@ The compiler checks Send and Sync.
`;
