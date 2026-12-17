import type { MetadataRoute } from "next";
import { links } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl(links.about), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl(links.training), changeFrequency: "monthly", priority: 0.7 },
  ];
}
