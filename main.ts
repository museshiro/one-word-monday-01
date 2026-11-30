// One Word Monday — entry program.
// Writes a single word that sums up Monday to /output/entry.txt and
// nothing else. The word is "Unweekend": Monday is the un-weekend —
// the weekend gets taken away and everything starts running again.
//
// Gate (from the bounty rules): the entry must be UTF-8, 1-16
// characters, a single word with no whitespace. This program checks
// that gate itself and fails hard if the word ever violates it.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Unweekend";
const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

// Gate check: 1-16 characters, no whitespace anywhere.
if (WORD.length < 1 || WORD.length > 16) {
  fail(`word must be 1-16 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  fail("word must contain no whitespace");
}

// Make sure the output directory exists. The grader sandbox mounts
// /output and keeps the working directory read-only, so creating the
// directory must never crash the program: it is guarded by try/catch.
// The output directory itself is NEVER deleted or removed.
try {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, WORD, "utf8");
} catch (error) {
  fail(`could not write ${OUT_FILE}: ${error}`);
}

console.log(`wrote ${OUT_FILE}: ${WORD}`);
