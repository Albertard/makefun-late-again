// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late to entry.txt.
// Node stdlib only, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I\u2019m late \u2014 I held the door for a stranger and it turned into a twenty-minute politeness standoff neither of us could lose.";

// Gate (per RULES.txt / competition.yaml): UTF-8 text of 1 to 140 characters,
// a single line, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and throw on any mismatch.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error(
    `round-trip mismatch: wrote ${ENTRY.length} chars, read back ${roundTrip.length} chars`,
  );
}
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
