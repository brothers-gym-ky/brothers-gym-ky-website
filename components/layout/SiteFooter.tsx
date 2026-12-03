import type { Link } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";

type SiteFooterProps = {
  tagline: string[];
  links: Link[];
};

export function SiteFooter({ tagline, links }: SiteFooterProps) {
  return (
    <footer className="border-t border-line">
      <Container className="type-label flex flex-col gap-4 py-7 text-nickel md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6">
        <p>{tagline.join(" / ")}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...newTabProps(link.href)}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ivory"
                >
                  {link.label}
                  <NewTabNote href={link.href} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
