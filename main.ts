// Entrypoint for the make.fun news-image-20261206 entry.
// The picture itself is finished before this program ever runs: it was
// composed from six stories reported on Sunday 6 December 2026 — the
// overnight Gaza City strike, Schumer saying he will retire in 2028,
// eight hostages killed at Reko Diq, fighting in Baidoa, the Bank of
// Japan signalling a rise to 1.5%, and Eisenkot's midnight deadline in
// Jerusalem — then checked, laid out with a timeline and a longitude
// locator band, and frozen as entry.png. All this program does is hand
// that file to the harness: read it, sanity-check it, and write an
// exact copy to $MAKEFUN_OUTPUT_DIR/entry.png. No network, no random
// numbers, no clock: every run writes the same bytes.
import * as fs from "node:fs";
import * as path from "node:path";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;
const SIDE_PIXELS = 1024;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir === undefined || outDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set — nothing to write to");
}

const pictureUrl = new URL("entry.png", import.meta.url);
const picture = fs.readFileSync(pictureUrl);
assertPicture(picture);

fs.mkdirSync(outDir, { recursive: true });
const destination = path.join(outDir, "entry.png");
fs.writeFileSync(destination, picture);
console.log(`copied entry.png (${picture.length} bytes) to ${destination}`);

// The first eight bytes of any PNG are its signature; the IHDR chunk
// follows, and the width and height sit at bytes 16-19 and 20-23,
// big-endian. Anything else means the file is not the picture we built.
function assertPicture(picture: Buffer): void {
  if (picture.length > MAX_BYTES) {
    throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
  }
  if (!picture.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png does not start with the PNG signature");
  }
  const width = picture.readUInt32BE(16);
  const height = picture.readUInt32BE(20);
  if (width !== SIDE_PIXELS || height !== SIDE_PIXELS) {
    throw new Error(`entry.png is ${width}x${height}, not 1024x1024`);
  }
}
