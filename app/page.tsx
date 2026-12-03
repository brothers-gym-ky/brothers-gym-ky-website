import type { Metadata } from "next";
import { AboutTeaser } from "@/components/sections/home/AboutTeaser";
import { Hero } from "@/components/sections/home/Hero";
import { Inside } from "@/components/sections/home/Inside";
import { Rates } from "@/components/sections/home/Rates";
import { Visit } from "@/components/sections/home/Visit";
import { WhyDifferent } from "@/components/sections/home/WhyDifferent";
import { aboutTeaser, hero, inside, rates, visit, whyDifferent } from "@/content/home";
import { gymJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gymJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <Hero {...hero} />
      <WhyDifferent {...whyDifferent} />
      <Rates {...rates} />
      <Inside {...inside} />
      <AboutTeaser {...aboutTeaser} />
      <Visit {...visit} />
    </>
  );
}
