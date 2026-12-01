import type { Plan } from "@/content/types";

type PriceDisplayProps = {
  plan: Plan;
  size: "hero" | "card";
};

const sizes = {
  hero: { amount: "text-8xl leading-[0.85]", period: "text-[2rem]" },
  card: { amount: "text-[4rem] leading-[0.9] md:text-[4.75rem]", period: "text-[1.625rem]" },
} as const;

export function PriceDisplay({ plan, size }: PriceDisplayProps) {
  const s = sizes[size];
  const spoken = plan.period
    ? `$${plan.priceUsd} per month`
    : `$${plan.priceUsd}`;
  return (
    <p className={`type-display ${s.amount}`}>
      <span className="sr-only">{spoken}</span>
      <span aria-hidden="true">
        ${plan.priceUsd}
        {plan.period && <span className={s.period}>/{plan.period}</span>}
      </span>
    </p>
  );
}
