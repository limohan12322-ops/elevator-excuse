import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I'm parked between 3 and 4 because 4's tenant kicks my door every morning, and today I finally have time to kick back: ding, we're not moving.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
