import { formatPrice, getPlan } from "./memberships";

const founding = getPlan("founding");

/** Header and mobile menu call to action. */
export const headerCta = {
  label: `Join for ${formatPrice(founding)}`,
  shortLabel: "Join",
  // Mockup jumps to the rates section; the hero is the direct-to-signup path.
  href: "/#rates",
};
