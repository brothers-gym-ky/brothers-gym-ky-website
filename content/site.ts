import type { Link } from "./types";

export const site = {
  name: "Brothers Gym",
  tagline: "Strength is built here",
  established: 2026,
  address: {
    street: "1034 Broadway Street",
    city: "Paducah",
    region: "KY",
    short: "1034 Broadway",
    area: "Downtown Paducah",
  },
  hours: "24/7",
  mottos: ["Strength is for everyone", "Stronger together"],
  description:
    "Brothers Gym is a family-owned, 24/7 strength gym at 1034 Broadway in downtown Paducah, KY. Month to month, no contract, prices on the page.",
} as const;

/**
 * Every outbound URL lives here. Components never hardcode a URL.
 * "[TODO: ...]" values are placeholders still waiting on a real link.
 */
export const links = {
  // GymMaster
  join: "[TODO: GymMaster join URL]",
  // TODO: confirm whether founding members sign up through their own GymMaster
  // link. Until then this matches `join`.
  joinFounding: "[TODO: GymMaster join URL]",
  dayPass: "[TODO: GymMaster day pass URL]",
  login: "[TODO: GymMaster member login URL]",
  partnerEnquiry: "[TODO: GymMaster community partner enquiry URL]",
  cancel: "[TODO: GymMaster cancel membership URL]",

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
