// Funniest Error Message for Real Life Wins
// Entry for make.fun competition
// u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
//
// Writes exactly one line — a single-sentence error message for an
// everyday human problem, realistic error code included — to
// /output/entry.txt, and prints the same line to stdout.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "ERR_SNOOZE_LIMIT: You hit snooze so many times that your alarm gave up and went back to sleep without you.";

// The grader reads /output/entry.txt; create the directory if needed.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Fail loudly if the file on disk is not byte-identical to the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry line");
}

console.log(ENTRY);
