import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { BeforePhoto } from "@/components/sections/about/BeforePhoto";
import { Faq } from "@/components/sections/about/Faq";
import { GymInfo } from "@/components/sections/about/GymInfo";
import { Location } from "@/components/sections/about/Location";
import { JoinBand } from "@/components/ui/JoinBand";
import {
  aboutHero,
  aboutJoin,
  aboutMeta,
  beforePhoto,
  faq,
  gymInfo,
  location,
} from "@/content/about";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...aboutMeta, path: links.about });

export default function AboutPage() {
  return (
    <>
      <AboutHero {...aboutHero} />
      <BeforePhoto {...beforePhoto} />
      <GymInfo {...gymInfo} />
      <Faq {...faq} />
      <Location {...location} />
      <JoinBand {...aboutJoin} />
    </>
  );
}
