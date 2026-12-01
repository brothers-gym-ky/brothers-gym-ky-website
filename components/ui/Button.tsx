import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "secondary-muted";
  size?: "sm" | "md" | "lg";
  /** Stretch to the full width of the parent. */
  block?: boolean;
  className?: string;
  onClick?: () => void;
};

const variants = {
  primary: "bg-fairway text-ivory hover:bg-fairway/85",
  secondary: "border-2 border-ivory text-ivory hover:bg-ivory hover:text-black",
  "secondary-muted":
    "border-2 border-nickel text-nickel hover:bg-nickel hover:text-black",
} as const;

// Primary buttons hold the 52px minimum from CLAUDE.md. "sm" is the compact
// header pill (44px, still a full touch target).
const sizes = {
  sm: { box: "min-h-11 text-xl", pad: "px-5" },
  md: { box: "min-h-13 text-[1.3125rem]", pad: "px-6" },
  lg: { box: "min-h-14 text-2xl", pad: "px-7" },
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  block = false,
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={[
        "type-button inline-flex items-center justify-center rounded-full text-center leading-none no-underline transition-colors",
        variants[variant],
        sizes[size].box,
        // Full-width buttons need less side padding so long labels stay on one line.
        block ? "flex w-full px-4" : sizes[size].pad,
        className,
      ].join(" ")}
    >
      {children}
    </a>
  );
}
