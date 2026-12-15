---
name: video-production
description: Petpooja design team's playbook for making product videos, learned on the MerchantApp launch film. Use for any request to make a launch film, product explainer, "what's new" or feature walkthrough video, reel, promo, ad, App Store preview or social cut, and when someone sends a screen recording, Loom or voice note with changes to a cut. Gives the step-by-step flow with approval stops, the house rules for narration, music, sound effects, colour, type and transitions, the review checks before delivery, and setup notes for HyperFrames, Remotion, Magnific and ffmpeg.
argument-hint: <what the video is about, plus any links, Figma frames or files>
---

# Video production

The request: $ARGUMENTS

This is how the Petpooja design team makes product films with Claude. It was written down after the MerchantApp launch film (15 versions, 18–24 Nov 2026), and most rules come from the design lead's notes on those versions. Follow it step by step.

**Companion files** (in this skill's folder):

| File | Read it |
| --- | --- |
| [sound.md](sound.md) | before writing the script, and before any voice, music or effect is made |
| [motion.md](motion.md) | before the storyboard, and again before building |
| [review-checklist.md](review-checklist.md) | before showing any cut, and before delivering |
| [tools-setup.md](tools-setup.md) | before running HyperFrames, Remotion, Magnific or ffmpeg |

**Hub files:** this skill lives at `<hub>/skills/video-production/`, so the hub root is two folders up. Below, `assets/`, `projects/` and `catalog.json` mean paths from the hub root. The finished example is `projects/merchantapp-launch-film/`: its card says what to reuse, and `source/BRIEF.md` and `source/REVIEW.md` show what each round of feedback changed.

Apply the Pantheon design system (`pantheon-design-system` plugin) to everything on screen.

## Stops

There are four stops. At each one, show what you have and wait for a clear answer:

1. the storyline pick (only when the brief does not fix the story);
2. the storyboard, before any paid generation;
3. the preview, before the final render;
4. every change list.

Silence, "looks interesting" or a question is not approval. If the designer says "no stops", run straight through, but still show the storyboard summary in chat before generating footage, voice or music.

## 0. Check the setup

Before anything else, check what this machine has. Say what is missing in plain words, with the fix from tools-setup.md:

- the video engine: the HyperFrames skills (default), or Remotion only when the designer asks for it (Petpooja needs a Remotion company licence for commercial use);
- Magnific, for narration, music, effects and footage (if it is not connected, ask whether to continue with music-free, voice-free drafts);
- the Pantheon plugin;
- ffmpeg.

Never quietly improvise around a missing tool.

## 1. Understand the brief

1. Restate the brief in five lines or fewer: what it is for, who watches it, the one message, length, format, tone and must-haves (logo, product screens, exact copy, call to action).
   - Default audience: restaurant owners and their teams. The tone is premium and calm: confident, never hype-y, never childish.
   - Ask where it will play, because that sets the format: website or YouTube → 1920 × 1080 master; App Store → a separate 886 × 1920 portrait cut; social → a 45-second cut (see motion.md, Formats).
2. Open every reference before planning: web pages, Figma frames, images, video files, YouTube pages, docs. For a video reference, study how the motion carries the message, not only its look. If a reference will not open, say which one and why; never guess what it shows.
3. Collect the real material before drawing anything:
   - **Screens:** built UI or Figma frames exported as SVG. Never mock UI.
   - **Logos:** `assets/logos/` first, then Figma. Partner logos (Zomato, Swiggy) are real files too: they are kept out of the public repository, so ask the design lead for them.
   - **Ending:** the POSS logo animation in `assets/outro/`.
   - **Labels:** when the designer names a view, mode or setting, search the product's own labels for those words before deciding what they mean.
   - **Demo data:** one consistent demo brand (the Delhi Darbar family of names) and one data set where every number agrees with every other. Never show test-account or personal names.
4. Create the project folder `videos/<short-slug>/` and write `BRIEF.md`: the restated brief, then one line per reference (what it is, what you take from it).
5. Ask only what you cannot infer: one round, at most three questions (usually length, format, narration or not). If the designer skips: 30 s, 16:9, music and effects only.

## 2. Storyboard

1. **Story.** If the brief does not fix the story, offer three genuinely different storylines, one line each, and let the designer pick. Structures that worked:
   - **Launch film:** pains → how we fixed them → key features → every module, with every pain answered by a feature (MerchantApp).
   - **What's new:** open on the product as it is before the change; each new view appears first in its own scene; the most visual change goes last (Token Display film).
2. **Plan.** Write `STORYBOARD.md`: one frame per shot with time, what we see, on-screen text or narration line, transition in and sound. Tag each frame:
   - `engine: code` for anything drawn: type, UI, logos, charts, maps (built in HyperFrames or Remotion);
   - `engine: generated` for filmed or cinematic footage from Magnific, with the model, the exact prompt and its simulated credit cost.
3. Plan to motion.md: objects act out the line, few words on screen, one hue family, no cross-fades.
4. **Board.** Pose each frame as a still and put them on one storyboard page the designer can open. A generated frame gets one keyframe still made first; that still becomes the clip's start frame later, so the approved look is the generated look.

## 3. Approval (stop)

Show in chat:

- a link to the storyboard page;
- a shot table: # | time | what we see | engine | on-screen text or narration line;
- the sound plan: music mood and tempo, narration yes or no and which voice, effects;
- the credit estimate for footage, music and voice, against the balance.

Ask: Approve / Change some shots / Change the direction. For notes on particular frames, redo only those frames, show the board again and stop again.

## 4. Make the media

- Save every generation into the designer's Magnific project.
- **Footage:** one clip per generated frame, using its approved still as the start frame. Check each clip against its frame; regenerate a miss once, then ask before spending more.
- **Narration, music and effects:** follow sound.md exactly (voice settings, one take, music prompt rules).
- Never generate logos or product screens; they come from their source.
- If a step would cost more than 20 % over the approved estimate, stop and ask.

## 5. Build

1. Build one scene per storyboard frame in the video engine, following its own skill for project layout, check, snapshot, preview and render.
2. Mix the sound as sound.md says: ducking, levels, an effect on every visible action.
3. Run the engine's checks and fix every error. Then work through review-checklist.md and write `REVIEW.md`: what changed and why (quote the notes), how it was checked, what is known and left as is.
4. Share the preview and stop for the designer's go. If a note can be read two ways, ask before a long render (4K, or anything over a minute), naming the options in the product's own words.

## 6. Deliver

1. Render the master (H.264, 1920 × 1080, 30 fps unless 4K was asked for) and a web copy (x264 CRF 20). Confirm the file plays, its duration matches the plan, and loudness and true peak are in range (review-checklist.md).
2. Save the cut to the designer's Magnific project if they use one.
3. Make the review page (step 7.1).
4. Reply with: the local MP4; the review page as a clickable link, with one line on how to send changes by screen recording; the Magnific link; credits spent against the estimate; what is in the project folder. Say plainly what no person has checked yet: Claude cannot listen.
5. Once the film is final, suggest running `/harvest` so what this project taught goes into the hub.

## 7. Changes from a screen recording

Designers explain changes by talking over the film while recording their screen, instead of typing them.

1. **Review page.** After each render run `python3 <this skill's folder>/scripts/make_review.py videos/<slug> '<config json>'` with `title`, `cut` (a label such as "Cut 2 · 20 Nov"), `video` (the render, relative to the project), `fps` and `shots` from STORYBOARD.md as `{n, title, start, end}` with no overlaps. It writes `videos/<slug>/review.html`: the film with a large timecode, frame number and shot name, and numbered pins wherever the designer clicks. Keep every render (`<slug>.mp4`, `<slug>-r2.mp4`, …) so each recording matches its cut.
2. **What the designer does** (the page shows these steps): press ⌘⇧5, choose Record Selected Portion over the page, pick a microphone under Options, play the film, pause and click on whatever needs changing, and talk in any language. Then stop and drag the file into the chat. A Loom or Drive link also works.
3. **Keep it local.** The recording shows their screen: never upload it or its audio to Magnific or any other service. Save it as `videos/<slug>/reviews/r<N>.mov` (N = review round).
4. **Transcribe locally** (tools-setup.md). Never use an English-only (`.en`) model: it translates Hindi or any other language into English.
5. **Find each comment's moment.** Split the transcript at pauses of about 1.5 s or where a new pin appears. Take frames from the recording at each comment's start and at every pointing word ("this", "here", "yeh", "yahan", "isko"), and read the timecode and the pin from them.
6. **Write `reviews/rN-changes.md`**, one row per comment: # | film time | shot | what they said | change I'll make | engine | credits. Quote their words exactly, with an English line under anything said in another language. Type, timing, colour and mix changes cost 0 credits; new footage, music or voice gets a simulated price. Anything unclear becomes a question in the table, never a guess.
7. **Stop for approval** (Make all / Change some / Skip), then apply the approved rows, update STORYBOARD.md, re-check, render the next cut and make its review page.

## House rules in short

- Real screens, real logos, real labels, consistent demo data. Never invent what already exists.
- One brand hue family per film. No light rays, dots, coloured spotlights or glowing pills: they read as "AI slop".
- Never childish: no mascots, faces, bounce, confetti or cartoon sounds.
- Less text; objects and the real UI tell the story.
- Full sound: a soft, expressive narrator who sounds 30–35, music under the voice, an effect on every visible move.
- No cross-fades and no overlapping scenes; every change is a designed transition.
- STORYBOARD.md is the source of truth: when a shot changes, update its frame there too.
- In replies, use names and titles, not internal IDs.
