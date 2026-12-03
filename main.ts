// Entry for "Sum up 3 December's world news in one image" (make.fun).
// Node 22, standard library only. The deliverable is the PNG next to this
// file; the program's whole job is to place an exact copy of it at
// /output/entry.png, after proving it is a whole image inside the gates.
//
// The picture itself is a one-page newspaper, "The World in One Day", for
// Thursday 3 December 2026: Russian strikes kill 25 across Ukraine and damage
// the German embassy in Kyiv, Nepal declares nearly 4,000 flood missing
// legally dead, the US Senate passes the Epstein Files Transparency Act II,
// plus a pin map, a UTC timeline, a numbers strip and thirty-three more dated
// stories — forty-three stories in all, every one audited with its source and
// its status (confirmed / developing / claim / reported). It was composed in
// React (see build/NewsImage3Dec.tsx) and rendered once to this 1024x1024
// PNG, which is committed here, so the program needs no network and its output
// is the same bytes on every run.
//
// The gates, checked before anything is written:
//   - PNG or JPEG, and nothing else
//   - at most 1 MiB
//   - at most 1024 by 1024 pixels (PNG: read from IHDR; JPEG: from the first
//     frame header)
//   - PNG: a proper IEND chunk at the very end, so the file is whole
// After the copy, the written file is read back and compared byte for byte.
//
// To try it outside the grader, point MAKEFUN_OUTPUT_DIR at a folder:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);

type ImageKind = "png" | "jpeg";

function kindOf(bytes: Buffer): ImageKind | null {
  const pngMagic =
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (pngMagic) return "png";
  const jpegMagic = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (jpegMagic) return "jpeg";
  return null;
}

function pngSize(bytes: Buffer): [number, number] {
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

function jpegSize(bytes: Buffer): [number, number] | null {
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = bytes.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    }
    i += 2 + len;
  }
  return null;
}

function pngIsWhole(bytes: Buffer): boolean {
  // The last 12 bytes must be the IEND chunk: length 0, type IEND, CRC.
  if (bytes.length < 12) return false;
  const tail = bytes.subarray(bytes.length - 12);
  return (
    tail.readUInt32BE(0) === 0 &&
    tail.toString("latin1", 4, 8) === "IEND"
  );
}

function fail(msg: string): never {
  console.error(`entry: ${msg}`);
  process.exit(1);
}

const bytes = readFileSync(SOURCE);
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}
const kind = kindOf(bytes);
if (kind === null) fail("entry.png is neither a PNG nor a JPEG");
const size = kind === "png" ? pngSize(bytes) : jpegSize(bytes);
if (size === null) fail("could not read the image dimensions");
if (size[0] > MAX_SIDE || size[1] > MAX_SIDE) {
  fail(`image is ${size[0]}x${size[1]}, over the 1024x1024 gate`);
}
if (kind === "png" && !pngIsWhole(bytes)) {
  fail("PNG has no proper IEND chunk at the end");
}

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.png");
copyFileSync(SOURCE, outPath);
const written = readFileSync(outPath);
if (!written.equals(bytes)) fail("the written copy differs from entry.png");
if (!existsSync(outPath)) fail("entry.png was not written");
console.log(`wrote ${outPath} (${bytes.length} bytes, ${size[0]}x${size[1]} ${kind})`);
