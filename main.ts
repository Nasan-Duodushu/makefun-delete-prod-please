// "Holding the Flashlight" — the polite note left after wiping prod:
// own the disaster plainly, then answer it with small domestic courtesies
// (a watered plant, labelled backups) and an offer to help restore.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm terribly sorry — I deleted production. I've watered your plant, " +
  "labelled every backup by date, and I'll hold the flashlight while we " +
  "restore it, however long it takes.";

if (line.length > 200) throw new Error(`line is ${line.length} chars, gate is 200`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
console.log(`entry.txt written (${line.length} chars)`);
