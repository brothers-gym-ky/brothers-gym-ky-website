import type { StaticImageData } from "next/image";

export type Link = {
  label: string;
  href: string;
  /**
   * Off-site (GymMaster, socials, maps). Documentation only: whether a link
   * opens in a new tab is decided from the href (components/ui/newTab.tsx).
   */
  external?: boolean;
};

export type Photo = {
  src: StaticImageData;
  /** Empty string for decorative images. */
  alt: string;
  /** CSS object-position, e.g. "center 55%". */
  position?: string;
};

/** A photo we don't have yet. Rendered as a visible [TODO] box at the right size. */
export type PlaceholderImage = {
  placeholder: true;
  /** What to shoot, e.g. "Hero photo, landscape gym floor". */
  todo: string;
  width: number;
  height: number;
  /** Alt text the real photo will need. Empty string if decorative. */
  alt: string;
};

export type ImageSlot = Photo | PlaceholderImage;

export function isPlaceholder(image: ImageSlot): image is PlaceholderImage {
  return "placeholder" in image;
}

export type PartnerCallout = {
  heading: string;
  body: string;
  cta: Link;
};

export type Partner = {
  name: string;
  /** One-colour ivory mark on transparent, for the green band. */
  logo: StaticImageData;
  eyebrow: string;
  body: string;
  cta: Link;
  /** Social profiles. Each label is the network name, e.g. "Instagram". */
  socials: Link[];
};

/** The closing "join" section on inner pages: copy on the left, a plan card on the right. */
export type JoinBandContent = {
  eyebrow: string;
  heading: string;
  body: string;
  plan: Plan;
  /** Smaller text links under the copy, e.g. the day pass or all memberships. */
  links: Link[];
};

export type FaqItem = {
  question: string;
  answer: string;
  /** Optional follow-up link shown after the answer. */
  link?: Link;
};

export type PlanId = "founding" | "regular" | "dayPass";

export type Plan = {
  id: PlanId;
  name: string;
  tag: string;
  limited: boolean;
  featured: boolean;
  priceUsd: number;
  /** null = one-time purchase. */
  period: "month" | null;
  blurb: string;
  cta: Link;
};
