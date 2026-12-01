import type { ReactNode } from "react";

/** The one and only use of rust. */
export function LimitedTag({ children }: { children: ReactNode }) {
  return (
    <span className="type-label self-start bg-rust px-2.5 py-1 text-ivory">
      {children}
    </span>
  );
}
