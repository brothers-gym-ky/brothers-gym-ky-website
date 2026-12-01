import {
  Big_Shoulders,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Permanent_Marker,
} from "next/font/google";

// Google now ships "Big Shoulders Display" as the Big Shoulders variable family.
// The display cut is opsz 72, set in globals.css (font-display / type-* utilities).
export const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  // Next has no metric overrides for this family, so name a condensed fallback.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
  variable: "--font-big-shoulders",
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-plex-sans",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  variable: "--font-plex-mono",
});

// Used in exactly two places, neither critical for first paint.
export const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-permanent-marker",
});

export const fontVariables = [
  bigShoulders.variable,
  plexSans.variable,
  plexMono.variable,
  permanentMarker.variable,
].join(" ");
