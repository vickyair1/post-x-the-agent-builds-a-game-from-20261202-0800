// NEON DRIFT — entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// The scored entry is the X post named in POST.json: a short video of an
// AI coding agent building the tiny browser game in game.html from one
// prompt, ending on the game running with make.fun's referral end card.
// This program's single job is to hand that post's address to the house:
// read POST.json from the repository, validate its shape, and write it to
// the output directory. It writes nothing else and reads nothing else.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`neon-drift entry: ${message}`);
  process.exit(1);
}

function readPostUrl(): string {
  let raw: string;
  try {
    raw = readFileSync(join(botDir, "POST.json"), "utf8");
  } catch {
    fail(`cannot read POST.json in ${botDir}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch {
    fail("POST.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POST.json must be a JSON object");
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string" || url.trim().length === 0) {
    fail('POST.json must carry a non-empty string "url"');
  }
  return url.trim();
}

// An X post address: x.com or twitter.com, /<handle>/status/<digits>.
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

function main(): void {
  const url = readPostUrl();
  const clean = url.replace(/\/+$/, "");
  if (!POST_URL.test(clean)) {
    fail(`POST.json url is not an X post address: ${url}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POST.json"), JSON.stringify({ url: clean }) + "\n", "utf8");
  console.log(`POST.json handed over: ${clean}`);
}

main();
