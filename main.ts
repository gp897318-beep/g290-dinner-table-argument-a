// Mechanism: boring-object verdict + deadline-excuse reversal.
// The opinion reclassifies gravy as a drink, then turns the blame around:
// the tiny jug — not the speaker — is the insult to everyone at the table.
// Spoken first-person-adjacent voice; concrete universal detail (the tiny
// gravy jug every roast dinner serves) gives everyone at the table a stake.
// The Dinner Table Argument Line — make.fun entry
// One line (85 chars, 18 words): an unpopular food opinion that could
// start an argument over dinner. Writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (single line, UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gravy is a drink, and the tiny jug they serve is an insult to everyone at this table.";

// Gate check (RULES.txt: entry must be UTF-8 text of 1 to 180 characters,
// a single line, not only white space). Fail loudly instead of writing an
// entry the sealed scorer would refuse.
if ([...LINE].length < 1 || [...LINE].length > 180) {
  throw new Error(`entry line is ${[...LINE].length} chars, outside the 1-180 gate`);
}
if (/\r|\n/.test(LINE) || !LINE.trim()) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
