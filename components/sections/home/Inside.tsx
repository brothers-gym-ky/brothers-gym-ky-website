import type { InsideContent } from "@/content/home";
import { ContentImage } from "@/components/ui/ContentImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Inside({ eyebrow, heading, image, columns, kicker }: InsideContent) {
  return (
    <Section
      labelledBy="inside-heading"
      className="flex flex-col gap-10 py-16 md:py-24 lg:flex-row lg:items-stretch lg:gap-14"
    >
      <ContentImage
        image={image}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="aspect-4/3 md:aspect-3/2 lg:aspect-auto lg:min-h-130 lg:flex-[1_1_420px]"
      />
      <div className="flex min-w-0 flex-col justify-center gap-7 lg:flex-[1_1_520px]">
        <SectionHeading id="inside-heading" eyebrow={eyebrow} lines={heading} size="md" />
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h3 className="type-button text-[1.625rem] tracking-normal text-fairway-light">
                {col.title}
              </h3>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-[1.0625rem] leading-[1.45]">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="type-button text-[1.75rem] tracking-normal">{kicker}</p>
      </div>
    </Section>
  );
}
