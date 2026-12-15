# MerchantApp launch film · brief

Draft 1, 18 Nov 2026. Read this first in every session about the film.
Storyboard, script and animatic player: `storyboard.html` in this folder (also published as an artifact).

## v14: Delhi Darbar names, no weekly comparison, real logo outro (23 Nov 2026). Read this first
**What the user asked (23 Nov, on the v13 cut):**
1. No test-account names on screen: use Delhi Darbar, and matching names such as Delhi Darbar (North), Delhi Darbar 1, Delhi Darbar (Gujarat).
2. Remove the weekly comparison from both the video and the design.
3. Use the actual logo animation (`Outro Poss vertical`) at the end.

- **Where:** still `v10/`. Final render: `v10/renders/merchant-app-film-v14.mp4`, 85.4 s. Notes: top of `v10/REVIEW.md`.
- **Script now (two lines removed):** Twenty-eight outlets. / And you check them… one… by one. / And when something needs your attention… you find out too late. / There's no recap of yesterday when you wake up. / Marketing. Finance. Staff. Stock. Every report lives in a DIFFERENT app. / So… we broke it down. One problem at a time. / Meet… the Merchant App! / All twenty-eight outlets… sitting on ONE screen! / Your top outlets, ranked… and a tap away from the detail. / And when something needs your attention? You get an alert. Tap it. Sort it. Done! / Want one outlet up close? Switch… in a tap! / Every morning, yesterday is ready… as a short story! Sales. Channels. What changed… and why. / And Marketing, Finance, Attendo and Inventory? One tab away! / Live orders! Operations! Every report you need… in ONE app! / The Merchant App. Your whole business… at a glance.
- **Rules that came out of it:** never show the design's test data names; the weekly comparison is not a feature of the film; the POSS logo animation closes the film.
- **Open:** whether the comparison pill should also be removed in the Figma file, and whether the Snapshot story's "51% vs last week" should go.

## v13: one blue, real logos, India map (23 Nov 2026)
**What the user asked (23 Nov, five points on the v12 cut):**
1. Too many colours, "a visual feeling of an AI slop"; no spotlights, no dots.
2. Backgrounds must match the app's blue; darker shades of it are fine (refer to the FlowUp reel).
3. Replace the drawn app icons with the actual product logos in Figma (node 6348:2178).
4. Open on a map of India with the outlets in different places, not outlets forming the number.
5. The outlet icon was too generic; improve it.

- **Where:** still `v10/` (v12 is backed up in `v10-v12-backup/`). Final render: `v10/renders/merchant-app-film-v13.mp4`. Notes: top of `v10/REVIEW.md`.
- **Palette rule:** every background is a shade of #1770ee with one soft glow of the same blue; no rays, particles or coloured pools. Amber only for the alert, green only for success, red only in the Marketing logo.
- **Assets:** `v10/assets/logos/` (eight SVGs), `v10/assets/map/india.svg` (official boundary, Mercator), the outlet marker in `v10/lib/film.js`.
- **Unchanged from v12:** script, voice, music, timing and every transition.

## v12: the rebuild after "still too basic" (22 Nov 2026)
**What the user asked (22 Nov, ten points on the v11 cut):**
1. An older-sounding narrator (30–35) with emotion, like a radio jockey.
2. The voice sounded boxed in: more background sound and effects.
3. Type and element animation were too simple: make them creative, the way both reference videos do it.
4. Background lighting.
5. Elements looked blurred: use proper SVGs from Figma.
6. The "needs your attention" scene was too blank.
7. Scenes overlapped each other: use real transitions instead.
8. Less text; let elements tell the story.
9. Alerts: do not say "the first thing you see". It is just a verification.
10. Daily Snapshot → Explore read as one thing: show a tap on the Explore tab.

- **Where:** still `v10/` (v11 is backed up in `v10-v11-backup/`). Final render: `v10/renders/merchant-app-film-v12.mp4`, 91 s. Review notes: `v10/REVIEW.md`.
- **Structure:** five scene files instead of nine.
  - `stage` (light for the whole film), `act1` (0–31.2, the problems acted out by objects), `product` (31–84.05, one phone from the unlock to "in one app"), `ending` (84–91), `fx` (grain, vignette).
  - Shared helpers are in `v10/lib/film.js` (hand-drawn pen paths, camera aiming in design units).
- **Script changes:**
  - Alerts line is now "And when something needs your attention? You get an alert. Tap it. Sort it. Done!"
  - Lines were tightened for delivery ("sitting on ONE screen", "One tab away!"). No feature was added or dropped.
- **Voice:** ElevenLabs eleven_v3 through Magnific, voice Viraj Mehra (644), recorded in four short sections, 6 % faster, EQ and a short room, cut into 47 segments (`v10/tools/vo_v12.py`).
- **Sound:** the same Lyria 3 Pro track, lifted in the quiet passages and ducked 10–13 dB under the voice and brought up between lines; 154 effect cues (`v10/tools/sfx_v12.py`; `v10/tools/audio_html.py` writes voice, music and effects into `index.html`). Mix −15.6 LUFS, true peak −1.6 dBFS in the delivered render.
- **Screens:** Figma SVG exports in `v10/assets/svg/`; the phone is laid out 1100 px wide and scaled down, so close-ups stay sharp.
- **Transitions:** no cross-fades. Scenes change by iris, morph or a background mood change; every page change inside the phone opens out of the thing that was tapped.
- **Still open:** clean demo data, the Figma typo fixes, the CTA wording, the user's listening pass, and the App Store cut (still the v10 look).

## v11: the premium rework of v10 (20 Nov 2026)
**What the user asked (verbatim brief in the chat of 20 Nov):** a significant visual upgrade of the 80 s v10 into a premium SaaS launch film, done directly on the existing project.
- No "All New Merchant App" or revamp pitch.
- Fingerprint only once, as the app unlock.
- A realistic phone mockup with consistent proportions.
- Creative premium type.
- One screen or feature at a time, with zooms and highlights; no multi-screen scene.
- Richer light, not black with blue glow.
- Connected transitions.
- New music, synced effects and ducking.
- A more natural ElevenLabs delivery.
- Render it, review it, fix it.

- **Where:** `v10/` (same project, same scene files). The v10 draft is backed up in `v10-draft1-backup/`.
  - Final render: `v10/renders/merchant-app-film-v11.mp4`, 91 s.
  - Review notes: `v10/REVIEW.md`.
- **Script:**
  - V07 and V10 (the fingerprint lines) were removed.
  - V09 is now "Meet the Merchant App.", V21 is now "The Merchant App.", and "Now" was dropped from V14.
  - Everything else is unchanged.
- **Voice:** eleven_v3 Troy, stability 0.3, speed 0.95, with audio tags, read in one take and cut into 26 phrases (`v10/tools/vo_v11.py`).
- **Music:** Lyria 3 Pro, timed to the cut: drop 33.65, breakdown 62.45, peak 74.45, final hit 84.05.
- **Effects:** 80 cues (`v10/tools/sfx_v11.py`).
- **Mix:** −15.2 LUFS.
- **Look:**
  - Type: Inter Tight 800, Instrument Serif italic and JetBrains Mono.
  - Phone: CSS iPhone 15 Pro, titanium frame with Dynamic Island.
  - Act 1 is graphite and paper. The reveal is an indigo cone of light, and the drop turns it to daylight. Each feature then gets its own studio: day, amber, stone, sunrise, brand blue, night. The end card is brand blue.
- **Still open:** clean demo data, the Figma typo fixes, the CTA wording ("Get the Merchant App" for now) and the user's listening pass.

