import type { BoringStuffContent } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BoringStuff({ heading, subhead, items }: BoringStuffContent) {
  return (
    <Section
      labelledBy="boring-heading"
      className="flex flex-col gap-10 py-16 md:py-24 lg:flex-row lg:gap-12"
    >
      <div className="flex min-w-0 flex-col gap-2.5 lg:flex-[1_1_300px]">
        <SectionHeading id="boring-heading" lines={heading} size="md" />
        <p className="text-lg text-nickel">{subhead}</p>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-7 md:grid-cols-3 lg:flex-[2_1_560px]">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-2.5">
            <h3 className="type-eyebrow text-fairway-light">{item.label}</h3>
            <p className="text-[1.0625rem] leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
