import { BOOK, q, type Chapter } from "./types.ts";
const r = String.raw;

export const partC: Chapter[] = [
{
  id: "async", num: 17, title: "Async & Await", icon: "hourglass", parent: "concurrency", doc: BOOK + "ch17-00-async-await.html",
  sections: [
    { title: "Futures", points: [
      "async fn returns a future: work that finishes later.",
      "Futures are lazy. Nothing happens until they are awaited or run.",
      ".await pauses this task without blocking the thread." ] },
    { title: "Runtimes", points: [
      "The standard library has no async runtime.",
      "Crates such as tokio run your futures.",
      "main usually uses a runtime macro, for example #[tokio::main]." ],
      code: r`async fn double(n: u32) -> u32 { n * 2 }

async fn total() -> u32 {
    double(1).await + double(2).await
}` },
    { title: "Many futures and streams", points: [
      "join waits for all futures. select takes whichever finishes first.",
      "A stream is an async iterator.",
      "Tasks are light. Threads suit heavy CPU work." ] },
    { title: "Under the hood", points: [
      "Future has a poll method returning Ready or Pending.",
      "Pin stops a self-referencing future from moving.",
      "Async closures (async || {}) are stable since Rust 1.85." ] },
  ],
  quiz: [
    q("When does a future start running?", ["When awaited or polled", "When created", "At program start", "When dropped"], "Futures are lazy."),
    q("Who runs futures?", ["An async runtime", "The compiler", "cargo", "The garbage collector"], "std only defines the traits."),
    q("What does poll return when not finished?", ["Poll::Pending", "None", "Err", "false"], "The waker signals when to poll again."),
    q("Which suits heavy CPU work best?", ["Threads", "More .await calls", "Streams", "Pin"], "Async shines for waiting, not computing."),
  ],
  task: {
    prompt: "Write async fn square(n) and async fn sum_squares(a, b) that awaits square for both.",
    starter: r`async fn square(n: u32) -> u32 {
    0
}

async fn sum_squares(a: u32, b: u32) -> u32 {
    // your code here
    0
}`,
    tests: r`fn run<F: std::future::Future>(f: F) -> F::Output {
    let mut f = std::pin::pin!(f);
    let mut cx = std::task::Context::from_waker(std::task::Waker::noop());
    loop {
        if let std::task::Poll::Ready(v) = f.as_mut().poll(&mut cx) {
            return v;
        }
    }
}
assert_eq!(run(square(5)), 25);
assert_eq!(run(sum_squares(3, 4)), 25);`,
    hints: ["square(a).await"],
    solution: r`async fn square(n: u32) -> u32 {
    n * n
}

async fn sum_squares(a: u32, b: u32) -> u32 {
    square(a).await + square(b).await
}`,
  },
},
{
  id: "oop", num: 18, title: "OOP Features", icon: "buildings-2", parent: "generics", doc: BOOK + "ch18-00-oop.html",
  sections: [
    { title: "What Rust has", points: [
      "Data in structs and enums, behaviour in impl blocks.",
      "pub controls encapsulation.",
      "There is no inheritance. Use traits and composition." ] },
    { title: "Trait objects", points: [
      "dyn Trait means any type implementing the trait.",
      "Use it behind a pointer: Box<dyn Trait>.",
      "Method calls are looked up at runtime (dynamic dispatch).",
      "Generics are faster. Trait objects allow mixed lists." ],
      code: r`trait Draw { fn draw(&self) -> String; }
struct Button;
struct Text;
impl Draw for Button { fn draw(&self) -> String { "[OK]".into() } }
impl Draw for Text { fn draw(&self) -> String { "hi".into() } }

fn main() {
    let screen: Vec<Box<dyn Draw>> = vec![Box::new(Button), Box::new(Text)];
    for item in &screen {
        println!("{}", item.draw());
    }
}` },
    { title: "State pattern", points: [
      "Each state can be its own type.",
      "Changing state returns a new type, so invalid actions will not compile." ] },
  ],
  quiz: [
    q("Does Rust support struct inheritance?", ["No", "Yes", "Only for enums", "With extends"], "Use traits and composition."),
    q("What holds different types in one Vec?", ["Box<dyn Trait>", "Vec<T> with generics only", "Vec<impl Trait>", "Vec<Self>"], "Trait objects."),
    q("When is a dyn method chosen?", ["At runtime", "At compile time", "At install time", "Never"], "Through a vtable."),
    q("What controls what outside code can see?", ["pub", "friend", "export", "open"], "Private by default."),
  ],
  task: {
    prompt: "Implement Pet for Dog (\"Woof\") and Cat (\"Meow\"), then chorus joins all sounds with a space.",
    starter: r`trait Pet {
    fn speak(&self) -> String;
}

struct Dog;
struct Cat;

fn chorus(pets: &[Box<dyn Pet>]) -> String {
    // your code here
    String::new()
}`,
    tests: r`let pets: Vec<Box<dyn Pet>> = vec![Box::new(Dog), Box::new(Cat), Box::new(Dog)];
assert_eq!(chorus(&pets), "Woof Meow Woof");`,
    hints: ["Map each pet to speak(), collect into Vec<String>, then join(\" \")."],
    solution: r`trait Pet {
    fn speak(&self) -> String;
}

struct Dog;
struct Cat;

impl Pet for Dog {
    fn speak(&self) -> String { "Woof".into() }
}
impl Pet for Cat {
    fn speak(&self) -> String { "Meow".into() }
}

fn chorus(pets: &[Box<dyn Pet>]) -> String {
    pets.iter().map(|p| p.speak()).collect::<Vec<_>>().join(" ")
}`,
  },
},
{
  id: "patterns", num: 19, title: "Patterns", icon: "widget-4", parent: "enums", doc: BOOK + "ch19-00-patterns.html",
  sections: [
    { title: "Where patterns appear", points: [
      "match arms, if let, while let, for, let and function parameters." ] },
    { title: "Refutability", points: [
      "Irrefutable patterns always match: let (a, b) = pair;",
      "Refutable patterns can fail: Some(x). Use them with if let or match." ] },
    { title: "Syntax", points: [
      "| means or. 1..=5 is a range.",
      "Destructure structs, tuples, enums and slices.",
      ".. ignores the rest. @ binds while testing.",
      "if adds a guard to an arm." ],
      code: r`fn describe(n: i32) -> &'static str {
    match n {
        0 => "zero",
        1 | 2 | 3 => "small",
        4..=9 => "medium",
        x if x < 0 => "negative",
        _ => "large",
    }
}

fn main() {
    println!("{}", describe(7));
}` },
  ],
  quiz: [
    q("What does 1 | 2 match?", ["1 or 2", "1 and 2", "The range 1 to 2 only as a tuple", "3"], "| is or in patterns."),
    q("What does @ do?", ["Binds a value while testing it", "Dereferences", "Marks a lifetime", "Calls a macro"], "e.g. n @ 1..=5."),
    q("Is let Some(x) = maybe; valid without else?", ["No, the pattern is refutable", "Yes", "Only in main", "Only for numbers"], "let needs a pattern that always matches."),
    q("What does a match guard use?", ["if", "when", "where", "unless"], "x if x < 0 => ..."),
  ],
  task: {
    prompt: "describe a slice: [] is \"empty\", one item is \"one\", starts and ends with the same number is \"bookends\", anything else is \"many\".",
    starter: r`fn describe(v: &[i32]) -> &'static str {
    // your code here
    ""
}`,
    tests: r`assert_eq!(describe(&[]), "empty");
assert_eq!(describe(&[7]), "one");
assert_eq!(describe(&[2, 9, 2]), "bookends");
assert_eq!(describe(&[1, 2]), "many");`,
    hints: ["Slice patterns: [], [_], [first, .., last]", "Add a guard: if first == last"],
    solution: r`fn describe(v: &[i32]) -> &'static str {
    match v {
        [] => "empty",
        [_] => "one",
        [first, .., last] if first == last => "bookends",
        _ => "many",
    }
}`,
  },
},
{
  id: "advanced", num: 20, title: "Advanced Features", icon: "bolt", parent: "oop", doc: BOOK + "ch20-00-advanced-features.html",
  sections: [
    { title: "Unsafe Rust", points: [
      "unsafe allows: raw pointer use, calling unsafe functions, changing mutable statics, unsafe traits and union fields.",
      "It does not turn off the borrow checker.",
      "Wrap unsafe code in a safe API." ] },
    { title: "Advanced traits and types", points: [
      "Associated types: type Item; inside a trait.",
      "Operator overloading uses std::ops traits.",
      "Newtype pattern: struct Meters(f64);",
      "type creates an alias. ! is the never type. Sized types have a known size." ],
      code: r`use std::ops::Add;

#[derive(Debug, Clone, Copy)]
struct V(i32, i32);

impl Add for V {
    type Output = V;
    fn add(self, o: V) -> V { V(self.0 + o.0, self.1 + o.1) }
}

fn main() {
    println!("{:?}", V(1, 2) + V(3, 4));
}` },
    { title: "Functions and macros", points: [
      "fn(i32) -> i32 is a function pointer type.",
      "macro_rules! writes code from patterns.",
      "Procedural macros: derive, attribute and function-like." ],
      code: r`macro_rules! shout {
    ($($w:expr),*) => {{ $( println!("{}!", $w); )* }};
}

fn main() {
    shout!("go", "win");
}` },
  ],
  quiz: [
    q("Does unsafe disable the borrow checker?", ["No", "Yes", "Only for loops", "Only for statics"], "It only unlocks a few extra abilities."),
    q("What is the newtype pattern?", ["A one field tuple struct wrapping a type", "A new keyword", "A type alias", "A generic enum"], "It creates a distinct type."),
    q("Which trait overloads +?", ["std::ops::Add", "std::ops::Plus", "Sum", "Combine"], "Operators map to ops traits."),
    q("Which defines a declarative macro?", ["macro_rules!", "macro_new!", "#[macro]", "define!"], "Pattern based macros."),
  ],
  task: {
    prompt: "Write a macro max_of! that returns the largest of one or more values.",
    starter: r`macro_rules! max_of {
    ($x:expr) => {
        $x
    };
    // add an arm for more values
}`,
    tests: r`assert_eq!(max_of!(3), 3);
assert_eq!(max_of!(1, 9, 4), 9);
assert_eq!(max_of!(2, 2 + 6), 8);`,
    hints: ["($x:expr, $($rest:expr),+) => ...", "Call max_of! again on the rest and use std::cmp::max."],
    solution: r`macro_rules! max_of {
    ($x:expr) => {
        $x
    };
    ($x:expr, $($rest:expr),+) => {
        std::cmp::max($x, max_of!($($rest),+))
    };
}`,
  },
},
{
  id: "server", num: 21, title: "Final Boss: Web Server", icon: "server-square", parent: "async", doc: BOOK + "ch21-00-final-project-a-web-server.html",
  sections: [
    { title: "Single threaded", points: [
      "TcpListener::bind listens on an address.",
      "incoming() yields connections.",
      "An HTTP response is a status line, headers, a blank line, then the body." ],
      code: r`use std::io::Write;
use std::net::TcpListener;

fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:7878")?;
    for stream in listener.incoming() {
        stream?.write_all(b"HTTP/1.1 200 OK\r\n\r\nhi")?;
    }
    Ok(())
}` },
    { title: "Thread pool", points: [
      "A fixed number of workers limits resource use.",
      "Jobs are boxed closures sent through a channel.",
      "Workers share the receiver with Arc<Mutex<..>>." ] },
    { title: "Graceful shutdown", points: [
      "Implement Drop for the pool.",
      "Drop the sender so workers see the channel close.",
      "join each worker." ] },
  ],
  quiz: [
    q("Which type accepts TCP connections?", ["TcpListener", "TcpStream", "UdpSocket", "HttpServer"], "Listener accepts, stream talks."),
    q("What separates headers from the body?", ["A blank line", "A semicolon", "A tab", "The word BODY"], "\\r\\n\\r\\n."),
    q("Why use a thread pool?", ["To limit how many threads run", "To avoid compiling", "To remove the need for TCP", "To make code unsafe"], "Unlimited threads can exhaust the machine."),
    q("How do workers learn to stop?", ["The channel closes", "A timer", "panic!", "They never stop"], "recv returns Err once the sender is dropped."),
  ],
  task: {
    prompt: "respond(request_line): \"GET / HTTP/1.1\" gives status 200 with body \"home\"; anything else gives 404 with body \"missing\". Include a Content-Length header.",
    starter: r`fn respond(request_line: &str) -> String {
    // format: STATUS\r\nContent-Length: N\r\n\r\nBODY
    String::new()
}`,
    tests: r`assert_eq!(respond("GET / HTTP/1.1"), "HTTP/1.1 200 OK\r\nContent-Length: 4\r\n\r\nhome");
assert_eq!(respond("GET /x HTTP/1.1"), "HTTP/1.1 404 NOT FOUND\r\nContent-Length: 7\r\n\r\nmissing");`,
    hints: ["Pick (status, body) with if or match, then use format!.", "body.len() gives the length."],
    solution: r`fn respond(request_line: &str) -> String {
    let (status, body) = if request_line == "GET / HTTP/1.1" {
        ("HTTP/1.1 200 OK", "home")
    } else {
        ("HTTP/1.1 404 NOT FOUND", "missing")
    };
    format!("{status}\r\nContent-Length: {}\r\n\r\n{body}", body.len())
}`,
  },
},
{
  id: "latest", num: 22, title: "Newest Rust Features", icon: "stars", parent: "advanced", doc: "https://doc.rust-lang.org/stable/releases.html",
  sections: [
    { title: "Edition 2024", points: [
      "Stable since Rust 1.85. Set edition = \"2024\" in Cargo.toml.",
      "Async closures arrived in the same release.",
      "extern blocks must be written unsafe extern." ] },
    { title: "Let chains (1.88, edition 2024)", points: [
      "Join several if let and bool tests with &&.", "Fewer nested blocks." ],
      code: r`fn main() {
    let input = Some("42");
    if let Some(s) = input
        && let Ok(n) = s.parse::<u32>()
        && n > 10
    {
        println!("big {n}");
    }
}` },
    { title: "if let guards (1.95)", points: [
      "A match guard can now use if let." ],
      code: r`fn main() {
    let cmd = Some("7");
    match cmd {
        Some(s) if let Ok(n) = s.parse::<i32>() => println!("number {n}"),
        _ => println!("other"),
    }
}` },
    { title: "Recent library additions", points: [
      "1.96: assert_matches! checks a value against a pattern.",
      "1.100: bool::toggle, str::trim_prefix, str::trim_suffix, Vec::from_fn." ] },
    { title: "Never type (1.100)", points: [
      "! is the type of code that never returns, such as panic! or an endless loop.",
      "You can now use it as a normal type, for example Result<T, !> for an operation that cannot fail.",
      "Latest release at the time of writing: 1.100.1." ] },
  ],
  quiz: [
    q("Which edition do let chains require?", ["2024", "2021", "2018", "Any"], "They are edition 2024 only."),
    q("What does the never type ! describe?", ["Code that never returns", "An empty string", "A null pointer", "A negated bool"], "Stable as a type since 1.100."),
    q("Which release stabilised if let guards?", ["1.95", "1.85", "1.70", "1.100"], "Released in April 2026."),
    q("How long is the Rust release cycle?", ["Six weeks", "One year", "One month", "Three years"], "A new stable every six weeks."),
  ],
  task: {
    prompt: "Use a let chain: bonus returns n * 2 only if the input is Some, parses as a number and is even. Otherwise 0.",
    starter: r`fn bonus(input: Option<&str>) -> u32 {
    // your code here
    0
}`,
    tests: r`assert_eq!(bonus(Some("8")), 16);
assert_eq!(bonus(Some("7")), 0);
assert_eq!(bonus(Some("x")), 0);
assert_eq!(bonus(None), 0);`,
    hints: ["if let Some(s) = input && let Ok(n) = s.parse::<u32>() && n % 2 == 0 { ... }"],
    solution: r`fn bonus(input: Option<&str>) -> u32 {
    if let Some(s) = input
        && let Ok(n) = s.parse::<u32>()
        && n % 2 == 0
    {
        return n * 2;
    }
    0
}`,
  },
},
];
