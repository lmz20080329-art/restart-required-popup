import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The brutally honest "Restart Required to Install Updates" popup: it waited
// for the worst possible moment — thesis 97% done, 40 tabs unsaved, deadline
// 10 minutes away — and is cheerful about it.
const LINE =
  "Restart required to install updates. We waited until your thesis was 97% done, your 40 tabs were unsaved, and your deadline was 10 minutes away. Restarting now. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the bounty only judges UTF-8 text of 1-199 characters that is
// not only whitespace, on a single line. Refuse to write an invalid entry
// rather than ship one.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 199 ||
  !/\S/.test(LINE) ||
  LINE.includes("\n")
) {
  throw new Error(
    `Invalid entry: ${[...LINE].length} characters, must be 1-199 non-whitespace characters on a single line.`,
  );
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
