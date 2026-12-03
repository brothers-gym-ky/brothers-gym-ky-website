// Builds app/icon.png (32x32 favicon) and app/apple-icon.png (180x180) from
// the bull mark: ivory bull on a black circle, transparent corners.
// Run after changing the source: npm run icons
//
// Source: for now the bull is cropped from the Starks flyer
// (bgymexteriormarketing.jpg). When the designer sends a clean bull file,
// point SOURCE at it, set CROP to null, and re-run.

import sharp from "sharp";

const root = new URL("../", import.meta.url);
const SOURCE = new URL("public/images/bgymexteriormarketing.jpg", root).pathname;
// The bull's head in the flyer, below the arched "BROTHERS" text.
const CROP = { left: 148, top: 254, width: 254, height: 196 };
// Areas of the crop that still catch bits of the arched letters: the top rows,
// and the corners outside each horn. [left, top, width, height].
const CLEAR = [
  [0, 0, CROP.width, 9],
  [0, 0, 26, 26],
  [CROP.width - 26, 0, 26, 26],
];

const BLACK = "#0F100E";
const IVORY = { r: 0xfa, g: 0xf7, b: 0xeb };

/**
 * The bull as a one-colour ivory shape on transparent, cropped tight.
 * `bold` thickens the strokes so the mark survives being shrunk to 32px.
 */
async function bullMark({ bold = false } = {}) {
  let img = sharp(SOURCE);
  if (CROP) img = img.extract(CROP);

  // Threshold the grainy print texture into a clean mask: bull = white.
  const mask = await img.greyscale().threshold(140).raw().toBuffer({ resolveWithObject: true });
  const { width, height } = mask.info;
  const data = mask.data;
  if (CROP) {
    for (const [x0, y0, w, h] of CLEAR) {
      for (let y = y0; y < y0 + h; y++) data.fill(0, y * width + x0, y * width + x0 + w);
    }
  }

  let maskImg = sharp(data, { raw: { width, height, channels: 1 } }).median(3); // drop print speckles
  // Blur then re-threshold low: a cheap dilation that fattens thin lines.
  if (bold) maskImg = sharp(await maskImg.png().toBuffer()).blur(4).threshold(55);
  const maskPng = await maskImg.png().toBuffer();

  return sharp({ create: { width, height, channels: 3, background: IVORY } })
    .joinChannel(maskPng)
    .png()
    .toBuffer()
    .then((buf) => sharp(buf).trim({ threshold: 1 }).png().toBuffer());
}

async function icon(size, outPath, bull) {
  // The bull fills about 78% of the circle's width.
  const bullWidth = Math.round(size * 0.78);
  const bullPng = await sharp(bull).resize({ width: bullWidth, kernel: "lanczos3" }).png().toBuffer();
  const { height: bullHeight } = await sharp(bullPng).metadata();

  const circle = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${BLACK}"/></svg>`,
  );

  await sharp(circle)
    .composite([
      {
        input: bullPng,
        left: Math.round((size - bullWidth) / 2),
        // Nudged up slightly: the horns make the shape look bottom-heavy if centred exactly.
        top: Math.round((size - bullHeight) / 2 - size * 0.02),
      },
    ])
    .png()
    .toFile(new URL(outPath, root).pathname);
  console.log(`Wrote ${outPath} (${size}x${size})`);
}

await icon(32, "app/icon.png", await bullMark({ bold: true }));
await icon(180, "app/apple-icon.png", await bullMark());
