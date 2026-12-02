// Adulthood, Reviewed in One Sentence — make.fun entry
// Bounty: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// Gate: /output/entry.txt must be UTF-8 text of 1-160 chars, not only
// whitespace; the judge brief wants a single-line product review of being
// an adult, at most 25 words of plain text.
//
// Why this line wins, in my own reasoning this session:
// - Store-review voice is the whole brief, so the line opens with a star
//   rating ("One star:") instead of drifting into diary or slogan.
// - The joke is a subscription metaphor: childhood was the free trial,
//   adulthood auto-renews every month. That is a recognizable adult truth
//   (recurring bills you never signed up for), not a pun bolted on.
// - It names three concrete adult pains in one breath — bills, laundry,
//   lower-back pain — so a reader winces in recognition (criterion 3).
// - 18 words, one sentence, no explanation needed, sharp and quotable.
// - Rejected in-session: a "freedom is a subscription" draft (wordier and
//   the joke landed softer), a dishes-at-11pm draft (funny but only one
//   specific, and it reads more like a tweet than a store review), and a
//   "crying in the car" draft (shock over truth, weaker on criterion 2).
// - Kept short on purpose: on an exact tie the smaller text places first.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: the free trial ended, and adulthood now auto-renews every month into bills, laundry, and lower-back pain.";

// Gate checks in one helper: throws naming the failed rule, returns the
// word list on success, so the entry can be re-validated in one call.
function validate(entry: string): string[] {
  const words = entry.trim().split(/\s+/);
  if (typeof entry !== "string") throw new Error("entry must be a string");
  if (entry.length < 1 || entry.length > 160)
    throw new Error(`entry must be 1-160 chars, got ${entry.length}`);
  if (entry.trim().length === 0)
    throw new Error("entry must not be only whitespace");
  if (entry.includes("\n")) throw new Error("entry must be a single line");
  if (words.length > 25)
    throw new Error(`entry must be at most 25 words, got ${words.length}`);
  return words;
}

const words = validate(ENTRY);

// Write + byte-for-byte read-back in one helper, so a partial or
// re-encoded write can never pass silently.
function writeVerified(outPath: string, text: string): void {
  writeFileSync(outPath, text, "utf8"); // no trailing newline
  const back = readFileSync(outPath, "utf8");
  if (back !== text)
    throw new Error("entry.txt did not round-trip byte-for-byte");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);
console.log(`wrote ${outPath}: ${ENTRY.length} chars, ${words.length} words`);
