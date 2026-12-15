# Motion and look

House rules for how Petpooja product films look and move. Learned on the MerchantApp launch film and the Token Display "What's new" film, mostly from the design lead's notes on each cut.

## Tone

Premium and kinetic, but not loud. Confident, never hype-y. The audience is restaurant owners using a B2B product.

**Never childish.** No mascots, faces or eyes, no squash-and-stretch or elastic overshoot, no confetti or particle bursts, no cartoon sounds. A cut with a playful blob mascot came back as "Too childish". From a playful reference, borrow the craft (light, material, type, smooth morphs) and leave out the character.

## Colour

- **One hue family per film.** For Petpooja products that is Pantheon brand blue `#1770ee` in dark, mid and bright shades: navy for the problems, royal for the product, the brand blue for the big moments. White and light-blue type. At most one soft glow of the same hue behind the subject.
- **No "AI slop":** no light rays, floating dots or bokeh, coloured spotlights, per-object colour pools, suns or sweeping beams. ("There are too many colours. This is giving a visual feeling of an AI slop.")
- A second colour only where the real UI has it: amber for an alert, green for success, a product's own logo colour.
- Navy and blue, not black or charcoal, for Petpooja-blue films. The exception is a product with its own look, when the designer asks for it (Token Display: black to dark grey with one light-yellow light).
- Find a product's accent in its own CSS (toggles, selection states), not in the colour that covers most of the screen. A status colour (green for Ready) is not a brand colour.
- No generated-looking chrome: no status pills with glowing dots, no frosted-glass chips with emoji-like icons, no tinted "New" pills, no generic Material icon next to a product name. Use the product's real logo lockup.

## Type

- Few words. Big type only for punch words; objects and the real UI tell the rest. ("No need of showing the text all the time. Sometime elements can be used to tell the story.")
- Supers: at most 6 words a line and 7 words in all, on screen for at least 1 s + 0.3 s per word. A 90-second film needs only about a dozen type moments.
- Faces: Inter (Pantheon) on product UI. For display type the MerchantApp film used Inter Tight 800 with Instrument Serif italic accents (`assets/fonts/`). A characterful display face with animated weight also works (Clash Display on the Token Display film). Avoid plain, default-looking display type.

## Telling the story

- Objects act out the line: tiles forming a number, a clock running while alerts pile up, a bell dropping into the phone as the alert banner.
- One screen or feature at a time, with zooms and highlights. No multi-screen collage scenes.
- A pattern that worked: kinetic type introduces a feature, then the camera goes into the exact component while the rest dims; text turns into UI, a widget opens into a screen.
- Prefer specific, true imagery (a map of India with real city locations) to abstract tiles. India maps must use the official boundary, with the whole of Jammu & Kashmir and Ladakh.
- Fill half-empty frames; a blank scene reads as unfinished.
- When a feature is dropped, remove its problem beat as well as its feature beat.

## Transitions

- **Never cross-fade** two scenes or two app screens through each other, and never let scenes overlap. ("Many scenes overlapping on top of each other. That should not happen.")
- Use an iris out of the thing that was tapped, a morph of one object into the next, a push, a clean wipe or a change of background mood.
- Every page change inside the phone opens out of what was tapped.
- Moving to another tab: show the finger, the ripple and the tab highlight before the page changes, so the viewer sees where they went.

## Camera

- The camera keeps moving gently: slow push-ins and sideways trucks.
- Depth: cards pulled apart at different depths, the back ones softer.
- Elements enter from blur to sharp, settling from about 105 % to 100 %.

## Screens

- Only real, built UI: Pantheon screens from the product or its Figma file. Never mock UI.
- Export Figma frames as **SVG**, not PNG, so zooms stay sharp ("use proper svgs from figma"). Lay the phone out large and scale it down for wide shots, so close-ups are never upscaled.
- Before cutting between sibling screens (tabs of one page, steps of one flow), compare their exports: same tab row, same card position. One odd frame shows as a jerk when it is on screen for half a second.
- Check every UI piece at 1:1 for leftovers: a raster flattened on white shows as a white box on a blue ground.
- Replace every test-account or personal name with one consistent demo brand: Delhi Darbar, Delhi Darbar (North), Delhi Darbar 1, Delhi Darbar (Gujarat) and so on. Use one demo data set, in which every number agrees with every other.

## Logos and endings

- Real assets before drawing anything: `assets/logos/` (Petpooja wordmark parts and product logos), then Figma. Partner logos (Zomato, Swiggy) are kept out of the public repository: ask the design lead for the official files. Lettered or drawn stand-ins read as fakes.
- The film ends on the POSS logo animation (`assets/outro/`). The logo screen carries the logo only; a closing line goes before it or is only spoken. ("Don't show this with logo.")

## Formats

| Use | Size | Notes |
| --- | --- | --- |
| Master (website, YouTube) | 1920 × 1080, 30 fps | Render at 4K (scale 2) when the designer asks or text must be crisp; check text at 1:1 |
| App Store preview | 886 × 1920 portrait, 30 s at most | Screen captures plus text only (Apple guideline 2.3.4); must work muted |
| Social | 45 s at most | Features only |
| Outro | `outro-poss.mp4` 1080 × 1920; `outro-poss-wide.mp4` 1920 × 1080 | 5 s, white ground |

## Pace

A new idea every 2–3 seconds, with cuts on the music's bars (see sound.md).

## Animation traps (GSAP inside HyperFrames)

- Drawing an SVG stroke by tweening `strokeDashoffset`: add `autoRound: false`, or GSAP rounds the value and the stroke pops in whole at the halfway point instead of drawing.
- Anything that must stay hidden until its moment: `immediateRender: false`, and start strokes at opacity 0 so their round caps don't flash as dots.
- Captions that leave must travel far enough to clear the frame (140 %, not 115 %).
