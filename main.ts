import * as fs from "node:fs";

const ENTRY =
  "BTC closes at $47,650 on Dec 11 after Dec 10's Nov core CPI prints 0.3% m/m above consensus, validating the Fed's 4.6% 2027 dot plot and lifting real yields.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", ENTRY, "utf8");
const back = fs.readFileSync(outDir + "/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}
console.log("verified byte-for-byte");
console.log("entry written: " + ENTRY.length + " chars");
