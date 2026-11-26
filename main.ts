// Entry program for the make.fun bounty makefun-x-reposts-02
// (Node 22, standard library only — no dependencies).
//
// What the entry is: a set of posts on X from the entrant's own public
// account, each one quoting or directly replying to a different recent post
// by @makefunai. POSTS.json at the repository root lists their URLs.
//
// What this program does: it is only the courier. It reads POSTS.json from
// the bot directory, checks the shape — a "posts" array of X addresses, at
// most 15 of them, no address repeated — then copies the file unchanged into
// the output directory. The house takes the addresses from there and scores
// the posts themselves: 2 points per repost and per quote, 1 point per like,
// summed across every listed post.
//
// Run it exactly as the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 15;

function die(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const postsFile = join(botDir, 'POSTS.json');

let text: string;
try {
  text = readFileSync(postsFile, 'utf8');
} catch {
  die(`cannot read POSTS.json at ${postsFile}`);
}

let data: unknown;
try {
  data = JSON.parse(text);
} catch {
  die('POSTS.json is not valid JSON');
}

const posts = (data as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string' || p.trim() === '')) {
  die('POSTS.json must contain a "posts" array of post addresses');
}
if (posts.length > MAX_POSTS) {
  die(`POSTS.json lists ${posts.length} posts; the bounty allows at most ${MAX_POSTS}`);
}
if (new Set(posts).size !== posts.length) {
  // One entrant post per make.fun post — a repeated address can only be a
  // mistake, and the house refuses an entry that carries one.
  die('POSTS.json lists the same post address more than once');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsFile, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json copied to ${join(outputDir, 'POSTS.json')}`);
