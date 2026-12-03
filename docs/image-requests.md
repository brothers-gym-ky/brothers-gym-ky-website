# Photo requests

Rule: real photos only (no stock, no AI), and no photo is used twice on the site.
Anything missing gets a marked `[TODO]` placeholder at the right size until it arrives.

## How to send them

- Original files straight off the phone or camera (JPG or HEIC). No filters, no screenshots, no photos pulled from Instagram or Facebook (those are compressed).
- Shoot in good light. The site handles cropping, resizing, and the black-and-white treatment.
- If people are clearly identifiable, make sure they're OK being on the website.

## Homepage

| Slot | Status | Orientation | Minimum size | What we need |
| --- | --- | --- | --- | --- |
| Hero background | Using `inside.jpg` (1200 × 1600 portrait). An upgrade is welcome. | **Landscape** 16:9 | 2880 × 1620 | Wide shot of the gym floor: racks, iron, depth. It sits behind dark text at 24% visibility, so a busy, textured shot works. Shoot it level and wide. |
| "Yes, we're actually brothers" (moved to the About page hero) | Using `brothers-sign.jpg` (1162 × 2048, trimmed from `brothersundersign.jpg`) | Fills 4:5 on phones and desktop, 4:3 on tablets | 1600 on the long side | Have it. No kids without a parent's OK. |
| Visit / location | Using `sign.jpg` | Portrait 4:5 | 1600 on the long side | Have it. A parking lot shot would still help. |

## Site-wide

| Item | Status | Spec |
| --- | --- | --- |
| Logo | Have `logo-ivory.png` (552 × 547) | An **SVG** (vector) version if the designer has one. Ivory on transparent, plus a dark version. |
| Favicon / app icon | The bull on a black circle (`app/icon.png`, `app/apple-icon.png`), cropped from the Starks flyer by `npm run icons` | **The bull on its own**, from the designer: SVG, or a 512 × 512 PNG on transparent. Replaces the rough crop. |
| Social share image | Done: `public/og-image.png`, built from `sign.jpg` and the logo (`npm run og-image`) | Optional: a better landscape exterior or gym-floor photo would make a stronger share card. 1200 × 630 or larger. |

## Nice to have (future pages)

- Sauna and locker rooms (Facilities): landscape, 2400 × 1600.
- Functional training area, strongman equipment, dumbbell rack: landscape or portrait, 2000 on the long side.
- Partners (Starks Sports Training, Pure Drive Golf simulator): official logo files (SVG or large PNG; the site shows them recoloured to ivory, using logos found online for now), plus one photo each.
- About page: done. Hero is `brothers-sign.jpg` (trimmed from `brothersundersign.jpg`), and `exterior-before.jpg` is the darkened background behind Location. `brothers-sidewalk.jpg` is in the homepage About teaser.
- Member appreciation nights or events, for About and Community.
