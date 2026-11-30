// Entry program for make.fun "The Monday Morning Commit Message".
// Writes a single sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: the monitoring alert fired on Friday, so everyone muted it, because it was Friday";

// The bounty gate only accepts UTF-8 text of 1 to 200 characters,
// and refuses an entry that is only white space.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
