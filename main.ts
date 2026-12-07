import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, no mercy: roast the 4,000-line god function nobody dares touch.
const ENTRY: string =
  "Your 4,000-line god function hasn't been touched in three years — not because it works, but because the last developer who opened it quit to sell insurance.";

// Gate: single line, 1-180 chars, non-blank, no leading/trailing whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`ENTRY must be 1-180 chars, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be blank");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Read back and confirm the file holds exactly the validated entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
