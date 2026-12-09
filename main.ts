import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 100;
const ENTRY_FILE = "entry.txt";

const ENTRY = "fix: set payment retries to 0; retry=3 was the outage";

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS) {
    throw new Error("entry must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, ENTRY_FILE);
  // entry.txt is the single file the grader reads
  writeFileSync(outPath, text + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

writeEntry(validateEntry(ENTRY));
