import brothersPhoto from "@/public/images/brothers-sidewalk.jpg";
import gymFloorPhoto from "@/public/images/inside.jpg";
import signPhoto from "@/public/images/sign.jpg";
import { formatPrice, getPlan, partnerCallout, plans } from "./memberships";
import { partners as partnerList } from "./partners";
import { anchors, links, site } from "./site";
import type {
  ImageSlot,
  Link,
  Partner,
  PartnerCallout,
  Plan,
} from "./types";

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
  // Portrait phone shot (1200 x 1600): tall on mobile, a band of the rack row on
  // desktop. Sits behind a 76% dark overlay, so it's decorative and alt stays "".
  // A wider, higher-res gym-floor photo is still on the wish list.
  image: {
    src: gymFloorPhoto,
    alt: "",
    position: "center 52%",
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
  href: `/#${anchors.rates}`,
};

export type WhyDifferentContent = {
  heading: string;
  items: { stat: string; text: string }[];
};

export const whyDifferent: WhyDifferentContent = {
  heading: "Not just a gym. Your gym.",
  items: [
    { stat: site.hours, text: "Key fob access, any hour. Snow days included." },
    { stat: "No contract", text: "Month to month. Cancel online, no phone call." },
    { stat: "Local", text: "Locally owned and operated. A family business." },
    { stat: "Strength", text: "Racks, iron, strongman and powerlifting friendly." },
    { stat: "Community", text: "Member appreciation nights and events." },
    { stat: "Parking", text: "Big on-site lot with cameras and 24/7 monitoring." },
    { stat: "Downtown", text: `${site.address.short}. Easy to get to, hard to miss.` },
    { stat: "Recovery", text: "Sauna and locker rooms included." },
  ],
};

export type RatesContent = {
  id: string;
  eyebrow: string;
  heading: string;
  plans: Plan[];
  partnerCallout: PartnerCallout;
};

export const rates: RatesContent = {
  id: anchors.rates,
  eyebrow: "Memberships",
  heading: "Prices you don't have to call for.",
  plans,
  partnerCallout,
};

export type InsideContent = {
  heading: string;
  /** Read as: terms[0] + terms[1] = result. */
  terms: { label: string; title: string; items: string[] }[];
  result: string;
};

export const inside: InsideContent = {
  heading: "What's inside",
  terms: [
    {
      label: "Old school",
      title: "Bodybuilding culture",
      items: [
        "New and refurbished classic machines",
        "Old school iron plates",
        "A vintage gym in an old motorcycle shop",
      ],
    },
    {
      label: "New school",
      title: "Weight room energy",
      items: [
        "Large functional training area",
        "Barbells, racks, and dumbbells",
        "Strongman and powerlifting friendly",
      ],
    },
  ],
  result: "The Brothers Gym vibe",
};

export type BrothersContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  cta: Link;
  image: ImageSlot;
  markerNote: string;
};

export const brothers: BrothersContent = {
  eyebrow: "Stronger together",
  heading: "Yes, we're actually brothers.",
  paragraphs: [
    "We took an old motorcycle shop on Broadway and filled it with iron. We're not the area's premier fitness facility. We're just a really good gym, run by people who lift here too.",
    "Brothers Gym is a place you belong to, not just a place you pay for. Expect member appreciation nights, community events, and people who learn your name.",
  ],
  cta: { label: "Read our story", href: links.about },
  image: {
    src: brothersPhoto,
    alt: "The three brothers standing on the sidewalk outside Brothers Gym on Broadway",
    position: "53% center",
  },
  markerNote: "Our mom says we're special!",
};

export type PartnersContent = {
  /** Screen-reader heading; the band has no visible h2. */
  heading: string;
  partners: Partner[];
};

export const partners: PartnersContent = {
  heading: "Training partners",
  partners: partnerList,
};

export type BoringStuffContent = {
  heading: string;
  subhead: string;
  items: { label: string; body: string }[];
};

export const boringStuff: BoringStuffContent = {
  heading: "The boring stuff",
  subhead: "Short list. We trust you.",
  items: [
    {
      label: "Access",
      body: "24/7 by key fob or Bluetooth. Day passes use the QR code on the door. Manage payment in the GymMaster app.",
    },
    {
      label: "Parking",
      body: "Large on-site lot with cameras and 24/7 monitoring. Entrance on Broadway.",
    },
    {
      label: "Gym rules",
      body: "Respect the equipment and your gym neighbors. Re-rack your weights. Chalk is OK. Respect space and privacy while filming. One membership, one member. Strength is for everyone.",
    },
  ],
};

export type VisitContent = {
  id: string;
  headingLines: string[];
  paragraphs: string[];
  primary: Link;
  secondary: Link;
  image: ImageSlot;
};

const [streetNumber, ...streetName] = site.address.short.split(" ");

export const visit: VisitContent = {
  id: anchors.visit,
  headingLines: [streetNumber, `${streetName.join(" ")}.`],
  paragraphs: [
    `${site.address.area}. Plenty of parking. Open ${site.hours} for members.`,
    "Questions? Just ask. We are real people, and we'll be working out right next to you.",
  ],
  primary: { label: headerCta.label, href: headerCta.href },
  secondary: { label: "Directions", href: links.directions, external: true },
  image: {
    src: signPhoto,
    alt: "The Brothers Gym 24/7 pole sign on the white brick corner of the building on Broadway",
    position: "40% 45%",
  },
};
