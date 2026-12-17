import type { AboutTeaserContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { ContentImage } from "@/components/ui/ContentImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** A compact strip: photo plus one line, pointing to the About page. */
export function AboutTeaser({ eyebrow, heading, body, cta, image }: AboutTeaserContent) {
  return (
    <Section
      labelledBy="about-teaser-heading"
      tone="surface"
      className="flex flex-col gap-8 py-14 sm:flex-row sm:items-center md:gap-12 md:py-18"
    >
      <ContentImage
        image={image}
        sizes="(min-width: 640px) 360px, 100vw"
        className="aspect-4/3 sm:aspect-square sm:w-60 sm:shrink-0 md:w-72 lg:w-90"
      />
      <div className="flex min-w-0 flex-col gap-5">
        <SectionHeading id="about-teaser-heading" eyebrow={eyebrow} lines={heading} size="md" />
        <p className="max-w-160 text-lg leading-relaxed text-ivory-muted md:text-[1.1875rem]">
          {body}
        </p>
        <Button href={cta.href} variant="secondary" size="sm" className="self-start">
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}
