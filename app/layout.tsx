import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { headerCta } from "@/content/home";
import {
  footer,
  mainNav,
  memberLogin,
  site,
  utilityBar,
} from "@/content/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | 24/7 strength gym in downtown Paducah, KY`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#0F100E", // black token
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="type-button sr-only z-50 rounded-full bg-fairway px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <UtilityBar
          location={utilityBar.location}
          perks={utilityBar.perks}
          login={memberLogin}
        />
        <SiteHeader
          siteName={site.name}
          nav={mainNav}
          cta={headerCta}
          login={memberLogin}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter tagline={footer.tagline} links={footer.links} />
      </body>
    </html>
  );
}
