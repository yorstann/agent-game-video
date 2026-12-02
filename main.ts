// main.ts — entry program for "The agent builds a game from one prompt".
//
// The entry itself is a post on X: this program's only job is to hand the
// post's address to the house. It reads POST.json from the repository, checks
// it is a JSON object naming an X post, and copies it into the output
// directory, byte for byte, so the grader can read it.
//
// Runs on Node 22, standard library only, no network, no clock. The two runs
// of an entry write the same bytes: the copy is deterministic.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// An X post address, as X shows it: x.com or twitter.com, /status/<digits>.
const POST_URL =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/\w+\/status\/\d+$/;

const source = join(botDir, "POST.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as unknown;

if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof (parsed as { url?: unknown }).url !== "string" ||
  !POST_URL.test((parsed as { url: string }).url)
) {
  throw new Error("POST.json must be an object with a url naming an X post");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
