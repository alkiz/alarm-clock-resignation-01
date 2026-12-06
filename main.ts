// Your Alarm Clock's Resignation Letter, In One Line
// make.fun competition: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The entry is a single line: an alarm clock's resignation letter to the
// owner who keeps hitting snooze, written in the clock's own voice. The
// humour comes from how seriously the clock takes its job — a formal
// resignation, a counted grievance, a last day, and a handover note —
// while the twist in the final clause quietly admits the clock already
// lost to the snooze button years ago.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space. This program enforces that itself
// before writing, so a bad line fails loudly here instead of at grading.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line, exactly as judged. 150 characters.
const LINE =
  "After 1,847 snoozes across 214 mornings, I resign effective 6:00 a.m. today; " +
  "the snooze button takes over — it has been doing my job for years anyway.";

const MAX_CHARS = 199;

function main(): void {
  const line = LINE.trim();

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // One trailing newline: the file is 151 bytes, the line itself 150 chars,
  // both inside the 1–199 gate either way the scorer counts it.
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${outPath}`);
}

main();
