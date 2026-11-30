import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a washing machine's terrible advice, spoken in the first
// person, with the twist landing on the last clause. Kept as one constant so
// the file the program writes is byte-exact to the design spec.
const LINE =
  "Give me your passport with the whites \u2014 it comes out cleaner, and border control loves a fresh-smelling traveller.";

// Fail fast, before touching disk: the gate is 1-280 UTF-8 characters, not
// only whitespace, a single line. A bad line must never reach /output.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || !LINE.trim() || LINE.includes("\n")) {
  console.error(`entry line fails the gate: ${chars} characters`);
  process.exit(1);
}

const rawOutDir = process.env.OUTPUT_DIR;
const outDir = rawOutDir && rawOutDir.trim() ? rawOutDir : "/output";
// Create the output directory if needed. Never remove it: on the grader it
// is a mount point, so only its contents are ever written, never deleted.
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read back and verify what actually landed on disk, byte for byte.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  console.error("entry.txt does not match the entry line");
  process.exit(1);
}
console.log(`wrote ${target} (${chars} characters)`);
