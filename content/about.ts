import brothersPhoto from "@/public/images/brothers-sign.jpg";
import exteriorBeforePhoto from "@/public/images/exterior-before.jpg";
import { formatPrice, getPlan } from "./memberships";
import { aboutAnchors, anchors, links, site } from "./site";
import type { FaqItem, JoinBandContent, Link, Photo } from "./types";

const founding = getPlan("founding");
const dayPass = getPlan("dayPass");

export const aboutMeta = {
  title: "About",
  description:
    "The family behind Brothers Gym, plus access, parking, gym rules, FAQ, and directions to 1034 Broadway in downtown Paducah, KY.",
};

export type AboutHeroContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  /** In-page links to the info sections below. */
  jumpLinks: Link[];
  image: Photo;
  markerNote: string;
};

export const aboutHero: AboutHeroContent = {
  eyebrow: `About ${site.name} · Est. ${site.established}`,
  heading: "Yes, we're actually brothers.",
  paragraphs: [
    "We took an old motorcycle shop on Broadway and filled it with iron. We're not the area's premier fitness facility. We're just a really good gym, run by people who lift here too.",
    "Brothers Gym is a place you belong to, not just a place you pay for. Expect member appreciation nights, community events, and people who learn your name.",
  ],
  jumpLinks: [
    { label: "Access + rules", href: `#${aboutAnchors.gymInfo}` },
    { label: "FAQ", href: `#${aboutAnchors.faq}` },
    { label: "Location", href: `#${aboutAnchors.location}` },
  ],
  // Trimmed from brothersundersign.jpg (the original has a white border).
  image: {
    src: brothersPhoto,
    alt: "The three brothers standing on the sidewalk under the Brothers Gym 24/7 pole sign on Broadway",
    // Anchored near the bottom so the brothers stay whole when the desktop
    // frame is short (it's sized to the viewport); the sign fills the rest.
    position: "50% 95%",
  },
  markerNote: "Our mom says we're special!",
};

export type GymInfoContent = {
  id: string;
  heading: string;
  subhead: string;
  items: { label: string; body: string }[];
  rulesHeading: string;
  rules: string[];
};

export const gymInfo: GymInfoContent = {
  id: aboutAnchors.gymInfo,
  heading: "The boring stuff",
  subhead: "Short list. We trust you.",
  items: [
    {
      label: "Access",
      body: "24/7 by key fob or Bluetooth. Day passes use the QR code on the door. Manage payment in the GymMaster app.",
    },
    {
      label: "Parking",
      body: "Large on-site lot with cameras and 24/7 monitoring. Entrance on Broadway Street.",
    },
    {
      label: "Recovery",
      body: "Locker rooms included with every membership. More recovery amenities coming soon, also included.",
    },
  ],
  rulesHeading: "Gym rules",
  rules: [
    "Respect the equipment and your gym neighbors.",
    "Re-rack your weights.",
    "Chalk is OK.",
    "Respect space and privacy while filming.",
    "One membership, one member. No tailgating.",
    "Strength is for everyone.",
  ],
};

export type FaqContent = {
  id: string;
  heading: string;
  items: FaqItem[];
};

export const faq: FaqContent = {
  id: aboutAnchors.faq,
  heading: "FAQ",
  items: [
    {
      question: "How do I cancel?",
      answer:
        "Log in to the member portal and cancel online. Month to month, no contract, no phone call.",
      link: { label: "Member login", href: links.login, external: true },
    },
    {
      question: "How does a day pass work?",
      answer: `${formatPrice(dayPass)} gets you 24 hours. Buy it online, then scan the QR code on the door. Join as a full member the same day and we'll waive your day pass fee. Just let us know.`,
      link: { label: "Buy a day pass", href: links.dayPass, external: true },
    },
    {
      question: "Can I bring a friend?",
      answer: `One membership, one member. Your friend can grab a ${formatPrice(dayPass)} day pass.`,
    },
    {
      question: "I'm new to lifting. Is this gym for me?",
      answer:
        "Yes. Strength is for everyone. Ask anyone on the floor. We'll be working out right next to you.",
    },
    {
      question: "Do you offer personal training?",
      answer:
        "Our training partners do: Starks Sports Training and Pure Drive Golf Performance. You can train with them without a Brothers Gym membership, but you'll need one for your own 24/7 access.",
      link: { label: "See training", href: links.training },
    },
  ],
};

export type LocationContent = {
  id: string;
  eyebrow: string;
  headingLines: string[];
  facts: { label: string; value: string; href?: string }[];
  note: string;
  primary: Link;
  secondary: Link;
  map: { src: string; title: string };
  /** Darkened section background. Decorative, so alt is "". */
  background: Photo;
};

const [streetNumber, ...streetName] = site.address.short.split(" ");

export const location: LocationContent = {
  id: aboutAnchors.location,
  eyebrow: "Location",
  headingLines: [streetNumber, `${streetName.join(" ")}.`],
  facts: [
    {
      label: "Address",
      value: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
    },
    { label: "Hours", value: `${site.hours} for members.` },
    {
      label: "Parking",
      value: "Free on-site lot with cameras and 24/7 monitoring. Entrance on Broadway Street.",
    },
    { label: "Phone", value: site.phone.display, href: `tel:${site.phone.e164}` },
  ],
  note: "Questions? Just ask. We are real people, and we'll be working out right next to you.",
  primary: { label: "Get directions", href: links.directions, external: true },
  secondary: { label: "Call us", href: `tel:${site.phone.e164}` },
  map: {
    src: links.mapEmbed,
    title: `Map of ${site.name} at ${site.address.street}, ${site.address.city}`,
  },
  // The building before the renovation, under an 80% black overlay.
  background: {
    src: exteriorBeforePhoto,
    alt: "",
    position: "center 75%",
  },
};

export const aboutJoin: JoinBandContent = {
  eyebrow: "Memberships",
  heading: "Come lift with us.",
  body: "Full gym, locker rooms, 24/7 access. Month to month. No contract.",
  plan: founding,
  links: [
    { label: "See all memberships", href: `/#${anchors.rates}` },
    { label: `Or grab a ${formatPrice(dayPass)} day pass`, href: links.dayPass, external: true },
  ],
};
