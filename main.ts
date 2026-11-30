// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// Writes a single-line defense (1-199 chars) of a strange food pairing to
// /output/entry.txt. The defense argues the pairing on flavor logic: salt
// sharpens the sweet, cold cream forgives the crunch, and the dare pays off.
// The gate rejects anything over 199 chars or more than one line, so the
// entry is validated here before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const ENTRY =
  "Crushed crisps on vanilla ice cream: salt sharpens the sweet, cold cream forgives the crunch, and every spoonful tastes like a dare that paid off.";

// Single line, 1-199 chars, not only whitespace: exactly what the gate wants.
if (
  ENTRY.length < 1 ||
  ENTRY.length > MAX_CHARS ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry must be a single line of 1-199 chars, got ${ENTRY.length}`);
}

// Create /output if it is missing. Never remove it: the grader mounts it
// and runs this program as an unprivileged user, so deleting it would fail.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
