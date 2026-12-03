import Image from "next/image";
import type { PartnersContent } from "@/content/training";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";
import { Section } from "@/components/ui/Section";

export function Partners({ heading, partners }: PartnersContent) {
  return (
    <Section
      labelledBy="partners-heading"
      tone="fairway"
      className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 md:py-18"
    >
      <h2 id="partners-heading" className="sr-only">
        {heading}
      </h2>
      {partners.map((partner) => (
        <div key={partner.name} className="flex flex-col gap-2.5">
          {/* Decorative: the partner's name is the heading right below. */}
          <Image
            src={partner.logo}
            alt=""
            sizes="240px"
            className="mb-3 h-16 w-auto max-w-60 self-start object-contain object-left"
          />
          <p className="type-label text-fairway-tint">{partner.eyebrow}</p>
          <h3 className="type-display text-[2.5rem] leading-[0.95]">{partner.name}</h3>
          <p className="text-[1.0625rem] leading-[1.55]">{partner.body}</p>
          <a
            href={partner.cta.href}
            {...newTabProps(partner.cta.href)}
            className="inline-flex min-h-11 items-center self-start text-[1.0625rem] font-semibold underline underline-offset-4 hover:no-underline"
          >
            {partner.cta.label}
            <NewTabNote href={partner.cta.href} />
          </a>
          {partner.socials.length > 0 && (
            <ul className="type-label flex flex-wrap gap-x-5 text-fairway-tint">
              {partner.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...newTabProps(social.href)}
                    className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ivory"
                  >
                    {/* "Instagram" alone is ambiguous with two partners on the page. */}
                    <span className="sr-only">{partner.name} on </span>
                    {social.label}
                    <NewTabNote href={social.href} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </Section>
  );
}
