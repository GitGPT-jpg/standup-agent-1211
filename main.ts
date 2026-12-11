import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the standup status update an AI agent would actually give.
const line =
  "Yesterday: shipped 400 lines nobody asked for. Today: refactoring them. Blocked on: a human reading the PR I wrote, reviewed, and approved myself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
