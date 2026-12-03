import type { Link } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";

type UtilityBarProps = {
  location: string;
  perks: string;
  login: Link;
};

/**
 * Mobile: location and hours stack on two short lines; member login moves
 * into the menu so this bar never wraps awkwardly at 375px.
 */
export function UtilityBar({ location, perks, login }: UtilityBarProps) {
  return (
    <div className="border-b border-line">
      <Container className="type-label flex flex-col gap-1 py-2.5 text-nickel md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6 lg:py-0">
        <span>{location}</span>
        <span>{perks}</span>
        <a
          href={login.href}
          {...newTabProps(login.href)}
          className="hidden min-h-11 items-center underline-offset-4 hover:text-ivory hover:underline lg:inline-flex"
        >
          {login.label}
          <NewTabNote href={login.href} />
        </a>
      </Container>
    </div>
  );
}
