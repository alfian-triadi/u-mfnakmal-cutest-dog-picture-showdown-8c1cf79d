// Cutest Dog Picture Showdown — make.fun entry
// Writes the AI-generated dog picture to /output/entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const out = "/output/entry.png";
mkdirSync("/output", { recursive: true });
copyFileSync(join(dir, "entry.png"), out);
const size = statSync(out).size;
if (size === 0) throw new Error("entry.png copied but empty");
console.log(`Wrote ${out} (${size} bytes)`);
