import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Opening the fridge at midnight isn't hunger, it's a staff meeting where the cheese presents last quarter's excuses and I approve them all.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
