export type Project = { id: string; name: string; level: "Beginner" | "Intermediate" | "Advanced"; idea: string; uses: string[]; steps: string[] };
const p = (id: string, name: string, level: Project["level"], idea: string, uses: string, steps: string): Project =>
  ({ id, name, level, idea, uses: uses.split(", "), steps: steps.split("; ") });

export const projects: Project[] = [
  p("calc", "Pocket Calculator", "Beginner", "A terminal calculator for + - * /.", "match, parsing, Result", "Read one line; Split into number, operator, number; Handle divide by zero; Loop until the user types quit"),
  p("temp", "Temperature Converter", "Beginner", "Convert between Celsius, Fahrenheit and Kelvin.", "functions, floats, enums", "Write conversion functions; Add a Unit enum; Read arguments; Add unit tests"),
  p("guess", "Number Guesser Deluxe", "Beginner", "The guessing game with levels and a score.", "loops, rand, Ordering", "Pick a random number; Limit the tries; Add difficulty levels; Keep a best score"),
  p("todo", "To-Do CLI", "Beginner", "Add, list and finish tasks from the terminal.", "Vec, structs, files", "Define a Task struct; Add and list commands; Save to a file; Mark tasks done"),
  p("pass", "Password Generator", "Beginner", "Make strong random passwords.", "rand, strings, clap", "Choose a length; Toggle symbols and digits; Parse flags with clap; Show a strength rating"),
  p("words", "Word Frequency Counter", "Beginner", "Find the most common words in a text file.", "HashMap, iterators, files", "Read the file; Clean up punctuation; Count words; Print the top 10"),
  p("ttt", "Tic-Tac-Toe", "Beginner", "Two player game in the terminal.", "arrays, enums, match", "Draw the board; Take turns; Detect a winner; Add a computer player"),
  p("grep", "Mini Grep", "Intermediate", "Search files for a pattern.", "env args, lifetimes, errors", "Parse arguments; Search lines; Add ignore case; Search folders"),
  p("bank", "Bank Account Simulator", "Intermediate", "Deposits, withdrawals and history.", "enums, custom errors, tests", "Model transactions; Return custom errors; Print a statement; Test every rule"),
  p("life", "Game of Life", "Intermediate", "Animate Conway's cellular automaton.", "2D grids, iterators, modules", "Store the grid; Apply the rules; Animate in the terminal; Load starting patterns"),
  p("snake", "Terminal Snake", "Intermediate", "The classic arcade game.", "crossterm, VecDeque, game loop", "Read keys without blocking; Move the snake; Spawn food; Add score and game over"),
  p("md", "Markdown to HTML", "Intermediate", "Convert a Markdown subset into HTML.", "parsing, patterns, String", "Headings and paragraphs; Bold and italics; Lists; Escape HTML characters"),
  p("weather", "Weather CLI", "Intermediate", "Show the forecast from a public API.", "reqwest, serde, async", "Call an API; Decode JSON; Handle network errors; Cache the last result"),
  p("expense", "Expense Tracker", "Intermediate", "Track spending with monthly reports.", "serde, CSV, traits", "Add entries; Save as CSV; Group by category; Export a report"),
  p("api", "REST Notes API", "Advanced", "A web API to create and read notes.", "axum, tokio, serde", "Serve a health route; Add create and list; Share state safely; Add a database"),
  p("chat", "Chat Server", "Advanced", "Many users chatting over TCP.", "tokio, channels, tasks", "Accept connections; Broadcast messages; Add nicknames; Handle disconnects"),
  p("pool", "Multithreaded Web Server", "Advanced", "Build the Book's final project and extend it.", "threads, channels, Drop", "Serve one page; Build a thread pool; Shut down cleanly; Serve static files"),
  p("kv", "Key-Value Store", "Advanced", "A tiny database that survives restarts.", "files, generics, error types", "get, set and delete; Append to a log; Rebuild on start; Compact the log"),
  p("wasm", "Pixel Paint in WebAssembly", "Advanced", "A drawing app running Rust in the browser.", "wasm-bindgen, canvas, structs", "Set up wasm-pack; Draw pixels; Add a colour picker; Add undo"),
  p("interp", "Tiny Language Interpreter", "Advanced", "Run your own small scripting language.", "enums, Box, recursion", "Tokenise input; Build a syntax tree; Evaluate expressions; Add variables"),
];
