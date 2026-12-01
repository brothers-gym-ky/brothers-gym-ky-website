# TODO

Everything still open on the site, in one place. Check items off as they're done.

To find any placeholders this list missed:
`grep -rn "TODO" --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.git .`

## Before launch

These block a real launch: visitors would hit dead links or a placeholder.

### Links (all in `content/site.ts`, `links`)

GymMaster:
- [ ] `join`: join / signup URL
- [ ] `joinFounding`: founding member signup. **Question:** is this its own GymMaster link, or the same as `join`? Until confirmed it matches `join`.
- [ ] `dayPass`: day pass purchase URL
- [ ] `login`: member login URL
- [ ] `partnerEnquiry`: community partner enquiry form URL
- [ ] `cancel`: cancel membership URL (the site promises "Cancel online, no phone call")

Other:
- [ ] `directions`: Google Maps directions URL for 1034 Broadway
- [ ] `instagram`: Instagram profile URL
- [ ] `facebook`: Facebook page URL
- [ ] `starks`: Starks Sports Training URL ("See training options")
- [ ] `pureDrive`: Pure Drive Golf Performance simulator booking URL ("Book the simulator")

### Pages that don't exist yet

Linked from the nav and footer; currently `[TODO]` links. Build each route once there's real content.
- [ ] About (also the "Read our story" button): `links.about`
- [ ] Training: `links.training`
- [ ] Privacy: `links.privacy`

### Photos

Full specs and how to send them: [`docs/image-requests.md`](docs/image-requests.md).
- [ ] **Hero background**: landscape gym-floor photo, 2880 × 1620 minimum. Placeholder on the site now (`content/home.ts`, `hero.image`).

### Deploy

- [ ] Set `SITE_URL` in Netlify (Site configuration > Environment variables), e.g. `https://yourdomain.com`. **Production builds fail without it, on purpose.** It drives the canonical URL, Open Graph tags, sitemap, robots.txt, and JSON-LD.

### Facts to confirm

- [ ] **Map coordinates** (`content/site.ts`, `site.geo`): from OpenStreetMap, which has two points for 1034 Broadway about 75m apart. Check against the Google Maps pin.

## Happens automatically once the above is done

- Social links in search results (JSON-LD `sameAs`) appear once `instagram` and `facebook` are real URLs.
- If the address, hours, or tagline change, run `npm run og-image` to rebuild the share image.

## Nice to have

- [ ] **Logo as SVG**: sharper everywhere, and removes a small Lighthouse image warning.
- [ ] **Simplified favicon mark** (just "GYM" or the bull): the full circular logo is hard to read at 16 to 32px.
- [ ] **Unused photos**: `sign.jpg` (only in the share image) and `inside.jpg` aren't on any page. Candidates for the Visit section or a future About page.
- [ ] **Future page photos**: sauna and locker rooms, training area, partner logos, member events (see `docs/image-requests.md`).
- [ ] **Real-device check before launch**: VoiceOver on an iPhone, and a Lighthouse run on the live Netlify URL.
- [ ] **Lighthouse suggestions** (scores are already 100): about 28 KB unused and 14 KB legacy JavaScript from Next.js, and a 6.6 KB render-blocking stylesheet. Not worth chasing unless scores drop.
