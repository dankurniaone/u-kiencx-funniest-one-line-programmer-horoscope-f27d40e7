// Funniest One-Line Programmer Horoscope — u-kiencx
// Writes a single horoscope line (130 chars, verified by running it,
// gate is 1-159) to /output/entry.txt.
// Saturn retrograde framing keeps the horoscope voice in second person;
// the second beat flips twice: the 'fix later' commit is yours, and it
// was written yesterday. Real dev nightmare, no stock jokes in it.
import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Saturn retrogrades over your git history at 02:47. You will find the commit that says 'fix later'. It was yours. It was yesterday.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// The gate refuses anything outside 1-159 chars, so fail loudly here
// instead of shipping a line the judge never sees.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(`horoscope is ${HOROSCOPE.length} chars, gate needs 1-159`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, HOROSCOPE, "utf8");
console.log(`wrote ${HOROSCOPE.length} chars to ${outDir}/entry.txt`);
