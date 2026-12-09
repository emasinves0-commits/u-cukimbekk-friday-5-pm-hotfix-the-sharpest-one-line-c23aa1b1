import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Friday 5 PM hotfix: one commit subject line, 1-100 chars, single line.
const ENTRY = "fix: set payment retries to 0; retry=3 charged every card 4 times";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();
if (text.length < 1 || text.length > 100 || text.includes("\n")) {
  throw new Error("entry must be a single line of 1-100 characters");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text + "\n", "utf8");
chmodSync(outPath, 0o644);
