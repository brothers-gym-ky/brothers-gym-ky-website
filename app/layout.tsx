import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { ComingSoon } from "@/components/coming-soon/ComingSoon";
import { comingSoon, comingSoonPage } from "@/content/coming-soon";
import { headerCta } from "@/content/home";
import {
  footer,
  mainNav,
  memberLogin,
  site,
  utilityBar,
} from "@/content/site";
import { ogImage } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";
import { fontVariables } from "./fonts";
import "./globals.css";

const defaultTitle = `${site.name} | 24/7 strength gym in downtown Paducah, KY`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    url: "/",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0F100E", // black token
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // TEMPORARY: every route shows the "under construction" page until launch.
  // See content/coming-soon.ts.
  if (comingSoon) {
    return (
      <html lang="en" className={fontVariables}>
        <body>
          <ComingSoon {...comingSoonPage} />
        </body>
      </html>
    );
  }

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
