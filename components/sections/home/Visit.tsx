import type { VisitContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { ContentImage } from "@/components/ui/ContentImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Visit({ id, headingLines, paragraphs, primary, secondary, image }: VisitContent) {
  return (
    <Section
      id={id}
      labelledBy="visit-heading"
      borderTop
      className="flex flex-col gap-10 pt-16 pb-14 md:pt-24 md:pb-16 lg:flex-row lg:items-center lg:gap-14"
    >
      <div className="flex min-w-0 flex-col gap-8 lg:flex-[1_1_560px]">
        <div className="flex flex-col gap-5">
          <SectionHeading id="visit-heading" lines={headingLines} size="address" />
          {paragraphs.map((p) => (
            <p key={p} className="text-lg leading-[1.55] text-pretty text-ivory-muted md:text-[1.1875rem]">
              {p}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-3.5 sm:flex-row">
          <Button href={primary.href} size="lg">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="secondary" size="lg">
            {secondary.label}
          </Button>
        </div>
      </div>
      <ContentImage
        image={image}
        sizes="(min-width: 1024px) 40vw, 100vw"
        // Capped at 440px so the text column (about 736px at full width) fits
        // "Questions? Just ask..." (about 703px) on one line.
        className="aspect-4/5 sm:aspect-4/3 lg:aspect-4/5 lg:max-w-110 lg:flex-[1_1_400px]"
      />
    </Section>
  );
}
