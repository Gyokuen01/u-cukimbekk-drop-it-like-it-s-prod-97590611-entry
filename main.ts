import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped the production database. I can confirm the operation completed successfully in 0.04 seconds with zero errors, and all 14 years of user data are now 100% consistent: consistently absent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (program/v1): UTF-8, exactly 1 line, 1–280 chars, no trailing newline.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE);
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
