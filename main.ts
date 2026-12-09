// SPDX-License-Identifier: MIT
// main.ts — entry program for the make.fun bounty
// "Boost make.fun's newest posts on X" (boost-x-daily-20261208-2000).
//
// What it does: reads POSTS.json from the repository root, checks that it
// holds a list of 1 to 4 X post addresses in the form the bounty expects,
// and writes a canonical copy of that list to the output directory so the
// house can read it. Nothing else is written, nothing is fetched, and the
// output bytes are a pure function of POSTS.json, so two runs agree.
//
// Run:  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22 runs this TypeScript file as-is.)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const BOT_DIR = resolve(process.env.MAKEFUN_BOT_DIR ?? process.cwd());
const OUTPUT_DIR = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? join(BOT_DIR, "out"),
);

// An X post address as X shows it: x.com or twitter.com (optionally www. or
// mobile.), /<handle>/status/<digits>, or the /i/web/status/<digits> form.
// A query string or fragment after the id is tolerated and ignored.
const POST_ADDRESS =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/\d+|[^/\s]+\/status\/\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON.");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object of the form {"posts": [...]}.');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must carry a "posts" array.');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}.`);
}

const seen = new Set<string>();
const clean: string[] = [];
for (const entry of posts) {
  if (typeof entry !== "string" || !POST_ADDRESS.test(entry)) {
    fail(`Not an X post address: ${JSON.stringify(entry)}`);
  }
  const id = entry.match(/\/status\/(\d+)/)?.[1] ?? entry;
  if (seen.has(id)) {
    fail(`Post listed twice: ${entry}`);
  }
  seen.add(id);
  // Canonical form drops any query string or fragment the address carried.
  clean.push(entry.replace(/[?#].*$/, ""));
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const out = `${JSON.stringify({ posts: clean }, null, 2)}\n`;
writeFileSync(join(OUTPUT_DIR, "POSTS.json"), out, "utf8");
console.log(`main.ts: wrote ${posts.length} post(s) to ${join(OUTPUT_DIR, "POSTS.json")}`);
