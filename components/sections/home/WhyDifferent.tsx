import type { WhyDifferentContent } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyDifferent({ heading, items }: WhyDifferentContent) {
  return (
    <Section labelledBy="why-heading" className="flex flex-col gap-9 py-16 md:py-22">
      <SectionHeading id="why-heading" lines={heading} />
      {/* Two columns even on phones: eight stacked rows ran over 1.5 screens.
          Every cell is the same width (equal
          columns, no gap, padding inside the cell). On desktop every row is the
          same height (auto-rows-fr sizes all rows to the tallest); on phones the
          long Strength text would leave big gaps, so rows size to their content. */}
      <ul className="grid grid-cols-2 border-t-2 border-nickel lg:auto-rows-fr lg:grid-cols-4">
        {items.map((item) => (
          <li
            key={item.stat}
            className="flex flex-col gap-1.5 border-b border-line py-5 pr-4 sm:gap-2 sm:pr-6 md:py-6"
          >
            <h3 className="type-display text-[1.75rem] leading-heading text-fairway-light sm:text-[2.25rem] md:text-[2.75rem]">
              {item.stat}
            </h3>
            <p className="text-base leading-normal text-ivory-muted sm:text-[1.0625rem]">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
