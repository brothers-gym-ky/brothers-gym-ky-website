import { links } from "./site";
import type { Partner } from "./types";

export const partners: Partner[] = [
  {
    name: "Starks Sports Training",
    eyebrow: "Personal + group training",
    body: "Individual training and group sessions for all ages and all levels.",
    cta: { label: "See training options", href: links.starks, external: true },
  },
  {
    name: "Pure Drive Golf Performance",
    eyebrow: "Athletic + golf performance",
    body: "Work on your swing in the on-site golf simulator, then go lift.",
    cta: { label: "Book the simulator", href: links.pureDrive, external: true },
  },
];
