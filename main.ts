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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
