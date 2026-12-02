import type { Link } from "./types";

export const site = {
  name: "Brothers Gym",
  tagline: "Strength is built here",
  established: 2026,
  address: {
    street: "1034 Broadway Street",
    city: "Paducah",
    region: "KY",
    postalCode: "42001",
    country: "US",
    short: "1034 Broadway",
    area: "Downtown Paducah",
  },
  // From OpenStreetMap (house-level match for 1034 Broadway Street).
  // TODO: confirm against the Google Maps pin; OSM has a second point ~75m west.
  geo: { latitude: 37.0832306, longitude: -88.6064588 },
  phone: { display: "(270) 201-5994", e164: "+12702015994" },
  hours: "24/7",
  /** schema.org openingHours format. */
  openingHours: "Mo-Su 00:00-23:59",
  mottos: ["Strength is for everyone", "Stronger together"],
  description:
    "Brothers Gym is a family-owned, 24/7 strength gym at 1034 Broadway in downtown Paducah, KY. Month to month, no contract, prices on the page.",
} as const;

/**
 * Every outbound URL lives here. Components never hardcode a URL.
 * "[TODO: ...]" values are placeholders still waiting on a real link.
 */
export const links = {
  // GymMaster member portal. Join, founding, and day pass are each their own
  // membership type, so each gets that type's "Buy Online" (signup_url) link.
  join: "[TODO: GymMaster Standard membership signup URL]",
  joinFounding: "[TODO: GymMaster Founders membership signup URL]",
  dayPass: "[TODO: GymMaster Day Pass signup URL]",
  login: "https://brothersgymky.gymmasteronline.com/portal/login",
  partnerEnquiry: "https://brothersgymky.gymmasteronline.com/portal/enquiry",
  // Members cancel online from the portal after they log in.
  cancel: "https://brothersgymky.gymmasteronline.com/portal/login",

  // Other
  directions: "[TODO: Google Maps directions URL]",
  instagram: "[TODO: Instagram URL]",
  facebook: "[TODO: Facebook URL]",
  starks: "[TODO: Starks Sports Training URL]",
  pureDrive: "[TODO: Pure Drive Golf Performance simulator booking URL]",

  // Pages that don't exist yet
  about: "[TODO: About page]",
  training: "[TODO: Training page]",
  privacy: "[TODO: Privacy page]",
} as const;

/** True for "[TODO: ...]" placeholder links that shouldn't be published as data. */
export function isTodo(href: string): boolean {
  return href.startsWith("[TODO");
}

/** Social profiles for JSON-LD sameAs. Placeholders are left out. */
export const socialProfiles: string[] = [links.instagram, links.facebook].filter(
  (href) => !isTodo(href),
);

/** Anchors on the homepage. */
export const anchors = {
  rates: "rates",
  visit: "visit",
} as const;

export const mainNav: Link[] = [
  { label: "About", href: links.about },
  { label: "Memberships", href: `/#${anchors.rates}` },
  { label: "Training", href: links.training },
  { label: "Visit", href: `/#${anchors.visit}` },
];

export const memberLogin: Link = {
  label: "Member login",
  href: links.login,
  external: true,
};

export const footer = {
  tagline: [site.name, "Locally owned and operated", `Est. ${site.established}`],
  links: [
    { label: "Instagram", href: links.instagram, external: true },
    { label: "Facebook", href: links.facebook, external: true },
    { label: "Cancel membership", href: links.cancel, external: true },
    { label: "Privacy", href: links.privacy },
  ] satisfies Link[],
};

export const utilityBar = {
  location: `${site.address.short} / ${site.address.area}`,
  perks: `Open ${site.hours} · Free on-site parking`,
};
