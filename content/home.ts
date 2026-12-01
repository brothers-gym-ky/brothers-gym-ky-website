import { formatPrice, getPlan } from "./memberships";
import { links, site } from "./site";
import type { ImageSlot, Link, Plan } from "./types";

const founding = getPlan("founding");
const dayPass = getPlan("dayPass");

export type HeroContent = {
  eyebrow: string;
  headingLines: string[];
  body: string;
  markerNote: string;
  image: ImageSlot;
  offer: {
    tag: string;
    plan: Plan;
    blurb: string;
    primary: Link;
    secondary: Link;
  };
};

export const hero: HeroContent = {
  eyebrow: `Locally owned · Est. ${site.established} · ${site.address.city}, ${site.address.region}`,
  headingLines: ["Strength is", "built here."],
  body: "A gym for lifters, by lifters, and for anyone ready to start. Old school iron, college weight room energy, and a crew that is glad you showed up.",
  markerNote: "Marketing budget: $0. Good gym though.",
  // TODO: replace with a landscape gym-floor photo (docs/image-requests.md).
  // Once it's a real photo it sits behind a 76% dark overlay, so alt stays "".
  image: {
    placeholder: true,
    todo: "Hero photo, landscape gym floor",
    width: 2880,
    height: 1620,
    alt: "",
  },
  offer: {
    tag: "Founding membership · limited time",
    plan: founding,
    blurb:
      "Full gym, sauna, locker rooms, 24/7 access. Month to month. No contract.",
    primary: {
      label: "Become a founding member",
      href: links.joinFounding,
      external: true,
    },
    secondary: {
      label: `Or grab a ${formatPrice(dayPass)} day pass`,
      href: links.dayPass,
      external: true,
    },
  },
};

/** Header and mobile menu call to action. */
export const headerCta = {
  label: `Join for ${formatPrice(founding)}`,
  shortLabel: "Join",
  // Mockup jumps to the rates section; the hero is the direct-to-signup path.
  href: "/#rates",
};
