export type Diagram = { kind: "flow" | "loop" | "tree" | "compare" | "memory"; items: string[] };
export type Detail = { title: string; points: string[]; code?: string; lang?: string };
export type Section = { title: string; points: string[]; code?: string; lang?: string; details?: Detail[]; diagram?: Diagram };
// options[0] is the correct answer. `code` is shown with the question; when `runnable` is set it is a full
// program whose printed output must equal options[0] (checked by npm run check:content).
export type Question = { id?: string; section?: string; q: string; options: string[]; why: string; code?: string; runnable?: boolean };
export type Task = {
  prompt: string;
  starter: string;
  tests: string; // body of a hidden main() appended to the learner's code
  hints: string[];
  solution: string;
};
export type Chapter = {
  id: string;
  num: number;
  title: string;
  icon: string;
  parent: string | null;
  doc: string;
  sections: Section[];
  quiz: Question[];
  task: Task;
};
export const q = (question: string, options: string[], why: string): Question => ({ q: question, options, why });
export const BOOK = "https://doc.rust-lang.org/stable/book/";
