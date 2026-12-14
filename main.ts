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

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
