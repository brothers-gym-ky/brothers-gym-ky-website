import type { Plan } from "@/content/types";
import { Button } from "./Button";
import { LimitedTag } from "./LimitedTag";
import { PriceDisplay } from "./PriceDisplay";

/** Featured plans are the light ivory card; the rest are outlined on dark. */
export function PlanCard({ plan }: { plan: Plan }) {
  const featured = plan.featured;
  return (
    <article
      className={[
        "flex flex-col gap-3.5 rounded-card px-6 py-6 sm:px-7 md:py-8",
        featured
          ? // Tablet: featured plan takes the full row so the other two pair up below.
            "bg-ivory text-black [--focus-ring:var(--color-black)] md:col-span-2 lg:col-span-1"
          : "border border-line-strong",
      ].join(" ")}
    >
      {plan.limited ? (
        <LimitedTag>{plan.tag}</LimitedTag>
      ) : (
        <p className="type-label self-start py-1 text-nickel">{plan.tag}</p>
      )}
      <h3 className="type-button text-[1.875rem]">{plan.name}</h3>
      <PriceDisplay plan={plan} size="card" />
      <p className={`text-base leading-normal ${featured ? "" : "text-ivory-muted"}`}>
        {plan.blurb}
      </p>
      <Button
        href={plan.cta.href}
        variant={featured ? "primary" : "secondary"}
        block
        className="mt-auto"
      >
        {plan.cta.label}
      </Button>
    </article>
  );
}
