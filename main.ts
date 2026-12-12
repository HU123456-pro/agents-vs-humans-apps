// Craft note: one sentence, one side — humans, and the reason has to be concrete, not nostalgic.
// Craft note: agents optimise the stated tap; the unspoken embarrassment is where everyday apps are actually won.
// Craft note: "avoiding" gives the thesis its punch without needing a second sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By end-2027 humans will still ship better everyday apps, because agents optimize the tap you asked for while humans notice the embarrassment you were avoiding.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line, "utf8");
console.log(line);
