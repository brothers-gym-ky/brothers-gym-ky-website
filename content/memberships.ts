import { links } from "./site";
import type { PartnerCallout, Plan, PlanId } from "./types";

export const plans: Plan[] = [
  {
    id: "founding",
    name: "Founding member",
    tag: "Limited time",
    limited: true,
    featured: true,
    priceUsd: 49,
    period: "mo",
    blurb: "Get in early and keep the founder rate. Everything, 24/7.",
    cta: { label: "Join as a founder", href: links.joinFounding, external: true },
  },
  {
    id: "regular",
    name: "Regular member",
    tag: "Standard",
    limited: false,
    featured: false,
    priceUsd: 59,
    period: "mo",
    blurb: "Full access, any hour. Month to month.",
    cta: { label: "Join", href: links.join, external: true },
  },
  {
    id: "dayPass",
    name: "Day pass",
    tag: "24 hours",
    limited: false,
    featured: false,
    priceUsd: 15,
    period: null,
    blurb: "Buy it here, then scan the QR code on the door.",
    cta: { label: "Buy a day pass", href: links.dayPass, external: true },
  },
];

export const partnerCallout: PartnerCallout = {
  heading: "Community partner?",
  body: "Ask about a special rate for your organization.",
  cta: { label: "Ask us", href: links.partnerEnquiry, external: true },
};

export function getPlan(id: PlanId): Plan {
  const plan = plans.find((p) => p.id === id);
  if (!plan) throw new Error(`Unknown plan: ${id}`);
  return plan;
}

/** "$49/mo" or "$15". */
export function formatPrice(plan: Plan): string {
  return plan.period ? `$${plan.priceUsd}/${plan.period}` : `$${plan.priceUsd}`;
}
