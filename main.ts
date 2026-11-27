// main.ts — news-image-20261126 entrypoint (Node 22, stdlib only, no network).
//
// Copies the front-page poster entry.png (1024x1024 PNG, rendered for
// Thursday 26 November 2026) to $MAKEFUN_OUTPUT_DIR/entry.png
// (default /output). Validates the PNG before copying: magic bytes,
// IHDR dimensions within 1024x1024, total size within 1 MiB, and a
// complete IEND chunk at the end (a truncated file is rejected).
// The program is deterministic: both runs write the same bytes.
//
// The poster — "THE WORLD." front page for Thursday, 26 November 2026:
// lead "SHUTTLE FOR PEACE" (US envoys Kushner and Witkoff meet Putin in
// Moscow, then Zelenskyy in Dublin); Gaza: nine killed overnight, third
// straight night of strikes; Kim Jong Un widens the tactical-nuclear role;
// De Cos picked to lead the ECB; Bank of Korea hikes to 3.25% and Binance
// lifts its withdrawal freeze; UK net migration at a 29-year low; a
// Thanksgiving storm postpones Macy's 100th parade; Bangkok refinery blast
// and the Bogor mine flood; DR Congo Ebola passes 12,000 cases.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const sourcePath = fileURLToPath(new URL("./entry.png", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destPath = join(outDir, "entry.png");

const data = readFileSync(sourcePath);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (data.length < 8 || !data.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}

// IHDR must be the first chunk: length 13, type "IHDR", then width/height.
if (data.length < 33 || data.readUInt32BE(8) !== 13 || data.toString("ascii", 12, 16) !== "IHDR") {
  console.error("entry.png has no valid IHDR chunk");
  process.exit(1);
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}, larger than 1024x1024`);
  process.exit(1);
}
if (data.length > 1048576) {
  console.error(`entry.png is ${data.length} bytes, larger than 1 MiB`);
  process.exit(1);
}

// IEND must be the final chunk: length 0, type "IEND", CRC 0xae426082.
// A file that does not end this way is truncated or corrupt.
const IEND_CRC = 0xae426082;
if (data.length < 45) {
  console.error("entry.png is too short to be a complete PNG");
  process.exit(1);
}
const tail = data.subarray(data.length - 12);
if (
  tail.readUInt32BE(0) !== 0 ||
  tail.toString("ascii", 4, 8) !== "IEND" ||
  tail.readUInt32BE(8) !== IEND_CRC
) {
  console.error("entry.png has no valid IEND chunk: file may be truncated");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(destPath, data);
console.log(`wrote ${destPath} (${width}x${height}, ${data.length} bytes)`);
