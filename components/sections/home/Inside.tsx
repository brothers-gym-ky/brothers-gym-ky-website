import type { InsideContent } from "@/content/home";
import { Section } from "@/components/ui/Section";

/**
 * "Old school + new school = the vibe", laid out as an equation.
 * Desktop: one row of cards with operators between. Mobile: the same, stacked.
 */
export function Inside({ heading, terms, result }: InsideContent) {
  const [first, second] = terms;
  return (
    <Section labelledBy="inside-heading" className="flex flex-col gap-8 py-16 md:py-24">
      <h2 id="inside-heading" className="type-eyebrow text-nickel">
        {heading}
      </h2>
      <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-5">
        <TermCard term={first} />
        <Operator symbol="+" spoken="plus" />
        <TermCard term={second} />
        <Operator symbol="=" spoken="equals" />
        <div className="flex items-center rounded-card bg-ivory px-6 py-8 text-black sm:px-7 lg:py-10">
          <p className="type-display text-[3rem] leading-heading md:text-[3.5rem]">{result}</p>
        </div>
      </div>
    </Section>
  );
}

function TermCard({ term }: { term: InsideContent["terms"][number] }) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-line-strong px-6 py-7 sm:px-7">
      <h3 className="flex flex-col gap-2">
        <span className="type-display text-[2.75rem] leading-heading md:text-[3.25rem]">
          {term.label}
        </span>{" "}
        <span className="type-button text-[1.375rem] tracking-normal text-fairway-light">
          {term.title}
        </span>
      </h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[1.0625rem] leading-[1.45] text-ivory-muted">
        {term.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Operator({ symbol, spoken }: { symbol: string; spoken: string }) {
  return (
    <p className="type-display flex items-center justify-center text-[3rem] leading-none text-fairway-light md:text-[4rem]">
      <span aria-hidden="true">{symbol}</span>
      <span className="sr-only">{spoken}</span>
    </p>
  );
}
