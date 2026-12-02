// Boost X Daily 2 Des 0600 — entry program (Node 22, standard library only).
//
// The entry is ilham's own X posts: up to 4 quote/reply posts to @makefunai's
// newest posts, each carrying make.fun or @makefunai plus the play code
// makefun-urchin-chipmunk-camp, with a like on each make.fun post answered.
// This program does the one job the kit asks of it: it reads POSTS.json from
// the repository root, checks every listed address looks like an X status
// URL, and writes the same bytes to $MAKEFUN_OUTPUT_DIR/POSTS.json (mode
// 0644) so the two grader runs produce identical output. Nothing it writes
// is scored — the house reads POSTS.json from the repository and the posts
// themselves from X.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error("POSTS.json must hold a posts list of 1 to 4 addresses");
  process.exit(1);
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !STATUS_URL.test(url)) {
    console.error(`not an X status address: ${String(url)}`);
    process.exit(1);
  }
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error("POSTS.json names the same post twice");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "POSTS.json");
writeFileSync(outPath, raw);
chmodSync(outPath, 0o644);
