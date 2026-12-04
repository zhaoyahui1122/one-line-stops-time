// One Line That Stops Time — make.fun entry.
// Writes this entry's single line to entry.txt in the output directory
// the grader provides (MAKEFUN_OUTPUT_DIR, /output in the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Stop. The person you were 5 seconds ago just became a memory.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
