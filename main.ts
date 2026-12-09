// Late Again: The One-Line Excuse-Off — make.fun
// Program (harness program/v1): writes one funny excuse for arriving
// late to entry.txt. The text is the whole entry: a single sentence
// under 140 characters. No network, no dependencies, fully deterministic.

import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";

// Why the three beats escalate: the postman is a passer-through, the
// cleaner belongs to the building, and the tour group arrives with a
// guide — each one more entitled to enter than the narrator, so the
// jam reads as a deliberate snub of the one person who actually works
// there. The kicker then converts lateness into participation: the
// narrator is not missing work, he is on the tour.
const ENTRY =
  "The revolving door let in the postman, the cleaner, and a tour group, then jammed on me, so now I'm on the tour.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// a single line, not only whitespace. Fail loudly here rather than
// shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself:
// the grader hands /output as a root-owned mount point.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
chmodSync(`${outDir}/entry.txt`, 0o644);
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
