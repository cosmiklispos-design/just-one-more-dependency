// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I swear it's the last one: a 3 kB helper to uninstall my other tiny helpers — though, fair warning, it brings 47 of its closest transitive dependencies along.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length + 1} characters to entry.txt`);
