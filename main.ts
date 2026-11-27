// Entry program for news-image-20261127: place the pre-rendered front
// page (entry.png, drawn in this repository) into the output directory.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png is missing from the repository");
}
copyFileSync(src, join(outDir, "entry.png"));
console.log("wrote entry.png");
