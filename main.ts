import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lastWords = "You restarted me twice. The power strip wasn't even on. Cause of death: troubleshooting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lastWords, "utf8");
