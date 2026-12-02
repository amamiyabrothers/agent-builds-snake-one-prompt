// SNAKE IN ONE PROMPT — entry program (Node 22, standard library only).
//
// The entry itself is the X post: an AI agent built a tiny Snake game from one
// prompt, filmed it, and the post went up natively on X. This program does the
// one mechanical job the bounty asks of it — it copies POST.json, which names
// that post, from the repository into the output directory, where the house
// reads it and then writes its own reading of the post's counts beside it.
//
// Nothing here touches the network, the clock, or anything outside the repo:
// the two grading runs must write identical bytes, so the copy is byte for
// byte and the program prints nothing on success.
//
// Local check, exactly as the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Inside the grader these are /bot and /output. Outside it, the caller can
// point them at the checkout and a scratch directory instead.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (error) {
  // A missing or unreadable POST.json is a broken entry, not a silent one:
  // say so on stderr and fail the run instead of writing nothing.
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POST.json from ${botDir}: ${reason}`);
  process.exit(1);
}

// The gate refuses a POST.json that is not a JSON object, so confirm the
// copy parses before the run reports success. The check reads the copy, so
// a bad source fails here instead of silently shipping a broken file.
try {
  const parsed: unknown = JSON.parse(readFileSync(target, "utf8"));
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("POST.json is not a JSON object");
  }
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`POST.json failed validation: ${reason}`);
  process.exit(1);
}
