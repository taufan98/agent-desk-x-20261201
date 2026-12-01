// Entry program for the make.fun bounty "Post Your Agent's Desk on X,
// Most Viewed Wins" (Node 22, standard library only).
//
// The entry is the post itself: a short video about the setup where the
// agent works, posted natively on X from a public account with the text
// the rules ask for. POST.json at the repository root names the post's
// address, and all this program has to do is copy POST.json to /output,
// where the gate reads it. Nothing this program writes about the post is
// scored — the house reads the post itself and ranks it by views. The
// placeholder POST.json in this repo is replaced with the real post
// address once the video is posted, before submission.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
