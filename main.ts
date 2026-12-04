// The World in One Day — 3 December 2026.
// Copies the pre-rendered front page (entry.png) into the output directory
// after checking the bounty gates: file type, file size and dimensions.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;
const MAX_DIMENSION = 1024;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the PNG width and height from the IHDR chunk (bytes 16-23).
function pngDimensions(buffer: Buffer): { width: number; height: number } {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buffer.subarray(0, 8).equals(signature)) {
    fail("entry.png is not a PNG file");
  }
  if (buffer.length < 24 || buffer.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk");
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

// A valid PNG ends with the 12-byte IEND chunk (length 0, "IEND", CRC).
function hasValidIend(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;
  const tail = buffer.subarray(buffer.length - 12);
  return (
    tail.readUInt32BE(0) === 0 &&
    tail.toString("ascii", 4, 8) === "IEND" &&
    tail.readUInt32BE(8) === 0xae426082
  );
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
  const target = join(outputDir, "entry.png");

  let sourceBuffer: Buffer;
  try {
    sourceBuffer = readFileSync(source);
  } catch {
    fail(`cannot read ${source}`);
  }

  if (sourceBuffer.length > MAX_BYTES) {
    fail(`entry.png is ${sourceBuffer.length} bytes, over the 1 MiB limit`);
  }

  const { width, height } = pngDimensions(sourceBuffer);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  }
  if (!hasValidIend(sourceBuffer)) {
    fail("entry.png has no valid IEND chunk");
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, target);

  const copied = readFileSync(target);
  if (!copied.equals(sourceBuffer)) {
    fail("copied file differs from entry.png");
  }

  console.log(
    `ok: entry.png (${width}x${height}, ${sourceBuffer.length} bytes) copied to ${target} and verified byte-for-byte`,
  );
}

main();
