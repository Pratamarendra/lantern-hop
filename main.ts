// Lantern Hop entrypoint (Node 22, standard library only).
// The entry is the X post itself; this program just hands POST.json
// over to the grader by copying it from the repo root into /output.
// Nothing else about the post is scored from here.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postFile = join(botDir, 'POST.json');
if (!existsSync(postFile)) {
  console.error(`POST.json not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, join(outDir, 'POST.json'));
console.log('Lantern Hop entry: POST.json copied to', outDir);
