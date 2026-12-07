import Image from "next/image";
import type { ComingSoonContent } from "@/content/coming-soon";
import logo from "@/public/images/logo-ivory.png";
import { Container } from "@/components/ui/Container";
import { LimitedTag } from "@/components/ui/LimitedTag";
import { MarkerNote } from "@/components/ui/MarkerNote";

/** Outside links open in a new tab; tel: links don't. */
function newTab(href: string) {
  return /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** TEMPORARY "under construction" page. See content/coming-soon.ts for how to remove it. */
export function ComingSoon({
  eyebrow,
  headingLines,
  body,
  offer,
  markerNote,
  contact,
  background,
}: ComingSoonContent) {
  return (
    <main id="main" className="relative flex min-h-dvh flex-col overflow-hidden">
      <Image
        src={background.src}
        alt={background.alt}
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className="object-cover grayscale contrast-110"
        style={{ objectPosition: background.position }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/80" />

      <Container className="relative flex flex-1 flex-col justify-center gap-5.5 py-10 md:py-16">
        {/* Logo sits above the row so the offer card centers on the text, not the logo. */}
        <Image src={logo} alt="Brothers Gym" sizes="96px" className="size-20 md:size-24" />
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_560px]">
            <p className="type-eyebrow text-nickel">{eyebrow}</p>
            <h1 className="type-display text-display-xl">
              {headingLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < headingLines.length - 1 && " "}
                </span>
              ))}
            </h1>
            <p className="max-w-140 text-lg leading-[1.55] text-ivory-muted md:text-xl">{body}</p>
            <MarkerNote>{markerNote}</MarkerNote>
          </div>
  
          <div className="flex flex-col gap-3.5 rounded-card bg-ivory p-6 text-black [--focus-ring:var(--color-black)] sm:p-7 lg:max-w-100 lg:flex-[0_0_400px]">
            <LimitedTag>{offer.tag}</LimitedTag>
            <p className="type-display text-8xl leading-[0.85]">
              <span className="sr-only">
                ${offer.priceUsd} per {offer.period === "mo" ? "month" : offer.period}
              </span>
              <span aria-hidden="true">
                ${offer.priceUsd}
                <span className="text-[2rem]">/{offer.period}</span>
              </span>
            </p>
            <p className="text-base leading-normal">{offer.blurb}</p>
            <a
              href={offer.cta.href}
              {...newTab(offer.cta.href)}
              className="type-button flex min-h-14 w-full items-center justify-center rounded-full bg-fairway px-4 text-center text-2xl leading-none text-ivory no-underline transition-[color,background-color] hover:bg-fairway/85"
            >
              {offer.cta.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={offer.dayPass.href}
              {...newTab(offer.dayPass.href)}
              className="type-label inline-flex min-h-11 items-center justify-center self-center text-black underline underline-offset-4 hover:text-fairway"
            >
              {offer.dayPass.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Container>

      <footer className="relative border-t border-line">
        <Container className="type-label flex flex-col gap-2 py-5 text-nickel md:flex-row md:items-center md:justify-between">
          <p>{contact.label}</p>
          <ul className="flex flex-wrap gap-x-5">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...newTab(link.href)}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ivory"
                >
                  {link.label}
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </footer>
    </main>
  );
}
