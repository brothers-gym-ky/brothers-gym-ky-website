import type { GymInfoContent } from "@/content/about";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GymInfo({ id, heading, rules }: GymInfoContent) {
  return (
    <Section
      id={id}
      labelledBy="gym-info-heading"
      tone="surface"
      className="flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:gap-14"
    >
      <div className="min-w-0 lg:flex-[1_1_480px]">
        <SectionHeading id="gym-info-heading" lines={heading} size="md" />
      </div>
      <ol className="min-w-0 border-b border-line lg:flex-[1_1_520px]">
        {rules.map((rule, i) => (
          <li
            key={rule}
            className="grid grid-cols-[3.5rem_1fr] items-baseline gap-3 border-t border-line py-4.5 text-lg"
          >
            <span aria-hidden="true" className="type-display text-[2rem] leading-none text-fairway-light">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
