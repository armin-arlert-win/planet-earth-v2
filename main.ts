// Planet Earth v2.0 Patch Notes — entry program (Node 22, no dependencies).
//
// Writes the single-line patch note to /output/entry.txt, per the kit's
// output contract. Runs from any cwd with no relative paths; never deletes
// the output directory itself (the grader's /output is a root-owned mount),
// only replaces the entry file inside it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed: smoke detectors now report low batteries at noon; the 3 a.m. chirp was a timezone bug.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