## v10: the same story, narrated (20 Nov 2026)
**What the user asked (a pasted brief that stops mid-sentence in point 3.4):** rethink the whole presentation and motion direction as a premium product explainer.
1. Study the reference first, for how motion carries the narration, not for its look: how type enters, exits and transforms; text before visuals; UI and charts animated to explain one idea; focus shifting with the speaker; zooms, masks and camera moves; a composition that keeps changing. If the YouTube video can't be watched, say so; don't guess.
2. No static text-left / app-right explainer. Alternate between (A) kinetic type that introduces each feature like a launch and (B) visual explanation of the exact component being talked about. (C) The transitions between them must be connected: text turns into UI, widgets expand into screens.
3. Narration drives the visuals. Use **ElevenLabs** for the voice-over (this reverses v9's "words on screen only"). Narrator introduces → type → visual → highlights as the explanation goes on…
- **References:**
  - YouTube `https://youtu.be/OMhKgQmeMhI` = The Verge's "Google I/O 2026 keynote in 35 minutes". Studied in full: a frame every 4 s, 14 close passes, and the transcript.
  - The attached reel = byte-identical to `reference/motion-reference-2-blob.mp4` (v6's reference). Its characters stay out (v6 was "too childish").
- **Storyboard:** `storyboard-v10.html`, artifact claude.ai/artifact/KMBCapSmFVDmZRa8Xftw55, using the v9 images.
  - 22 shots, 1:20, v9's four parts and dark stage.
  - Every pain line has an answering feature line.
  - Each feature runs A (type, with a mono eyebrow) then B (camera into the component, with the rest dimmed).
  - Five transition kinds: many become one; light becomes UI; text becomes UI; a row opens into a screen; only the word changes.
  - Every Act 1 motif returns fixed: tiles, the bare ₹2,86,569, the amber light, "yesterday", the four app windows, the grey fingerprint.
- **Voice:** ElevenLabs v4 through Magnific `audio_tts`, files in `v10/audio/`.
  - `vo_troy_full.mp3`: Troy (voice 872, Indian English), all 22 lines, 69.1 s, 270 credits.
  - `vo_sample_callum.mp3` (voice 1262) and `vo_sample_meera.mp3` (voice 999): lines 1–4, 52 credits each.
  - v4 mostly ignored the `[pause]` tags, so the voice is cut at silences measured with ffmpeg silencedetect, and each line is placed on the film timeline. The line table, with source in/out and film times, is on the storyboard page.
- **Script (V01–V22):**
  - Twenty-eight outlets. / You check them… one by one. / A sales figure shows up, with nothing to compare it to. / And when something needs your attention, you find out too late. / There's no recap of yesterday when you wake up. / Marketing, finance, staff, stock: every report lives in a different app. / And anyone holding your phone can open all of it.
  - So we broke it down, one problem at a time. / This is the new Merchant App.
  - It opens to your fingerprint, and no one else's. / All twenty-eight outlets sit on one screen. / One total for the week, and how it compares with the seven days before. / Your top outlets, ranked, a tap away from the detail. / Now anything that needs your attention is the first thing you see. / Tap it, sort it, done. / Want one outlet up close? Switch in a tap. / Every morning, yesterday is ready as a short story: sales, channels, what changed, and why. / And Marketing, Finance, Attendo and Inventory? One tab away.
  - Live orders. Operations. Every report you need. / In one app. / The new Merchant App. / Your whole business, at a glance.
- **App Store cut:** 29 s, 7 beats, using V10, V11, V12, V14, V16, V17 and V18. Apple allows narration over app captures, and the text bands must still work muted.
- **Open:**
  1. The rest of the pasted brief.
  2. The voice pick.
  3. The 1:20 length (a 60 s version would drop S13, S15 and the Operations beat).
  4. Is the YouTube link the intended video?
  5. The end card CTA.
  6. Demo data: test names, one test outlet repeating ₹2,86,569, a Dine In figure of ₹80,35,81,500, and the VO now says 28 outlets.
  7. The App Store source.
- **v8:** the Studio export failed on 19 Nov at 16:06 (`v8/renders/v8_2026-11-19_15-49-00.meta.json` says failed). The Studio was stopped on 20 Nov. v8 stays a motion reference only.

### v10 build (20 Nov 2026, the user said "Build it with troy's voice")
- **Master:** `v10/`, a HyperFrames project, 80 s, 1920 × 1080.
  - Scenes in `v10/compositions/`: stage, pain, brk, feata, featb, featc, modules, ending.
  - Built in DOM and GSAP with CSS 3D phones. v8's Three.js stage is not used, because v8's render failed.
  - Preview: launch.json "merchant-film-v10" (port 3014), Studio at `http://localhost:3014/#project/v10`. Render with the Studio's Export button.
- **Voice:** `assets/audio/vo-troy.mp3`, normalised to −17.6 LUFS.
  - 22 clips placed with data-media-start; the table is in `tools/vo_lines.py`.
  - The raw ElevenLabs file is kept as `vo-troy-raw.mp3`.
- **Music:** Magnific Lyria.
  - A cold intro (Lyria 3, 80 credits) runs to 26.5, then the main track (Lyria 3 Pro, 160 credits) runs from the drop.
  - Ducked under the voice: `assets/audio/music-bed.mp3`.
- **Effects:** v8's set, plus a tick roll and a riser (10 credits each). The mix measures about −15.7 LUFS, measured but not listened to.
- **Typos patched over the real screens:**
  - "Scan your fingerprint" on the unlock sheet.
  - "Verify now" on the Action Center's verify row.
  - The Figma frames still need the real fix.
- **App Store cut:** `v10-appstore/`, 29 s, 886 × 1920, app screens only, seven voice lines.
  - Preview: launch.json "merchant-film-v10-appstore" (port 3015). Only one Studio can run at a time here.
- **Review notes:** `v10/REVIEW.md`.
- **Draft renders (20 Nov, the user asked "Give me it's mp4"):** made with the Studio's Export at Standard quality, test data still on screen.
  - `v10/renders/merchant-app-film-v10-draft.mp4`: 80 s, 1920 × 1080, −13.5 LUFS, true peak −1.1 dB.
  - `v10-appstore/renders/merchant-app-film-v10-appstore-draft.mp4`: 29 s, 886 × 1920, −13.7 LUFS.
  - The final cut still needs clean demo data, the Figma fixes, the missing exports, the end card call to action and a listening pass.

## v9: new story, "Six pains, broken" (19 Nov 2026). Superseded in presentation by v10 above
**The user's words:** "Change of story: What we need to show is to marketplace's all the key points. There is no need of showing the change of old to new. Before we start with the video generation Let's again build a detailed story board screen by screen. What we need to show: 1. All the pain points 2. How we broke it 3. Key feature 4. Show all the screens or the module I shared."
- **What it replaces:** the old → new story of v1–v8. There is no old app and no shatter of the old screen. v8's look carries over: dark stage, blue glow, real 3D phone, a camera move per shot.
- **The user's answers (19 Nov):**
  - **Where it plays:** website / web app, App Store preview and YouTube. So: a 16:9 master, plus a separate portrait App Store cut. The App Store cut is 886 × 1920, 30 s at most, and Apple guideline 2.3.4 allows only screen captures plus text.
  - **Sound:** words on screen only, no voiceover.
  - **Pain points, in the user's own words:**
    1. There was no format to know all the other apps' reports in one platform.
    2. There was no daily snapshot telling you your past updates on a regular basis.
    3. No alerts.
    4. No fingerprint lock.
  - **Also ticked:** all four of mine: checking outlets one by one, numbers with no context, problems found too late, too many separate apps.
  - **How the pains look:** not answered. I drew them as words on dark glass with simple 3D motifs. The alternative is AI footage (Kling 2.5, about 325 credits per 5 s).
- **Storyboard:** `storyboard-v9.html` with images in `storyboard-v9/img/`, published as claude.ai/artifact/GWLqeVpTsXRxPrNeGwXNu3. 23 shots, 1:28, 120 BPM, cuts on the bar.
  - **Act 1, The pain (0–12):** six glass panes:
    - Checking outlets one by one.
    - Numbers with no context.
    - No alerts.
    - No daily recap.
    - Reports scattered across apps.
    - No fingerprint lock.
  - **Act 2, How we broke it (12–20):**
    - The panes hang in an arc and the phone rises behind them: "So we broke every one."
    - The panes break in a chain, 16.0–17.5. The shards carry pieces of the pain words.
    - The drop on 18.0: "Meet the new Merchant App."
  - **Act 3, Key features (20–58):**
    - S10 fingerprint lock
    - S11 All Outlets, with header icon labels and the nav rising
    - S12 Top 4
    - S13 week on week: a ring on "12.4% higher", then Outlet Statistics
    - S14 amber alert and Action Center
    - S15 outlet switch
    - S16 Daily Snapshot on the test outlet
    - S17 Explore
    - Each pain's motif comes back resolved: the row of phones becomes one screen, the bare ₹2,86,569 gets its chip, the amber light becomes the banner, the days become story pages, the chips become Explore's tab row, the grey fingerprint lights up.
  - **Act 4, Every module (58–78):** S18 single outlet, S19 Operations, S20 Live Orders, S21 a wall of 33 phones showing every screen.
  - **Ending (78–88):** S22 "All your [outlets → orders → products → business]. At a glance."; S23 POSS end card.
  - **App Store cut, A1–A7 (28 s):** fingerprint, All Outlets, alerts, outlet switch, Snapshot, Operations + Live Orders, Explore. Full-screen UI with a text band on top.
- **Open questions, asked on the page:**
  1. How the pains look.
  2. "No daily recap" vs the user's "no daily snapshot". The old app had a "Today's Snapshot is ready" card.
  3. End card: "Update today" or "Get the Merchant App" with store badges.
  4. Clean demo data for a public film. The screens still carry test names and numbers that disagree.
  5. Can the App Store cut be recorded from the built app?
- **Figma exports needed:**
  - OTP `1441:50684`, Choose an account `1500:63273`
  - tooltip `6212:8250`, Dine In breakdown `6212:9810`, Zomato `6212:9381`
  - story page 5 (Revenue leakage), table sheet `2801:14086`
  - all-outlet Live Orders `2744:56845`
  - Explore full pages `5001:4262`, `4893:7864`, `5005:8404`, `5018:4935`
- **Build plan:**
  - v9 in HyperFrames on v8's engine.
  - A new 1:28 track and about 10 new effects from Magnific, estimated at 1,000–1,500 credits.
  - The App Store cut as a second composition at 886 × 1920.
- **v8:** it was still exporting in the Studio when the story changed. It is kept as a motion reference only.

## The film
- **Main pitch (decided by the user, 18 Nov):** the old, outdated Merchant App has been completely revamped. It has a new look and feel that is much easier to use and puts the business first.
- **Opening (decided, 18 Nov):** show the old UI first; its screen shatters and the new UI starts. The film opens on the line "Your Merchant App has got a new look and feel. Much smoother. Much easier. All for your business." (the user's words, lightly tidied).
- **Logline:** the old app shatters into the new one. Then, in about 40 seconds, the owner sees every outlet this week, gets the daily snapshot, drills into one outlet, catches leaks, follows live orders and explores the other Petpooja products.
- **Decided (user, 18 Nov): the story is about this week, not today.** It matches the design's default "This week" range, the Mon–Sun chart that ends on Sunday, and the "vs previous 7 days" comparison. All copy and demo data are weekly. The storyboard page still says "today" and needs redrawing.
- **One line:** All your outlets. At a glance.
- **Concept:** "Old vs new": the old app shatters into the revamp (decided 18 Nov; it replaced the earlier "Sunday night" lock-screen hook). The weekly framing survives in "See if this week beat the last."
- **Format:** 45 s, 9 scenes, 120 BPM with cuts on whole seconds. 16:9 master, 9:16 reframe, 15 s and 6 s cutdowns.
- **Sound:** music only for now. The user asked to remove the voiceover in v4 (18 Nov). The 13-line VO script is kept, muted, in `motion/vo/lines.json`. The supers carry the story. v6 added cartoon sounds for its mascot; v7 drops them all.
- **Tone:** premium and kinetic, but not loud. Confident, never hype-y. **Never childish.**
  - **v1–v5:** a dark late-night look with a blue glow (the FlowUp reference).
  - **v6:** a light, playful look with a glossy blue blob mascot (the blob reference). The user's verdict, 18 Nov: **"Too childish".**
  - **v7 onwards:** the same light reference, grown up. No mascot, no faces, no bounce, no cartoon sounds. All three looks are described under "Motion style" below.

## Motion style
### Current look, v7: the blob reference, grown up (user, 18 Nov)
The user's verdict on v6: **"Too childish".**

**What v7 keeps from the reference**
- **The light stage.** The small blue dots are gone; a few big, soft light blooms drift slowly instead.
- **Serif-italic accent words** in the supers.
- **Product chips** that fly in from depth on Explore, with less spin.
- **The glossy word-swap pill** on the closing line.
- **The blue end card.** The logo card now settles in without overshoot.

**What v7 drops**
- **The mascot and every face.**
- **Data blobs:** the real tiles and cards lift off the phone instead, as in v5.
- **The yellow scribble:** a fine white ring draws itself round "12.4% higher" instead.
- **The clock sphere.**
- **Bounce and burst:** no elastic pops, no squash, no particle bursts on taps.
- **All cartoon sounds,** plus the glittery sparkle on taps.

**The rule that falls out of this:** from a playful reference, borrow the craft (material, type, motion) and never its characters or cartoon physics.

### Rejected look, v6: the blob reference as it is (18 Nov)
The user's words: "Look at this reference and create this type of video with these type of effect. story board remains the same."
- **The reference:** a screen recording of an Instagram reel, the "Claude Cooked" blob-mascot promo.
- **Saved as:** `reference/motion-reference-2-blob.mp4`, with contact sheets `reference/motion-ref2-sheet-1/2.jpg` and `motion-ref2-closeups.jpg`.
- **The storyboard and timing stayed exactly as in v5.** Only the look and the overlays changed. The page is kept as `motion/film-v6.html`.

**What v6 borrowed**
1. **Light stage:** an off-white ground with a soft white pool of light and drifting blue bokeh, replacing the dark glow. The old app keeps a dark stage so the shatter still reads as old → new.
2. **A glossy blob mascot with eyes.** It squashes and stretches, pops in elastically, splits and merges, and drips. Its moods are happy, surprised and sad.
3. **Data as blobs:**
   - The mascot stretches into a pill that holds the week's sales.
   - A green blob carries the 12.4% rise.
   - It splits into four blobs for the top 4 outlets, then merges back.
4. **Serif-italic accent words** in the supers (Instrument Serif), e.g. "Much *smoother.*"
5. **Small extras:**
   - a hand-drawn yellow scribble round "12.4% higher" (11.5–13.5 s)
   - a white clock sphere for the 148-minute table
   - product chips that fly in from depth on Explore
   - a glossy word-swap pill on the closing line
6. **End card:** full-bleed blue with the logo on a white card. The mascot peeks over the card.

### Earlier look, v1–v5: the FlowUp reference
**Decided (user, 18 Nov) for v1–v5. From v6 the blob reference above replaced the look.**
- **The reference:** a screen recording of an Instagram reel, "FlowUp – Product Promo" by garv_fx. It is a ~27 s 16:9 promo; in the 1080×2340 recording, the video sits at y 764–1370.
- **Saved as:** `reference/motion-reference-flowup.mp4`. Contact sheets at 4 frames a second: `reference/motion-ref-sheet-1/2/3.jpg`, covering 0–10 s, 10–20 s and 20–29 s.

**What defines it**
1. **Look:**
   - A near-black charcoal ground.
   - A soft blue **horizon glow** rising from the bottom edge of every shot. This glow is what ties the scenes together.
   - One accent, a bright blue, which becomes our #1770EE.
   - White text: light weight for most words, bold for the key word.
2. **Focus pulls everywhere:** every text and UI element enters blur → sharp, scaling ~105 % → 100 % as it fades up, and leaves by blurring out. Hard cuts only on the beat.
3. **The camera never stops:** a slow push-in or a sideways truck on every shot. Lines of type are wider than the frame and the camera pans along them.
4. **Depth:**
   - The UI is pulled apart into floating cards at different depths. The ones behind are blurred, the one in front is sharp, and they parallax as the camera drifts.
   - App screens fly in tilted in 3D with a blue backlight.
5. **Kinetic type:**
   - Lines build word by word.
   - The key word sits in a blue **highlight pill that swaps** ("Too many [tasks → goals → reminders]").
   - The payoff word is bold blue caps.
6. **A tap is the transition:**
   - A cursor taps the payoff word or a UI element. A particle burst, pixel dissolve or dotted-ring ripple follows, then the next scene.
   - A tapped chip **morphs** into a full card.
7. **One light interlude:** a cream ground with a big blurred blue blob behind giant bold type. It then snaps back to dark, with huge outlined letters behind the word.
8. **Pace:**
   - A new idea every 2–3 s, and words landing every 0.25–0.5 s.
   - A triplet of short phrases near the end ("achieve more / plan better / organize smarter").
   - Logo plus a small-caps tagline on the glow, then fade to black.
   - The music is roughly 120–135 BPM; my estimate from the recording is rough, so our 120 BPM grid still holds.
9. **16:9:** this backs assumption 2 (a 16:9 master).
10. **Made in code:** the reel says Claude made it, which backs the code-driven route (HTML/Remotion → MP4) over After Effects.

**How it maps onto our beats (proposed)**
| Our beat | Move borrowed from the reference |
|---|---|
| Hook | A phone rises out of the glow and turns to camera; the lock screen reads **11:42 PM** (the reference opens on 11:05). Then "The week is done. How did it go?" builds word by word. |
| Sign-in + fingerprint | The real sign-in page is white with a blue bloom, so it *is* the light interlude. Thumb on the sensor → dotted-ring ripple → snap back to dark. |
| All Outlets dashboard | The screen flies in tilted with a blue backlight. Nav, amber alert and Snapshot strip land one per beat; the strip's own beam already matches this look. |
| ▲ 12.4% close-up | The "Track your progress" move: the chart line draws, the total counts up, a highlight pill lands on "12.4% higher". |
| Snapshot story | Tap the strip → particle burst → the story pages flick. |
| Outlet switch | The "Plan your days" move: outlet chips scroll, a thumb taps the test outlet, and the chip morphs into the outlet screen. |
| Operations | The amber leakage alert card pulls forward out of the screen; everything else blurs back. |
| Live Orders | Table tiles float apart in depth; the 148-minute tile glows peach. |
| Explore | The product tabs scroll like the date chips. Triplet-style word cuts: Marketing / Finance / Attendo / Inventory, each with its card. |
| Closing line | The word-swap pill: "All your [outlets → orders → products]. At a glance." |
| End card | The Petpooja POSS lockup with a small-caps "MERCHANT APP" on the glow, then fade to black. No "produced by". |

**What we don't copy:**
- The reference's font: we use Inter (Pantheon).
- Its logo, its words, or its exact shots. It is a style reference, not a template.
- Its desktop windows: ours become frameless phone screens (390 × 844, rounded) plus exploded cards.
- Its mouse cursor: ours becomes a thumb press with a touch ripple, because this is a phone app.

## Rules for every draft
- Show only what is built. Real Pantheon screens from `AP/merchant-app` or Figma `qewRtCtXciPd3coMOsWGPZ`, never mock UI.
- One demo data set (below). Every number agrees with every other.
- Supers: 6 words a line max, on screen at least 1 s + 0.3 s per word.
- VO: 2.5 words per second max.

## Demo data (one Sunday, 12 outlets)
- All outlets: total ₹4.82L, net ₹4.31L, 1,286 orders (AOV ₹375), online ₹1.42L, cash ₹1.18L, ▲ 12% vs last Sunday.
- The test outlet: ₹52,400 = cash 14,600 + card 11,200 + online paid 26,600 (Zomato 7,900 + Swiggy 4,900 inside online).
- Leakage: 3 modified bills, 2 reprints, ₹1,240 waived, 4 KOTs cancelled. Expenses ₹6,300 = salary 3,500 + kitchenware 1,200 + repairs 900 + other 700.
- Why not the prototype's data: ₹2,766 across 238 outlets reads as a terrible day on film.

## Scenes
| # | Time | Scene | Super |
|---|---|---|---|
| 1 | 0:00–0:04 | Hook, type on black | Sunday, 11:42 PM. The week is done. How did it go? *(new copy, proposed)* |
| 2 | 0:04–0:08 | Fingerprint unlock | The new Merchant app. |
| 3 | 0:08–0:14 | All Outlets dashboard builds | Every outlet, one screen. |
| 4 | 0:14–0:19 | Close-up: ▲ 12.4% vs previous 7 days + Mon–Sun chart | See if this week beat the last. *(new copy, proposed)* |
| 5 | 0:19–0:25 | Outlet sheet, search "Black", tap | Any outlet, one tap away. |
| 6 | 0:25–0:30 | One outlet, Sales tab | Live from your POS. |
| 7 | 0:30–0:35 | Operation tab, revenue leakage | Catch leaks before they cost you. |
| 8 | 0:35–0:41 | Montage: items, expenses, drawer, support | Menu, stock, reports, support. |
| 9 | 0:41–0:45 | End card, navy | All your outlets. At a glance. Update today. |

**Beats added since this table (times get redone when the storyboard is redrawn):**
- **Snapshot**: the strip slides out in scene 3; a story beat follows scene 4 *(placement proposed)*.
- **Live Orders**: after Operations *(placement proposed)*.
- **Bottom nav**: slides up in scene 3; every tab change is shown as a tap with the pill moving *(proposed)*.
- **Explore**: replaces the old montage (scene 8), at the same length *(proposed)*.
- **Alert**: the amber "Verify mobile & email" banner *(decided)*. It flashes and pops under the header inside scene 3, on the beat between the nav and the Snapshot strip *(placement proposed)*.
- Snapshot, Live Orders and the longer sign-in still push past 45 s, even with Explore taking the montage's slot. Either tighten elsewhere or go to 60 s. Decide at the redraw.

## Assumed, not confirmed
1. Audience is merchants (not portfolio or internal review).
2. 16:9 master (flip to 9:16 if Instagram/WhatsApp is the main home).
3. English VO, optional (Hindi/Hinglish would be a rewrite).
4. Hero feature is "vs last Sunday"; leakage is the runner-up.
5. The outlet names on these screens are test-account names; replace with a made-up brand before public use.
6. End card store name and badges (Play Store listing name, iOS?) to confirm.

## Source screens, by section (reviewed with the user one section at a time)
### Login · Figma page `1406:24888` (read 18 Nov 2026)
- Splash `1505:12804`: red Petpooja POSS lockup + "Merchant App" on white. Not linked in the prototype.
- Sign-in, identifier-first: blue bloom top, white card. "Email id / mobile number" → Continue, or "Sign in with Google". Start frames: `1441:51018` (password flow), `1440:2072` (biometric flow).
- Email → password step `1441:49721` (email chip + Change, password, Remember me, Forgot password?, Login).
- Mobile → OTP step `1441:50684` (6 boxes, resend timer) → Choose an account `1500:63273` when one number has several accounts.
- Forgot password `1449:12186` → `1449:12217` → Mail Sent `1449:12262`. Errors: `1545:65850` (password), `1545:66242` (OTP).
- Returning user: system sheet "Unlock Merchant App" with fingerprint target `1441:54380`.
- **Decided (user, 18 Nov):** show both the sign-in page (UI revamped) and the fingerprint unlock (new flow). Storyboard still to be updated.
- Film impact: scene 2's custom "Welcome back" screen does not exist. Real beat = splash → sign-in → "Unlock Merchant App" sheet → fingerprint. End card should use the POSS lockup from the splash, not a plain "petpooja" wordmark.
- Fix before filming: "Scan yor fingerprint" typo; OTP sample 000003 and the repeated manager@ emails read as placeholders.

### Dashboard · Figma page `3917:9347` "New Dashoard V2" (read 18 Nov 2026)
The dashboard is now two dashboards:
- **All outlets** (combined report across outlets): `6212:7462` above the fold. Full scrolls change with outlet count: 4+ `6174:374`, 3 `6174:973`, 2 `6174:1572`. Ranked list of every outlet `6178:547` behind "View all 28 outlets".
  Blue hero: "All Outlets (28) ▾", "This week" chip, big total, "12.4% higher than previous 7 days", Mon–Sun area chart vs dashed previous week, "124 orders · 238 outlets · ₹915 avg order value". Then metrics card (Net sales, Online sales, Cash collected), Top Outlets 2x2, Zone statistics, Outlet statistics with ▲▼ chips, Taxes and Discounts half-donuts.
- **Switching:** tap the title → "Select outlet" sheet `6212:10963` with search, quick chips (All Outlets, recent outlets) and a grouped list (HO, zones). A chip opens the single outlet.
- **Single outlet** (the test outlet) `6212:7879`: hero chart has three lines by channel (Dine In, Take Away, Delivery) and a tap tooltip with the day's split, "Last synced : 24mins ago". Then 72 sales orders by channel, payments donut (Cash, Card, UPI, Online paid, Not paid, Other), order status half-donut (successful, complimentary, cancelled), online orders by platform.
- **Sheets:** Dine In Breakdown `6212:9810` (orders, min, average, max, discount, taxes), Zomato aggregator detail `6212:9381` (sales, orders, brands, per-brand delivered / cancelled / not accountable).
- **Nav:** 5 tabs: Dashboard, Live Orders, Operations, Explore, More.
- **Film impact (nothing decided yet):**
  - Scenes 3–7 were drawn from the old prototype and need redrawing to these screens.
  - Default range is "This week" and the comparison is "previous 7 days", which clashes with a "how did today go?" hook. A Sunday-night "how did the week go?" fits the Mon–Sun chart.
  - The old scene 7 (revenue leakage) has no home on the dashboard any more. It is probably under the Operations tab, not shared yet.
  - The design's numbers are placeholders and contradict each other (₹80,35,81,500 dine-in, repeated ₹19,600 rows, 72 vs 124 vs 87 orders, Taxes centre labelled "Discounts"). The film needs a new demo data set built to this structure.

### Live orders + Operations · Figma page `1506:63468` (read 18 Nov 2026)
- **Live orders** is a right-now view. Single outlet `2740:31167`, all outlets `2744:57073` (collapsed) / `2744:56845` (expanded).
  - The card shows "14 running orders · ₹11,578" split by channel. Delivery breaks down into in preparation, waiting for pickup and out for delivery.
  - Running Tables shows a tile grid: timer, table name, amount. Tables open too long (132m, 148m) turn peach with a red timer. All outlets groups the tables by outlet in accordions.
  - Tapping a table opens a detail sheet `2801:14086`: estimated total, KOTs, people, assigned captain, items.
- **Operations** (single outlet only; the all-outlet nav has no Operations tab) `2744:46845`: "Kitchen overview" for one day ("13 Aug").
  - **Leakage** opens with an amber alert: "51 KOTs not used in bills. Punched but never billed, possibly lost revenue. Review." Then KOT rows (not used in bills, modified, cancelled, shifted) and bill rows (waived off, modified, re-printed).
  - Then the expenses donut, then Item performance (top / low toggle, vs previous day).
- **Film impact (nothing decided yet):**
  - The old scene 7 moves to Operations. The amber leakage alert is the moment to film.
  - Operations is day-scoped while the story is weekly, so it reads as "and tonight's kitchen".
  - **Decided (user, 18 Nov): add a Live Orders beat.** Proposed placement, not yet confirmed: right after Operations, so the film narrows from this week → tonight's kitchen → right now. Proposed moment: the Running Tables grid, with the 148-minute table turning peach.
  - Placeholder data to replace: every item row ₹48,488; 4 active tables over 15 tiles; outlet subtotals that don't add up; ₹35000 expenses against ₹13,850 of rows.

### Snapshot · Figma page `4266:28258` + animation handoff (read 18 Nov 2026)
**New in this revamp.** The Daily Snapshot is a short brief of the business in one shot, told as a six-page story.
- **Decided (user, 18 Nov): the film must show the Snapshot strip sliding out from behind the first card.** The Dashboard V2 frames don't have the strip. Film the dashboards from this page instead:
  - All Outlets `4867:401` (strip behind the Net Sales card).
  - Single Outlet `4867:883` (strip behind the 72 Orders card).
  - Viewed states (strip out, no beam): `4867:1260`, `4867:1735`. The final single-outlet frame named in the handoff is `4909:1399`.
- **The strip:** a navy frosted-glass tab, label "Your Daily Snapshot is ready", spark icon, arrow. It is 86 tall. The card covers its bottom 22, so 64 shows. Top corners r20, fill #002266 94% → #032B6E 90%, 1px white 60% border.
- **The animation** (from `reference/snapshot-strip-handoff.html`, copied from the user's Downloads):
  - 0 ms: strip hidden 68 below its rest position, fully behind the card.
  - 650 ms: it slides up over 800 ms on `cubic-bezier(.2,1.25,.35,1)`, with a slight overshoot. It settles at 1,450 ms.
  - The beam starts with the slide. It is a light on a conic gradient running clockwise round the edge: a 1.5 px line plus a 4 px blurred glow outside. One lap takes 1.6 s, linear, and it loops.
  - After viewing: the strip stays out and the beam stops. Reduce-motion looks the same.
  - Figma also has a "Sheen" effect (a light sweep), but the screens use Beam only. The film uses Beam.
- **Story** (tap the strip; it dissolves in over 0.26 s). Six pages, each with a progress bar, pause, close, and previous/next. Start/end frames for All Outlets: `4867:8054`–`4867:8362`. Single Outlet: `4867:8773`–`4867:9081`.
  1. Sales: ₹2,594, "51% vs last week" chip, bar chart of the last 4 weeks plus yesterday.
  2. Channel Performance: "Dine In Saw A Significant Surge", "+143% (₹2,454)", stacked bars for last week vs yesterday.
  3. Brand Performance: empty state only ("No Brand Sales Yesterday").
  4. Customer Reviews: empty state only ("No Customer Activity Yesterday").
  5. Revenue Leakage: "Silent Revenue Killers" gauge, ₹1,491.7 lost (Discount ₹930.7 + Waived off ₹561 + Cancelled ₹0).
  6. "You're All Caught Up With Yesterday", thumbs up/down, then "Return To Dashboard" goes to the Viewed state.
- **Proposed film beat (not confirmed):**
  - When the All Outlets dashboard lands (scene 3), the strip slides out from behind Net Sales. The beam keeps circling through the ▲ 12.4% close-up (scene 4).
  - New beat right after scene 4, about 6 s:
    - A thumb taps the strip and the story opens.
    - Quick flicks: Sales → Channel surge → All Caught Up.
    - Return To Dashboard. The strip is back, still, with no beam.
  - Super: **"Your business, in one shot."**
  - Skip pages 3 and 4: no filled design exists, only empty states.
  - Skip page 5, so leakage is said once, in Operations. The alternative is to use this gauge for leakage and drop the Operations alert.
  - Keep the product's own timing. The settle at 1.45 s lands just before the third beat at 120 BPM.
  - On the single-outlet screen, show the strip in its Viewed state so it doesn't ask for a second tap.
- **Fit with the weekly story:** the Snapshot is daily ("yesterday"). On Sunday night that means Saturday, which works. Keep "daily" and "yesterday" out of the super.
- **Fix before filming:**
  - Two versions of the label exist. "Your Daily Snapshot is ready" is on the Figma screens and components. "View Your Daily Snapshot is ready" is in the handoff and in `4909:1399`. The film uses the first.
  - Sales page: a green "51% vs last week" chip next to "Your Tuesday Was Softer Than Usual!". The day must also match the film (Saturday).
  - Reviews page: the headline "Customers Loved You Yesterday" sits over a "No Customer Activity" empty state.
  - Placeholder numbers: ₹2,594 for a day against ₹2,86,569 for the week across 28 outlets; Net Sales ₹1,897 "after ₹2,324 discounts".

### Bottom nav · Figma page `1252:17616` (read 18 Nov 2026)
**New in this revamp, and meant to signal it** (user: fancier and sleeker, so people can tell straight away that the app is new). Two component sets:
- `Bottom Nav` `1966:22360`, 390×74. Variants: Dashboard, Live Orders, Operations, Explore, More, No selection, and All outlet (4 tabs).
- `Bottom Nav / Item` `1966:20050`: 5 tabs × Selected.

**Look**
- **Bar:** white, top corners r12. A soft shadow lifts it off the screen (0, −6, blur 22, black 20%). 4 px side padding.
- **Tabs:** equal width. 76.4 each with 5 tabs, 95.5 each with 4.
- **Active tab:**
  - A 52×28 pill in Surface/Brand #E8F1FD (fully rounded) sits behind the icon.
  - The icon swaps from outline to filled, #1770EE.
  - The label turns #1770EE and drops 2 px.
- **Inactive tab:** outline icon and label in #666. Labels are Inter Medium 10/18.
- **Icons:** space_dashboard, schedule, chart_data, more_vert. **Explore** is a light-blue pie **image**, not a vector icon.
- **Badge:** each tab has a hidden 8 px purple dot (#7E00D2).

**Motion:** none in Figma. There are no prototype links or Smart Animate between the variants, so the tab-change animation is not defined. Before filming, check what the built app does.

**Proposed for the film (not confirmed)**
1. **Arrival:** as the first dashboard builds (scene 3), the bar slides up into place and the pill lands on Dashboard.
2. **Tab changes become the cuts:** the nav stays fixed at the bottom of the frame while the screen above changes.
   - A thumb taps Operations: the pill leaves Dashboard and lands on Operations.
   - Then Live Orders: the pill moves back one tab.
   - The nav becomes the film's spine and the clearest "this is new" signal, at no extra running time.
3. **Montage rebuilt around the nav (optional):** scene 8 becomes a close-up on the bar. The pill hops tab to tab on the beat and the screen above swaps each time. This needs the Explore and More screens, which haven't been shared yet.

For the tab-change motion itself, I'd propose a Material-style indicator:
- the pill grows sideways from the icon's centre (24 → 52 wide) while the old one shrinks
- the icon cross-fades from outline to fill, and the label changes colour and drops 2 px
- about 250 ms, ease-out

Replace this with the app's real timing if it has one.

**Fix before filming**
- **All-outlet nav differs on every page.** The tour guide settles which is right: all outlets has **3 tabs** (Dashboard, Live Orders, More). Operations and Explore only appear inside an outlet.
  - Dashboard V2 `6212:7462` (5 tabs) and the Alert frames (5 tabs) are wrong.
  - Live Orders `2744:57073` (4 tabs, with Explore) is wrong.
  - Snapshot `4867:401` / `4867:1260` (3 tabs) is right, except that **no tab is active**.

  The film needs the 3-tab bar with **Dashboard active**. The "All outlet" variant has Explore as a 4th item, which the Snapshot frames hide, and nothing selected. It needs an override or a new variant.
- **Explore icon:** it's a raster image. At close-up scale it will blur, so export it as a vector or at 4x before the macro shot.

### Explore · Figma page `2032:1646` (read 18 Nov 2026)
**New in this revamp.** Explore gives a small glimpse of every Petpooja product in one place, because merchants usually use several of them (user, 18 Nov). It is the 4th tab in the new nav, the pie icon. **It exists only inside an outlet**, so the film reaches it from the test outlet, after the outlet switch. The section is `4700:49617`, with flow start "Explore" at `4700:49622`.
- **Layout:**
  - A product tab row with icons: Snapshot · Marketing · Finance · Attendo · Inventory. It scrolls sideways and the active tab is blue with an underline.
  - Under it, one floating card per product, each with a blue CTA that opens that product.
  - Tapping a card opens its full page ("Full" mode).
  - The prototype moves between products with Smart Animate, **0.35 s**. Tap a tab or swipe the card to go forward one product; drag the left edge to go back.
- **Cards.** Use the filled versions; the first card row `4700:49650`… still says "TO BE ADDED · coming soon" for Finance, Attendo and Inventory.
  - **Snapshot** `4700:49622`: a hero illustration, "22 April, 2025", "Your Daily Snapshot is ready", **View Snapshot**. This is a second door into the same story, which returns to Explore.
  - **Marketing Automation** `5001:4227` (full `5001:4262`):
    - Sales Performance ₹1,23,300, "2.65% YoY"
    - Jul 2025 vs Jul 2026 bars against an industry benchmark
    - green "Above industry benchmark"
    - Retention 9.4% vs industry 6.2%
    - CTA **Explore Marketing Automation**
  - **Petpooja Finance** `4893:4529` (full `4893:7864`):
    - Risk Radar ₹1,68,895 in red, "117 potential risk instances"
    - donut of unverified payments by tender
    - then Expense Drain and Counter Giveaways
    - CTA **Explore Risk Analysis**
  - **Attendo** `5001:7602` (full `5005:8404`):
    - Staff Cost vs Sales 22.1%, "healthy"
    - sales vs staff cost bars Tue–Today
    - On-time 92%, Overtime ₹6,200
    - CTA **View full breakdown**
  - **Inventory** `5018:4508` (full `5018:4935`):
    - "You Earn Less on These Items"
    - your margin 28% vs city average 30% on your top 5 items
- **"Explore - OLD DESIGN"** `4885:44059` (dial layouts) is an earlier iteration. Don't use it.

**Proposed film beat (not confirmed): Explore replaces the old montage (scene 8).**
- The montage's "Menu, stock, reports, support" came from the old app. Explore is new and does the same job: showing breadth.
- It also gives the nav its close-up. A thumb taps the Explore tab, the pill jumps to the pie icon, and Explore opens on the Snapshot card.
- Then about 1 s per product, swiping on the beat at the prototype's 0.35 s: Marketing (bars beat the benchmark) → Finance (donut) → Attendo (staff cost bars) → Inventory. The tab underline slides along.
- About 6 s in all, the same length as the old montage, so it costs no extra time.
- Story order becomes: this week → Snapshot → one outlet → tonight's kitchen (Operations) → right now (Live Orders) → everything else (Explore) → end card. The film zooms out to the whole product family before it signs off.
- Super: **"Every Petpooja product. One swipe."** This avoids repeating "in one shot", which the Snapshot beat uses. It names no products, which sidesteps the naming question below.

**To confirm or fix before filming**
- **Decided (user, 18 Nov): use the design's tab names.** Every super, caption and VO line calls the products **Marketing, Finance, Attendo and Inventory**, exactly as the Explore tabs spell them. Not "payroll" or "invoices". The cards' own titles (Marketing Automation, Petpooja Finance) stay as designed.
- **Dates disagree:** "22 April, 2025" on the Snapshot card, Jul 2025 vs Jul 2026 on Marketing, "today's sales" under a "Last 5 days" chip on Attendo.
- **Snapshot card:** its illustration still shows "₹ XXX,XXX" pills.
- **Finance copy:** it leads with a big red ₹1,68,895 "risk" figure, which reads alarming in a 1 s glimpse. Show the donut rather than the number. The Expense Drain text is cut off mid-sentence ("Industry Stand…").

### Alerts · Figma page `4553:47887` (read 18 Nov 2026)
**New in this revamp.** When an important alert arrives, the screen flashes and the alert pops out (user, 18 Nov). Section `4759:51096` is marked Ready for dev and holds two All Outlets dashboards.
- **Priority alert banner** ("Outlier flag"): a full-width strip, 390 × 56, directly under the "All Outlets (28)" header and above TOTAL SALES. It pushes the hero down. Warning icon, text, and a white "Renew now" / "Verify Now" button.
  - **P1, red** (frame `5190:9284`, banner `5190:9819`): #FBEAE9 fill with #D92D20 text, icon and border. "[test account] plan has expired · Renew now".
  - **P2, amber** (frame `4587:51965`, banner `5049:8411`): #FEF5D3 fill, #64520E text. "Verify mobile & email · Secure your account and get updates. · Verify Now".
- **Dev notes** (Figma annotations; they describe priority, not motion):
  - Subscription renewal is the top priority. When it shows, it takes the banner slot and every other alert moves to the Action Center.
  - "Verify mobile & email" is second. It goes on top only when there's no renewal alert.
- **Action Center:** a new card below the metrics card, with a red count badge (3). Each alert is a row with icon, title, line and button: plan expired / verify (Renew now), Trial ends in 3 days (View), Menu Updated (Done).
- **Motion:** none in Figma (no prototype links). The flash-and-pop needs a spec. What flashes (the whole screen or just the banner), in which colour, how many times, and how fast? Does the banner slide down from the header?

**Proposed film beat (not confirmed): no extra time; it goes inside scene 3.** The dashboard lands and three new things arrive one per beat, 0.5 s apart at 120 BPM:
1. The nav slides up.
2. The alert flashes and pops out under the header.
3. The Snapshot strip slides out from behind Net Sales and its beam starts.

Then the camera settles on the ▲ 12.4% hero.
- Placeholder motion until the real spec arrives: two quick flashes in the alert's tint (about 150 ms each), then the banner grows from 0 to 56 tall over about 300 ms, pushing the hero down.
- **Decided (user, 18 Nov): the film shows the amber "Verify mobile & email · Verify Now" alert** (P2, frame `4587:51965`, banner `5049:8411`). The red "plan has expired" is not shown anywhere. By the dev note, the amber alert sits on top only when there's no renewal alert, so the demo account has an active plan. The Action Center, if it's ever glimpsed, must not list "Your plan has expired" either.
- **The Action Center** gets no beat. There's no time, and the banner already tells the alert story.

**Fix before filming**
- **Right frame breaks the dev note:** `4587:51965` shows "Verify" on top while "Your plan has expired" sits in the Action Center.
- **Wrong button:** in the left frame, the Action Center's "Verify mobile & email" row has a **Renew now** button.
- **Inconsistent case:** "Renew now" vs "Verify Now".
- **A test account's name is in the red banner.**
- **No single dashboard frame has everything the film needs:** the alert banner, the Snapshot strip, and the 3-tab all-outlets nav with Dashboard active. These frames have the 5-tab nav and no strip. A combined frame has to be built from the real components before the animatic.

### Tour guide · Figma page `4266:28259` (read 18 Nov 2026), reference only
**Decided (user, 18 Nov): the tour guide is NOT in the film.** It's here because it is the designer's own list of what changed. Three tours:
- single outlet, 10 stops (`5128:1974`)
- all outlets, 8 stops (`5128:1975`)
- first outlet switch, 5 stops (`5128:1976`)

Each opens on a welcome popup, "Welcome! Your app has a new look. … Your data and reports haven't changed."

**What changed, in the design's own words**
| Area | Change | Already in the film plan? |
|---|---|---|
| Total sales | Now a trend: vs the previous week for all outlets, a dine-in / takeaway / delivery split inside an outlet. Tap the date to change the period. | Yes, scenes 4 and 6 |
| Daily Snapshot | "The big Daily Snapshot card is now this strip." | Yes, the strip and story beat |
| Sales tiles (all outlets) | Net, online and cash used to be separate tiles; now one card, ⋮ for a report | In shot, no beat |
| Orders card (outlet) | Dine-in, takeaway and delivery used to be separate tiles; now one card | In shot, no beat |
| Device mapping | Header icon to see and manage the billing devices linked to the outlet | No |
| Support | Was the "AI Agent" bottom tab; now a header icon | No |
| Notifications | Now on the dashboard header, with a red dot for new items | No |
| Bottom bar | "Four tabs are now five": Sales → Dashboard, Live Orders and Explore new. All outlets: 3 tabs (Dashboard, Live Orders, More); inside an outlet +Operations and Explore. | Yes, nav beat |
| Live orders | Running orders and deliveries were separate; now one card, running tables below | Yes, Live Orders beat |
| Explore | Insights from other Petpooja products; swipe between Marketing, Finance, Inventory and Attendo | Yes, replaces the montage |

**What this changes for the film**
- **Snapshot is a redesign, not a new feature.** The tour calls it the old big card slimmed into a strip. Either way it is featured, since the film shows what is revamped or new.
- **The all-outlets nav is 3 tabs, not 4.** The nav notes above are corrected. Explore and Operations taps happen inside the test outlet, which the scene order already does.
- **The header is a revamp signal too.** Device mapping, Support (moved up from the old bottom tab) and the notification bell with its red dot all sit in the header. No extra beat is planned for them. Keep the header sharp and readable in every dashboard shot; a red dot on the bell is a cheap extra cue.
- **Copy source (proposed):** scene 2's super could become **"Your app has a new look."**, taken from the welcome popup, instead of "The new Merchant app." It's the product's own voice. Optional subline for the end card: "Your data hasn't changed."
- **A consolidation theme runs through the tour** ("used to be separate, now one card"). It backs the film's "all at a glance" line without needing its own beat.

## v8: the first version rebuilt in real 3D (HyperFrames + Magnific, 19 Nov 2026)
**The user's words:** "Use /hyperframes & Magnific to create video. Recreate the first version. But this time what I need is there should be better motion, Effects with various camera angle." Then: "Don't ask permission do it yourself I had already granted access to magnific".
- **Read as:** v1's look (the FlowUp dark stage, blue horizon glow, blur-to-sharp words) with the agreed story and timing (v5/v7 beats, same `T` cues). Not v1's older storyboard. Not confirmed; say so if asked.
- **Project:** `merchant-app-film/v8/` (HyperFrames 0.9.70). Spec with every shot and its camera: `v8/SPEC.md`. Review notes: `v8/REVIEW.md`.
- **How it is built:**
  - `lib/screen.js` composes the phone's screen at time t from the same 3x Figma renders as v5 (taps, the ring, the sheet, the strip and its beam, the story, the alerts, the tabs).
  - `lib/stage.js` is a Three.js stage: a real 3D phone (extruded titanium frame, black glass, dynamic island, buttons, glass back with a camera plateau), the screen as a texture, lifted UI cards as 3D planes with shadows and glows, the old screen bursting into 3D shards, the v1 glow as a screen-space shader, depth of field, bloom, grain, vignette, and sub-frame motion blur whenever the phone moves fast on screen. The camera is keyframed per shot (`CAM`), and so is the phone (`PH`) and the world (`WORLD`).
  - `compositions/`: `stage` (the 3D canvas, drawn from `hf-seek`), `supers` (every super as DOM words with GSAP blur-in), `close` (the pill swap), `endcard`.
  - Preview: launch.json "merchant-film-v8" runs the HyperFrames Studio on port 3012 (outside the Bash sandbox, which blocks local ports, so `hyperframes render/check/snapshot` cannot run from Bash). Render from the Studio's Export.
- **Magnific (Petpooja project), about 2,200 credits:** music (ElevenLabs v2, 53 s), 20 sound effects, a glass-burst plate and a blue-haze plate (Kling 2.5).
  - The music's drop came in at 16 s, not 10 s. It was edited: 6 s of build cut at the shatter (4.5) and 3 bars repeated at 36.0, so the drop lands on 10.0 and the end hit on 48.0. The intro is low-passed so the old app sounds muffled. −15 LUFS.
  - The phone and every screen are rendered, never generated: AI video cannot draw the real UI.

## Motion cut (latest before v8: v7, 18 Nov 2026)
- **v7:** `motion/merchant-app-film-v7.mp4`, 52.5 s, 1920×1080, 30 fps.
  - The blob reference, grown up (see "Motion style").
  - Same story and timing as v5 and v6.
  - Music only, VO muted, −14 LUFS.
- **Older cuts, kept for comparison:**
  - v6: the playful blob-mascot version, rejected as "too childish". Its page is kept as `motion/film-v6.html`.
  - v5: same story in the dark FlowUp look. Its page is kept as `motion/film-v5.html`.
  - Either page re-renders if copied over `film.html`. The music script reads the page and adds the mascot sounds (v6) or the tap sparkles (v5, v6) only where those pages have them.
  - v4 (alert on the test outlet), v3 (VO), v2, v1.

**What the user asked for**
- **v4 (18 Nov):**
  - **Dashboard:** use the Alert page's latest All Outlets dashboard (`6267:95103`). It shows the **top 4 performing outlets upfront** and the new **Action Center** alerts section.
  - **Order:** both dashboards first, then alerts.
  - **Outlet switch:** show the **bottom sheet**.
  - **Voiceover:** remove it for now. The script stays in `vo/lines.json`, `"enabled": false`.
  - **Phone mockup** throughout.
- **v5 (18 Nov):** **alerts move to All Outlets**, where the design puts them. Nothing is composited any more: the banner and the Action Center are the design's own.
- **v6 (18 Nov):** **restyle in the blob reference's look and effects; the storyboard stays the same.**
- **v7 (18 Nov):** v6 was **"Too childish"**. Keep the reference's craft and take out the character, the bounce and the cartoon sounds.

**How it is built** (`motion/film.html`, a canvas `render(t)` with cues in `const T`, on the 120 BPM grid)
- **Phone mockup:** a titanium frame, side buttons and a dynamic island round every screen (`device()`). The old Android app is fitted to the same 390-pt screen with a white gesture strip.
- **Renders** (3x Figma):
  - `dash_all_v2.png`: the Alert-page All Outlets, full scroll. The amber banner is cut out until it pops in, then the page scrolls (`composeAll`).
  - `outlet_bk_hidden.png`: the test outlet with the strip tucked in.
  - `outlet_sheet_layer.png`: the Select outlet sheet.
  - plus the earlier screens.
- **v7 pieces in `film.html`:**
  - `lightStage()` + `bokeh()`: the off-white ground and its soft drifting light blooms.
  - `kinetic()`: `~word~` marks a serif-italic accent.
  - The drawn-on ring round "12.4% higher" (in `sceneApp()`).
  - `liftTop4()`, `acLift()`, `pullOut()`: the real UI lifting off the phone.
  - `exploreChips()`, `sceneClose()` (the pill), `sceneEnd()`.
- **Rebuild:**
  1. Start the "merchant-film" preview on port 8799 and open `film.html?capture=run`.
  2. `node music/make-temp-track.mjs`
  3. Two-pass `loudnorm`, then mux.

**Cut, in seconds (v5)**
| Time | Beat | Super |
|---|---|---|
| 0–4 | Old app in the phone, grey stage | Your Merchant App / has got a *new look and feel.* |
| 4.0 / 4.5 | Crack, then the glass shatters off the phone's screen | – |
| 5–10 | Same phone: new sign-in, fingerprint tap at 8.5 | Much smoother. / Much easier. |
| 10 | Drop: All Outlets (latest) slides in, nav rises at 11 | All for your business. |
| 11.5–13.5 | Push in, ring on "12.4% higher" | See if this week beat the last. |
| 13.5–16.4 | The 4 Top Outlets tiles lift one by one | Your top 4 outlets, upfront. |
| 16.5–18.6 | Tap the header → sheet up → tap the test outlet → sheet away | Any outlet, instantly. |
| 18.5–20 | The test outlet: push on the channel chart | Every channel, one view. |
| 20–25.5 | Strip slides out with the beam; tap (21.5); story (Sales → Channel → All Caught Up) | Your daily snapshot, in one tap. |
| 25.5–27.6 | Story closes; tap the header → sheet up → tap "All Outlets" → sheet away | – |
| 27.66–31 | All Outlets: amber alert blinks twice, pops in (28.0); scroll down (28.5); Action Center lifts off the screen (29.5) | What needs you, *comes first.* |
| 31.5–34.5 | Operations tab; leakage banner lifts | Catch leaks before they cost you. |
| 34.5–38 | Live Orders tab; 148m tile lifts | Every live order, every table. |
| 38.5–44 | Explore tab; swipes 39.5 / 40.5 / 41.5 / 42.5 | Every Petpooja product. One swipe. |
| 44–48 | Phone recedes; pill outlets → orders → products → business | All your business. At a glance. |
| 48–52.5 | POSS lockup, MERCHANT APP, Update today; fade at 51.25 | – |

**How v7 looks, beat by beat** (same times as the table above)
| Time | v7 |
|---|---|
| 0–4 | Old app on a dark stage. White supers with a light-blue serif accent. |
| 4.5 | The glass shatters into daylight with a soft white flash. |
| 5–10 | Light stage: sign-in, then the fingerprint (press and ripple, no burst). |
| 11.5–13.5 | A fine white ring draws itself round "12.4% higher". |
| 13.5–16.4 | The real top 4 tiles lift off the screen. |
| 27.66–31 | The alert pops in; the real Action Center lifts off. |
| 32–34.5 | The leakage card lifts. |
| 36–37.9 | The 148m tile lifts with a peach glow. |
| 38.9–44 | Product chips fly in from depth. One lights up on each swipe. |
| 44–48 | Glossy blue word-swap pill, then "At a *glance.*" |
| 48–52.5 | Blue end card. The logo card settles in without overshoot. |

**Measured (v7):**
- Sync: shatter 4.500, drop 10.000, end card 48.000.
- Loudness: −13.9 LUFS, peak −3.4 dBFS.
- All by meter. Nobody has listened to it yet.

**Notes**
- **5-tab nav on All Outlets:** the Alert page uses it (with Operations and Explore), unlike the tour guide's 3 tabs. The film follows the Alert page. Operations is opened from All Outlets and shows the test outlet's kitchen.
- **Snapshot strip on the test outlet:** it sits there because the latest All Outlets design has no strip.
- **Temp music:** synthesised, checked by meter only.
- **Placeholder data:** ₹2,86,569, test outlet names on the tiles and in the sheet.
- **"Scan yor fingerprint" typo** on the fingerprint sheet.
- **My placeholder motion:** the tab-change pill and alert blink timing.
- **Not Pantheon (v7):** only the Instrument Serif accent words remain (Pantheon is Inter only). They need a yes from the brand owner before external use. The yellow scribble and the mascot left with v6.

## Known gaps
- Scene 4's hero chart exists only in the Figma New Dashboard design (`1523:13760`), not in the HTML prototype.
- 9:16 reframe not done.

## Next
Step 6: animatic. 1920×1080 from the real screens, simple moves only, MP4 at 30 fps, reviewed against a temp track before any polish.
