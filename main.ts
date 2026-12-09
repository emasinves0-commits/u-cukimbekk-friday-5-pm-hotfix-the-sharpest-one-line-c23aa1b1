import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 100;

const ENTRY =
  "fix: revert the 4:58 deploy; production was the test environment";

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
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

writeEntry(validateEntry(ENTRY));
