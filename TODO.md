# TODO

Everything still open on the site, in one place. Check items off as they're done.

To find any placeholders this list missed:
`grep -rn "TODO" --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.git .`

## Before launch

These block a real launch: visitors would hit dead links or a placeholder.

### Links (URLs live in `content/site.ts`, `links`)

GymMaster (portal: `https://brothersgymky.gymmasteronline.com`):

Three membership types are sold to the public, each its own type in GymMaster: **Standard**, **Founders**, and **Day Pass**. Each type has its own "Buy Online" link (`signup_url` in the API spec, `docs/gymmaster-openapi.json`), described as the link to "use for a Join button on a club website." Two ways to get them:

- In GymMaster admin, open each membership type and copy its Buy Online link.
- Or from the API: `GET https://brothersgymky.gymmasteronline.com/v4/m/club/membership` lists them with their `signup_url`, no login needed. **As of 2026-12-02 it returns an empty list** (API v4 is on, but no type shows as sold online).
- [ ] **API still lists no membership types** (checked 2026-12-02). The Buy Online links below work, so this only matters for the in-site signup later. Check each type's online signup / API visibility settings in GymMaster.

- [x] `join`: Standard membership's Buy Online link.
- [x] `joinFounding`: Founders membership's Buy Online link.
- [x] `dayPass`: Day Pass membership's Buy Online link.
- [x] `login`: `https://brothersgymky.gymmasteronline.com/portal/login`
- [x] `partnerEnquiry`: `https://brothersgymky.gymmasteronline.com/portal/enquiry`, the portal's general enquiry form. Later via API: `POST /v4/m/signup/prospect` with the `CONTACT_US` form.
- [x] Cancel: no "Cancel membership" button or footer link, on purpose. The About FAQ ("How do I cancel?") explains it and links to member login; members cancel in the portal. Later via API: `POST /v4/m/member/{id}/membership/{membershipid}/cancel`.

Other:

- [x] `directions`: Google Maps directions to 1034 Broadway.
- [x] `instagram`: `@brothersgymky`.
- [x] `facebook`: `BrothersGymKY`.
- [x] `starks`: Starks Sports Training homepage ("See training options").
- [x] `pureDrive`: Pure Drive homepage ("Book the simulator"). Their `/m/bookings` page needs a login, so it can't be the link. If they have a public booking page, swap it in.

### Pages that don't exist yet

Linked from the nav and footer; currently `[TODO]` links. Build each route once there's real content.

- [x] About: `/about`. The brothers story, the boring stuff (access, parking, gym rules), FAQ, and location with a Google Maps embed. The homepage no longer has the Brothers or Boring Stuff sections.
- [x] Training: `/training`. The partners band moved here from the homepage, plus each partner's Instagram and Facebook.
- [ ] Privacy: `links.privacy`. The footer link is removed until the page exists; add it back to `footer.links` in `content/site.ts`.

### Photos

Full specs and how to send them: [`docs/image-requests.md`](docs/image-requests.md).

- [x] **Hero background**: using `inside.jpg` (the rack row). It's a 1200 × 1600 portrait phone shot, fine behind the dark overlay. A wide, high-res gym-floor shot would still be an upgrade (see Nice to have).
- [x] **Brothers photo**: the About hero uses `brothers-sign.jpg`, `brothersundersign.jpg` with its white border trimmed. `brothers-sidewalk.jpg` (cropped from `brothersundersign2.JPG`) is in the homepage About teaser. The old `brothers.jpg` (with the kids, no permission) is removed from the site. It's still in git history.
- [ ] **Partner logos**: on the site now, recoloured to ivory from logos found online (`public/images/partners/`). Confirm Starks and Pure Drive are OK with it, and ask each for an official logo file (SVG ideally). Pure Drive's is only 252 × 200.

### Deploy

