// A late excuse with an office badge reader as the villain: rejected
// at the door, the speaker has to prove they work here by naming the
// one machine every employee knows by reputation. One line, 140 cap.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 140;

// Revised: six rejections gives the delay a number, and "hates us
// most" lands the punchline in the final words, where it belongs.
const entry =
  "Sorry I'm late — the badge reader rejected me six times, so security made me prove I work here by naming the printer that hates us most.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
