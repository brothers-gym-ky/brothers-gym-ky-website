/**
 * Outside sites (GymMaster, partners, socials, maps) open in a new tab.
 * Decided from the URL, so a new outbound link can't forget to opt in.
 * On-site paths, #anchors, and tel: links stay in the same tab.
 */
export function isOutbound(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function newTabProps(href: string) {
  return isOutbound(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** Tells screen reader users the link opens a new tab. Renders nothing for on-site links. */
export function NewTabNote({ href }: { href: string }) {
  if (!isOutbound(href)) return null;
  return <span className="sr-only"> (opens in a new tab)</span>;
}
