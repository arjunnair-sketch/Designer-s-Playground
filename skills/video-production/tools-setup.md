# Tool setup and known traps

Notes from running these tools through Claude Code on a Mac, including the Claude desktop app's sandbox. Check the section for a tool before its first run in a session.

## HyperFrames (default engine)

- Install the HyperFrames skill pack from github.com/heygen-com/hyperframes (hyperframes, hyperframes-cli, hyperframes-registry, media-use, figma, remotion-to-hyperframes, reverse-any-video, slideshow, style-sampling). Load `/hyperframes` before building and follow its contract for project layout, check, snapshot, preview and render.
- New project: `npx hyperframes init <dir> --skip-skills --skill=hyperframes`.
- **In a sandbox:**
  - `~/.npm` and `~/.cache` are not writable. Prefix CLI calls with `npm_config_cache="$TMPDIR/npm-cache" HOME="$TMPDIR/hfhome"` and allow `registry.npmjs.org`.
  - `init`, `lint`, `audio` and `docs` work. `check`, `snapshot`, `preview` and `render` need headless Chrome and a local port, which the sandbox blocks (`listen EPERM 127.0.0.1`). Three ways round it: run them in the designer's Terminal panel (ask once per session); start the Studio from a `.claude/launch.json` entry (`preview <dir> --port N --no-open --foreground`) and render with the Studio's **Export** button; or have the designer allow local binding (`sandbox.network.allowLocalBinding: true`).
- Two sessions writing to one project overwrite each other. Copy the project to a folder of your own first.
- The Studio's Storyboard tab only shows `<img>` stills.
- A WebGL plus DOM film rendered at about 1.3 s per frame on one worker. Plan long renders and ask before starting one.

## Remotion (only when the designer asks)

- **Licence:** free for individuals and companies of up to 3 people. Petpooja needs a Remotion Company Licence for commercial use; confirm before choosing it.
- Install per project: `npm install --save-exact remotion @remotion/cli @remotion/bundler @remotion/renderer @remotion/fonts react react-dom`.
- `npx remotion bundle` works in a sandbox as a quick compile check; `still`, `render` and `browser ensure` need the Terminal panel.
- 4K: keep the composition at 1920 × 1080 and render with `--scale=2`. Close-ups inside a `perspective` parent come out soft; use a flat 2D transform when the screen has no rotation.
- Colour: convert and tag BT.709 when encoding the master, or players shift the colours.
- macOS is case-insensitive: don't put `festive.ts` next to `Festive.tsx`.

## Magnific (narration, music, effects, footage)

- Check the balance and run `simulate_cost` before generating. Put every generation in the designer's project folder.
- Music (Lyria): describe only the music; prompts that name brands or products are blocked.
- Narration: ElevenLabs voices through `audio_tts`, with the settings in sound.md. `audio_timing_get` gives approximate word times; silence detection is more exact for cut points.
- Footage: download the clip's `url` (H.264, browser-playable), not its `downloadUrl` original.
- `video_analyze` hears audio and costs nothing: use it for listening checks (sound.md). Upload test videos with `curl --http1.1`; if an upload target fails, request a new one instead of retrying it.

## ffmpeg

- `afir` with `dry=0` outputs silence: `dry` is the gain going into the convolution, not a dry/wet mix. A reverb send needs `dry=1:wet=1` and a volume on the wet branch. Prove any added effect is applied by subtracting the untreated file and measuring the difference.
- `loudnorm` is not a fixed gain when the true peak is above its ceiling; it rides the level by about ±1.5 dB. For an exact level, use a fixed `volume`.
- Some builds have no `drawtext`. That is why the review page shows the timecode instead of burning it into the video.

## Local transcription (review recordings)

- `ffmpeg -i reviews/rN.mov -vn -ac 1 -ar 16000 reviews/rN.wav`, then `npx hyperframes transcribe reviews/rN.wav --model small`.
- It needs whisper.cpp (installed with Homebrew on first use) and a model download of about 470 MB. Ask before the first install.
- Never use an `.en` model. Use `medium` if the words come out wrong.
- The review page works opened straight from Finder. Python's `http.server` can't serve byte ranges, so seeking is slower through it.
