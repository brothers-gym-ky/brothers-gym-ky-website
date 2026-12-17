import type { FaqContent } from "@/content/about";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Native <details> disclosures: keyboard and screen reader support with no client JS.
 * A shared `name` makes them an exclusive accordion: opening one closes the others.
 */
export function Faq({ id, heading, items }: FaqContent) {
  return (
    <Section id={id} labelledBy="faq-heading" className="flex flex-col gap-8 py-16 md:py-24">
      <SectionHeading id="faq-heading" lines={heading} size="md" />
      <div className="border-b border-line">
        {items.map((item) => (
          <details key={item.question} name={id} className="group border-t border-line">
            <summary className="type-button flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.375rem] leading-tight [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="text-3xl leading-none text-fairway-light group-open:rotate-45 transition-transform"
              >
                +
              </span>
            </summary>
            <div className="flex max-w-3xl flex-col gap-1 pb-5">
              <p className="text-[1.0625rem] leading-relaxed text-ivory-muted">{item.answer}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  {...newTabProps(item.link.href)}
                  className="inline-flex min-h-11 items-center self-start text-[1.0625rem] font-semibold underline underline-offset-4 hover:no-underline"
                >
                  {item.link.label}
                  <NewTabNote href={item.link.href} />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
