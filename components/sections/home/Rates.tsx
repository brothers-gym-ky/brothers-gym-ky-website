import type { RatesContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { PlanCard } from "@/components/ui/PlanCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Rates({ id, eyebrow, heading, plans, partnerCallout }: RatesContent) {
  return (
    <Section
      id={id}
      labelledBy="rates-heading"
      tone="surface"
      className="flex flex-col gap-8 py-16 md:py-24"
    >
      <SectionHeading id="rates-heading" eyebrow={eyebrow} lines={heading} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-card border border-dashed border-line-strong px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6.5">
        <p className="text-[1.0625rem] leading-normal">
          <strong className="type-display mr-2 text-2xl font-bold tracking-wordmark">
            {partnerCallout.heading}
          </strong>
          {partnerCallout.body}
        </p>
        <Button
          href={partnerCallout.cta.href}
          variant="secondary-muted"
          size="sm"
          className="self-start sm:self-auto"
        >
          {partnerCallout.cta.label}
        </Button>
      </div>
    </Section>
  );
}
