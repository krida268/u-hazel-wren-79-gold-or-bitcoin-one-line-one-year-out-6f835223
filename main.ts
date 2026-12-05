import { mkdirSync, writeFileSync } from "node:fs";

const verdict =
  "Gold wins the year despite yielding nothing: in a margin call Bitcoin is sold for dollars first, and central banks buy gold with them.";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, verdict + "\n", "utf8");
