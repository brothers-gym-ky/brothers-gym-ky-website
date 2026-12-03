import { getPlan } from "./memberships";
import { partners as partnerList } from "./partners";
import { anchors } from "./site";
import type { JoinBandContent, Partner } from "./types";

const founding = getPlan("founding");

export const trainingMeta = {
  title: "Training",
  description:
    "Personal, group, and golf performance training at Brothers Gym in downtown Paducah, KY, with Starks Sports Training and Pure Drive Golf Performance.",
};

export type TrainingIntroContent = {
  eyebrow: string;
  headingLines: string[];
  body: string;
};

export const trainingIntro: TrainingIntroContent = {
  eyebrow: "Training at Brothers Gym",
  headingLines: ["Want a coach?", "We know some."],
  body: "Lift on your own any hour, or work with one of our training partners. They're independent businesses we trust. Book with them on their sites.",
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

export const trainingJoin: JoinBandContent = {
  eyebrow: "Membership required",
  heading: "Training here starts with a membership.",
  body: "You'll need a Brothers Gym membership to train with our partners here. Month to month. No contract.",
  plan: founding,
  // No day pass link here: training with a partner needs a membership.
  links: [{ label: "See all memberships", href: `/#${anchors.rates}` }],
};
