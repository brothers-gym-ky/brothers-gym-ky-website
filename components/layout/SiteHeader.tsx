import Image from "next/image";
import NextLink from "next/link";
import type { Link } from "@/content/types";
import logo from "@/public/images/logo-ivory.png";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

type SiteHeaderProps = {
  siteName: string;
  nav: Link[];
  cta: { label: string; shortLabel: string; href: string };
  login: Link;
};

export function SiteHeader({ siteName, nav, cta, login }: SiteHeaderProps) {
  return (
    <header className="relative">
      <Container className="flex items-center justify-between gap-3 py-3 lg:gap-4 lg:py-4.5">
        <NextLink
          href="/"
          className="flex min-h-11 shrink-0 items-center gap-2.5 no-underline lg:gap-3.5"
        >
          {/* Logo is decorative; the wordmark next to it is the link text. */}
          <Image
            src={logo}
            alt=""
            className="size-11 object-contain lg:size-14"
            sizes="56px"
            loading="eager"
          />
          <span className="type-display text-2xl tracking-wordmark lg:text-[1.875rem]">
            {siteName}
          </span>
        </NextLink>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="type-button flex items-center gap-6.5 text-xl">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center no-underline hover:text-nickel"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Button href={cta.href} size="sm">
                {cta.label}
              </Button>
            </li>
          </ul>
        </nav>

        {/* Below lg: short Join pill stays visible next to the menu button. */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button href={cta.href} size="sm">
            {cta.shortLabel}
          </Button>
          <MobileMenu nav={nav} cta={cta} login={login} />
        </div>
      </Container>
    </header>
  );
}
