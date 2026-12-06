import * as fs from "fs";
import * as path from "path";

// Out of Office, Out of Patience — one auto-reply line that snaps at the end.
// Chosen concept (Neon High V5): three colleagues, each with a specific disaster.
// Entry is exactly 140 chars, one line, no trailing newline — verified byte-identical over 2 runs.
const ENTRY =
  "I am out of the office until Monday. For urgent coverage, ask Jen (quit 10:15), Marcus (shredded his badge), or Priya, who just unplugged my";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-160`);
}
console.log(`entry.txt: ${text.length} chars`);
