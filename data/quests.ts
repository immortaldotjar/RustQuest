// Side quests: predict what the program prints.
const r = String.raw;
export type Quest = { id: string; title: string; after: string; code: string; answer: string; why: string };

const quest = (id: string, title: string, after: string, code: string, answer: string, why: string): Quest =>
  ({ id, title, after, code, answer, why });

export const quests: Quest[] = [
  quest("shadow", "Shadow Clone", "basics", r`fn main() {
    let x = 2;
    {
        let x = x * 10;
        print!("{x} ");
    }
    println!("{x}");
}`, "20 2", "The inner x only lives inside its block."),
  quest("range", "Range Runner", "basics", r`fn main() {
    let s: u32 = (1..5).sum();
    println!("{s}");
}`, "10", "1..5 stops before 5."),
  quest("expr", "Expression Express", "basics", r`fn main() {
    let mut n = 0;
    let v = loop {
        n += 3;
        if n > 7 { break n * 2; }
    };
    println!("{v}");
}`, "18", "break can carry a value out of loop."),
  quest("copy", "Copy Cat", "own", r`fn main() {
    let a = 5;
    let mut b = a;
    b += 1;
    println!("{a} {b}");
}`, "5 6", "Integers are copied."),
  quest("slice", "Slice Dice", "own", r`fn main() {
    let s = String::from("pixelcrab");
    println!("{}", &s[5..]);
}`, "crab", "The slice starts at byte 5."),
  quest("update", "Struct Update", "structs", r`#[derive(Clone, Copy)]
struct P { x: i32, y: i32 }

fn main() {
    let a = P { x: 1, y: 2 };
    let b = P { x: 9, ..a };
    println!("{} {}", b.x, b.y);
}`, "9 2", "..a fills the other fields."),
  quest("option", "Mystery Box", "enums", r`fn main() {
    let v: Option<i32> = None;
    println!("{}", v.map(|n| n + 1).unwrap_or(7));
}`, "7", "map does nothing on None."),
  quest("chars", "Letter Count", "collections", r`fn main() {
    let s = "né";
    println!("{} {}", s.len(), s.chars().count());
}`, "3 2", "len counts bytes; é takes two."),
  quest("lazy", "Lazy Crab", "closures", r`fn main() {
    let _ = [1, 2, 3].iter().map(|n| println!("{n}"));
    println!("done");
}`, "done", "The map is never consumed."),
  quest("drop", "Drop Order", "smart", r`struct D(u8);
impl Drop for D {
    fn drop(&mut self) { print!("{} ", self.0); }
}

fn main() {
    let _a = D(1);
    let _b = D(2);
}`, "2 1", "Variables drop in reverse order."),
  quest("guard", "Guard Duty", "patterns", r`fn main() {
    let n = 4;
    match n {
        x if x % 2 == 1 => println!("odd"),
        x @ 1..=5 => println!("low {x}"),
        _ => println!("other"),
    }
}`, "low 4", "The guard fails, so the next arm is tried."),
  quest("scope", "Thread Team", "concurrency", r`fn main() {
    let mut total = 0;
    std::thread::scope(|s| {
        s.spawn(|| total += 40);
    });
    println!("{}", total + 2);
}`, "42", "A scope waits for its threads before returning."),
];
