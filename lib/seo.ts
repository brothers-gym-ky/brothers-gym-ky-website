import { plans } from "@/content/memberships";
import { site, socialProfiles } from "@/content/site";
import { absoluteUrl } from "./site-url";

/** Built by scripts/generate-og-image.mjs from sign.jpg and the logo. */
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "The Brothers Gym 24/7 sign on Broadway in Paducah, next to the Brothers Gym logo",
};

const prices = plans.map((p) => p.priceUsd);

/** schema.org ExerciseGym for the homepage. */
export function gymJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    image: absoluteUrl(ogImage.url),
    telephone: site.phone.e164,
    priceRange: `$${Math.min(...prices)}-$${Math.max(...prices)}`,
    openingHours: site.openingHours,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    // Left out until real profile URLs replace the TODOs in content/site.ts.
    ...(socialProfiles.length > 0 && { sameAs: socialProfiles }),
  };
}
