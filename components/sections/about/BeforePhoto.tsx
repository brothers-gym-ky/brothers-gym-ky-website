import type { BeforePhotoContent } from "@/content/about";
import { ContentImage } from "@/components/ui/ContentImage";
import { Container } from "@/components/ui/Container";

/** The building before the renovation. A photo with a caption, no section heading. */
export function BeforePhoto({ image, caption }: BeforePhotoContent) {
  return (
    <Container className="pb-16 md:pb-24">
      <figure className="flex flex-col gap-3">
        <ContentImage
          image={image}
          sizes="(min-width: 1280px) 1232px, 100vw"
          // Native ratio is about 2.4:1; a taller crop on phones keeps the building readable.
          className="aspect-16/9 sm:aspect-1105/455"
        />
        <figcaption className="type-label text-nickel">{caption}</figcaption>
      </figure>
    </Container>
  );
}
