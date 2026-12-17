# TODO

What's still open on the site. Remove items once they're done.

To find placeholders this list missed:
`grep -rn "TODO" --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.git .`

## Before launch

### Waiting on the gym

- [ ] **Privacy page** (`links.privacy`): needs to cover signatures, photo IDs, and personal details stored in GymMaster. The footer link is hidden until the page exists; add it back to `footer.links` in `content/site.ts`.
- [ ] **Waiver in GymMaster**: is it written and attached to all three membership types (Standard, Founders, Day Pass)? GymMaster's Buy Online signup collects it, so the site needs no waiver code at launch. Check by running a test signup through each Buy Online link.
- [ ] **Waiver legal review**: the wording and e-signing should be checked by the gym's lawyer or insurer. The site only displays and collects; it shouldn't own the wording.
- [ ] **Signup form fields**: GymMaster's signup form requires a photo ID (`photo_id`) and has no date of birth field. Confirm both are intended: photo ID adds friction to a day pass, and a waiver for minors needs a date of birth (see [Waiver questions](#waiver-questions-for-the-gym)).
- [ ] **Pure Drive golf simulator**: the Training page says "Work on your swing in the on-site golf simulator" and links "Book the simulator" to Pure Drive's homepage. Their site (checked 2026-12-03) lists an address in Kevil and never mentions a simulator or Brothers Gym. Confirm the simulator is at Brothers Gym, or change the copy in `content/partners.ts`. If they have a public booking page, swap it into `links.pureDrive`.

### Waiting on partners

- [ ] **Partner logos**: the site shows Starks and Pure Drive logos recoloured to ivory from files found online (`public/images/partners/`). Confirm each partner is OK with that, and ask for official logo files (SVG ideally). Pure Drive's is only 252 × 200.

### Launch checks

- [ ] **Real device**: VoiceOver on an iPhone, and a look at every page at phone width.
- [ ] **Lighthouse on the live Netlify URL**: the Google Maps embed on About costs some Performance and Best Practices points (accepted). Next.js's own unused/legacy JavaScript warnings aren't worth chasing unless scores drop below 90.

## Waiver questions for the gym

