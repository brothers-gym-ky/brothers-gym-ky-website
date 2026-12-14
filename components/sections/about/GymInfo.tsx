import type { GymInfoContent } from "@/content/about";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GymInfo({ id, heading, rules }: GymInfoContent) {
  // Desktop: two columns under the heading, numbered down the first column then
  // the second (column flow), so the order still reads 01, 02, 03 top to bottom.
  const rows = Math.ceil(rules.length / 2);

  return (
    <Section
      id={id}
      labelledBy="gym-info-heading"
      tone="surface"
      className="flex flex-col gap-8 py-16 md:py-24"
    >
      <SectionHeading id="gym-info-heading" lines={heading} size="md" />
      <ol
        className="lg:grid lg:grid-flow-col lg:grid-cols-2 lg:gap-x-14"
        style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
      >
        {rules.map((rule, i) => (
          <li
            key={rule}
            className={`grid grid-cols-[3.5rem_1fr] items-baseline gap-3 border-t border-line py-4.5 text-lg last:border-b ${
              i === rows - 1 ? "lg:border-b" : ""
            }`}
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
