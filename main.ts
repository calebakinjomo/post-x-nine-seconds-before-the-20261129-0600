// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600), a video-on-X bounty.
// Node 22, standard library only.
//
// The entry is the post itself: a short video about the final seconds before
// a contest closes, posted natively on X from a public account with make.fun
// (or @makefunai) and a play code in its text. This program's only job is to
// hand the house the post's address: it copies POST.json from the repository
// root to /output/POST.json, where the gate reads it. Nothing this program
// writes about the post is scored; the house reads the post's views and
// interactions from X itself.
//
// The POST.json shipped here holds the kit starter's placeholder address until
// the video is posted from @iam_miinato; the finisher replaces it with the
// real post address (https://x.com/iam_miinato/status/<id>) before submitting.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success, and two runs write the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// Fail loudly on a malformed POST.json instead of copying garbage the gate
// would refuse: the file must be a JSON object with a string url.
const parsed = JSON.parse(readFileSync(source, 'utf8'));
if (typeof parsed !== 'object' || parsed === null || typeof parsed.url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}

// Guard the shape the gate accepts: an X post address, or the kit starter's
// placeholder while the video is still waiting to be posted. Anything else
// (a profile link, a shortened URL, a non-X address) is refused by the gate,
// so fail here instead of shipping it.
const PLACEHOLDER = 'https://x.com/<handle>/status/<id>';
const X_POST = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (parsed.url !== PLACEHOLDER && !X_POST.test(parsed.url)) {
  console.error(`POST.json url is not an X post address: ${parsed.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
