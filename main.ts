// One Line, One Whole Story, a make.fun bounty entry.
//
// Writes exactly one line (146 chars) to /output/entry.txt.
//
// Node 22, no network, deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const LINE =
  "Mrs. Lestari has fed my cat every morning since March, and today she left a note saying the cat is hers now. The cat is already asleep on her lap.";

// The gate only accepts 1 to 240 non-blank characters, so refuse to write a
// line that could never pass instead of silently submitting a bad entry.
// The cap lives in one named constant so a future bounty with a different
// cap changes one line instead of two.

const MAX_CHARS = 240;

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} non-blank characters, got ${LINE.length}`,
  );
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and make sure what landed on disk is exactly the line:
// a partial write should fail the run, not ship a truncated entry.

const written = readFileSync(join(outDir, "entry.txt"), "utf8");

if (written !== LINE) {
  throw new Error("entry.txt does not match the line it should hold");
}
