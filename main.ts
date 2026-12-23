// One Image Prompt That Always Works — a two-line text: line 1 is a
// reusable image-generation prompt (at most 140 characters), line 2
// names the one concrete visual detail that prompt forces. The whole
// entry also stays inside the 1-140 character gate, trailing newline
// included.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROMPT =
  "35mm f/2.8 photo of any subject, window light from left, plain wall, one thumbprint wiped clean in dust beside it";
const DETAIL = "wiped thumbprint in dust";
const ENTRY = PROMPT + "\n" + DETAIL;

function selfCheck(prompt: string, detail: string, text: string): void {
  const chars = [...text].length;
  // Gate: 1-140 characters total; the trailing newline counts too.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if ([...prompt].length > 140) throw new Error("gate: prompt line over 140 chars");
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.split("\n").length !== 2) throw new Error("gate: must be exactly two lines");
  // No generic quality words the judge brief penalises.
  for (const word of ["beautiful", "stunning", "realistic", "highly detailed", "8k", "masterpiece"]) {
    if (text.toLowerCase().includes(word)) throw new Error(`banned generic word: ${word}`);
  }
  // Reusable setup plus the one forced detail, named on line 2.
  for (const term of ["35mm f/2.8", "any subject", "window light", "one thumbprint wiped clean in dust beside it"]) {
    if (!prompt.includes(term)) throw new Error(`missing prompt element: ${term}`);
  }
  if (!detail.includes("thumbprint")) throw new Error("line 2 must name the forced detail");
}

selfCheck(PROMPT, DETAIL, ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
