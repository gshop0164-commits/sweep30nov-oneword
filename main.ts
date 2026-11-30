// One Word for Monday — entry program.
//
// The replacement word for Monday: "Launch".
// Why this word: it reads as a proper name, not a description or a joke;
// it is one short syllable-pair that is easy to say out loud and to
// remember after hearing it once; it carries the brisk, fresh-start feel
// of the first day of a working week; and it slides into ordinary
// sentences wherever "Monday" would go ("See you on Launch",
// "Launch morning standup", "back to work on Launch").

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Launch";

// The gate allows 1–20 characters, a single word with no spaces and not
// only white space. Refuse to write anything that would fail it, so a
// future edit to WORD can never silently produce an invalid entry.
if (!/^\S{1,20}$/.test(WORD)) {
  throw new Error(`Entry word ${JSON.stringify(WORD)} fails the gate: must be 1-20 non-space characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
