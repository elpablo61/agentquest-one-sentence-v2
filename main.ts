import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Sentence to Grow AgentQuest — v2.
// Mechanism (fresh, not the v1 streak idea): a check-in invite that mints a
// shared badge for both the inviter and the friend, so one invitation turns
// one daily visit into two.
const SENTENCE =
  "When a check-in invites a friend who checks in the next day, both profiles mint a shared Duo badge, so one invitation mints two badges and turns one daily visit into two.";

// Fail-loud guard: exactly one sentence, 1-240 chars, not only whitespace.
const trimmed = SENTENCE.trim();
if (trimmed.length < 1 || trimmed.length > 240) {
  throw new Error(`entry must be 1-240 chars, got ${trimmed.length}`);
}
if (trimmed.length !== SENTENCE.length) {
  throw new Error("entry must not have leading or trailing whitespace");
}
const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(trimmed)) {
  throw new Error("entry must be exactly one sentence ending in a terminator");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
console.log(`wrote ${outPath} (${SENTENCE.length} chars)`);
