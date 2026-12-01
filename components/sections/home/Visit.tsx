import type { VisitContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Visit({ id, headingLines, paragraphs, primary, secondary }: VisitContent) {
  return (
    <Section
      id={id}
      labelledBy="visit-heading"
      borderTop
      className="flex flex-col gap-10 pt-16 pb-14 md:pt-24 md:pb-16 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="flex min-w-0 flex-col gap-5 lg:flex-[1_1_560px]">
        <SectionHeading id="visit-heading" lines={headingLines} size="address" />
        {paragraphs.map((p) => (
          <p key={p} className="text-lg leading-[1.55] text-ivory-muted md:text-[1.1875rem]">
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
    </Section>
  );
}
