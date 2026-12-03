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
  // Members cancel online from the portal after they log in. There's no
  // separate cancel link on the site, on purpose.

  // Other
  // Directions to the gym's Google Maps place (tracking params removed).
  directions:
    "https://www.google.com/maps/dir//1034+Broadway+St,+Paducah,+KY+42001/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x887a105af785b6cb:0x6178a1397490bced",
  // Keyless Google Maps embed for the About page's Location section.
  mapEmbed:
    "https://maps.google.com/maps?q=1034+Broadway+St,+Paducah,+KY+42001&z=16&output=embed",
  instagram: "https://www.instagram.com/brothersgymky/",
  facebook: "https://www.facebook.com/BrothersGymKY",

  // Training partners. We link out to their sites; booking happens there.
  starks: "https://starkssportstraining.com/",
  starksInstagram: "https://www.instagram.com/starkssportstraining/",
  starksFacebook: "https://www.facebook.com/StarksSportsTraining",
  pureDrive: "https://puredriveky.com/",
  pureDriveInstagram: "https://www.instagram.com/puredriveky",
  // The Facebook link from Pure Drive's own site.
  pureDriveFacebook: "https://www.facebook.com/226565003876191",

  // Pages on this site
  about: "/about",
  training: "/training",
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

/** Anchors on the About page. */
export const aboutAnchors = {
  gymInfo: "gym-info",
  faq: "faq",
  location: "location",
} as const;

export const mainNav: Link[] = [
  { label: "About", href: links.about },
  { label: "Memberships", href: `/#${anchors.rates}` },
  { label: "Training", href: links.training },
  // The detailed directions (map, parking, phone) live on About.
  { label: "Visit", href: `${links.about}#${aboutAnchors.location}` },
];

export const memberLogin: Link = {
  label: "Member login",
  href: links.login,
  external: true,
};

export const footer = {
  tagline: [site.name, "Locally owned and operated", `Est. ${site.established}`],
  links: [
    { label: "Gym rules", href: `${links.about}#${aboutAnchors.gymInfo}` },
    { label: "FAQ", href: `${links.about}#${aboutAnchors.faq}` },
    { label: "Instagram", href: links.instagram, external: true },
    { label: "Facebook", href: links.facebook, external: true },
    // No "Cancel membership" link on purpose: members find it after they log in.
    // Privacy goes back in once links.privacy is a real page.
  ] satisfies Link[],
};

export const utilityBar = {
  location: `${site.address.short} / ${site.address.area}`,
  perks: `Open ${site.hours} · Free on-site parking`,
};
