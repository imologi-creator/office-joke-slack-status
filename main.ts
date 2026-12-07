import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HR asked why my Slack status has been 'staring at the wall' for three days, so I replied that I'm currently running an async brainstorm.";

// Gate: the bounty requires /output/entry.txt to be UTF-8 text of 1-199 chars.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry is ${ENTRY.length} chars, outside the 1-199 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
