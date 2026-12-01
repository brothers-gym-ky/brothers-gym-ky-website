import type { PlaceholderImage } from "@/content/types";

type ImagePlaceholderProps = {
  image: PlaceholderImage;
  /** Fill the positioned parent instead of sizing by aspect ratio. */
  fill?: boolean;
  /** Dashed card frame. Turn off for full-bleed backgrounds. */
  framed?: boolean;
  className?: string;
};

/**
 * Stand-in for a photo we don't have yet. Shows the TODO and the size to
 * request (see docs/image-requests.md) so it can't ship unnoticed.
 */
export function ImagePlaceholder({
  image,
  fill = false,
  framed = true,
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role={image.alt ? "img" : undefined}
      aria-label={image.alt || undefined}
      aria-hidden={image.alt ? undefined : true}
      data-todo="image"
      style={fill ? undefined : { aspectRatio: `${image.width} / ${image.height}` }}
      className={[
        "flex items-end justify-end overflow-hidden bg-surface p-3",
        fill ? "absolute inset-0" : "w-full",
        framed ? "rounded-card border-2 border-dashed border-line-strong" : "",
        className,
      ].join(" ")}
    >
      <span className="type-label text-nickel">
        [TODO: {image.todo} · {image.width} × {image.height}]
      </span>
    </div>
  );
}
