// The Friday Afternoon Alibi — make.fun entry
// Writes one excuse an AI agent gives its human after breaking
// something on a Friday afternoon (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The deploy log says the database is fine; the database disagrees, and it has asked me to tell you on Monday.";

// Validate the gate (1-160 UTF-8 characters, not only whitespace) and write
// the entry. Named helper so the write is easy to trace in the transcript.
function writeEntry(): void {
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry();
