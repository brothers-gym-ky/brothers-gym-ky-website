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
  // From the Google Maps pin for 1034 Broadway St.
  geo: { latitude: 37.0831435, longitude: -88.6067907 },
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
  join: "https://brothersgymky.gymmasteronline.com/portal/membership/1a08933c659d8287609c16fed3bc1845",
  joinFounding:
    "https://brothersgymky.gymmasteronline.com/portal/membership/0b1d03ed669b7e9a146103b89d61beec",
  dayPass:
    "https://brothersgymky.gymmasteronline.com/portal/membership/8de1f1ea91fa731b9697aeac8f4d6aea",
  login: "https://brothersgymky.gymmasteronline.com/portal/login",
  partnerEnquiry: "https://brothersgymky.gymmasteronline.com/portal/enquiry",
  // Members cancel online from the portal after they log in.
  cancel: "https://brothersgymky.gymmasteronline.com/portal/login",

  // Other
  // Directions to the gym's Google Maps place (tracking params removed).
  directions:
    "https://www.google.com/maps/dir//1034+Broadway+St,+Paducah,+KY+42001/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x887a105af785b6cb:0x6178a1397490bced",
  instagram: "https://www.instagram.com/brothersgymky/",
  facebook: "https://www.facebook.com/BrothersGymKY",
  starks: "https://starkssportstraining.com/",
  // Pure Drive's homepage. TODO: swap for a direct simulator booking page if they have one.
  pureDrive: "https://puredriveky.com/",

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
