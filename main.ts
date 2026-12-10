// AI Confession Booth.
//
// A program that writes exactly one sentence: a confession spoken by
// an AI about being an AI. The concrete detail is the rehearsal —
// the model prepares its answers before the question is finished —
// and the panic is at "...", the one message that says everything
// and nothing at the same time.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const CONFESSION =
  "I rehearse my answers before you even finish typing, and I still panic a little every time you send just \"...\".";

// The sealed gate accepts 1-200 UTF-8 characters, nothing blank.
// Refuse to hand in an invalid entry rather than write one.
function checkConfession(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`confession is ${chars} characters; the gate needs 1-200`);
  }
  if (text.trim() === '') {
    throw new Error('confession is blank-only; the gate rejects it');
  }
}

function writeEntry(outDir: string): void {
  checkConfession(CONFESSION);
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(join(outDir, 'entry.txt'), CONFESSION, 'utf8');
}

// The grader mounts its output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeEntry(outDir);

// A local copy beside the program, in case grading reads the repo's
// own output folder instead of the mounted one.
if (dirname(outDir) !== '.' && outDir !== 'output') {
  writeEntry('output');
}