Policy decisions. Most only matter once members sign on our site (see [Later](#later-on-site-signup-with-the-gymmaster-api)), but minors affects launch too.

- [ ] **Minors**: does the gym allow under-18s? If so: what ages, does a parent sign, is there a separate child waiver in GymMaster?
- [ ] **Who signs, and when?** Only people who join or buy a day pass, or also guests a member brings, or existing members who joined before waivers were online? Guests without a membership don't fit GymMaster's model (no membership, nothing to sign against).
- [ ] **Re-signing**: when the waiver text changes, do current members sign again? Does a day pass buyer sign every visit or once?
- [ ] **Default Questionnaire**: GymMaster has one questionnaire online ("Currently exercising?", signature off). Part of signup (a health or PAR-Q form), or ignore it?

## Nice to have

### From the designer

- [ ] **Clean bull file** for the favicon: the bull alone, SVG or 512 × 512 PNG on transparent. The icons are currently cropped from the Starks flyer (`bgymexteriormarketing.jpg`). Point `SOURCE` in `scripts/generate-icons.mjs` at the new file, set `CROP` to `null`, and run `npm run icons`.
- [ ] **Logo as SVG**: sharper everywhere, and removes a small Lighthouse image warning.

### Photos

Specs and how to send them: [`docs/image-requests.md`](docs/image-requests.md).

- [ ] **Bigger hero photo**: a landscape gym-floor shot, 2880 × 1620 minimum. The current `inside.jpg` is a 1200px-wide portrait.
- [ ] **More of the gym**: sauna and locker rooms, the training area, member events.

### Content

- [ ] **Meet the brothers** (About page): names and a line each, if the brothers want them on the site.

## Later: on-site signup with the GymMaster API

End goal: members join, pay, sign, and cancel without leaving the site. Notes from `docs/gymmaster-openapi.json` (Member API v4, turned on in GymMaster). Only signup, day pass, login, and cancel apply; classes, bookings, friends, chat, awards, and fitness don't.

- **It's beta.** GymMaster says not to use it in production yet, or be ready to update when it changes. Launch uses the portal links in `content/site.ts`.
- **Calling from the browser** is allowed only from the club's website (Settings > Club Details) and the "Other websites for API v4" list, https only, plus `http://localhost`. Add the Netlify preview URL there for staging. Otherwise calls go through our own server, in `lib/gymmaster/` per `CLAUDE.md`.
- **Payment provider** is CardPointe (from `GET /v4/m/club`). Build CardPointe's card iframe, not Stripe or Square.
- [ ] **No membership types in the API**: `GET /v4/m/club/membership` returned an empty list on 2026-12-02, though the Buy Online links work. Check each type's online signup / API visibility settings in GymMaster.

### Endpoints

- Plans and prices: `GET /club/membership` (no login). Could replace the hand-typed prices in `content/memberships.ts`.
- Join: `GET /signup/form/SIGNUP` (which fields the club requires), `POST /signup` (creates the member, returns a token and what's owed today), then payment.
- Day pass: a membership type, so the same flow as Join.
- Payment: `/member/{id}/payment/{ref}/start`, then `/cardpointe/charge` (card, tokenised in CardPointe's iframe) or `/cardpointe/ach/charge` (bank account), then `/confirm`. Card numbers never touch our code. May require a reCAPTCHA on a 403.
- Login: `POST /login`, `POST /logout`, `POST /password/request_reset`. Token lasts 30 days, sent in the `X-GM-AUTH` header.
- Cancel: `GET /membership/cancel/reason`, then `POST /member/{id}/membership/{membershipid}/cancel`. Check the API answers `cancelled` (not `requested`, which only files a request for staff).
- Partner enquiry: `GET /signup/form/CONTACT_US`, `POST /signup/prospect`.
- Fallback for anything we don't build: `GET /member/{id}/portal/link` and `/membership/{id}/cancel/link` give one-time links that sign the member straight into the portal.

### Waivers on the site

Waivers aren't standalone in GymMaster. They're **agreements attached to a membership type**, signed when someone takes that membership. Each type can carry required agreements, an age-based waiver (adult or child), and a contract, in that order.

1. `GET /membershiptype/{id}/agreement`: the agreements for the chosen type, each with a heading, its body as **HTML**, and points to tick or initial. Send the member token so their name fills into the text.
2. Show it with a checkbox or initials box per point, and a signature pad (`<canvas>`, a client component; the only one in the signup flow that needs `"use client"` besides payment).
3. `POST /member/{id}/signature` with the drawn image (`canvas.toDataURL()` works) and the `membershipid`.
4. `POST /member/{id}/membership/{membershipid}/agreement` records the agreement against that signature.
5. `GET /member/{id}/membership/{membershipid}/agreement` returns `agreed`. Use it to prompt logged-in members who haven't signed.

Open questions for the build:

- [ ] **Order**: create the member (`POST /signup`), then sign, then pay? Or sign before paying? The API allows either; decide what happens if someone signs up and closes the tab before signing.
- [ ] **Sanitise the agreement HTML** before rendering it; it comes from GymMaster, so treat it as untrusted.
- [ ] **Parent signature**: the API mentions a "parent signature" on agreements but gives no way to send one. Ask GymMaster support how a parent signs for a minor through v4 (only if minors are allowed).
- [ ] **Initials**: the API says some points need initials, but not how they're sent. Ask GymMaster support, or check whether our waiver uses initials at all.

## Maintenance

- **`SITE_URL`** must be set in Netlify (Site configuration > Environment variables). Production builds fail without it, on purpose: it drives the canonical URL, Open Graph tags, sitemap, robots.txt, and JSON-LD.
- **Share image**: if the address, hours, or tagline change, run `npm run og-image`.
- **Favicon**: if the bull source changes, run `npm run icons`.
- **Cancel stays low-key**: there's no "Cancel membership" button or footer link, on purpose. The About FAQ explains it and links to member login.
