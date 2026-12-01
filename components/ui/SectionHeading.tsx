type SectionHeadingProps = {
  id: string;
  /** One string, or several to force line breaks. */
  lines: string | string[];
  eyebrow?: string;
  size?: "lg" | "md" | "address";
  className?: string;
};

const sizes = {
  lg: "text-display-lg leading-heading",
  md: "text-display-md leading-heading",
  address: "text-display-address leading-display",
} as const;

export function SectionHeading({
  id,
  lines,
  eyebrow,
  size = "lg",
  className = "",
}: SectionHeadingProps) {
  const parts = Array.isArray(lines) ? lines : [lines];
  const heading = (
    <h2 id={id} className={`type-display ${sizes[size]}`}>
      {parts.map((line, i) => (
        <span key={line} className="block">
          {line}
          {i < parts.length - 1 && " "}
        </span>
      ))}
    </h2>
  );

  if (!eyebrow) return <div className={className}>{heading}</div>;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <p className="type-eyebrow text-nickel">{eyebrow}</p>
      {heading}
    </div>
  );
}
