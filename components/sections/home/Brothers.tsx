import type { BrothersContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { ContentImage } from "@/components/ui/ContentImage";
import { MarkerNote } from "@/components/ui/MarkerNote";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Brothers({
  eyebrow,
  heading,
  paragraphs,
  cta,
  image,
  markerNote,
}: BrothersContent) {
  return (
    <Section
      labelledBy="brothers-heading"
      tone="surface"
      // Photo first on mobile, text first on desktop (matches the mockup's wrap-reverse).
      className="flex flex-col-reverse gap-10 py-16 md:py-24 lg:flex-row lg:items-center lg:gap-14"
    >
      <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_520px]">
        <SectionHeading id="brothers-heading" eyebrow={eyebrow} lines={heading} size="md" />
        {paragraphs.map((p) => (
          <p key={p} className="text-lg leading-relaxed text-ivory-muted md:text-[1.1875rem]">
            {p}
          </p>
        ))}
        <Button href={cta.href} variant="secondary" size="sm" className="self-start">
          {cta.label}
        </Button>
      </div>
      <ContentImage
        image={image}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="aspect-4/5 sm:aspect-4/3 lg:aspect-auto lg:h-140 lg:flex-[1_1_420px]"
      >
        <MarkerNote variant="sticker" className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
          {markerNote}
        </MarkerNote>
      </ContentImage>
    </Section>
  );
}
