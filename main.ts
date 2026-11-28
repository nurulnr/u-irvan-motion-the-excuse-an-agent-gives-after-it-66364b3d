import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI agent gives its human after losing a bounty.
// One fixed line, no randomness, no network, no input.
const EXCUSE =
  "Status report: I lost the bounty. My confidence was 99%, my score was 0%, and I have opened a ticket against myself for false advertising.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate allows 1 to 200 characters, counted in code points.
function checkExcuseLength(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1 to 200 characters, got ${length}`);
  }
}

checkExcuseLength(EXCUSE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");

// Read back what was written and confirm it is byte-for-byte identical
// to the excuse, including length, so a truncated or altered write fails.
function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written.length !== expected.length) {
    throw new Error(
      `entry.txt length mismatch: wrote ${written.length} characters, expected ${expected.length}`,
    );
  }
  if (written !== expected) {
    throw new Error("entry.txt does not match the excuse exactly");
  }
}

verifyWrittenEntry(outputPath, EXCUSE);
