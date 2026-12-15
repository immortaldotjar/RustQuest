// Copies only the Solar icons the site uses into data/icons.json.
import { readFileSync, writeFileSync } from "node:fs";

const set = JSON.parse(readFileSync("node_modules/@iconify-json/solar/icons.json", "utf8"));
const names = [
  "rocket-2", "gamepad", "widget", "key", "box", "routing-2", "folder-with-files", "bag-4", "shield-warning",
  "dna", "test-tube", "magnifier", "refresh-circle", "delivery", "cpu-bolt", "sort-horizontal", "hourglass",
  "buildings-2", "widget-4", "bolt", "server-square", "stars",
  "lock-keyhole-minimalistic", "check-circle", "close-circle", "star", "book-2", "question-circle", "code-square",
  "play", "restart", "lightbulb", "danger-triangle", "fire", "map-arrow-up", "compass", "case-round",
  "arrow-left", "arrow-right", "arrow-down", "square-top-down", "document-text", "cup-star", "crown", "medal-ribbon",
  "leaf", "diamond", "sun", "moon",
  "clock-circle", "download-minimalistic", "layers-minimalistic", "pen-new-square", "bug", "global", "database", "monitor-smartphone", "cpu",
];
const out: Record<string, string> = {};
for (const name of names) {
  const icon = set.icons[`${name}-linear`] ?? set.icons[`${name}-bold`];
  if (!icon) throw new Error(`Solar icon not found: ${name}`);
  out[name] = icon.body;
}
writeFileSync("data/icons.json", JSON.stringify(out));
console.log(`${names.length} icons written`);
