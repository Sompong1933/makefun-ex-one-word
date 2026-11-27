// One Word From Your Ex — entry program.
// Writes exactly one word, the word the entrant's ex would use to describe
// them, to /output/entry.txt, the file the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Upgrade";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 24 characters,
// not only white space, and exactly one word. Validate before writing so a
// bad word fails loudly here instead of silently at the gate.
if (!/^\S{1,24}$/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}
console.log(`entry word: ${JSON.stringify(WORD)} (${WORD.length} chars)`);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
console.log(`wrote ${JSON.stringify(WORD)} to ${OUT_FILE}`);
