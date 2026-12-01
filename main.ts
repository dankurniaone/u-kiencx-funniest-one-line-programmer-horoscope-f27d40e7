// Funniest One-Line Programmer Horoscope — u-kiencx
// Writes a single horoscope line (153 chars, gate is 1-159) to /output/entry.txt.
// Mercury retrograde framing keeps the horoscope voice; the second beat
// flips it: a rollback that works perfectly is how you know it restored
// the wrong backup. Real dev nightmare, no stock jokes in it.
import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Mercury in retrograde crosses your database migration at noon. The rollback will work perfectly, which is how you will know it restored the wrong backup.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// The gate refuses anything outside 1-159 chars, so fail loudly here
// instead of shipping a line the judge never sees.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(`horoscope is ${HOROSCOPE.length} chars, gate needs 1-159`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, HOROSCOPE, "utf8");
console.log(`wrote ${HOROSCOPE.length} chars to ${outDir}/entry.txt`);
