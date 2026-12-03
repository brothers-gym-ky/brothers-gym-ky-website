import type { AboutHeroContent } from "@/content/about";
import { ContentImage } from "@/components/ui/ContentImage";
import { Container } from "@/components/ui/Container";
import { MarkerNote } from "@/components/ui/MarkerNote";

export function AboutHero({
  eyebrow,
  heading,
  paragraphs,
  jumpLinks,
  image,
  markerNote,
}: AboutHeroContent) {
  return (
    <section aria-labelledby="about-heading" className="border-t border-line">
      <Container className="flex flex-col gap-10 py-14 md:py-20 lg:flex-row lg:items-center lg:gap-14 lg:py-12">
        <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_560px]">
          <p className="type-eyebrow text-nickel">{eyebrow}</p>
          <h1 id="about-heading" className="type-display text-display-lg leading-display">
            {heading}
          </h1>
          {paragraphs.map((p) => (
            <p key={p} className="text-lg leading-relaxed text-ivory-muted md:text-[1.1875rem]">
              {p}
            </p>
          ))}
          <nav aria-label="On this page" className="mt-2">
            <ul className="flex flex-wrap gap-2.5">
              {jumpLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="type-label inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-nickel no-underline transition-[color,border-color] hover:border-nickel hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <ContentImage
          image={image}
          sizes="(min-width: 1024px) 45vw, 100vw"
          // Desktop: the whole hero fits on first view. Height is the viewport minus
          // the utility bar + header (about 137px) and this section's padding (96px),
          // capped so it doesn't get silly tall on big monitors.
          className="aspect-4/5 sm:aspect-4/3 lg:aspect-auto lg:h-[calc(100svh-15rem)] lg:max-h-160 lg:min-h-100 lg:flex-[1_1_440px]"
        >
          <MarkerNote variant="sticker" className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
            {markerNote}
          </MarkerNote>
        </ContentImage>
      </Container>
    </section>
  );
}
