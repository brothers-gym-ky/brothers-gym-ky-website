import Image from "next/image";
import { isPlaceholder, type ImageSlot } from "@/content/types";
import { ImagePlaceholder } from "./ImagePlaceholder";

type ContentImageProps = {
  image: ImageSlot;
  /** next/image sizes hint for the rendered width. */
  sizes: string;
  /** Sizing for the frame, e.g. "aspect-4/5 lg:h-140". */
  className?: string;
  children?: React.ReactNode;
};

/**
 * A rounded photo that fills a sized frame, or a TODO placeholder when the
 * photo hasn't arrived. Children render on top (e.g. a marker sticker).
 */
export function ContentImage({
  image,
  sizes,
  className = "",
  children,
}: ContentImageProps) {
  return (
    <div className={`relative w-full overflow-hidden rounded-card ${className}`}>
      {isPlaceholder(image) ? (
        <ImagePlaceholder image={image} fill />
      ) : (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      )}
      {children}
    </div>
  );
}
