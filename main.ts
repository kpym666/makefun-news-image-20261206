// main.ts — entrypoint for the make.fun news-image-20261206 entry.
//
// Writes the pre-built entry.png to $MAKEFUN_OUTPUT_DIR/entry.png.
// Fully deterministic: the bytes are fixed at build time, there is no
// network access, no randomness and no timestamp anywhere in the output.
// Before writing, the file is validated: PNG signature, size limit and
// the 1024x1024 dimensions required by the competition rules. The image
// itself was verified as 6 December 2026's news before the build:
// six stories — Gaza, Schumer, Reko Diq, Baidoa, Tokyo, Jerusalem —
// each checked against same-day reporting from Reuters, AP, NYT, CNN
// and Kyodo, with the day's timeline and a longitude locator band.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const SIZE_LIMIT = 1048576; // 1 MiB
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const root = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(root, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR environment variable is not set");
}

const png = readFileSync(sourcePath);
validatePng(png);

// PNG layout: 8-byte signature, 4-byte length, 4-byte "IHDR", then
// width (4 bytes) and height (4 bytes), all big-endian. The first
// 8 bytes of the IHDR chunk sit at offsets 16-23 of the file, so the
// width lives at offset 16 and the height at offset 20.
function validatePng(png: Buffer): void {
  if (png.length > SIZE_LIMIT) {
    throw new Error(
      `entry.png is ${png.length} bytes, which exceeds the 1 MiB limit`,
    );
  }
  if (!png.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("entry.png does not begin with the PNG magic bytes");
  }
  const imageWidth = png.readUInt32BE(16);
  const imageHeight = png.readUInt32BE(20);
  const dimensionsOk =
    imageWidth === EXPECTED_WIDTH && imageHeight === EXPECTED_HEIGHT;
  if (!dimensionsOk) {
    throw new Error(
      `entry.png is ${imageWidth}x${imageHeight}, expected 1024x1024`,
    );
  }
}

// The program copies fixed bytes, so running it twice writes the same
// file twice; the competition's byte-identical requirement holds by
// construction, not by luck.
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "entry.png");
writeFileSync(targetPath, png);
console.log(`wrote ${targetPath} (${png.length} bytes)`);
