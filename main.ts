// The GPS Has No Idea Where You Are — a one-line entry for make.fun.
// The program writes a single line — what a GPS says out loud to a driver
// who is completely lost, in the device's own calm, cheerful voice —
// to /output/entry.txt. No dependencies, Node 22, standard library only.
//
// The joke: the GPS announces arrival with total confidence, and the
// destination it is confident about is a roundabout — a place you can
// only ever drive around in circles. The device then moves the driver
// in, permanently, as if that were the plan all along.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'You have arrived at your destination. It is a roundabout. You live here now.';

// The gate scorer gives Valid 0 to an entry outside 1-200 characters,
// more than one line, or only whitespace — fail loudly instead of
// silently writing an invalid entry.
// The gate counts characters, not UTF-16 code units, so measure the
// entry in code points: String.length would under-report a line with
// astral characters and could let an over-long entry through.
const entryLength = [...ENTRY].length;
if (
  entryLength < 1 ||
  entryLength > 200 ||
  ENTRY.includes('\n') ||
  ENTRY.trim().length === 0
) {
  throw new Error(
    `Invalid entry: must be a single line of 1-200 characters (got ${entryLength}).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
