import Image from "next/image";
import type { LocationContent } from "@/content/about";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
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
  background,
}: LocationContent) {
  return (
    <section
      id={id}
      aria-labelledby="location-heading"
      className="relative overflow-hidden border-t border-line"
    >
      {/* Decorative backdrop, darkened like the homepage hero so text stays at 4.5:1+. */}
      <Image
        src={background.src}
        alt={background.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        className="object-cover"
        style={{ objectPosition: background.position }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/80" />

      <Container className="relative flex flex-col gap-10 py-16 md:py-24 lg:flex-row lg:items-center lg:gap-14">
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
          <p className="text-lg leading-[1.55] text-pretty text-ivory-muted">{note}</p>
          <div className="flex flex-col gap-3.5 sm:flex-row">
            <Button href={primary.href} size="lg">
              {primary.label}
            </Button>
            <Button href={secondary.href} variant="secondary" size="lg">
              {secondary.label}
            </Button>
          </div>
        </div>
        {/* Capped at 440px so the text column fits the "Questions?" line on one line. */}
        <div className="relative aspect-4/5 w-full overflow-hidden rounded-card border border-line-strong bg-surface sm:aspect-4/3 lg:aspect-4/5 lg:max-w-110 lg:flex-[1_1_400px]">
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
      </Container>
    </section>
  );
}
