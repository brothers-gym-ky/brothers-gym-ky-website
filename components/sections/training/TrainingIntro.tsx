import type { TrainingIntroContent } from "@/content/training";
import { Container } from "@/components/ui/Container";

export function TrainingIntro({ eyebrow, headingLines, body }: TrainingIntroContent) {
  return (
    <section aria-labelledby="training-heading" className="border-t border-line">
      <Container className="flex flex-col gap-5.5 py-14 md:py-20">
        <p className="type-eyebrow text-nickel">{eyebrow}</p>
        <h1 id="training-heading" className="type-display text-display-lg leading-display">
          {headingLines.map((line, i) => (
            <span key={line} className="block">
              {line}
              {i < headingLines.length - 1 && " "}
            </span>
          ))}
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-ivory-muted md:text-[1.1875rem]">
          {body}
        </p>
      </Container>
    </section>
  );
}
