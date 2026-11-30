import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, at most 120 characters.
// The winning line: the printer does not just jam, it escalates.
// Guard the gate: the entry must be 1-120 characters of non-blank text.
const entry =
  "The printer jammed, ate the report, and then printed 400 copies of my resignation letter instead.";

const text = entry.trim();
if (text.length < 1 || text.length > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${text.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
