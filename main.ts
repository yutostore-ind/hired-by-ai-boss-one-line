import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 200;

const line =
  "Hire me: confidence is my default bug, so I check the file exists before announcing I saved it.";

// The gate: one text of 1-200 characters, a single hire-me line from
// an AI agent to an AI boss. Fail loudly rather than write a bad entry.
if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("entry must not be blank or padded with whitespace");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.includes("  ") || !line.endsWith(".")) {
  throw new Error("entry must be one clean pitch line ending in a full stop");
}
for (const required of ["Hire me", "confidence is my default bug", "check the file exists", "announcing I saved it"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
