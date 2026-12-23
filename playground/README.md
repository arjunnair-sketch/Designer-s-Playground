# Petpooja Playground

A shared home for the design team's prototypes, for every Petpooja product. The home page shows folders: Docs (playbooks, project notes, research), Design system (Pantheon and the hub's final files), one folder per product, and References. Open one to see what's inside; the search box looks through every folder at once, including the full text of the docs. Each prototype is one folder under `prototypes/`.

Claude reads [CLAUDE.md](CLAUDE.md), which holds every rule and recipe, so your requests only need to say *what* you want.

## Making a prototype

You describe it and Claude builds it.

**From a laptop:** clone the repository, open `playground/`, and start Claude Code:

```bash
git clone https://github.com/arjunnair-sketch/Designer-s-Playground.git
cd Designer-s-Playground/playground
npm install
claude
```

**From anywhere:** open claude.ai/code, pick the `Designer-s-Playground` repository, and send the same kind of request.

Then ask, for example:

> Create a prototype called "Split the bill" for Captain App: the captain splits a table's bill by guest or by item. Open a pull request when it's done.

Claude then:

1. makes a branch and the folder `prototypes/split-the-bill/`;
2. builds it in Pantheon and checks it at phone and desktop sizes;
3. runs the checks (type-check and a production build);
4. opens a pull request and replies with the preview link.

Open the link, try it, and ask for changes in the same chat. When you're happy, merge the pull request and it appears in the gallery.

## Trying a version

Ask for a variant and say what it should test:

> Make a variant of Split the bill where the captain splits by seat instead of by guest. Keep the original as it is.

The original stays untouched. The variant gets its own card next to the original, labelled "Variant of …", and each prototype page has a Versions switcher. When you've decided, say which one won: the others leave the folder but keep their pages.

## Bringing in something you already built

| Your project | What happens | You give |
| --- | --- | --- |
| Already online, or a full app in any framework | It shows in the playground's device frame, or opens in a new tab. The code stays where it is | The live link |
| A small React or Next.js prototype | It moves into the playground and is restyled in Pantheon | The code |
| A static site (HTML, Vite…) that isn't online | Its build is copied in and shown in the frame | The built files |

## Tips for good requests

- Say what it does and who it's for, in a sentence or two. Leave layout details out unless they matter.
- Mention what should be adjustable ("let me change the speed and the thresholds") and you get a control panel with Randomize and Reset.
- Everything sits behind a password. Send a prototype or document with the share password: it opens only prototypes and docs, so the rest of the playground stays with the team. Ask "make Split the bill public" for a link anyone can open without one.
- Use the demo business Delhi Darbar, never a real merchant's name or data. This repository is public.

## Running it yourself

```bash
npm run dev       # http://localhost:3000 (or the next free port), no password on your own computer
npm run check     # the hub data, the type check and a production build
```

The playground reads the hub's files (`../catalog.json`, `../products.json`, `../skills/`, `../projects/`, `../assets/`, `../research/`) each time it starts or builds. To change what it shows, change the hub.

## Putting it online (once, by the design lead)

1. On vercel.com, add a new project from the `Designer-s-Playground` GitHub repository.
2. Set **Root Directory** to `playground` and leave "Include files outside the Root Directory" switched on, because the playground reads the hub around it.
3. Deploy. Every pull request then gets its own preview link.

There are two shared passwords, not per-person accounts: the playground password opens everything, and the share password opens prototypes and docs only. Sessions end after 2 hours without use and after 12 hours at most. When someone leaves, ask Claude to change a password (`node scripts/set-password.mjs team` or `share`), then push.
