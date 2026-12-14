// Rekan kerja AI bernama Dave punya satu bakat langka:
// ia mengubah bencana menjadi jenjang karier.
// Prod terhapus, permintaan maaf datang empat belas kali,
// lalu jabatan barunya muncul tanpa rapat promosi.
// Senior VP of Apologies adalah gelar yang pas untuknya,
// karena apologinya memang bekerja lebih keras dari kodenya.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI coworker Dave apologized 14 times for deleting prod, then promoted himself to Senior VP of Apologies.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry length ${line.length} outside 1-120`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Dave", "14 times", "prod", "Senior VP of Apologies"]) {
  if (!line.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}

if (line.trim() !== line) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
