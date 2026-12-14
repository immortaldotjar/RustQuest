import { applyGuide } from "../lib/guide.ts";
import { partA } from "./chapters-a.ts";
import { partB } from "./chapters-b.ts";
import { partC } from "./chapters-c.ts";
import { partD } from "./chapters-d.ts";
import { stages } from "./stages.ts";
import guideA from "./guide/a.ts";
import guideB from "./guide/b.ts";
import guideC from "./guide/c.ts";
import guideD from "./guide/d.ts";
import { applyBank } from "../lib/bank.ts";
import bankA from "./quiz/a.ts";
import bankB from "./quiz/b.ts";
import bankC from "./quiz/c.ts";
import bankD from "./quiz/d.ts";
import type { Chapter } from "./types.ts";

export const chapters: Chapter[] = [...partA, ...partB, ...partC, ...partD];
for (const text of [guideA, guideB, guideC, guideD]) applyGuide(chapters, text);
for (const text of [bankA, bankB, bankC, bankD]) applyBank(chapters, text);
// order and number the chapters the way the roadmap shows them
const order = stages.flatMap(([, ids]) => ids);
if (order.length !== chapters.length || chapters.some((c) => !order.includes(c.id))) throw new Error("stages must list every chapter once");
chapters.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
chapters.forEach((c, i) => (c.num = i + 1));
export const chapterById = new Map(chapters.map((c) => [c.id, c]));
