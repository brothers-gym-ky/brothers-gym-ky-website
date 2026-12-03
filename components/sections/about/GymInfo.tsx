import type { GymInfoContent } from "@/content/about";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GymInfo({ id, heading, subhead, items, rulesHeading, rules }: GymInfoContent) {
  return (
    <Section
      id={id}
      labelledBy="gym-info-heading"
      tone="surface"
      className="flex flex-col gap-12 py-16 md:py-24 lg:flex-row lg:gap-14"
    >
      <div className="flex min-w-0 flex-col gap-8 lg:flex-[1_1_480px]">
        <div className="flex flex-col gap-2.5">
          <SectionHeading id="gym-info-heading" lines={heading} size="md" />
          <p className="text-lg text-nickel">{subhead}</p>
        </div>
        <div className="flex flex-col gap-7">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col gap-2.5">
              <h3 className="type-eyebrow text-fairway-light">{item.label}</h3>
              <p className="text-[1.0625rem] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_520px]">
        <h3 className="type-eyebrow text-nickel">{rulesHeading}</h3>
        <ol className="border-b border-line">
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
      </div>
    </Section>
  );
}
