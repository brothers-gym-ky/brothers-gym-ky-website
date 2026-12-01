import type { ReactNode } from "react";

type MarkerNoteProps = {
  children: ReactNode;
  /** "plain" sits on dark backgrounds; "sticker" is an ivory label over a photo. */
  variant?: "plain" | "sticker";
  className?: string;
};

/** Permanent Marker. Only for the two lines named in CLAUDE.md. */
export function MarkerNote({
  children,
  variant = "plain",
  className = "",
}: MarkerNoteProps) {
  const look =
    variant === "sticker"
      ? "bg-ivory px-3 py-1 text-black -rotate-3 whitespace-nowrap text-lg sm:text-[1.375rem]"
      : "text-ivory -rotate-2 text-[1.3125rem]";
  return (
    <p className={`font-marker inline-block self-start ${look} ${className}`}>
      {children}
    </p>
  );
}
