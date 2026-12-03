import type { LocationContent } from "@/content/about";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Location({
  id,
  eyebrow,
  headingLines,
  facts,
  note,
  primary,
  secondary,
  map,
}: LocationContent) {
  return (
    <Section
      id={id}
      labelledBy="location-heading"
      borderTop
      className="flex flex-col gap-10 py-16 md:py-24 lg:flex-row lg:items-center lg:gap-14"
    >
      <div className="flex min-w-0 flex-col gap-8 lg:flex-[1_1_520px]">
        <SectionHeading id="location-heading" eyebrow={eyebrow} lines={headingLines} size="address" />
        <dl className="border-b border-line">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-1 gap-1 border-t border-line py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-4"
            >
              <dt className="type-label pt-0.5 text-nickel">{fact.label}</dt>
              <dd className="text-[1.0625rem] leading-relaxed">
                {fact.href ? (
                  <a href={fact.href} className="underline underline-offset-4 hover:no-underline">
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-lg leading-[1.55] text-ivory-muted">{note}</p>
        <div className="flex flex-col gap-3.5 sm:flex-row">
          <Button href={primary.href} size="lg">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="secondary" size="lg">
            {secondary.label}
          </Button>
        </div>
      </div>
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-card border border-line-strong bg-surface sm:aspect-4/3 lg:aspect-4/5 lg:flex-[1_1_440px]">
        {/* Third-party embed: costs some Lighthouse points, accepted on purpose. Lazy so it
            only loads once someone scrolls near it. */}
        <iframe
          src={map.src}
          title={map.title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </Section>
  );
}
