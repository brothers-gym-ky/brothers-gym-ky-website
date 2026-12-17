import pureDriveLogo from "@/public/images/partners/pure-drive.png";
import starksLogo from "@/public/images/partners/starks.png";
import { links } from "./site";
import type { Partner } from "./types";

// Logos are recoloured to ivory from files found online (startssportslogo.webp,
// puredrivelogo.webp). TODO: swap in official files from each partner.
export const partners: Partner[] = [
  {
    name: "Starks Sports Training",
    logo: starksLogo,
    eyebrow: "Personal + group training",
    body: "Individual training and group sessions for all ages and all levels.",
    cta: { label: "See training options", href: links.starks, external: true },
    socials: [
      { label: "Instagram", href: links.starksInstagram, external: true },
      { label: "Facebook", href: links.starksFacebook, external: true },
    ],
  },
  {
    name: "Pure Drive Golf Performance",
    logo: pureDriveLogo,
    eyebrow: "Athletic + golf performance",
    body: "Work on your swing in the on-site golf simulator, then go lift.",
    cta: { label: "Book the simulator", href: links.pureDrive, external: true },
    socials: [
      { label: "Instagram", href: links.pureDriveInstagram, external: true },
      { label: "Facebook", href: links.pureDriveFacebook, external: true },
    ],
  },
];
