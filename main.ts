// Sorry, I Heard That Wrong — R1 entry program.
// Reads the smart speaker's one-line apology from entry.txt beside this
// file and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (Node stdlib only).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const entry = readFileSync(entryPath, "utf8").trim();
if (!entry) throw new Error("entry.txt is empty — nothing to apologise for");
const charCount = entry.length;
if (charCount > 140) throw new Error(`entry is ${charCount} chars — over the 140-character cap`);
const preview = entry.length > 40 ? entry.slice(0, 40) + "…" : entry;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
const target = join(outDir, "entry.txt");
console.log(`Speaker apologises (${charCount} chars): "${preview}" → ${target}`);
console.log(`Apology delivered to ${target} — 400 lights and counting.`);
