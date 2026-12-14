// Name a Tiny Holiday for Today
// One invented holiday: a memorable name plus a celebration anyone
// can actually do today, all inside the 140-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tiny Parade Day: proudly march once around your kitchen behind a raised spoon, waving at the fridge, your only spectator.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0 || line !== line.trim()) {
  throw new Error("line must not be blank or padded with whitespace");
}
if (/\t| {2,}/.test(line)) {
  throw new Error("line must use single spaces, no tabs");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
