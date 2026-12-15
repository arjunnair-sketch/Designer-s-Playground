# v14 review — 23 Nov 2026

The project folder is still `v10/`; its content is now the v14 cut. v13 is `renders/merchant-app-film-v13.mp4`; its notes and v12's follow below, unchanged. The screen files as exported from Figma are kept in `assets/svg/_orig/`.

v14 answers three notes on v13 (23 Nov).

| # | Note | What changed |
| --- | --- | --- |
| 1 | No test-account names; use Delhi Darbar and matching names | Every outlet name on the app screens is a Delhi Darbar name (list below) |
| 2 | Remove the weekly comparison from the video and the design | The "12.4% higher than previous 7 days" pill is gone from both dashboards. The comparison feature beat and the matching problem beat ("a sales figure with nothing to compare it to") are cut |
| 3 | Use the real logo animation at the end | The film ends on the POSS logo animation, with its own sound, after the tagline |

## Length and timing
- **Length:** 85.4 s (was 91 s). Two beats of 4.8 s each are removed, and the 5 s logo animation is added after the tagline.
- **Why 4.8 s:** the music is 100 BPM, so 4.8 s is exactly two bars. The music is cut by the same amount in the silence before a hit, twice, so the drop, the peak and the final hit still land on the picture.
- **New landmarks:** unlock and drop 28.85 · morning breakdown 52.85 · Explore peak 64.85 · final hit 74.45 · logo animation 80.4–85.4.
- **How the files express it:** scene code keeps the times of the 91 s cut and maps them (`at()` in `product.html`, `tl.shiftChildren` in `act1.html`, `N()` in `stage.html` and `fx.html`, `tools/cut.py` for sound).
- **Problem row:** four problems instead of five.

## Outlet names
| Where | Before | Now |
| --- | --- | --- |
| Top Outlets, fourth tile | A test-account name | Delhi Darbar (North) |
| Outlet sheet, third chip | The test outlet | Delhi Darbar (North) |
| Outlet sheet, list | The test account's outlet names | Delhi Darbar 1, Delhi Darbar 2, Delhi Darbar (Gujarat), Delhi Darbar Ahmedabad, Delhi Darbar Surat, Delhi Darbar Vadodara, Delhi Darbar (North), Delhi Darbar Ajmer |
| Single-outlet header (dashboard, Live Orders, Operations) | The test outlet | Delhi Darbar Udaipur |

- **How:** the Figma exports have their text as outlines, so the old names are deleted from the SVGs and the new ones are set as live text in Inter at the design's measured sizes (`label()` in `product.html`).
- **Opened outlet:** the film now taps the "Delhi Darbar Udaipur" chip, which is fully on screen; the old cut tapped a chip cut off by the screen edge.
- **Unchanged:** outlet IDs in the sheet and "Delhi Darbar Gandhinagar", which was already in the design.

## The comparison
- **Screens:** the pill is deleted from `dash.svg` and `outlet_bk.svg`, and the total block is moved down 18 units so the spacing stays even.
- **Film:** removed "A sales figure… with NOTHING to compare it to." and "One total for the week… and how it compares with the seven days before!", with their visuals.
- **Still in the film:** the Daily Snapshot story page says "51% vs last week". It belongs to the Snapshot feature, so it was left; it is a one-line change if it should go too.
- **Figma:** the design file itself was not edited.

## The ending
- **Order:** "Merchant App" on the final hit → "Your whole business, at a glance." → the button → the page opens to white → logo animation.
- **Clip:** `assets/video/outro-poss.mp4` is the user's file (1080 × 1920, 5 s, white ground). It is shown 1.2× and baked onto a 1920 × 1080 frame whose sides are the clip's own white (`outro-poss-wide.mp4`), so no edge can show.
- **Sound:** the clip's own sound is used (`assets/audio/outro-sting.mp3`, +5 dB). The music fades out as it starts.

## How v14 was checked
- **Lint:** 0 errors, 9 warnings (same kinds as before).
- **Studio preview:** about 40 frames: every renamed screen, both cut points, the ending.
- **Render:** contact sheets every second (85 frames) and six frames around each of 8 transitions (48 frames). No test name, no comparison pill, no stray element, no edge around the logo clip.
- **Sound:** the render measures −15.8 LUFS, true peak −1.7 dBFS, and matches the simulated mix within 0.9 dB in every second. The two music splices sit in silence (−37 dB and −41 dB just before the cut).
- **Not verified:** nobody has listened to it.

## v15 (24 Nov): female narrator, Meera Joshi
The user chose option B and added: "in some part the voice seems to be over expressive. Instead of speaking with a soft expressive voice she seems to be shouting. Don't make it neutral, keep it expressive but control the pitches. Use eleven labs."

**What changed:** only the narration. Picture, music, effects and timings of the scenes are those of v14.

- **Voice:** Meera Joshi (Magnific voice 223), ElevenLabs eleven_v3, the whole narration in ONE take (`audio-v15/raw/meera-s55.mp3`). Since the second render one sentence comes from a re-recording (see "Narration faults fixed" below); the listener hears no change of voice there.
- **Why the sample shouted, measured:** on "Meet… the Merchant App!" her pitch reached about 480 Hz against a typical 270 Hz, and that line and "Every report lives in a DIFFERENT app!" were the loudest of the take, while other lines sat 10 dB lower.
- **How it was softened:**
  - no exclamation marks and no capitals in the script (both push this model to exclaim);
  - soft cues only: warm, soft, gentle, calm, smiling, reassuring, curious, satisfied, playful, proud;
  - stability raised from 0.35 to 0.55 (steadier pitch, still short of the 0.7 that flattens), speed 1.1, similarity 0.85.
