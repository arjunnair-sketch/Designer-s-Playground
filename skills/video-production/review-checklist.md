# Review checklist

Run this before showing a cut, and again before delivering. Write the results into the project's REVIEW.md.

## Picture

- [ ] The engine's check or lint: 0 errors.
- [ ] A contact sheet of the render at one frame per second, plus six frames around every transition.
- [ ] Anything that draws or grows is sampled *inside* its animation (at 30 % and 60 %), not only after it: a finished stroke looks right in a single frame even when it popped on.
- [ ] Every screen at 1:1: no raster leftovers, white boxes, seams or blur.
- [ ] Sibling screens line up (same tab row, same card position).
- [ ] No test-account or personal names; one demo brand; every number agrees.
- [ ] No stray elements before or after their moment (dots, rings, badges), and captions leave the frame completely.
- [ ] One hue family; second colours only where the real UI has them.
- [ ] Logos are the real files, and the logo screen shows the logo alone.

## Sound

- [ ] Integrated loudness −16 to −15 LUFS, true peak −1.5 dBFS or lower.
- [ ] The render matches the simulated mix within about 1 dB in 50 ms windows.
- [ ] Music ducking is in step with the voice.
- [ ] Narration: no fade touches a word, no inserted pause, no split word; each clip checked on its own.
- [ ] Voice continuity at every join: accent, pitch register, energy and pace.
- [ ] Effects: none buried by the music, none comical or harsh (blind check with an accepted control).
- [ ] Say plainly what no person has listened to yet.

## Delivery

- [ ] Master: H.264, 1920 × 1080, 30 fps (or 4K if asked). Web copy: x264 CRF 20.
- [ ] Duration matches the plan, the file plays, and a few decoded frames look right.
- [ ] Every render kept with its version in the name, so review recordings match their cut.
- [ ] REVIEW.md written: what changed and why (quote the notes), how it was checked, delivered files, credits spent, known and left as is.
- [ ] Once the film is final: run `/harvest`.
