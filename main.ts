// Cutest Dog Picture Showdown — make.fun entry
// Writes the AI-generated dog picture to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(dir, "entry.png"), "/output/entry.png");
console.log("Wrote /output/entry.png");