- **Three full takes were recorded** (stability 0.45, 0.55, 0.65) and screened blind with the earlier sample as the control. The listener called out the sample for "strong shouting" on those same two lines (softness 3 of 10), and rated the 0.55 take the best: no raised lines, softness 9.5, expressiveness 7.5. The 0.65 take was the pushiest of the three, so a higher setting is not automatically calmer.
- **In the assembled track:** line levels sit within about ±1.5 dB after small per-line trims; the liveliest words by pitch are the short ones ("Tap it.", "Sort it.", "Switch…", "Meet…"), none of them loud. The listener's check of the assembled track: every line present and cleanly cut, no raised moments, softness 8.5, expressiveness 7.5, one consistent voice.
- **Timing against the picture** (written for the first render, 45 clips; 36 since the third, see "Pauses set back to her own"; same 6 % speed-up as before):
  - "one… by one." is one phrase in this read; its second "one" lands on the second hop.
  - Marketing / Finance / Staff / Stock are four clips, one per logo.
  - "Every morning," and "yesterday is ready" are two clips, so "yesterday" still lands on the strip's loop.
  - "you find out too late", "And when something needs your attention?" start a little earlier and "in one app." a little later, so their key words stay on their cues.
- **Voice treatment:** lighter than the male chain (high-pass, the same compressor, no EQ).
- **Credits:** 768 for the three full takes, 92 for two re-recordings of one sentence (second render).
- **Checked in the first render (`v10_2026-11-24_12-15-48.mp4`, replaced, see below):** the picture is bit-identical to v14 (same MD5 of the decoded video); the sound matches the simulated mix within 0.62 dB in every second; −15.6 LUFS, true peak −1.7 dBFS. The listener's pass on the finished film: every line audible over the music, no raised moments, delivery "soft and expressive", and all 16 word-to-picture cues it was asked about within a quarter of a second.
- **Not verified by a person:** nobody has listened to it yet.
- The male-voice state (tools, audio list, voice and bed files, compositions) is in `../v10-v14-backup/`; `renders/merchant-app-film-v14.mp4` is untouched.

### Narration faults fixed (24 Nov, second v15 render)
The user's note on the first v15: "Check on narration there are few issues like stammering or repeating words multiple times."

Three faults. All three came from how I cut the take, or from one word of the take; none from the voice or its settings.

| # | Where | What was heard | Cause | Fix |
| --- | --- | --- | --- | --- |
| 1 | 0:20 "Every report lives in a different app." | "a dif… ferent app" | My cut fell inside "different". A weak "ff" looked like a pause in the level trace, and both halves played part of it | The sentence plays uncut (clip `b3`), timed so "different" still lands on the shake |
| 2 | 0:26 "Meet the Merchant App." | "Meet" clipped, then a pause twice as long as hers, and the name about 0.2 s late | The cut after "Meet" faded out its "t". The second half's in point was 0.2 s before its words | The sentence plays uncut (clip `b5`) with the 0.23 s pause she makes herself; "the Merchant" and "App" now land on their titles |
| 3 | 0:35 "Your top outlets, ranked." | "ranked" trailed off, heard as "rant" | The take: the word fades away before the pause | That sentence and the next come from a re-recording (`audio-v15/raw/meera-patch-ranked-1.mp3`), read with the lines before and after as lead-in and lead-out; "ranked." lifted 4 dB |

