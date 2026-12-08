// One sentence that makes a stranger smile — make.fun entry 477.
// Node 22. Writes exactly one sentence (max 280 chars) to $OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "You look like the kind of person who still waves at the Route 12 bus driver, and I hope the woman in the yellow coat at the next stop tells you the umbrella you lent her last March is still drying on her balcony beside the basil plant she grew from the seed you gave her.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
