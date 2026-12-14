# Rust Quest

Free, game-style Rust lessons. Next.js (static export) + Tailwind. No accounts, no server.

## Run it
    npm install
    npm run dev          # http://localhost:3000
    npm run build        # static site in out/, host it anywhere (use HTTPS)

## Edit content
- `data/chapters-*.ts`: key points, quizzes (first option is the correct one), coding tasks. `parent` decides which chapter unlocks it. `components/Roadmap.tsx` groups chapters into stages for the roadmap page.
- `data/guide/*.ts`: dropdown details, diagrams and extra topics (format described in `lib/guide.ts`).
- `data/glossary-text.ts`: the clickable technical terms (format described in `lib/glossary.ts`).
- `npm run book` rebuilds `public/book/*.txt` from `source/rust_book.txt` (the supplied Rust Book text, Rust 1.65).
- `npm run icons` rebuilds the Solar icon set after you add a name in `scripts/build-icons.ts`.
- `data/quests.ts`, `data/projects.ts`
- `npm run check:content` compiles every example and solution (needs rustc 1.95 or newer).

## Good to know
- Light and dark themes: colours are in `app/globals.css`. The first visit follows the device setting.
- Running code needs internet: it is sent to https://play.rust-lang.org.
- Hard mode can only watch its own tab. It cannot block searches on the computer or on a second device.
- The save is AES-GCM encrypted with a per-browser, non-extractable key. This stops hand edits to storage,
  not a determined developer (answers ship with the site). Real anti-cheat needs a server.
- Clearing browser data erases progress.

Lessons follow The Rust Programming Language (https://doc.rust-lang.org/book/).

Icons: Solar by 480 Design, CC BY 4.0.

## Quizzes

- `data/quiz/*.ts` hold the question bank (about 400 questions, at least 3 per lesson section). Format: `Q question @@ correct @@ wrong @@ wrong @@ wrong @@ why`. `P` is the same but followed by a `~~~` Rust program whose printed output must equal the correct answer.
- `lib/generators.ts` builds extra programs from random numbers (loops, `checked_add`, closures, `match`, `parse`, slices, `Option`).
- `lib/quiz.ts` draws 5 (easy), 6 (medium) or 8 (hard) questions per attempt, spread across sections, preferring ones not yet seen, with shuffled options.
- `npm run check:content` compiles and runs every `P` program and generator samples.

## Roadmap coverage

- `data/stages.ts` lists the roadmap stages. Chapters are numbered in that order.
- `data/chapters-d.ts`, `data/guide/d.ts`, `data/quiz/d.ts` and `data/glossary-more.ts` hold the chapters added from the Rust roadmap: data structures, macros, quality tools, web and async crates, data and security crates, CLI/GUI/games, embedded and WebAssembly. A few sections were also added to existing chapters (IDEs and toolchains, RwLock and atomics, lifetime elision, custom errors, dependencies).
- Lessons that name third-party crates show their code as text. Coding tasks use only the standard library, so they run on the Rust Playground.
