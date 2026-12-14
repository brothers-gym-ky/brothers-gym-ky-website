import brothersPhoto from "@/public/images/brothers-sidewalk.jpg";
import gymFloorPhoto from "@/public/images/inside.jpg";
// Cropped from sign.jpg: left 310px (road, truck, construction barrels) and
// top 320px (empty sky) removed.
// sign.jpg itself stays whole for the OG image script.
import signPhoto from "@/public/images/sign-storefront.jpg";
import { formatPrice, getPlan, partnerCallout, plans } from "./memberships";
import { anchors, links, site } from "./site";
import type { ImageSlot, Link, PartnerCallout, Plan } from "./types";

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
  body: "A gym for lifters, by lifters. Old-school iron meets modern strength equipment, with plenty of room to train your way. Indoor turf, strongman implements, kettlebells, dedicated posing room, and showers. Great music, the best vibes, and a crew that's glad you showed up. Let's get stronger together.",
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
      "24/7 access. Sign up online and unlock the door with your phone. No contracts, sign-up fees, cancellation fees, yearly enhancement fees, or BS.",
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
  // Straight to the founding signup in GymMaster (the price in the label is
  // the founding rate). "Memberships" in the nav still jumps to all the plans.
  href: links.joinFounding,
};

export type WhyDifferentContent = {
  heading: string;
  items: { stat: string; text: string }[];
};

export const whyDifferent: WhyDifferentContent = {
  heading: "Not just a gym. Your gym.",
  items: [
    { stat: site.hours, text: "Access with your phone or key fob. Train on your schedule." },
    { stat: "No contract", text: "Month to month. Cancel online, no phone call." },
    { stat: "Community", text: "Member events, community gatherings, sports watch parties." },
    {
      stat: "Parking",
      text: "Dedicated lot just before the building on Broadway St, with 24/7 monitoring.",
    },
    { stat: "Downtown", text: `${site.address.short}. Easy to get to, hard to miss.` },
    {
      stat: "Local",
      text: "Locally owned and operated by born and bred Paducahans. A family business.",
    },
    {
      stat: "Strength",
      text: "Racks, iron plates, barbells, dumbbells, kettlebells. Bodybuilding, powerlifting, athlete, and strongman friendly.",
    },
    {
      stat: "Recovery",
      text: "Coming soon. All recovery amenities included in membership.",
    },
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

export type AboutTeaserContent = {
  eyebrow: string;
  heading: string;
  body: string;
  cta: Link;
  image: ImageSlot;
};

/** Short pointer to the About page, where the full brothers story lives. */
export const aboutTeaser: AboutTeaserContent = {
  eyebrow: "Stronger together",
  heading: "Yes, we're actually brothers.",
  body: "An old motorcycle shop on Broadway, a lot of iron, and a family that lifts here too.",
  cta: { label: "Read our story", href: links.about },
  image: {
    src: brothersPhoto,
    alt: "The three brothers standing on the sidewalk outside Brothers Gym on Broadway",
    position: "53% center",
  },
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
    // Anchored to the top so the BROTHERS sign stays in every frame shape; the
    // taller 4:5 frames (phone, desktop) reach down to the sidewalk.
    position: "center top",
  },
};
