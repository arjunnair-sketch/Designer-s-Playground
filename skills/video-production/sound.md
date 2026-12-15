# Sound

House rules for narration, music and effects in Petpooja product films. Learned on the MerchantApp launch film (male narrator in v10–v14, female narrator in v15) and the Token Display "What's new" film (music and effects only). Where a rule came from a specific note, the note is quoted.

## The narrator

**Who:** sounds 30–35, warm and assured, carries emotion like a radio presenter, but soft, not loud. "Keep it expressive but control the pitches." Natural Indian English with no rolled r's. One consistent voice from the first line to the last. Use ElevenLabs voices unless the designer says otherwise.

**Voices tested so far** (ElevenLabs voices through Magnific; the numbers are Magnific voice IDs):

| Voice | ID | Verdict | Notes |
| --- | --- | --- | --- |
| Meera Joshi | 223 | **House narrator** since MerchantApp v15 | Warm, assured, mature. The design lead keeps a reference recording of the whole MerchantApp narration at the house settings below (kept out of the public repository) |
| Priya Kapoor | 229 | Alternative | Brighter and livelier, more radio-presenter. Her casting sample, at stability 0.35, exclaims more than the house setting (the design lead has it) |
| Viraj Mehra | 644 | Male narrator of v12–v14 | Reads older than Troy (median pitch about 100 Hz against 143 Hz). A Hindi voice: at stability 0.2 some takes rolled their r's and turned staccato, heard as a "Russian accent"; takes at 0.25–0.45 came out smooth. Screen every take |
| Troy | 872 | Male narrator of v10–v11 | Indian English; replaced because the narrator should sound 30–35 |
| Meera Reddy | 253 | Not offered | Rolled r's in two of four tests |
| Meera Iyer | 999 | Rejected | Heard as a heavy non-Indian accent |
| Pari Patel | 265 | Rejected | Flat and slow |

Shreya Malhotra (1001) and Nisha Gupta (238) were smooth but ranked lower in casting and were not tested further.

## Writing the script

- At most 2.5 words per second of film.
- No exclamation marks and no capitals for emphasis: both push the voice model to exclaim. The first female sample "seems to be shouting" for exactly this reason.
- Direction cues stay soft: warm, soft, gentle, calm, smiling, reassuring, curious, satisfied, playful, proud. Not "excited" or "energetic".
- Callbacks are fine (the MerchantApp script repeats "And when something needs your attention" on purpose). Say so in REVIEW.md so nobody "fixes" them.

## Recording

- ElevenLabs `eleven_v3`: stability about **0.55**, similarity 0.85, speed about 1.1.
  - 0.35 exclaims; 0.7 and above flattens. A higher stability is not automatically calmer (0.65 was the pushiest of three takes), so record three takes (0.45, 0.55, 0.65) and screen them.
- Record the **whole narration in one take**, so there is no join between recordings.
- One bad word in a good take: re-record that sentence with the line before and the line after as lead-in and lead-out, cut those off, and check the join cannot be heard.
- A narration in several takes must sound like one read. At every join check all four: accent, pitch register, energy and pace. Fixing only the accent once brought in a take that was lower and flatter, and the note came back "Still off".

## Cutting the narration

- Cut only where the speaker really pauses. **Never insert a pause she did not make**: a 0.25 s pause added inside a phrase was heard as stammering.
- If a word must land on a picture cue, move the whole sentence so it lands there instead of splitting the sentence.
- Check every clip edge against where speech really starts and ends: no fade may touch a word. Silence detection alone is not enough, because a weak "ff" or the closure before a "t" looks like a pause.
- After any re-cut, compare the passage with the uncut read.

## Voice treatment

- Female narrator: high-pass, gentle compression, no EQ, about 6 % faster with pitch kept.
- Male narrator (v12): compression, −2.5 dB at 330 Hz, +2.5 dB at 4.6 kHz, +2.5 dB shelf at 9.5 kHz, 6 % faster, limiter.
- The delivered films have a dry voice. If you add a room reverb, prove it is really applied by measuring the difference (the ffmpeg `afir` trap in tools-setup.md silently dropped it for three versions).
- Normalise the narration to about −17.5 LUFS before mixing.

## Music

- Generate a new track for each film (Magnific; the MerchantApp film used Lyria 3 Pro). Don't reuse another film's score.
- Describe only the music: instruments, tempo, mood, structure, ending. Lyria blocks prompts that name products or brands.
- 100–120 BPM suits these films. Plan the picture on the music's structure: name the drop, the breakdown, the peak and the final hit, and land the big picture moments on them.
- Cut scenes on the bars. To remove time, remove whole bars inside a silence before a hit (two bars at 100 BPM = 4.8 s). To add a scene to finished music, replay whole bars at a bar line instead of shortening scenes the designer has already seen.

## Mix

- The failure to avoid: a narrator "speaking in a close box". The film needs full sound.
- Music sits 10–13 dB under the voice while it speaks and comes up between lines (about −19 to −22 dBFS). Duck it with a sidechain of about 2:1, and anchor the ducking key at time zero (a key that lost the opening silence once made the music dip 0.65 s early).
- Where quiet passages of the music are lifted, hold its own peaks at about −7 dB.
- Deliver at about **−15.5 LUFS integrated** (−16 to −15) with a **true peak of −1.5 dBFS or lower**.
- Check the render against your simulated mix in 50 ms windows; they should match within about 1 dB.

## Sound effects

- Every visible action gets a sound: taps, pops, pen strokes, a clock, whooshes, impacts. The MerchantApp film had 154 effect cues in 85 seconds.
- Natural, never cartoon: no boing, bounce, slide whistle, glitter sparkle or cartoon pop. These read as childish.
- Screen new effects blind before delivery (see "Checking sound" below): alone first, with an effect the designer already accepted as a control, then in the mix. The verdict in the mix is the one that counts.
- Generated footage rarely hits planned beats; re-time the effects to what the clip actually does.

## Films without narration

Short "what's new" or settings films may have no voice: "Play with background music and effect sounds." Then put an effect on every visible move, cut the scenes to the bars, and keep it under a minute.

## The ending

The POSS logo animation (`assets/outro/`) ends the film with its own sting (`outro-sting.mp3`, mixed about +5 dB). The music fades out as it starts. A closing line is spoken before or over it, never written beside the logo.

## Checking sound when nobody has listened

Claude cannot hear. Say so, and use Magnific's `video_analyze`, which hears the audio of an uploaded video and costs no credits:

- Upload a test video with the clips in separate slots, and ask blind questions: never say which clip is the suspect, and never name an accent in the question.
- Ask about specific sounds in a named sentence ("how is the R in morning, yesterday, ready pronounced: smooth, tapped or rolled?"). Broad accent labels change from run to run; use them only as "same or different".
- Use clips of 10 s or more. Run comparisons in both orders and keep only what survives the swap.
- It hears broken words and inserted pauses, but cannot judge whether a pause should be 0.7 s or 0.2 s. Measure pause lengths instead.
- An unprompted, repeated "the voice changes at 0:21" on the full mix is real, even when short shuffled clips don't show it.
- Write "Not verified by a person: nobody has listened to it yet" in REVIEW.md until someone has.