- **A first fix of fault 1 was dropped.** It moved the cut to just before "different" and kept a 0.25 s pause (`renders/v10_2026-11-24_13-29-34.mp4`). It faded out the "a", and in a blind comparison the listener called the pause "clearly noticeable".
- **The rule now in `tools/vo_v12.py`:** cut only where the recording has a real pause, and never put a pause where she did not make one.
- **How the faults were found and the fix checked** (I cannot listen; Magnific's video analysis is the listener):
  - Every clip alone in its own slot, written down sound by sound. Before: "…in a dif-" / "-ferent app" and "…outlets ran-" flagged, nothing else. After: every clip clean; "Meet… the Merchant App" is noted for her own pause.
  - Blind side-by-side of the passage in three edits, fluency out of 10: first v15 = 3 ("mid-word splice"), first fix = 6, final = 9 ("completely smooth").
  - `tools/voice_edges.py`: where speech really starts and ends in the recording against each clip's window and fades. Before, the fade-out ran 104 ms into "a" and 109 ms into "Meet" (fault 2 was found this way; the listener had passed "Meet" twice). Now no fade touches a word: three overlaps of 15 ms with a dying "ng".
  - Whole film, voice only and full mix: no stammer, repeated word, cut word or odd pause.
  - The finished render: every sentence 10 of 10 for fluency, no change of voice at the re-recorded sentence, no shouting.
- **Left as they are:** phrases the script repeats on purpose: "And when something needs your attention" (0:07 and 0:39), "The Merchant App" (0:27 and 1:14), "twenty-eight outlets" (0:01 and 0:30).
- **Render `v10_2026-11-24_13-45-33.mp4`:** picture bit-identical to v14 and the first v15 (same MD5 of the decoded video); sound within 0.6 dB of the simulated mix in every 50 ms window; -15.6 LUFS, true peak -1.8 dBFS; lint 0 errors.
- **Simulated mix corrected:** `tools/sfx_v12.py mix` now applies each effect's fade-out. Before, it ran up to 6 dB hot under the riser's tail (28.1 to 28.4 s) and did not match the render there.
- **The state before this fix** (tools, audio list, voice and bed files): `audio-v15/fix1/` is the dropped first fix; `audio-v15/vo_v12_before-stammer-fix.py` is the first v15 table.
- **Not verified by a person:** nobody has listened to it yet.

### Pauses set back to her own (24 Nov, third v15 render)
Raised by the 45 s cut's session, not by the user: some pauses in the film are longer or shorter than the ones she made. `tools/voice_pauses.py` prints every pause as the film plays it against her own.

**Measured:** 42 pauses. Nine inside sentences differed from hers by more than 0.12 s and by half as much again. I had split those sentences at a real pause and then stretched or squeezed the pause to hold two picture cues.

**Six sentences now play uncut in her rhythm.** Each is anchored on its second half, which stays where it was, so the key words keep their cues:

| Sentence | Pause was | Now (hers) | What moved |
| --- | --- | --- | --- |
| "And you check them, one by one." | 0.54 s | 0.21 s | "And you check them" starts 0.34 s later, as the report card appears |
| "And when something needs your attention, you find out too late." | 0.96 s | 0.51 s | First half 0.45 s later, over the ringing bell |
| "All twenty-eight outlets, sitting on one screen." | 0.68 s | 0.20 s | First half 0.48 s later, as the outlets fly to the header |
| "And when something needs your attention? You get an alert." | 0.22 s | 0.48 s | First half 0.26 s earlier; "attention" now falls on the bell |
| "Switch, in a tap." | 0.38 s | 0.15 s | "Switch" 0.24 s later |
| "Every morning, yesterday is ready as a short story." | 0.08 s | 0.33 s | "Every morning" 0.25 s earlier |

**Left on their picture cues, so these pauses are not hers:**
- The four names "Marketing, Finance, Staff, Stock": each stays on its logo, pauses 0.06 to 0.14 s shorter than hers.
- "…Attendo and Inventory? | One tab away.": 0.25 s against her 0.75 s. The names sit on their tabs and the answer on the music's peak.
- "Every report you need | in one app.": 1.06 s against her 0.23 s. The picture changes screen in between, and the male cut had the same beat.
- "Tap it. / Sort it. / Done.": each on its own action (pauses 0.41 and 0.64 s against 0.41 and 0.46 s).

**Evidence, and its limit:** this change rests on measurement and on the picture's cues, not on a listening result.
- I ran a blind test of each passage in pairs (film timing against her uncut read) in two slot orders. The listener preferred the later slot in 12 of 13 pairs, reversed itself in 4 of the 5 pairs whose order was swapped, and gave pause lengths that did not match the audio. Its paired judgements of pause length are not usable.
- The one preference that survived the swap was the four-name list in her rhythm ("rushed and tightly clipped" as the film plays it). The list is kept on its logos all the same; moving it to her rhythm would put the first name 0.25 s before its logo and the last 0.20 s after.
- All pauses concerned are clean silence (no breath is cut).

**Checked:** key words at the same film times as before (5.00, 14.90, 37.10, 50.80, 59.32, 63.18, 64.49 in 91 s-cut time); no fade touches a word (`tools/voice_edges.py`); at their new positions the moved phrases sit as far above music and effects as before (mean 11 to 16 dB); whole-film listening pass, voice only and full mix: every sentence 10 of 10, nothing masked, no change of voice. Voice clips: 36 (43 before).

**Render `v10_2026-11-24_14-24-53.mp4`:** picture bit-identical again (same MD5 of the decoded video); sound within 0.8 dB of the simulated mix in every 50 ms window; -15.6 LUFS, true peak -1.9 dBFS; lint 0 errors.

**State before this change:** `audio-v15/fix2/` (tool, audio list, voice track, bed, mix); render `renders/v10_2026-11-24_13-45-33.mp4`.

**Not verified by a person:** nobody has listened to it yet.

### Delivered files (v15)
- **Master:** `renders/merchant-app-film-v15.mp4`. 85.4 s, H.264 1080p30, 52 MB. Same file as `renders/v10_2026-11-24_14-24-53.mp4` (the third render: narration faults fixed, six pauses set back to her own).
- **Earlier v15 renders, kept:** `v10_2026-11-24_12-15-48.mp4` (first, with the faults), `v10_2026-11-24_13-29-34.mp4` (dropped first fix), `v10_2026-11-24_13-45-33.mp4` (second: faults fixed, pauses as before).
- **Web copy:** `renders/merchant-app-film-v15-web.mp4`. x264 CRF 20, 33 MB.
- **Other takes kept:** `audio-v15/raw/meera-s45.mp3` (a little brighter) and `meera-s65.mp3` (pushier).

## Female narrator options (24 Nov, asked for by the user: "2 female voices that can replace this male voice. Same criteria needed")
Nothing in the film has changed yet. Two options are ready to listen to, in `merchant-app-film/voice-options/`:
- **A · Priya Kapoor** (Magnific voice 229): `female-voice-A-priya-kapoor.mp4`. Bright and lively, the more radio-presenter of the two.
- **B · Meera Joshi** (voice 223): `female-voice-B-meera-joshi.mp4`. Warm, assured, the more mature of the two.

Each sample is the same 28 s of the film's script over the film's own music at the film's loudness (−15.7 LUFS), with the drop landing after "Meet… the Merchant App!". Voice treatment is lighter than the male chain: high-pass, the same compressor, 6 % faster, no EQ.

**Criteria (the ones the male voice had to meet):** sounds 30–35; carries emotion like a radio jockey; natural Indian English with no rolled r's; one consistent voice from line to line and from one recording to the next.

**How they were chosen, since I cannot listen** (blind tests through Magnific's video analysis, plus pitch measurement):

| Voice | Blind casting rank (two orders) | Age heard | Energy heard (of 10) | R in "Every morning, yesterday is ready… as a short story" | Two separate recordings |
|---|---|---|---|---|---|
| Priya Kapoor, 229 | 2nd, 2nd | 30–35 twice, 20–30 once | 8, 8.5, 8 | light tap or smooth in all four tests | recognised as one voice; one take more theatrical than the other; same line 9 % apart in pitch |
| Meera Joshi, 223 | 3rd, 1st | 30–35 twice, 30–40 once | 7.5, 9, 6 | light tap or smooth in all four tests | "one continuous session"; same line 15 % apart in pitch |
| Meera Reddy, 253 | 1st, 3rd | 30–35 | 8.5, 8 | rolled in two of four tests | pitch within 2 %, but not offered because of the r's |
| Shreya Malhotra, 1001 | 4th, 5th | 25–33 | 8, 7.5 | smooth | not tested |
| Nisha Gupta, 238 | 5th, 4th | 25–30 | 7, 8 | smooth | not tested |
| Meera Iyer, 999 | 6th, 7th | 30–40 | 6.5, 6 | heard as a heavy non-Indian accent both times | not tested |
| Pari Patel, 265 | 7th, 6th | varied | 4.5, 6.5 | smooth | flat and slow, not tested |

- Settings for all: eleven_v3, stability 0.35, speed 1.15, similarity 0.85. Auditions in `v10/audio-v12/female/` (`…-take2.mp3` is the second recording, the film's last section with its lead-in).
- The listener is not reliable on 5-second clips: in the calibrated r test it rated the male take the user had rejected as smooth. The table uses only what repeated across tests.
- Credits: 956 (seven auditions, three second takes).
- **To cut the chosen voice in:** record the whole narration in as few takes as possible, each starting with the previous lines as a lead-in; re-cut all 43 segments in `tools/vo_v12.py`; re-check the voice EQ, which was set for a male voice.

## Fixed after the first v14 render (found by the fork working on the 45 s cut)
- **Stray dots from the hand-drawn marks.** Each mark was set to full opacity when the scene was built, so the round cap of its path showed as a dot long before the mark was drawn: one 26 px green dot beside the phone until the big tick, four or five tiny dots on the phone screen, one under the tagline. Marks now stay hidden until drawn (`immediateRender: false` in the draw helpers), and the shared `.pen` rule uses a dash gap longer than the path so no cap can flash at the far end when a stroke starts.
  - The dots were in v12 and v13 as well.
- **A sliver of "Operations."** stayed at the top of its line after it left; captions now move 140 % instead of 115 %.
- **Drawn lines popped on instead of drawing** (found while checking the fix above; in every render since v12). GSAP rounds any px tween on a non-transform property to whole pixels, and with `pathLength="1"` the dash offset runs 1px → 0px, so each stroke stayed hidden for the first half of its tween and then appeared complete in one frame. That hit all 21 hand-drawn marks (loops, ticks, underlines, the slash on the recap card) and the route on the map, which never followed the two hops and appeared whole during the pull-back. Every stroke tween now has `autoRound: false` (`draw()` in `act1.html` and `product.html`, the two `#a-rt` tweens, `#en-ul` in `ending.html`).
- **Checked in the final render (`v10_2026-11-23_13-59-20.mp4`):**
  - Three frames of each of the 21 marks (30 %, 60 %, just after the end): each one is part-drawn, then more, then complete. Twelve frames of the map: the line reaches Ahmedabad on the first hop, Ajmer on the second, then runs through the other 25.
  - Compared with the previous render frame by frame (PSNR): 1,353 of 2,562 frames are identical, and the only stretches that differ visibly are the 21 marks and the route (5.0–6.9 s). Elsewhere the difference is encoder noise (47 dB or better).
  - The phone screen at full size (no dots) and the caption line after "Operations." (clean), from the render before.
  - Sound is bit-identical to the previous render (same MD5 of the decoded audio): −15.8 LUFS, true peak −1.7 dBFS.
- **Lesson:** a contact sheet that samples a stroke only after it has finished cannot tell a draw from a pop. Sample inside the tween (30 % and 60 % of its duration).
- **White box behind the Daily Snapshot strip** (the user's note, with a close-up screenshot). The strip was the last raster left from the v10 cut, `assets/screens/strip.png`, a Figma export flattened on white, so its rounded corners and edges showed white over the blue dashboard.
  - It is now `assets/svg/strip.svg`: the strip's own vector layer cut out of the Figma export `outlet_bk_viewed.svg` (node "Snapshot strip": navy gradient at 90–94 %, 1 px white rim at 60 %, top highlight), transparent outside its corners.
  - The white orders card on top of it (`#p-bkcard`) was a square piece of the screen that began 1 unit above the card, which left a line of background between strip and card and blue wedges at the card's corners. It is now cut to the card's own rounded shape (`clip-path`), so the strip runs behind the card as in the design.
  - Checked in the render at full size: the slide-out (51.7–52.2 s), the close-up (53.45, 54.3 s), the story opening out of the strip (54.8–55.0 s) and the return before Explore (60.8–61.6 s). Against the previous render only 51.67–54.93 s and 60.80–61.67 s differ; 2,045 of 2,562 frames are identical and the sound is bit-identical.
  - Only `signin_bio.png` is still a raster screen in the film; it is a full, opaque screen.
- **Explore: the screen jerked while Finance was named** (the user's note: "there is a icon of snapshot… giving a jerk"). The Figma frame for Finance differs from the other three Explore frames in two ways, and Finance is on screen for only half a second, so both read as a jump:
  - Its tab row has five tabs (Snapshot first), which pushed the other four sideways. `assets/svg/explore_finance.svg` now has the same four tabs as the others, Finance selected (the selected Finance tab moved 61 units left; the other three taken from the Marketing and Attendo exports).
  - Its card sits 9 units higher (y 149, the others y 158). The card group is moved down 9.
  - The original export is kept in `assets/svg/_orig/explore_finance.svg`. In the render only 63.33–64.00 s differs from the render before.
- **The voice changed when the Snapshot scene starts** (the user's note: "It has a Russian accent… Maintain the continuity"). That is where the fourth recorded section began. The narrator, Viraj Mehra, is a Hindi voice; in that take (`ve-d`, stability 0.2) the r's in "Every morning, yesterday is ready… as a short story" came out rolled, with a staccato rhythm.
  - **First attempt, `vc-d` (the other take of the same lines, recorded with section B): the user answered "Still off".** Its r's are smooth, but it opens the scene about 15 % lower in pitch and much flatter than the lines before it (median 91 Hz, top of range 123 Hz, against 105 and 140 Hz), so the voice dropped in pitch and energy exactly where the accent had been. I had checked the accent and not the register.
  - **Now `vg-d3`.** Four new takes were recorded with the two lines that come before the scene as a lead-in ("Want one outlet up close? Switch… in a tap!"), so the read carries on in the same register; the lead-in is cut off and never used. Settings: eleven_v3, stability 0.35, speed 1.15, similarity 0.85 (the first two sections were 0.2 and 0.25).
  - How it was chosen, since I cannot listen. Magnific's video analysis (which hears audio) was asked blind questions about test clips, and each line's pitch was measured:
    - On the opening sentence from six takes, not told which was in the film, it rated `vc-d` worst ("deep, sluggish, dragging") and `vg-d3` the best continuation of the line before it.
    - On the whole passage, with the first cut as a control, it found rolled r's on eight words of the first cut and none in `vg-d3`.
    - On the three versions in context (the 10 s before the scene, then the scene), it described the first cut as "a different persona, rolled r's", the second as "lower, flatter, a drop in momentum" and `vg-d3` as "the same narrator smoothly carrying on". Those two descriptions match what the user said about each, which is the reason to trust the third.
    - Broad labels ("American", "British", "Russian") changed from one run to the next and were not used.
  - Timing: "yesterday is ready" lands on the strip's loop and "as a short story" on the story opening, as in the first cut. "Sales." / "Channels." and "Live orders!" / "Operations!" are spoken back to back in the take and are cut at the short silences between them. The four product names stay within 0.10 s of their logos.
  - Render `v10_2026-11-23_16-14-06.mp4`: the picture is bit-identical to the render before (same MD5 of the decoded video); −15.8 LUFS, true peak −1.7 dBFS; the sound matches the simulated mix within 0.9 dB in every second.
  - **Two mix findings, measured and left as they were:**
    - In the Snapshot passage (52.85–64.85 s) the music is a few single notes with long gaps, so it sits 17–21 dB under the voice there, against about 10 dB in the rest of the film. I tried a soft reverb wash under the passage, twice (ducked by the voice, then at one steady level). In two blind comparisons of full mixes the listener ranked the unchanged mix first both times: the ducked wash pumped between the short lines, and the steady one was heard as the music "dropping considerably". The music mix is therefore unchanged. The experiment is kept in `audio-v12/backup/sfx_v12_wash-experiment.py`.
    - The "short room" on the voice described in the v12 notes was never applied: in this ffmpeg (8.x) `afir` with `dry=0` mutes the signal going into the convolution, so the send was silent. The voice in every delivered cut is dry. I left it dry, because that is the sound the user has heard and judged; `ROOM_DB` in `tools/vo_v12.py` adds it (−37 puts it 20 dB under the voice).
  - Takes kept in `audio-v12/raw/`: `vf-d1`, `vf-d2`, `vg-d1` (second choice, a little more relaxed), `vg-d2`, `vg-d4`. Earlier voice files and tables are in `audio-v12/backup/`. Credits: 588 for six comparison takes.
  - Not verified by a person: nobody has listened to it yet.

## Delivered files (v14)
- **Master:** `renders/merchant-app-film-v14.mp4`. 85.4 s, H.264 1080p30, about 4.9 Mbps, 52 MB. Same file as `renders/v10_2026-11-23_16-14-06.mp4` (the final render). The five earlier v14 renders can be deleted: `v10_2026-11-23_13-26-54.mp4` (stray dots), `v10_2026-11-23_13-44-22.mp4` (strokes still popping on), `v10_2026-11-23_13-59-20.mp4` (white box behind the Snapshot strip), `v10_2026-11-23_14-35-25.mp4` (Finance jerk in Explore, first voice take from the Snapshot scene on) and `v10_2026-11-23_15-44-14.mp4` (second voice take, lower and flatter). `renders/v14-snapshot-strip-before-after.png` shows the strip before and after.
- **Web copy:** `renders/merchant-app-film-v14-web.mp4`. x264 CRF 20.
- **Magnific credits:** 588 spent on v14 (six voice takes for the last section: one used, five for comparison).

---

# v13 review — 23 Nov 2026

The project folder is still `v10/`; its content is now the v13 cut. v12 is kept in `../v10-v12-backup/` and as `renders/merchant-app-film-v12.mp4`; its notes follow below, unchanged.

v13 answers the user's five notes on v12 (23 Nov). Story, timing, voice and music are the same as v12.

| # | Note | What changed |
| --- | --- | --- |
| 1 | Too many colours, it feels like AI slop; no spotlights or dots | Light rays, floating dots, the coloured glow pools, the sun and the moving beams are removed. One soft glow of the same blue stays behind the subject |
| 2 | Backgrounds should match the app's blue, darker shades allowed (see the FlowUp reel) | Every background is a shade of #1770ee: navy for the problems, royal for the product, the brand blue for the big moments. Type is white and light blue |
| 3 | Use the real product logos from Figma | Marketing Automation, Finance, Attendo and Inventory are exported from the LOGOs page (node 6348:2178), both variants each, into `assets/logos/` |
| 4 | Open on a map of India with the outlets in different places | The film opens on India with 28 outlets at 28 cities; "one by one" is now the camera travelling outlet to outlet along a route line |
| 5 | The outlet icon was too generic | A drawn storefront (sign, striped awning, door, windows) standing on a location dot, used on the map, in the header pour and in the problem row |

## What changed in the files
- **`compositions/stage.html`** is rewritten: 14 moods in eight blue shades, one glow, one horizon, the end flash. Nothing else.
- **`compositions/act1.html`:** new opening (map, pins, count-up, route), white-on-blue figure page, blue day-to-night behind the clock, logos in place of drawn app tiles, a blue highlight on "different".
- **`compositions/product.html`:** type, chart and ranking recoloured for dark blue; the small map returns on the left before the 28 outlets pour into the header; logos fly into the Explore tabs.
- **`lib/film.js`:** `F.geo`, `F.outlets`, `F.mapXY`, `F.outlet` (the marker).
- **`assets/map/india.svg`:** from `@svg-maps/india` 2.0.0 (CC BY 4.0), recoloured. It is a Mercator map with the official boundary: the whole of Jammu & Kashmir and Ladakh, and Arunachal Pradesh.
  - City positions use a projection fitted to the map's own state shapes; small states land within about 1.5 px.

## Colours that are not blue or white, and why
- **Amber:** only the alert (bell, banner, alert card), as in the app.
- **Green:** only success ("+12.4%", the tick, "Done"), as in the app.
- **Red:** only the Marketing Automation logo, which is red in Figma.

## How v13 was checked
- **Lint:** 0 errors, 11 warnings (the same kinds as v12).
- **Studio preview:** about 45 frames across the film in the new palette.
- **Render:** contact sheets every second (91 frames) and six frames around each of 20 transitions (120 frames). No stray elements, no see-through changes.
- **Sound:** unchanged from v12. The render measures −15.6 LUFS, true peak −1.6 dBFS, and matches the simulated mix within 0.64 dB in every second.
- **Not verified:** nobody has listened to it.

## Delivered files (v13)
- **Master:** `renders/merchant-app-film-v13.mp4`. 91 s, H.264 1080p30, about 5.1 Mbps, 58 MB (smaller than v12 because the backgrounds are plain). Same file as `renders/v10_2026-11-23_12-41-16.mp4`.
- **Web copy:** `renders/merchant-app-film-v13-web.mp4`. x264 CRF 20, about 3.2 Mbps, 36 MB.
- **Magnific credits:** none spent on v13.

## Outlet cities
Mumbai, Ahmedabad, Ajmer (the three checked one by one), then Delhi, Chandigarh, Amritsar, Srinagar, Gwalior, Lucknow, Varanasi, Patna, Guwahati, Kolkata, Bhubaneswar, Visakhapatnam, Raipur, Jabalpur, Bhopal, Nagpur, Hyderabad, Chennai, Madurai, Kochi, Bengaluru, Goa, Aurangabad, Surat, Udaipur. They are placeholders chosen to spread across the country; only the first three come from the demo data.

---

# v12 review — 22 Nov 2026

The project folder is still `v10/`; its content is now the v12 cut. v11 is kept in `../v10-v11-backup/` (its review notes are `REVIEW-v11.md` there) and as `renders/merchant-app-film-v11.mp4`.

v12 answers the user's ten notes on v11 ("still seems too basic"):

| # | Note | What changed |
| --- | --- | --- |
| 1 | Narrator should sound 30–35, with emotion, like a radio jockey | New voice, Viraj Mehra, recorded in four short sections with energetic direction |
| 2 | Voice sounded boxed in; more background and effect sound | Music lifted, kept 10–13 dB under the voice and brought up between lines; a short room on the voice; 154 effect cues (80 before) |
| 3 | Type and element animation too simple | Act 1 is acted out by objects; type is limited to punch words with different behaviours |
| 4 | Background lighting | One `stage` scene: 18 moods, light rays, drifting dust, a sun, sweeping beams |
| 5 | Elements looked blurred; use Figma SVGs | All screens are Figma SVG exports; the phone is laid out large and scaled down |
| 6 | "Needs your attention" scene too blank | Act 1: a clock runs from 2:15 PM to 11:47 PM while alerts pile up. Product: the same alert card is dealt with in four seconds |
| 7 | Scenes overlapped each other | No cross-fades anywhere; every change is an iris, a morph, a push or a mood change |
| 8 | Less text | Twelve short type moments in 91 s, none longer than seven words, and no sentence captions between 39 s and 74 s; the rest is told by objects and the real UI |
| 9 | Alerts: not "the first thing you see" | Line is now "You get an alert. Tap it. Sort it. Done!" |
| 10 | Snapshot → Explore read as one thing | The story is closed with ✕, the camera goes to the bottom bar, a finger taps Explore, the page opens out of that tab |

## What the film is now
- **Format:** 91 s, 1920 × 1080, 30 fps.
- **Scenes** (five files instead of nine):

  | Scene | Time | Contents |
  | --- | --- | --- |
  | `stage` | whole film | light and backgrounds |
  | `act1` | 0–31.2 | the five problems, acted out by objects |
  | `product` | 31–84.05 | one phone from the unlock to "in one app" |
  | `ending` | 84–91 | end card |
  | `fx` | whole film | grain, vignette, last fade |

- **Helpers:** `lib/film.js` (`window.F`): hand-drawn pen paths, and camera aiming in the design's own units (390 × 844).
- **Type:** Inter Tight 800 for display, Instrument Serif italic for accents. Files are in `assets/fonts/`.
- **Phone:** the same CSS iPhone as v11, but laid out 1100 px wide and scaled down for wide shots, so close-ups are never upscaled.
- **Screens:** `assets/svg/`, exported from the Figma file as vectors. Two frames with background blur (sign-in sheet, splash) do not export as SVG and stay PNG.

## Act 1, beat by beat
| Time | Line | What is on screen |
| --- | --- | --- |
| 0.5 | Twenty-eight outlets. | 28 shop tiles fly in and form the number 28 |
| 3.3 | And you check them… one… by one. | The tiles queue up; a frame steps along them, a report card flips per outlet, a counter runs to 28 |
| 7.5 | A sales figure… with NOTHING to compare it to. | The total opens into a sheet of paper; three empty comparison slots; a hand-drawn question mark |
| 11.9 | And when something needs your attention… you find out too late. | A clock runs from 2:15 PM to 11:47 PM as the sky goes from noon to night; the alert ages from "Just now" to "9 hours ago" and two more stack up |
| 16.9 | There's no recap of yesterday when you wake up. | The clock face becomes the sun; an empty "Yesterday" card is struck through |
| 20.5 | Marketing. Finance. Staff. Stock. Every report lives in a DIFFERENT app. | The card splits into four app tiles that light up one by one, then drift apart, each with its own little report |
| 26.9 | So… we broke it down. One problem at a time. | Five problem tokens in a row, looped and ticked one at a time, then drawn into one light that takes the shape of a phone |

## Product, beat by beat
| Time | Line | What is on screen |
| --- | --- | --- |
| 31.0 | Meet… the Merchant App! | The light becomes the phone; the title sits either side of it; one fingerprint press opens the app |
| 34.9 | All twenty-eight outlets… sitting on ONE screen! | The 28 shops return and pour into the header; a number rolls down from 28 to "One" |
| 39.4 | One total for the week… and how it compares with the seven days before! | Pen underline on the total; the comparison chip lifts out and becomes a two-bar chart with a counting +12.4% |
| 44.5 | Your top outlets, ranked… and a tap away from the detail. | Rank badges on the tiles, a three-row ranking, the first tile lifts under a tap |
| 49.1 | And when something needs your attention? You get an alert. Tap it. Sort it. Done! | A bell rings and drops into the phone as the amber banner. Beside the phone, Act 1's alert card goes "Just now" → "Sorting it…" → "Done" |
| 56.3 | Want one outlet up close? Switch… in a tap! | Header tap, the outlet sheet, a tap on the test outlet; the outlet opens out of the chip |
| 62.3 | Every morning, yesterday is ready… as a short story! Sales. Channels. What changed… and why. | 6:59 turns 7:00 as the Snapshot strip slides out; a tap opens the story; pen marks follow the voice |
| 71.5 | And Marketing, Finance, Attendo and Inventory? One tab away! | ✕ closes the story, a tap on Explore opens it; Act 1's four app tiles fly into the four tabs |
| 76.7 | Live orders! Operations! Every report you need… in ONE app! | Three taps on the bottom bar, each page opening out of its tab |
| 84.2 | The Merchant App. Your whole business… at a glance. | End card |

## Voice
- **Voice:** ElevenLabs **eleven_v3** through Magnific, Viraj Mehra (voice 644).
  - Chosen by measurement: median pitch about 98–111 Hz against Troy's 143 Hz, so it reads older.
  - Auditioned against four other voices (files in `audio-v12/aud/`).
- **Recording:** four short sections instead of one long read. Long takes came out flat; short sections with energetic tags carry more pitch movement.
- **Processing** (`tools/vo_v12.py build`): compression, −2.5 dB at 330 Hz, +2.5 dB at 4.6 kHz, +2.5 dB shelf at 9.5 kHz, 6 % faster with pitch kept, a short room at −27 dB, limiter.
- **Placement:** 47 segments cut at measured silences, each placed on its own cue.
- **Not verified:** nobody has listened to it. The choice rests on pitch and loudness measurements.

## Music and effects
- **Music:** the v11 Lyria 3 Pro track (drop 33.65, breakdown 62.45, peak 74.45, final hit 84.05).
  - Lifted ×2.8 in act 1 and ×4.4 in the morning passage, which were almost silent before.
  - Ducked by the voice with a 2:1 sidechain: 10–13 dB under the voice while it speaks, −19 to −22 dBFS between lines.
  - The music's own peaks are held at −7 dB, because the lifted passages carry drum hits that would otherwise reach full scale.
- **Effects:** 154 cues in `tools/sfx_v12.py`, each one tied to something visible. New sounds: pops, pen strokes, a clock, shimmers.
- **Writing the audio into the film:** `tools/audio_html.py` rewrites the voice, music and effects blocks of `index.html`, applying one master gain.
  - After any change to the cue tables: `python3 tools/vo_v12.py place && python3 tools/sfx_v12.py bed && python3 tools/audio_html.py`.
- **Mix:** the delivered render measures −15.6 LUFS integrated, true peak −1.6 dBFS.
  - It matches the ffmpeg simulation (`tools/sfx_v12.py mix`) to within 0.64 dB in every second, 0.05 dB on average.

## How it was checked
- **Lint:** 0 errors, 11 warnings (file length, voice clips that touch at cut points, two intended tween overlaps).
- **Studio preview:** about 150 frames across both passes, at least two per beat.
- **Render 1:** contact sheets every second (91 frames) and six frames around each of 38 transitions (228 frames).
- **Render 2:** six frames around each of 21 changed beats (126 frames).
- **Render 3:** the delivery. Its audio was compared second by second with the simulated mix.

## Fixed during review
- **Page changes inside the phone were cross-fades.** Two screens showed through each other for about 0.3 s (Explore, the four Explore tabs, Live Orders, Operations, back to the dashboard, the unlock). Each page now opens as a solid circle out of the thing that was tapped (`bloom()` in `product.html`).
- **Story page change** was a fade with the dashboard showing through; it is now a solid push.
- **A stray amber ring** stood beside the phone from 31.0 to 33.6 (the bell's pulse rings rendered early). Fixed with `immediateRender: false`.
- **A stray tick badge** stayed on screen at 30.7–31.2 because the fifth tick was still animating when the fade began. The five ticks now finish first.
- **"Every report…" arrived while the four tiles were still in its line.** The tiles now leave before the first word.
- **Captions behind the phone:** "Live orders." rose while the phone was still crossing it. The phone now stays on the right for all three bottom-bar taps.
- **Music ducking was 0.65 s out of step with the voice.** Found by comparing the first render's audio with the simulation. The helper that builds the ducking key lost the silence before the first line, so the music dipped before each phrase and came back over its end. The key is now anchored at zero, and the bed and the mix were rebuilt.
- **Two tiles crossed each other** as the four apps drifted apart; neighbours now leave to the same side.
- **Half-empty frames filled:** the alert card beside the phone (alerts), the 6:59 → 7:00 clock (Snapshot), a centred phone for the weekly total and for the outlet sheet, larger app tiles (Explore).

## Delivered files
- **Master:** `renders/merchant-app-film-v12.mp4`.
  - 91 s, H.264 1080p30, about 9.9 Mbps, 113 MB.
  - Same file as `renders/v10_2026-11-22_22-51-12.mp4`, which the Studio's Export rendered.
- **Web copy:** `renders/merchant-app-film-v12-web.mp4`.
  - x264 CRF 21, about 3.2 Mbps, 37 MB. The audio is copied, so loudness is unchanged.
- **Earlier v12 renders:** `renders/v10_2026-11-22_22-19-00.mp4` and `renders/v10_2026-11-22_22-38-28.mp4` are review passes with the mis-timed ducking. They can be deleted.
- **Magnific credits:** 2,332 spent on v12 (balance 35,772 → 33,440).
  - My own tally of voice auditions, takes and new effects comes to about 1,790; the rest I cannot itemise.

## Known and left as is
- **Demo data:** test data is still on the real screens (test-account names on the tiles and in the outlet sheet), waiting on clean data.
- **Patches on real screens:** "Verify now" and "Scan your fingerprint" overlays stay until the Figma frames are fixed.
- **The test outlet's chip:** it is cut off by the screen edge in the design, so the film taps the visible part.
- **CTA:** reads "Get the Merchant App". It is the `cta` variable on `ending`.
- **App Store cut:** `../v10-appstore/` is still the v10 look.
