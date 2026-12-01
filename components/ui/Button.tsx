import type { ReactNode } from "react";

type BaseProps = {
  href: string;
  children: ReactNode;
  /** Stretch to the full width of the parent. */
  block?: boolean;
  /** Less side padding, for tight spots like the mobile header. */
  tight?: boolean;
  className?: string;
  onClick?: () => void;
};

// CLAUDE.md: primary buttons are at least 52px tall, so "sm" (44px) is
// only allowed on secondary buttons. The type enforces it.
type ButtonProps = BaseProps &
  (
    | { variant?: "primary"; size?: "md" | "lg" }
    | { variant: "secondary" | "secondary-muted"; size?: "sm" | "md" | "lg" }
  );

const variants = {
  primary: "bg-fairway text-ivory hover:bg-fairway/85",
  secondary: "border-2 border-ivory text-ivory hover:bg-ivory hover:text-black",
  "secondary-muted":
    "border-2 border-nickel text-nickel hover:bg-nickel hover:text-black",
} as const;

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
  tight = false,
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={[
        "type-button inline-flex items-center justify-center rounded-full text-center leading-none no-underline",
        // Not transition-colors: that also animates outline-color, so the focus
        // ring would fade in from the wrong color on light cards.
        "transition-[color,background-color,border-color]",
        variants[variant],
        sizes[size].box,
        // Full-width buttons need less side padding so long labels stay on one line.
        block ? "flex w-full px-4" : tight ? "px-4" : sizes[size].pad,
        className,
      ].join(" ")}
    >
      {children}
    </a>
  );
}
