# Brothers Gym website

Marketing site for Brothers Gym, a family-owned 24/7 strength gym at 1034 Broadway Street, Paducah, KY.
Membership, billing, and access live in GymMaster. This site is the public front door.

## Stack
- Next.js (App Router) + TypeScript, deployed on Netlify (Next.js runtime is auto-detected).
- Styling: Tailwind CSS with the design tokens below. No component library.
- Fonts via `next/font/google`: Big Shoulders Display (700/800/900), IBM Plex Sans (400/600), IBM Plex Mono (500), Permanent Marker (400, used in exactly two places).
- Images via `next/image`, source files in `public/images/`.

## Rendering rules
- Every page is statically rendered by default. Do not add `"use client"` unless a component needs browser state.
- No API routes yet. GymMaster integration lives in `lib/gymmaster/` when it arrives; pages never call GymMaster directly.
- All GymMaster URLs come from `content/site.ts` (`links.join`, `links.dayPass`, `links.login`, `links.partnerEnquiry`), never hardcoded in components.
- All copy, prices, hours, address, and features live in typed files under `content/`. Components receive data; they don't own copy.

## Design tokens
| Token | Hex | Use |
| --- | --- | --- |
| black | #0F100E | page background |
| surface | #1A1B18 | alternate section background |
| line | #2A2D27 | borders, dividers |
| ivory | #FAF7EB | text, light cards, logo |
| ivory-muted | #E8E4D6 | body text on dark |
| nickel | #B9B4A6 | labels, secondary buttons, meta text |
| fairway | #2E5339 | primary buttons, partners band |
| fairway-light | #6FA07C | green text on black (accent numbers, small headings) |
| rust | #9E3B24 | ONLY the "limited time" tag |

Do not use brass or gold. Black + green + gold reads as a flag; nickel replaced it on purpose.

## Type
- Display headings: Big Shoulders Display 900, uppercase, tight line-height (0.86 to 0.95).
- Buttons and card titles: Big Shoulders Display 800, uppercase, letter-spacing 0.06em.
- Labels and eyebrows: IBM Plex Mono 500, uppercase, 13 to 14px, letter-spacing 0.1 to 0.14em, nickel.
- Body: IBM Plex Sans 400, 16 to 20px, line-height 1.5 to 1.6.
- Permanent Marker: only "Marketing budget: $0. Good gym though." and "Our mom says we're special!"

## Components
- Primary button: fairway background, ivory text, pill shape, min-height 52px.
- Secondary button: 2px ivory or nickel border, transparent, pill.
- Cards: 8px radius. Light card = ivory background, black text.
- Touch targets at least 44px. Real `<a>` and `<button>` elements only.

## Quality bar
- Mobile first. Check every section at 375px wide.
- Lighthouse: Performance, Accessibility, Best Practices, SEO all 90+.
- Text contrast at least 4.5:1. Meaningful alt text on photos; decorative images get `alt=""`.
- No stock photos, no AI-generated images, no lorem ipsum. Missing content = an obvious `[TODO: ...]` placeholder.
- No em dashes in site copy.

## Reference
- `docs/brief.md`: business facts, voice, and required messages.
- `docs/reference/landing-mockup.dc.html`: the approved homepage mockup. Match its layout, copy, and colors. Its markup is a design tool format; rebuild it as clean components, don't copy its inline styles.

## Workflow
- Propose a plan before writing code for any multi-file change. Wait for approval.
- Small commits with clear messages. Run `npm run build` and `npm run lint` before saying a task is done.
