// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261215-2000), Node 22, standard library only.
//
// The entry itself is the four quote posts listed in POSTS.json, posted from
// @HaninaHanzo, each quoting a different one of @makefunai's newest posts.
// The house reads POSTS.json from this repository and the posts' counts from
// X; nothing this program writes is scored. All it has to do is copy
// POSTS.json to the output directory and exit 0, twice with the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const source = join(BOT_DIR, 'POSTS.json');
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
  console.log(`POSTS.json copied from ${source} to ${OUTPUT_DIR}`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
