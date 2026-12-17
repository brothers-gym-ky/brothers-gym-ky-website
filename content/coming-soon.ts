import gymFloorPhoto from "@/public/images/inside.jpg";
import { formatPrice, getPlan } from "./memberships";
import { site } from "./site";
import type { Link, Photo } from "./types";

/**
 * TEMPORARY: the live site shows this "under construction" page while the
 * gym reviews the full site on staging.
 *
 * To launch: merge staging into main, then set `comingSoon` to false (or
 * delete this file, components/coming-soon/, and the comingSoon branch in
 * app/layout.tsx).
 *
 * The URLs below would normally live in content/site.ts. They're here on
 * purpose: staging already rewrites those lines in site.ts, and keeping this
 * change in new files means merging staging into main won't conflict.
 */
export const comingSoon = false;

const founding = getPlan("founding");
const dayPass = getPlan("dayPass");

export type ComingSoonContent = {
  eyebrow: string;
  headingLines: string[];
  body: string;
  offer: {
    tag: string;
    priceUsd: number;
    period: string;
    blurb: string;
    cta: Link;
    dayPass: Link;
  };
  markerNote: string;
  contact: { label: string; links: Link[] };
  background: Photo;
};

export const comingSoonPage: ComingSoonContent = {
  eyebrow: `Website under construction · ${site.address.short}, ${site.address.city}`,
  headingLines: ["Strength is", "built here."],
  body: "Our new website is almost ready. Founding memberships are open now: get in early and keep the founder rate.",
  offer: {
    tag: "Founding membership · limited time",
    priceUsd: founding.priceUsd,
    period: founding.period ?? "",
    blurb: "Full gym, locker rooms, 24/7 access. Month to month. No contract.",
    cta: {
      label: "Become a founding member",
      // GymMaster Buy Online link for the Founders membership (same as links.joinFounding on staging).
      href: "https://brothersgymky.gymmasteronline.com/portal/membership/0b1d03ed669b7e9a146103b89d61beec",
      external: true,
    },
    dayPass: {
      label: `Or grab a ${formatPrice(dayPass)} day pass`,
      // GymMaster Buy Online link for the Day Pass (same as links.dayPass on staging).
      href: "https://brothersgymky.gymmasteronline.com/portal/membership/8de1f1ea91fa731b9697aeac8f4d6aea",
      external: true,
    },
  },
  markerNote: "Marketing budget: $0. Good gym though.",
  contact: {
    label: `${site.address.short} / ${site.address.area}`,
    links: [
      { label: site.phone.display, href: `tel:${site.phone.e164}` },
      {
        label: "Instagram",
        href: "https://www.instagram.com/brothersgymky/",
        external: true,
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/BrothersGymKY",
        external: true,
      },
    ],
  },
  // Same treatment as the homepage hero: decorative, behind a dark overlay.
  background: { src: gymFloorPhoto, alt: "", position: "center 52%" },
};
