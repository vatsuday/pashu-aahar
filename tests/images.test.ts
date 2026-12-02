/**
 * Image registry tests: every registered photo exists with the declared size,
 * has its responsive variants, and is listed in IMAGE_CREDITS.csv.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { imageRegistry } from "../src/data/images.ts";

const publicDir = new URL("../public", import.meta.url);

/** Read width/height from a WebP header (VP8, VP8L and VP8X variants). */
function webpSize(path: URL): { width: number; height: number } {
  const b = readFileSync(path);
  assert.equal(b.toString("ascii", 0, 4), "RIFF");
  assert.equal(b.toString("ascii", 8, 12), "WEBP");
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  }
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === "VP8 ") {
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  }
  throw new Error(`Unknown WebP chunk ${chunk} in ${path.pathname}`);
}

test("registered images exist with the declared dimensions and responsive variants", () => {
  for (const [key, entry] of Object.entries(imageRegistry)) {
    const file = new URL(`.${entry.src}`, `${publicDir.href}/`);
    assert.ok(existsSync(file), `${key}: missing ${entry.src}`);
    assert.deepEqual(webpSize(file), { width: entry.width, height: entry.height }, `${key}: size mismatch`);
    for (const width of [640, 1280]) {
      const variant = new URL(`.${entry.src.replace(/\.webp$/, `-${width}.webp`)}`, `${publicDir.href}/`);
      assert.ok(existsSync(variant), `${key}: missing ${width}px variant`);
    }
  }
});

test("every registered image is credited in IMAGE_CREDITS.csv", () => {
  const csv = readFileSync(new URL("../IMAGE_CREDITS.csv", import.meta.url), "utf8");
  for (const entry of Object.values(imageRegistry)) {
    const row = csv.split("\n").find((line) => line.startsWith(`${entry.src.slice(1)},`));
    assert.ok(row, `${entry.src} not in IMAGE_CREDITS.csv`);
    assert.ok(row.includes(entry.credit), `${entry.src}: credit mismatch (${entry.credit})`);
  }
});
