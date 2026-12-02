# TODO

Everything still open on the site, in one place. Check items off as they're done.

To find any placeholders this list missed:
`grep -rn "TODO" --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.git .`

## Before launch

These block a real launch: visitors would hit dead links or a placeholder.

### Links (all in `content/site.ts`, `links`)

GymMaster (portal: `https://brothersgymky.gymmasteronline.com`):

Three membership types are sold to the public, each its own type in GymMaster: **Standard**, **Founders**, and **Day Pass**. Each type has its own "Buy Online" link (`signup_url` in the API spec, `docs/gymmaster-openapi.json`), described as the link to "use for a Join button on a club website." Two ways to get them:

- In GymMaster admin, open each membership type and copy its Buy Online link.
- Or from the API: `GET https://brothersgymky.gymmasteronline.com/v4/m/club/membership` lists them with their `signup_url`, no login needed. **As of 2026-12-02 it returns an empty list** (API v4 is on, but no type shows as sold online).
- [ ] **In GymMaster, mark Standard, Founders, and Day Pass as available for online signup.** Until then the API lists none of them, and the portal's Buy Online links may not work either.

- [ ] `join`: Standard membership's Buy Online link. https://brothersgymky.gymmasteronline.com/portal/membership/1a08933c659d8287609c16fed3bc1845
- [ ] `joinFounding`: Founders membership's Buy Online link. https://brothersgymky.gymmasteronline.com/portal/membership/0b1d03ed669b7e9a146103b89d61beec
- [ ] `dayPass`: Day Pass membership's Buy Online link. https://brothersgymky.gymmasteronline.com/portal/membership/8de1f1ea91fa731b9697aeac8f4d6aea
- [x] `login`: `https://brothersgymky.gymmasteronline.com/portal/login`
- [x] `partnerEnquiry`: `https://brothersgymky.gymmasteronline.com/portal/enquiry`, the portal's general enquiry form. Later via API: `POST /v4/m/signup/prospect` with the `CONTACT_US` form.
- [x] `cancel`: the member portal login. Online cancellation is on in GymMaster; there's no public cancel page because a member has to log in first. Later via API: `POST /v4/m/member/{id}/membership/{membershipid}/cancel`.

Other:

- [ ] `directions`: Google Maps directions URL for 1034 Broadway https://www.google.com/maps/dir//1034+Broadway+St,+Paducah,+KY+42001/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x887a105af785b6cb:0x6178a1397490bced?sa=X&ved=1t:707&ictx=111
- [ ] `instagram`: Instagram profile URL https://www.instagram.com/brothersgymky/
- [ ] `facebook`: Facebook page URL https://www.facebook.com/BrothersGymKY
- [ ] `starks`: Starks Sports Training URL ("See training options") https://starkssportstraining.com/
- [ ] `pureDrive`: Pure Drive Golf Performance simulator booking URL ("Book the simulator") https://puredriveky.com/

### Pages that don't exist yet

Linked from the nav and footer; currently `[TODO]` links. Build each route once there's real content.

- [ ] About (also the "Read our story" button): `links.about`
- [ ] Training: `links.training`
- [ ] Privacy: `links.privacy`

### Photos

Full specs and how to send them: [`docs/image-requests.md`](docs/image-requests.md).

- [x] **Hero background**: using `inside.jpg` (the rack row). It's a 1200 × 1600 portrait phone shot, fine behind the dark overlay. A wide, high-res gym-floor shot would still be an upgrade (see Nice to have).
- [x] **Brothers photo**: `brothers-sidewalk.jpg`, cropped from `brothersundersign2.JPG` to just the three brothers. The old `brothers.jpg` (with the kids, no permission) is removed from the site. It's still in git history.
- [ ] **Partner logos**: on the site now, recoloured to ivory from logos found online (`public/images/partners/`). Confirm Starks and Pure Drive are OK with it, and ask each for an official logo file (SVG ideally). Pure Drive's is only 252 × 200.

### Deploy

- [x] Set `SITE_URL` in Netlify (Site configuration > Environment variables), e.g. `https://yourdomain.com`. **Production builds fail without it, on purpose.** It drives the canonical URL, Open Graph tags, sitemap, robots.txt, and JSON-LD.

### Facts to confirm

- [ ] **Map coordinates** (`content/site.ts`, `site.geo`): from OpenStreetMap, which has two points for 1034 Broadway about 75m apart. Check against the Google Maps pin. @37.0831435,-88.6067907

## Happens automatically once the above is done

- Social links in search results (JSON-LD `sameAs`) appear once `instagram` and `facebook` are real URLs.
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
- [ ] **Simplified favicon mark** (just "GYM" or the bull): the full circular logo is hard to read at 16 to 32px.
- [x] **Unused photos**: `inside.jpg` is the hero, `sign.jpg` is in the Visit section.
- [ ] **About page photo**: `exterior-before.jpg` (the building before the reno, cropped from `bgymexteriormarketing.jpg`) is saved for the About page.
- [ ] **Bigger hero photo**: a landscape gym-floor shot, 2880 × 1620 minimum, would look sharper than the current 1200px-wide one.
- [ ] **Future page photos**: sauna and locker rooms, training area, member events (see `docs/image-requests.md`).
- [ ] **Real-device check before launch**: VoiceOver on an iPhone, and a Lighthouse run on the live Netlify URL.
- [ ] **Lighthouse suggestions** (scores are already 100): about 28 KB unused and 14 KB legacy JavaScript from Next.js, and a 6.6 KB render-blocking stylesheet. Not worth chasing unless scores drop.
