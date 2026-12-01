import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  /** id of the heading that names this section. */
  labelledBy: string;
  id?: string;
  tone?: "black" | "surface" | "fairway";
  borderTop?: boolean;
  /** Classes for the inner container (layout and padding). */
  className?: string;
};

const tones = {
  black: "",
  surface: "bg-surface",
  fairway: "bg-fairway",
} as const;

export function Section({
  children,
  labelledBy,
  id,
  tone = "black",
  borderTop = false,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} ${borderTop ? "border-t border-line" : ""}`}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}
