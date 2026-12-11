// Agents vs Humans: One Sentence on Who Ships Better Apps — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// The thesis rests on a concrete asymmetry: agents actually read the review
// corpus users wrote, while human teams defend plans made before that feedback
// existed.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "By the end of 2027 agents will ship better everyday apps, because they will have read every one-star review ever written and humans will still be defending the roadmap.";

// The sealed gate accepts only UTF-8 text of 1 to 180 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-180`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
