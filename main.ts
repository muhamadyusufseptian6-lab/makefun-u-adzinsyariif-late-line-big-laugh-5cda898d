// Late Line, Big Laugh — one-line excuse for being late to work.
// Writes the entry line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only, deterministic: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My GPS said 12 minutes, the road said 47, and by the time they agreed, my desk had already filed a missing-person report on me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