- [x] Set `SITE_URL` in Netlify (Site configuration > Environment variables), e.g. `https://yourdomain.com`. **Production builds fail without it, on purpose.** It drives the canonical URL, Open Graph tags, sitemap, robots.txt, and JSON-LD.

### Facts to confirm

- [x] **Map coordinates** (`content/site.ts`, `site.geo`): now the Google Maps pin, 37.0831435, -88.6067907.
- [ ] **Pure Drive golf simulator**: the Training page says "Work on your swing in the on-site golf simulator" and the link says "Book the simulator", but Pure Drive's own site (checked 2026-12-03) lists an address in Kevil and never mentions a simulator or Brothers Gym. Confirm the simulator is at Brothers Gym, or change the copy in `content/partners.ts`.

## Happens automatically once the above is done

- If the address, hours, or tagline change, run `npm run og-image` to rebuild the share image.

## GymMaster API (end goal: members never leave the site)

Notes from `docs/gymmaster-openapi.json` (Member API v4). Only signup, day pass, login, and cancel apply; classes, bookings, friends, chat, awards, and fitness don't.

- **It's beta.** GymMaster says not to use it in production yet, or be ready to update when it changes. Fine for building against; launch with the portal links above.
- [x] **Turn it on:** Settings > Integrations > Member Portal API. On as of 2026-12-02.
- **Calling from the browser:** allowed only from the club's website (Settings > Club Details) and the "Other websites for API v4" list, https only, plus `http://localhost`. Add the Netlify preview URL there for staging. Otherwise calls go through our own server, which per `CLAUDE.md` lives in `lib/gymmaster/`.
- **Endpoints we'd use:**
  - Plans and prices: `GET /club/membership` (no login). Could replace the hand-typed prices in `content/memberships.ts`.
  - Join: `GET /signup/form/SIGNUP` (which fields the club requires), `POST /signup` (creates the member, returns a token and what's owed today), then payment.
  - Day pass: it's a membership type, so it's the same flow as Join.
  - Payment: `/member/{id}/payment/{ref}/start`, then `/cardpointe/charge` (card, tokenised in CardPointe's iframe) or `/cardpointe/ach/charge` (bank account), then `/confirm`. Card numbers never touch our code. May require a reCAPTCHA on a 403.
  - Login: `POST /login`, `POST /logout`, `POST /password/request_reset`. Token lasts 30 days, sent in the `X-GM-AUTH` header.
  - Cancel: `GET /membership/cancel/reason`, then `POST /member/{id}/membership/{membershipid}/cancel`. Online cancellation is on, but check the API answers `cancelled` (not `requested`, which only files a request for staff).
  - Partner enquiry: `GET /signup/form/CONTACT_US`, `POST /signup/prospect`.
  - Fallback for anything we don't build: `GET /member/{id}/portal/link` and `/membership/{id}/cancel/link` give one-time links that sign the member straight into the portal.
- [x] **Which payment provider does the club use?** CardPointe (from `GET /v4/m/club`). We build CardPointe's card iframe, not Stripe or Square.
- [ ] **The signup form requires a photo ID** (`photo_id` is REQUIRED in `GET /signup/form/SIGNUP`), and the form has no date of birth field. Confirm both are intended: photo ID adds friction to a day pass, and the waiver needs a date of birth to pick the minor's version (see Waivers).

## Waivers (members sign on the website)

How GymMaster does it (`docs/gymmaster-openapi.json`): waivers aren't standalone. They're **agreements attached to a membership type**, signed when someone takes that membership. Each type can carry its own required agreements, an age-based waiver (adult or child), and a contract, in that order.

**At launch (portal links):** if the waiver is attached to each membership type, GymMaster's own Buy Online signup collects it, so the site needs no waiver code yet.

- [ ] **Waiver text in GymMaster**: is it written and attached to all three types (Standard, Founders, Day Pass)? Check by running a test signup through each Buy Online link.
- [ ] **Legal review**: the waiver wording and e-signing should be checked by the gym's lawyer or insurer. The site only displays and collects; it shouldn't own the wording.
- [ ] **Minors**: does the gym allow under-18s? If so: what ages, does a parent sign, is there a separate child waiver in GymMaster? The API picks the child waiver from date of birth, but the signup form doesn't ask for it.
- [ ] **Who signs, and when?** Only people who join or buy a day pass, or also guests a member brings, or existing members who joined before waivers were online? Guests without a membership don't fit GymMaster's model (no membership, nothing to sign against).
- [ ] **Re-signing**: when the waiver text changes, do current members have to sign again? Does a day pass buyer sign every visit or once?
- [ ] **Default Questionnaire**: GymMaster has one questionnaire online ("Currently exercising?", signature off). Is it meant to be part of signup (a health or PAR-Q form), or can it be ignored?
- [ ] **Privacy page** (already a TODO above) must cover signatures, photo IDs, and personal details stored in GymMaster.

**Later (API, members never leave the site):**

1. `GET /membershiptype/{id}/agreement`: the agreements for the chosen type, each with a heading, its body as **HTML**, and points to tick or initial. Send the member token so their name fills into the text.
2. Show it with a checkbox or initials box per point, and a signature pad (`<canvas>`, a client component; the only one in the signup flow that needs `"use client"` besides payment).
3. `POST /member/{id}/signature` with the drawn image (`canvas.toDataURL()` works) and the `membershipid`.
4. `POST /member/{id}/membership/{membershipid}/agreement` records the agreement against that signature.
5. `GET /member/{id}/membership/{membershipid}/agreement` returns `agreed`. Use it to prompt logged-in members who haven't signed.

Open questions for the build:

- [ ] **Order**: signup creates the member first (`POST /signup`), then they sign, then they pay? Or sign before paying is required? The API allows either; decide what happens if someone signs up and closes the tab before signing.
- [ ] **Sanitise the agreement HTML** before rendering it; it comes from GymMaster, so treat it as untrusted.
- [ ] **Parent signature**: the API mentions a "parent signature" on agreements but gives no way to send one. Ask GymMaster support how a parent signs for a minor through v4 (only matters if minors are allowed).
- [ ] **Initials**: the API says some points need initials, but not how initials are sent. Ask GymMaster support, or check whether our waiver uses initials at all.

## Nice to have

- [ ] **Logo as SVG**: sharper everywhere, and removes a small Lighthouse image warning.
- [x] **Simplified favicon mark**: now the bull, ivory on a black circle (`app/icon.png` 32px, `app/apple-icon.png` 180px), built by `npm run icons`.
- [ ] **Clean bull file**: the icons are made from the bull cropped out of the Starks flyer (`bgymexteriormarketing.jpg`), thresholded and cleaned up. Ask the designer for the bull alone (SVG or 512 × 512 PNG), then point `SOURCE` in `scripts/generate-icons.mjs` at it, set `CROP` to `null`, and re-run `npm run icons`.
- [x] **Unused photos**: `inside.jpg` is the hero, `sign.jpg` is in the Visit section.
- [x] **About page photo**: `exterior-before.jpg` (the building before the reno) is the darkened background of the About page's Location section.
- [ ] **Meet the brothers** (About page, later): names and a line each, if the brothers want them on the site.
- [ ] **Bigger hero photo**: a landscape gym-floor shot, 2880 × 1620 minimum, would look sharper than the current 1200px-wide one.
- [ ] **Future page photos**: sauna and locker rooms, training area, member events (see `docs/image-requests.md`).
- [ ] **Real-device check before launch**: VoiceOver on an iPhone, and a Lighthouse run on the live Netlify URL.
- [ ] **Lighthouse suggestions** (scores are already 100): about 28 KB unused and 14 KB legacy JavaScript from Next.js, and a 6.6 KB render-blocking stylesheet. Not worth chasing unless scores drop.
