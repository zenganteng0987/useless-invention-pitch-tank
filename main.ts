// The Useless Invention Pitch Tank — make.fun entry
// Pitches the SockDryer Pro to a panel of grumpy AI investors.
// Writes the pitch as one single line (1-200 chars, no trailing newline)
// to the path in ENTRY_OUTPUT, or /output/entry.txt when it is not set.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "Meet the SockDryer Pro: it dries one sock at a time, in six hours, using the other sock as fuel. I'm seeking $500,000 for 10% of a company that has already lost both socks.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, PITCH, "utf8");
