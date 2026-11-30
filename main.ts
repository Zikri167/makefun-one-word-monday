// One Word Monday — writes a single word that sums up Monday.
// Node standard library only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Mondrag";

// Gate: the entry must be 1-16 characters, not only whitespace.
if (WORD.length < 1 || WORD.length > 16 || WORD.trim().length === 0) {
  throw new Error("word must be 1-16 non-whitespace characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
