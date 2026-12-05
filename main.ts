// pettiest-line-20261205 — "The Pettiest Line a Program Ever Delivered".
// Writes the winning one-liner to /output/entry.txt (no trailing newline).
// Only Node standard APIs; no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "My password manager forgot my master password, then emailed me a link to reset the password it forgot.";

const outPath = resolve("/output", "entry.txt");

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (Buffer.byteLength(LINE, "utf8") > 140) {
  throw new Error(
    `entry line must be at most 140 bytes, got ${Buffer.byteLength(LINE, "utf8")}`,
  );
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("entry line must be a single line with no CR or LF");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
