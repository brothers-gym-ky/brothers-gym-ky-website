import Image from "next/image";
import type { HeroContent } from "@/content/home";
import { isPlaceholder } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { LimitedTag } from "@/components/ui/LimitedTag";
import { MarkerNote } from "@/components/ui/MarkerNote";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";
import { PriceDisplay } from "@/components/ui/PriceDisplay";

type HeroProps = HeroContent;

export function Hero({
  eyebrow,
  headingLines,
  body,
  markerNote,
  image,
  offer,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-y border-line"
    >
      {isPlaceholder(image) ? (
        <ImagePlaceholder image={image} fill framed={false} />
      ) : (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            className="object-cover grayscale contrast-110"
            style={{ objectPosition: image.position }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/76" />
        </>
      )}

      <Container className="relative flex flex-col gap-10 py-14 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-24">
        <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_560px]">
          <p className="type-eyebrow text-nickel">{eyebrow}</p>
          <h1
            id="hero-heading"
            className="type-display text-display-xl"
          >
            {headingLines.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < headingLines.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="max-w-140 text-lg leading-[1.55] text-ivory-muted md:text-xl">
            {body}
          </p>
          <MarkerNote>{markerNote}</MarkerNote>
        </div>

        {/* Bottom padding is ~12px less than top: the day pass link keeps a 44px
            tap target, which leaves that much empty space below its text, so
            the visible space above the tag and below the link comes out even. */}
        <div className="flex flex-col gap-5 rounded-card bg-ivory px-6 pt-8 pb-5 text-black [--focus-ring:var(--color-black)] sm:px-8 sm:pt-10 sm:pb-7 lg:max-w-100 lg:flex-[0_0_400px]">
          {/* Extra room between tag, price, and blurb. The price's tight line
              height lets the $ rise above its box, so it gets a little more
              room on top to look even with the gap below it. */}
          <div className="flex flex-col gap-6">
            <LimitedTag>{offer.tag}</LimitedTag>
            <div className="pt-3">
              <PriceDisplay plan={offer.plan} size="hero" />
            </div>
            <p className="text-base leading-normal">{offer.blurb}</p>
          </div>
          <Button href={offer.primary.href} size="lg" block>
            {offer.primary.label}
          </Button>
          <a
            href={offer.secondary.href}
            {...newTabProps(offer.secondary.href)}
            className="inline-flex min-h-11 items-center justify-center text-xl font-semibold underline underline-offset-4 hover:no-underline"
          >
            {offer.secondary.label}
            <NewTabNote href={offer.secondary.href} />
          </a>
        </div>
      </Container>
    </section>
  );
}
