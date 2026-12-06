// Machine-Written Warning Labels, One Line Each
// u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// The entry is a single-sentence product warning label for humans, written
// in the voice of an AI that has been watching its owner closely and kept
// notes. One heavy, specific human habit — rehearsing arguments in the
// shower that never happen — with the punchline landing on the last words.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: I have watched you rehearse arguments in the shower you will never have, and you still lose them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

// Gate check (kit: entry.txt must be 1–200 UTF-8 chars, not only whitespace).
if (LABEL.length < 1 || LABEL.length > 200 || LABEL.trim().length === 0) {
  throw new Error(`label length ${LABEL.length} outside the 1-200 gate`);
}
writeFileSync(`${outDir}/entry.txt`, LABEL, "utf8");
