// Toddler's One-Line Negotiation — make.fun entry.
//
// The whole entry is one spoken line: a toddler treats yesterday's
// "five more minutes" as a physical object that can be saved in a
// pajama pocket, then does the arithmetic out loud at bedtime.
// Five saved plus tonight's five makes ten, and the borrowed
// grown-up closer "deal?" seals the negotiation.
//
// This program writes that line to /output/entry.txt, exactly as
// the gate expects: UTF-8 text, 1 to 120 characters, not only
// whitespace, and truly one line with no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The negotiated line. Kept as a single constant so the entry is
// deterministic: every run writes byte-identical output.
const LINE =
  "Wait, Mama, I saved yesterday's five more minutes in my pajama pocket, so that's ten before bed, deal?";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Count characters the way a reader would: by code point, so a
// multi-byte character still counts as one character.
function characterCount(text: string): number {
  return [...text].length;
}

// Check the line against the gate before writing anything, so a
// bad edit fails loudly here instead of silently at grading time.
function checkLine(text: string): void {
  const count = characterCount(text);
  if (count < 1 || count > 120) {
    throw new Error(`line must be 1-120 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line, with no line breaks");
  }
  if (text !== text.trim()) {
    throw new Error("line must not carry leading or trailing padding");
  }
}

function main(): void {
  checkLine(LINE);

  // The output directory may not exist yet in a fresh sandbox.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // One line, terminated by a single newline.
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");

  // Echo it so a human running this locally sees the entry too.
  console.log(LINE);
}

main();
