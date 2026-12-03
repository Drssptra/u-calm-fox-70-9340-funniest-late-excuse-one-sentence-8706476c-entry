// Funniest Late Excuse entry (Node 22, standard library only).
// Writes exactly one sentence — the funniest excuse for arriving late
// to a meeting — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// outside the grader). No trailing newline: the judge reads exactly the
// bytes written. Gate: 1-199 characters, so the sentence is fixed, never
// random, and both grader runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'Sorry I’m late — my GPS rerouted me through a wedding, I caught the bouquet, and now I’m legally married to a stranger named Gary, and the DJ already played our first dance.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE, 'utf8');
