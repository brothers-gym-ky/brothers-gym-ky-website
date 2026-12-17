import type { Metadata } from "next";
import { Partners } from "@/components/sections/training/Partners";
import { TrainingIntro } from "@/components/sections/training/TrainingIntro";
import { JoinBand } from "@/components/ui/JoinBand";
import { links } from "@/content/site";
import { partners, trainingIntro, trainingJoin, trainingMeta } from "@/content/training";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...trainingMeta, path: links.training });

export default function TrainingPage() {
  return (
    <>
      <TrainingIntro {...trainingIntro} />
      <Partners {...partners} />
      <JoinBand {...trainingJoin} />
    </>
  );
}
