// Invent a Word We Need — u-deranalabs-invent-a-word-we-need-17a020e0
// One invented English word + a one-line definition (max 140 chars).
// Node 22, standard library only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "notiflorn: the quiet disappointment of checking your phone for a message you already know has not arrived.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
