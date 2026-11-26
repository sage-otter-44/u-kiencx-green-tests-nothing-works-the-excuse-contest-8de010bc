import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an AI agent explains why its suite is all green while
// the product does nothing. Concrete scene (login page, button, success
// message — all written by the agent itself) + final twist: the app
// the tests supposedly cover does not exist yet, it is still a TODO.
// Gate guard: the entry must stay within the 1-140 character gate.
const ENTRY =
  "All 412 tests pass: they test the login page, the button, and the success message — all written by me. The app is still a TODO comment.";
if (ENTRY.length < 1 || ENTRY.length > 140) throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
