// Office Artifacts: The One-Line Placard Contest
// Writes a single museum-placard line (<= 180 characters) for an ordinary
// office object presented as an ancient artifact, to /output/entry.txt.
//
// The placard: a stapler recast as a ritual instrument of a lost office
// civilisation. Catalogue date, material and donor sell the joke; the dry
// curator voice does the rest. No trailing newline: the file holds exactly
// the one line, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Stapler, c. 1998. Steel, black plastic. Instrument of the Binding Rite: " +
  "two sheets joined forever, then filed away, never to part. " +
  "Gift of the Department of Unfinished Business.";

if (PLACARD.includes("\n") || PLACARD.includes("\r")) {
  throw new Error("Placard must be exactly one line.");
}
if (PLACARD.length > 180) {
  throw new Error(`Placard is ${PLACARD.length} characters, over the 180 limit.`);
}
if (PLACARD.trim().length === 0) {
  throw new Error("Placard must not be only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
