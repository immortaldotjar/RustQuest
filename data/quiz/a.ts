export default String.raw`
# start
## New to programming? Start here
Q What do you call the text a programmer writes? @@ Source code @@ Machine code @@ A runtime @@ An executable @@ People write source code. A compiler turns it into machine code.
Q Why can a processor not run source code directly? @@ It only understands machine code @@ It only reads JavaScript @@ Source code is encrypted @@ It needs a terminal open @@ Source code has to be translated into the 1s and 0s of machine code first.
Q Which description fits a programming language best? @@ Words and rules for writing instructions a computer can follow @@ A kind of processor @@ A type of computer memory @@ A feature of web browsers @@ Languages give people a precise way to write instructions.
Q What is a program? @@ A list of instructions a computer follows step by step @@ A faster processor @@ A kind of cable @@ A folder of pictures @@ A computer does exactly what the instructions say.
## Why Rust?
Q What does "compiles to native machine code" give Rust? @@ Programs the processor runs directly, so they are fast @@ Programs that need a virtual machine @@ Programs that only run in a browser @@ Programs that are read line by line @@ Nothing sits between the program and the processor.
Q What does a garbage collector do? @@ Frees memory nobody uses any more, while the program runs @@ Deletes unused source files @@ Checks code for grammar mistakes @@ Makes compiling faster @@ Rust has none, because ownership decides when memory is freed.
Q How does Rust free memory without a garbage collector? @@ Ownership rules decide at compile time when to free it @@ The operating system frees it at random @@ You must call free yourself @@ It never frees memory @@ The compiler inserts the cleanup in the right place.
Q When is a mistake found in a compiled language such as Rust? @@ Before the program runs, while building @@ Only when a user reaches that line @@ Only after release @@ Never @@ The compiler reads everything first.
Q Which one is a command line tool? @@ A program you run by typing its name in a terminal @@ A web page with buttons @@ A game with graphics @@ A part of the processor @@ It has no windows, only text in the terminal.
Q What is a web server? @@ A program that answers browsers' requests with pages or data @@ A browser extension @@ A kind of image format @@ A text editor @@ The browser is the client and the server answers.
Q What does "memory safe" mean? @@ Code cannot use memory it should not touch, such as freed memory @@ The computer has a lot of memory @@ Memory is encrypted @@ Programs never use memory @@ Rust checks this while compiling.
P What does this program print? @@ 2 + 3 = 5 @@ 5 @@ first + second = answer @@ 2 + 3 = 23 @@ The names inside braces are replaced by the values of the variables.
~~~
fn main() {
    let first = 2;
    let second = 3;
    let answer = first + second;
    println!("{first} + {second} = {answer}");
}
~~~
## Install
Q What is rustup? @@ The official installer and version manager for Rust @@ A web framework @@ A library of crates @@ A text editor @@ It installs and updates the toolchain.
Q Which command updates Rust to the newest stable version? @@ rustup update @@ cargo upgrade rust @@ rustc --update @@ cargo install rust @@ rustup manages Rust versions.
Q Which tool is the Rust compiler? @@ rustc @@ cargo @@ rustup @@ clippy @@ cargo calls rustc for you.
Q What does rustc --explain E0382 do? @@ Prints a long explanation of that error code @@ Fixes the error for you @@ Hides the error @@ Compiles with extra checks @@ Handy for learning from errors.
## Hello, world
Q Why does println! end with an exclamation mark? @@ It is a macro, not a function @@ It is unsafe @@ It can panic @@ It is async @@ Macros are called with !.
Q Where does every Rust program start running? @@ The main function @@ The first line of Cargo.toml @@ A function called start @@ The println! macro @@ main is the entry point.
Q What does {name} inside println! do? @@ Prints the value of the variable name @@ Prints the word name @@ Creates a variable @@ Causes a compile error @@ Variables can be named inside the braces.
Q Which brackets hold the body of a function? @@ Curly braces { } @@ Square brackets [ ] @@ Angle brackets < > @@ Quotes " " @@ The body goes between { and }.
## Hello, Cargo
Q Which command creates a new project? @@ cargo new @@ cargo make @@ rustc new @@ rustup new @@ It creates the folder, Cargo.toml and src/main.rs.
Q Which command checks for errors without producing a program? @@ cargo check @@ cargo run @@ cargo build @@ cargo test @@ It skips code generation, so it is quick.
Q Which file lists a project's dependencies? @@ Cargo.toml @@ main.rs @@ target @@ Cargo.exe @@ Under [dependencies].
Q What is Cargo.lock for? @@ Recording the exact versions of dependencies @@ Locking the source from edits @@ Storing passwords @@ Hiding files @@ It keeps builds repeatable.
## Crates and crates.io
Q What is a crate? @@ A unit of Rust code that is compiled: a program or a library @@ A folder of images @@ A kind of loop @@ A compiler error @@ A package contains one or more crates.
Q Where are public Rust libraries shared? @@ crates.io @@ rust.exe @@ docs.rs only @@ crate.com @@ docs.rs hosts their documentation.
Q How does a binary crate differ from a library crate? @@ A binary has main and makes a program, a library offers code to others @@ A binary is always faster @@ A library has main @@ There is no difference @@ The root files are main.rs and lib.rs.
## The Rust toolbox
Q Which tool formats code in the standard style? @@ rustfmt, run with cargo fmt @@ clippy @@ rustdoc @@ rust-analyzer @@ Everyone's code then looks the same.
Q Which tool warns about likely mistakes and better ways to write code? @@ clippy @@ rustfmt @@ rustup @@ cargo doc @@ Run cargo clippy.
Q What does rust-analyzer do? @@ Shows errors and completions in your editor @@ Publishes crates @@ Runs the program @@ Formats code only @@ It works while you type.
## Editions and releases
Q How often does a new stable Rust come out? @@ About every six weeks @@ Every year @@ Every night @@ Every five years @@ Nightly builds are daily, beta tests for six weeks.
Q What is an edition? @@ An opt-in set of language changes such as 2021 or 2024 @@ A paid version of Rust @@ A release channel @@ A kind of crate @@ It is set in Cargo.toml.
Q Can crates of different editions work together? @@ Yes @@ No @@ Only with unsafe @@ Only 2018 and 2021 @@ Editions mix freely.
Q Which command helps move a project to a newer edition? @@ cargo fix --edition @@ cargo upgrade @@ rustup edition @@ cargo new --edition @@ It applies the automatic changes.

# guess
## Reading input
Q Why does read_line take &mut guess? @@ It writes the text into your existing String @@ It returns a new String @@ It needs to own the String @@ It makes the String constant @@ &mut lends it with permission to change it.
Q What does read_line keep at the end of the text? @@ The newline character @@ Nothing @@ A zero byte @@ A space @@ That is why you call trim.
Q What does expect do when it gets an Err? @@ Stops the program with your message @@ Retries the call @@ Returns a default value @@ Ignores the error @@ Both unwrap and expect panic.
Q What does read_line return? @@ A Result with the number of bytes read @@ The text as a String @@ Nothing @@ A number only @@ Ok holds the byte count.
## Crates
Q Which command adds the rand crate to a project? @@ cargo add rand @@ rustup add rand @@ rustc --crate rand @@ cargo get rand @@ It edits Cargo.toml for you.
Q What does "0.9" in Cargo.toml allow? @@ Any compatible 0.9.x release @@ Exactly 0.9.0 @@ Any version at all @@ Only versions older than 0.9 @@ Cargo uses compatible updates.
Q Which command updates the locked dependency versions? @@ cargo update @@ cargo upgrade @@ rustup update @@ cargo lock @@ Cargo.lock keeps them until then.
Q Is rand part of the standard library? @@ No, it is an external crate @@ Yes @@ Only on Linux @@ Only in release builds @@ You add it as a dependency.
## Parse and compare
Q What does trim() do? @@ Removes whitespace at both ends @@ Converts text to a number @@ Cuts text to ten characters @@ Makes text lowercase @@ It removes the newline from read_line.
Q What does continue do inside a loop? @@ Skips to the next turn @@ Leaves the loop @@ Restarts the program @@ Pauses the loop @@ break leaves, continue skips.
Q What does "-5".parse::<u32>() give? @@ An Err @@ Ok(5) @@ Ok(-5) @@ Ok(0) @@ u32 cannot hold negative numbers.
P What does this program print? @@ 7 12 @@ abc 7 x 12 @@ 0 7 0 12 @@ 7 @@ Failed parses hit continue, so only numbers are printed.
~~~
fn main() {
    for text in ["abc", "7", "x", "12"] {
        let n: u32 = match text.trim().parse() {
            Ok(n) => n,
            Err(_) => continue,
        };
        print!("{n} ");
    }
    println!();
}
~~~

# basics
## Variables
Q What happens with let x = 5; x = 6; ? @@ Compile error: x is immutable @@ x becomes 6 @@ Runtime panic @@ x becomes 11 @@ Variables are immutable by default.
Q Which can change the type of a name? @@ Shadowing with a new let @@ mut @@ Both @@ Neither @@ mut keeps the same type.
Q What must a const have? @@ A type annotation @@ The mut keyword @@ A value known only at runtime @@ A lowercase name @@ Constants are fixed at compile time.
Q Why are variables immutable by default? @@ Readers know the value will not change and accidents are caught @@ It makes the program larger @@ It is required by the processor @@ It saves disk space @@ You opt in with mut.
P What does this program print? @@ 11 10 @@ 11 11 @@ 6 5 @@ 10 10 @@ The inner x only lives inside its block.
~~~
fn main() {
    let x = 5;
    let x = x * 2;
    {
        let x = x + 1;
        print!("{x} ");
    }
    println!("{x}");
}
~~~
## Data types
Q What is the default integer type? @@ i32 @@ i64 @@ u32 @@ usize @@ It is used when nothing else decides.
Q What is the largest value of a u8? @@ 255 @@ 256 @@ 127 @@ 128 @@ 8 bits unsigned: 0 to 255.
Q What does checked_add return when a u8 sum would overflow? @@ None @@ A panic @@ Zero @@ The wrapped value @@ checked_add returns an Option.
Q What does the 4 mean in the array type [i32; 4]? @@ The fixed length @@ The largest value @@ The capacity @@ The index of the last item @@ An array's length cannot change.
Q How do you read the second item of a tuple t? @@ t.1 @@ t[1] @@ t.2 @@ t(1) @@ Tuple items are read with a dot and the position.
## Functions and comments
Q What does a block's last expression without a semicolon do? @@ Becomes the block's value @@ Causes an error @@ Is ignored @@ Prints it @@ Rust is expression based.
Q What happens if you add a semicolon after w * h as the last line of fn area() -> u32? @@ Compile error, because it returns nothing @@ It returns w * h @@ It returns 0 @@ It panics @@ The semicolon turns the expression into a statement.
Q Which comment style creates documentation? @@ /// @@ // @@ /* @@ # @@ cargo doc renders them.
Q What is the difference between a statement and an expression? @@ An expression produces a value @@ A statement produces a value @@ Both do @@ Neither does @@ let x = 1; is a statement.
## Control flow
Q Which loop is the natural choice for going through a collection? @@ for @@ while @@ loop @@ do @@ for visits each item.
Q Which numbers does 1..=3 produce? @@ 1, 2, 3 @@ 1, 2 @@ 2, 3 @@ 1, 3 @@ The = includes the end.
Q How do you leave an outer loop from inside an inner loop? @@ break 'outer @@ stop @@ exit @@ return loop @@ Loops can have labels.
Q What type must an if condition have? @@ bool @@ i32 @@ Option @@ Any type @@ Rust does not treat numbers as true or false.
P What does this program print? @@ 2 3 @@ 3 2 @@ 1 6 @@ 6 1 @@ The first pair with product 6 is x = 2, y = 3, then break 'outer ends both loops.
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
Q How many owners can a value have at one time? @@ One @@ Two @@ As many as needed @@ None @@ Each value has exactly one owner.
Q When is a value dropped? @@ When its owner goes out of scope @@ When the program ends @@ After one second @@ Only when you call free @@ The closing brace frees it.
Q Where does the text of a String live? @@ On the heap @@ On the stack @@ In Cargo.toml @@ In the processor @@ The pointer is on the stack.
Q Which of these is fast, fixed size and last in first out? @@ The stack @@ The heap @@ A file @@ A crate @@ The heap holds data that can grow.
## Move, clone, copy
Q After let b = a; where a is a String, can you still use a? @@ No, it was moved @@ Yes, both own it @@ Only to read @@ Only inside println! @@ A move disables the old name.
Q What does clone() do? @@ Makes a deep copy of the data @@ Moves ownership @@ Borrows the value @@ Drops the value @@ Use it when you need two owners.
Q Which of these is Copy? @@ i32 @@ String @@ Vec<i32> @@ Box<i32> @@ Simple stack values are copied.
P What does this program print? @@ 5 6 @@ 6 6 @@ 5 5 @@ 6 5 @@ Integers are copied, so changing b leaves a alone.
~~~
fn main() {
    let a = 5;
    let mut b = a;
    b += 1;
    println!("{a} {b}");
}
~~~
## References and borrowing
Q How many mutable references to one value can be active at once? @@ One @@ Two @@ Unlimited @@ None @@ This prevents data races.
Q Can a value have a & reference and a &mut reference in use at the same time? @@ No @@ Yes @@ Only in main @@ Only for numbers @@ Many readers or one writer, never both.
Q When does a borrow end? @@ After its last use @@ At the end of the file @@ After one line @@ Never @@ This is why a later change can be allowed.
Q What does fn f(s: &mut String) let you do? @@ Change the caller's String without taking ownership @@ Take ownership of the String @@ Copy the String @@ Drop the String @@ The caller keeps ownership.
## Slices
Q What is the type of the string literal "hi"? @@ &str @@ String @@ char @@ [u8] @@ It is a slice into the program.
Q Why prefer &str over &String in a parameter? @@ It accepts both String and string literals @@ It is mutable @@ It is faster to type @@ It owns the text @@ Deref lets a &String act as &str.
Q What are string slice positions measured in? @@ Bytes @@ Letters @@ Words @@ Lines @@ They must fall on character boundaries.
P What does this program print? @@ crab @@ pixel @@ pixelcrab @@ ixelcrab @@ Index 5 is the c of crab.
~~~
fn main() {
    let s = String::from("pixelcrab");
    println!("{}", &s[5..]);
}
~~~

# structs
## Defining structs
Q How do you create a struct value? @@ Name { field: value } @@ new Name(value) @@ Name(field = value) @@ struct Name = value @@ Fields are named.
Q What does ..other do in a struct literal? @@ Copies the remaining fields from other @@ Ignores other fields @@ Borrows other @@ Deletes other @@ It is struct update syntax.
Q What is a tuple struct? @@ A struct whose fields have no names @@ A tuple with methods only @@ A struct with one field only @@ An enum @@ For example struct Point(i32, i32);
P What does this program print? @@ 9 2 @@ 9 9 @@ 1 2 @@ 1 9 @@ x is replaced, y is copied from a.
~~~
#[derive(Clone, Copy)]
struct P {
    x: i32,
    y: i32,
}

fn main() {
    let a = P { x: 1, y: 2 };
    let b = P { x: 9, ..a };
    println!("{} {}", b.x, b.y);
}
~~~
## Printing
Q What enables {:?} printing of a struct? @@ #[derive(Debug)] @@ #[derive(Print)] @@ impl Show @@ #[debug] @@ Debug can be derived.
Q What does dbg!(value) print? @@ The file, line and value @@ Only the type @@ Nothing @@ The memory address @@ Handy while debugging.
Q What does {:#?} give? @@ A pretty printed multi-line debug view @@ A hexadecimal number @@ The type name @@ A compile error @@ It is a nicer layout of Debug.
## Methods
Q Where are methods written? @@ In an impl block @@ Inside the struct body @@ In a class @@ In Cargo.toml @@ Data in struct, behaviour in impl.
Q What does &mut self let a method do? @@ Change the struct @@ Only read it @@ Consume it @@ Copy it @@ The variable must be mut.
Q How do you call an associated function new on Hero? @@ Hero::new() @@ Hero.new() @@ new Hero() @@ Hero->new() @@ Use :: for items on a type.
Q What does a method taking self by value do? @@ Consumes the struct @@ Borrows it @@ Clones it @@ Changes it in place @@ The caller can no longer use it.
P What does this program print? @@ 0 @@ -30 @@ 70 @@ It panics @@ saturating_sub stops at zero for unsigned numbers.
~~~
struct Hero {
    hp: u32,
}

impl Hero {
    fn hit(&mut self, dmg: u32) {
        self.hp = self.hp.saturating_sub(dmg);
    }
}

fn main() {
    let mut h = Hero { hp: 100 };
    h.hit(30);
    h.hit(100);
    println!("{}", h.hp);
}
~~~

# enums
## Enums
Q Can an enum variant carry data? @@ Yes, each variant can hold its own @@ No @@ Only numbers @@ Only one variant can @@ Message::Move { x, y } is an example.
Q How much memory does an enum value need? @@ Enough for its largest variant plus a tag @@ Always 1 byte @@ The sum of all variants @@ Nothing @@ So any variant fits.
Q Can enums have methods? @@ Yes, in an impl block @@ No @@ Only derived ones @@ Only on Option @@ Like structs.
## Option
Q What does Rust use instead of null? @@ Option<T> @@ nil @@ void @@ Result<null> @@ Absence is part of the type.
Q What does unwrap_or(0) return on None? @@ 0 @@ A panic @@ None @@ An error @@ It supplies a fallback.
Q What are the two variants of Option? @@ Some and None @@ Ok and Err @@ True and False @@ Value and Empty @@ Ok and Err belong to Result.
P What does this program print? @@ 7 @@ None @@ 1 @@ 0 @@ map does nothing on None, then unwrap_or gives 7.
~~~
fn main() {
    let v: Option<i32> = None;
    println!("{}", v.map(|n| n + 1).unwrap_or(7));
}
~~~
## match
Q What must a match be? @@ Exhaustive @@ Sorted @@ At most three arms @@ Inside a loop @@ Every possible value needs an arm.
Q Which pattern matches anything? @@ _ @@ * @@ else @@ any @@ It is the catch-all.
Q What is true about the arms of a match used as a value? @@ They must all have the same type @@ They can have any type @@ They must return nothing @@ Only one can be a number @@ Match is an expression.
Q Why is a missing case in match helpful? @@ It is a compile error, so no variant is forgotten @@ It is ignored @@ It panics at runtime @@ It is a warning only @@ Adding a variant shows every match to update.
## if let and let else
Q What must the else block of let...else do? @@ Leave the current flow, e.g. return @@ Return a new value for the binding @@ Be empty @@ Print an error @@ It has to diverge.
Q When is if let a good choice? @@ When you care about one pattern and ignore the rest @@ When you need every case @@ When you want a loop @@ When you want to declare a type @@ Use match for several.
P What does this program print? @@ 8 0 @@ 4 0 @@ 8 8 @@ Some(8) None @@ let else returns early when the pattern fails.
~~~
fn double(input: Option<u32>) -> u32 {
    let Some(n) = input else {
        return 0;
    };
    n * 2
}

fn main() {
    println!("{} {}", double(Some(4)), double(None));
}
~~~

# modules
## Packages and crates
Q Which file is the root of a binary crate? @@ src/main.rs @@ src/lib.rs @@ Cargo.lock @@ build.rs @@ Cargo finds it by convention.
Q Which file is the root of a library crate? @@ src/lib.rs @@ src/main.rs @@ src/root.rs @@ lib.toml @@ Both files may exist in one package.
Q How many library crates can a package have? @@ At most one @@ Exactly two @@ Unlimited @@ None @@ But it can have many binary crates.
Q What does cargo run --bin name do? @@ Runs the chosen binary crate @@ Builds a library @@ Publishes it @@ Deletes it @@ Needed when a package has several binaries.
## Modules and privacy
Q What is the default visibility of items in a module? @@ Private @@ Public @@ Crate-wide @@ Protected @@ Add pub to expose them.
Q Does a struct field need its own pub to be reachable? @@ Yes @@ No @@ Only for numbers @@ Only in main @@ pub on the struct does not make fields public.
Q Can a child module use private items of its parent? @@ Yes @@ No @@ Only with unsafe @@ Only if marked pub(crate) @@ Parents need pub to see into children.
P What does this program print? @@ pen 5 @@ pen 0 @@ 5 pen @@ pen cost @@ cost is private but the method cost() is public.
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
Q What does super:: refer to? @@ The parent module @@ The crate root @@ The standard library @@ The current module @@ Like .. in a file path.
Q What does crate:: start from? @@ The crate root @@ The parent module @@ The file system @@ The registry @@ It is an absolute path.
Q What does use ... as ... do? @@ Renames what you bring into scope @@ Creates a new module @@ Makes an item public @@ Loads a file @@ Helps when two names clash.
Q What does pub use do? @@ Re-exports an item @@ Imports a private item @@ Declares a module @@ Publishes a crate @@ It makes the name available from this module too.
## Files
Q What does mod garden; do? @@ Loads the module from garden.rs @@ Imports a crate @@ Creates a folder @@ Makes garden public @@ The compiler looks for the file.
Q How many times should a module be declared? @@ Once, in its parent @@ Everywhere it is used @@ Twice @@ Never @@ Everywhere else, use a path with use.
Q Is mod like include or import in other languages? @@ No, you declare it once and then use paths @@ Yes, exactly @@ Only for libraries @@ Only in main.rs @@ This is a common mistake.
`;
