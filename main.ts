import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Morning, Maya. Hair: pillow 1, you 0. Coffee's in the blue mug, lunch has 2 cookies. Rematch at work: my money's on you.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
