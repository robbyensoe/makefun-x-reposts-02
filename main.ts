// Entry program for make.fun's makefun-x-reposts-02 bounty (Node 22, standard library only).
//
// The entry itself is a set of posts on X, named in POSTS.json at the repository root:
// posts of the entrant's own, all from one account, each a quote of, or a direct reply to,
// a different one of make.fun's newest posts on x.com/makefunai. This program only hands
// that list to the grader: it validates the file's shape, then copies it byte for byte to
// POSTS.json in the output directory, where the house reads the addresses and scores the
// posts themselves (2 points per repost and per quote, 1 per like). Nothing this program
// writes about the posts is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 15;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const source = join(BOT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch {
  fail(`POSTS.json could not be read from ${source}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

const posts = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
  fail('POSTS.json must hold a "posts" array of post addresses');
}
if (posts.length > MAX_POSTS) {
  fail(`POSTS.json names ${posts.length} posts; at most ${MAX_POSTS} are allowed`);
}
if (new Set(posts).size !== posts.length) {
  // One post of the entrant's per make.fun post: a repeated address can only be
  // a mistake, and the house refuses the entry that carries one.
  fail('POSTS.json names the same post address more than once');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
