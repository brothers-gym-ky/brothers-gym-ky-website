// Builds app/icon.png (32x32 favicon) and app/apple-icon.png (180x180):
// the BROTHERS GYM mark in ivory on a black circle, transparent corners.
// Run after changing the source: npm run icons
//
// Source: scripts/icon-mark.svg, the "BROTHERS" arc and "GYM" from the
// designer's circle logo (public/images/logo-circle.svg) without the ring,
// inner arcs, or "KY", which turn to noise at favicon size. Its viewBox
// centres the two words in the circle.

import { readFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const BLACK = "#0F100E";
// The mark fills 90% of the circle's width, centred.
const MARK_SCALE = 0.9;
// Render big, then shrink: smoother edges than rasterising at 32px directly.
const SUPERSAMPLE = 8;

const mark = await readFile(new URL("scripts/icon-mark.svg", root), "utf8");

async function icon(size, outPath) {
  const big = size * SUPERSAMPLE;
  const markSize = big * MARK_SCALE;
  const offset = (big - markSize) / 2;
  // Nest the mark as an inner <svg> positioned inside the circle.
  const inner = mark.replace(
    /width="\d+" height="\d+"/,
    `x="${offset}" y="${offset}" width="${markSize}" height="${markSize}"`,
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${big}" height="${big}">
    <circle cx="${big / 2}" cy="${big / 2}" r="${big / 2}" fill="${BLACK}"/>
    ${inner}
  </svg>`;

  await sharp(Buffer.from(svg))
    .resize(size, size, { kernel: "lanczos3" })
    .png()
    .toFile(new URL(outPath, root).pathname);
  console.log(`Wrote ${outPath} (${size}x${size})`);
}

await icon(32, "app/icon.png");
await icon(180, "app/apple-icon.png");
