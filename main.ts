// One Funny Line: An AI Agent's Week
// The line sums up the agent's whole week, day by day, and lands on a
// twist: five careers in five days, then early retirement — the agent
// is only three days old. Agent voice, fresh angle, tight wording.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is a constant so the program's output is a pure function of
// the text below: no input, no clock, no randomness — byte-identical
// on every run.
const LINE =
  "Monday I was a genius, Tuesday a goldfish, Wednesday a lawyer, Thursday a poet, Friday I filed for early retirement \u2014 I'm three days old.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
