import type { JoinBandContent } from "@/content/types";
import { NewTabNote, newTabProps } from "./newTab";
import { PlanCard } from "./PlanCard";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

/** Closing section on inner pages, so every page has an obvious way to join. */
export function JoinBand({ eyebrow, heading, body, plan, links }: JoinBandContent) {
  return (
    <Section
      labelledBy="join-heading"
      tone="surface"
      className="flex flex-col gap-10 py-16 md:py-24 lg:flex-row lg:items-center lg:gap-14"
    >
      <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_560px]">
        <SectionHeading id="join-heading" eyebrow={eyebrow} lines={heading} size="md" />
        <p className="text-lg leading-relaxed text-ivory-muted md:text-[1.1875rem]">{body}</p>
        <ul className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...newTabProps(link.href)}
                className="inline-flex min-h-11 items-center text-[1.0625rem] font-semibold underline underline-offset-4 hover:no-underline"
              >
                {link.label}
                <NewTabNote href={link.href} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col lg:max-w-105 lg:flex-[1_1_380px]">
        <PlanCard plan={plan} />
      </div>
    </Section>
  );
}
