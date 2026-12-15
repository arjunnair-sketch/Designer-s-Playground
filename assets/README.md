# Assets

Final, reusable elements. Every file is listed here with where it came from and how to use it; `tools/check_hub.py` fails if a file is missing from this list.

Keep files under 5 MB. Bigger files (final renders, raw footage) go on a shared drive, linked from `catalog.json`.

## logos/petpooja/ · Petpooja wordmark parts

| File | What it is |
| --- | --- |
| `petpooja-wordmark-text.svg` | Wordmark letterforms, larger cut (128 × 19.4) |
| `petpooja-wordmark-letters.svg` | Wordmark letterforms, smaller cut (107 × 15.8) |
| `petpooja-wordmark-loop.svg` | The double-O loop, larger cut (34.3 × 23.3) |
| `petpooja-wordmark-loops.svg` | The double-O loop, smaller cut (28.7 × 19) |

Source: the MerchantApp HTML prototype. The letterforms and the loop combine into the wordmark. Check the result against the brand file before using it large.

## logos/products/ · Petpooja product logos

| File | What it is |
| --- | --- |
| `attendo_a.svg`, `attendo_b.svg` | Attendo, two variants |
| `finance_a.svg`, `finance_b.svg` | Finance, two variants |
| `inventory_a.svg`, `inventory_b.svg` | Inventory, two variants |
| `marketing_a.svg`, `marketing_b.svg` | Marketing Automation, two variants (red in Figma; keep it red) |

Source: the LOGOs page of the MerchantApp Figma file, node 6348:2178.

## outro/ · POSS logo animation

| File | What it is |
| --- | --- |
| `outro-poss.mp4` | The POSS logo animation: 1080 × 1920, 5 s, white ground (the original file) |
| `outro-poss-wide.mp4` | The same, shown at 1.2× on a 1920 × 1080 white frame, for 16:9 films |
| `outro-sting.mp3` | Its sound. Mix it about +5 dB and fade the music out as it starts |

The logo screen shows the logo only: a closing line goes before it or is only spoken.

## fonts/ · film display type

| File | What it is |
| --- | --- |
| `inter-tight-normal-latin.woff2`, `inter-tight-normal-latin-ext.woff2` | Inter Tight, upright |
| `inter-tight-italic-latin.woff2`, `inter-tight-italic-latin-ext.woff2` | Inter Tight, italic |
| `instrument-serif-normal-latin.woff2`, `instrument-serif-normal-latin-ext.woff2` | Instrument Serif, upright |
| `instrument-serif-italic-latin.woff2`, `instrument-serif-italic-latin-ext.woff2` | Instrument Serif, italic |
| `inter-var-latin.woff2` | Inter, variable |

Google Fonts, under the SIL Open Font License. The MerchantApp film set display type in Inter Tight 800 with Instrument Serif italic accents. Product UI stays in Inter, as Pantheon says.

## Kept out of this repository

This repository is public, so two kinds of file stay on the design lead's Mac, in `local-only/` (git ignores that folder):

- the Zomato and Swiggy marks, which belong to those companies;
- the narrator reference recordings (Meera Joshi, voice 223, and Priya Kapoor, voice 229). Their settings and casting notes are in `skills/video-production/sound.md`.

Ask the design lead when you need them.
