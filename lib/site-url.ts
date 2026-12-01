/**
 * The public origin of the site, from the SITE_URL env var
 * (for example https://brothersgymky.com). Used for canonical URLs,
 * Open Graph, the sitemap, robots.txt, and JSON-LD.
 *
 * Netlify sets CONTEXT=production on production deploys. A missing SITE_URL
 * there fails the build instead of shipping localhost canonical URLs.
 */
function resolveSiteUrl(): URL {
  const raw = process.env.SITE_URL;
  if (raw) return new URL(raw);
  if (process.env.CONTEXT === "production") {
    throw new Error(
      "SITE_URL is not set. Add it in Netlify: Site configuration > Environment variables.",
    );
  }
  return new URL("http://localhost:3000");
}

export const siteUrl = resolveSiteUrl();

/** Absolute URL for a path on this site. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
