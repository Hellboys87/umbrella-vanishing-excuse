// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// A tiny Node program (stdlib only) that writes one funny line to the
// make.fun output file. The umbrella speaks for itself, and honestly,
// it has a point: $4 buys shade, not loyalty.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't vanish — I flipped inside-out, saw my own ribs, and resigned: $4 at a gas station buys shade, not loyalty in a storm.";

const MAX_CHARS = 280;

function assertValidLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`Entry is ${line.length} chars; max is ${MAX_CHARS}.`);
  }
}

function writeEntry(dir: string, line: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

assertValidLine(LINE);

// The rules name /output/entry.txt as the deliverable, so write there first.
writeEntry("/output", LINE);

// If the grader points us at a different output dir, honour that too.
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
if (envDir && envDir !== "/output") {
  writeEntry(envDir, LINE);
}

console.log(LINE);
console.log(`(${LINE.length}/${MAX_CHARS} chars)`);
