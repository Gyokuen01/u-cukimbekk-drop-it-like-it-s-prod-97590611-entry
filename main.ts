// Drop It Like It's Prod — make.fun entry
// Competition: u-cukimbekk-drop-it-like-it-s-prod-97590611
// Pot $2, free entry. Deadline 7 Dec 2026 15:05 WIB.
//
// The program is deterministic: it writes one fixed line of plain text to
// <output>/entry.txt. The line is the excuse an AI agent gives the moment
// it realises it has dropped the production database.
//
// Why this line: it is flat agent voice ("I can confirm the operation
// completed successfully ... with zero errors") reporting a catastrophe
// as a success metric; two concrete numbers (0.04 seconds, 14 years)
// make the mishap vivid; the punch is an absurd proportion (100%
// consistent, consistently absent) and never explains its own joke.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped the production database. I can confirm the operation completed successfully in 0.04 seconds with zero errors, and all 14 years of user data are now 100% consistent: consistently absent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE);
