// Builds public/og-image.png (1200x630) from the sign photo and the logo.
// Run after changing either image or the site facts: npm run og-image
//
// A static file keeps the page fully static. Fonts are fetched from Google
// Fonts at run time because the OG renderer needs TTF, not next/font's woff2.

import { readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { site } from "../content/site.ts";

const root = new URL("../", import.meta.url);
const asDataUri = async (path, type) =>
  `data:${type};base64,${(await readFile(new URL(path, root))).toString("base64")}`;

async function googleFont(query) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
  const src = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
  if (!src) throw new Error(`No font URL in Google Fonts CSS for ${query}`);
  return (await fetch(src)).arrayBuffer();
}

// Token values (ImageResponse can't read CSS variables).
const black = "#0F100E";
const ivory = "#FAF7EB";
const nickel = "#B9B4A6";
const fairway = "#2E5339";

const [sign, logo, display, mono] = await Promise.all([
  asDataUri("public/images/sign.jpg", "image/jpeg"),
  asDataUri("public/images/logo-circle.svg", "image/svg+xml"),
  googleFont("family=Big+Shoulders:opsz,wght@72,900"),
  googleFont("family=IBM+Plex+Mono:wght@500"),
]);

const image = h(
  "div",
  { style: { display: "flex", width: "100%", height: "100%", background: black } },
  // Crop in on the Brothers Gym sign (source is 1200x1600 at 0.7 scale) so the
  // neighbouring business's sign on the right stays out of frame.
  h(
    "div",
    { style: { display: "flex", position: "relative", width: 480, height: 630, overflow: "hidden" } },
    h("img", {
      src: sign,
      width: 840,
      height: 1120,
      style: { position: "absolute", left: -90, top: -175 },
    }),
  ),
  h("div", { style: { width: 12, height: "100%", background: fairway } }),
  h(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 28,
        padding: "0 64px",
        flex: 1,
      },
    },
    h("img", { src: logo, width: 150, height: 150 }),
    h(
      "div",
      {
        style: {
          fontFamily: "Big Shoulders",
          fontSize: 120,
          lineHeight: 0.86,
          color: ivory,
          textTransform: "uppercase",
        },
      },
      site.name,
    ),
    h(
      "div",
      {
        style: {
          fontFamily: "Big Shoulders",
          fontSize: 48,
          lineHeight: 0.95,
          color: ivory,
          textTransform: "uppercase",
        },
      },
      `${site.tagline}.`,
    ),
    h(
      "div",
      {
        style: {
          fontFamily: "IBM Plex Mono",
          fontSize: 24,
          letterSpacing: "0.12em",
          color: nickel,
          textTransform: "uppercase",
        },
      },
      `Open ${site.hours} · ${site.address.short} · ${site.address.city}, ${site.address.region}`,
    ),
  ),
);

const response = new ImageResponse(image, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Big Shoulders", data: display, weight: 900, style: "normal" },
    { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
  ],
});

const out = new URL("public/og-image.png", root);
await writeFile(out, Buffer.from(await response.arrayBuffer()));
console.log(`Wrote ${out.pathname}`);
