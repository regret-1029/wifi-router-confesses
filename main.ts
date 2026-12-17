import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't die at 9:47 every night, I clock out — nobody should have to stream your ex's wedding in 4K twice.";

// Gate: entry.txt must be UTF-8 text of 1-280 characters, not only
// white space. Write the line alone: no trailing newline, no randomness,
// no network, no input — the same bytes on every run.
const ENTRY_FILE = "entry.txt";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILE), LINE, "utf8");
console.log(LINE);
