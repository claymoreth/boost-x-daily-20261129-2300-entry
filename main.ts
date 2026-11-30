// Boost-X Daily entry program (Node 22, standard library only).
// It reads POSTS.json from the bot directory, checks it is a list of
// 1 to 4 X post addresses, and copies it to /output/POSTS.json so the
// grader can read the posts it has to count. The entry itself is the
// posts: 4 quote posts by @claymorely on X, each quoting a different
// one of make.fun's newest posts, each carrying make.fun and the play
// code makefun-blender-boulder-flannel in its own words.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

const raw = readFileSync(inputPath, "utf-8");
const data = JSON.parse(raw);

if (
  !data ||
  !Array.isArray(data.posts) ||
  data.posts.length === 0 ||
  data.posts.length > 4 ||
  !data.posts.every(
    (p) => typeof p === "string" && p.startsWith("https://x.com/"),
  ) ||
  new Set(data.posts).size !== data.posts.length
) {
  throw new Error(
    "Invalid POSTS.json: expected a 'posts' array of 1 to 4 distinct https://x.com/ addresses",
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JSON.stringify(data, null, 2) + "\n", "utf-8");
