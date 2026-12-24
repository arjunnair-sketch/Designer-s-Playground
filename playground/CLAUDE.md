# Petpooja Playground: rules for Claude

The playground is the Next.js app in this folder of the Petpooja Design Hub. It shows every prototype the design team builds, next to the hub's playbooks, projects, assets, references and research. `scripts/sync-hub.mjs` reads those from the hub's files before every build, so the hub stays the single source. Read this file before changing anything here.

## Layout

| Path | What lives there |
| --- | --- |
| `prototypes/<name>/` | One prototype: `meta.json`, `Prototype.tsx`, and an optional `cover.png` |
| `app/` | The playground's own pages: the home page of folders, a folder per product (with folders inside it, such as Billing > Inventory), Docs, Design system, References, and each prototype's page. Prototypes never go here |
| `components/` | Shared pieces: `Icon`, `TextField`, `ControlPanel`, `Banner`, `FolderIcon`, `DeviceViewer`, `LiveThumb`, cards |
| `lib/` | `hub.ts` (the data), `folders.ts` (what each folder holds), `products.ts` (an icon per product), `auth.ts` (the two passwords and sessions), `access.json` (the passwords' hashes) |
| `public/static/<name>/` | A ready-made HTML page or build the playground hosts itself, shown by an `embed` prototype |
| `scripts/sync-hub.mjs` | Builds the data from the hub and checks every `meta.json` |
| `generated/`, `public/hub/`, `public/covers/`, `public/storybook/`, `public/search-index.json` | Written by the sync script. Never edit them; git ignores them. `public/storybook/` is a copy of the hub's `storybook/`: change it there |

## Rules that always apply

1. **Pantheon only.** Load the `pantheon-design-system` skill before building any screen. Why: everything here should look like Petpooja made it.
   - Colours are Pantheon tokens and nothing else: `bg-surface-*`, `text-text-*`, `border-border-*`, `text-icon-*`, `bg-buttons-*` (for example `bg-surface-brand`, `text-text-secondary`, `border-border-error`). Tailwind's own colours are switched off on purpose, so `bg-blue-500` does nothing.
   - Type is Prometheus (Inter, letter-spacing 0): `text-display-l|m|s`, `text-title-l|m|s`, `text-body-l|m|s`, `text-label-l|m|s`. Body copy is `text-body-m`.
   - Corners: `rounded-small` (8), `rounded-medium` (10), `rounded-large` (12), `rounded-round` (pill). Spacing stays on the 8-point grid: the classes for 4, 8, 12, 16, 24, 32, 48 and 64 px (`1, 2, 3, 4, 6, 8, 12, 16`).
   - Components: buttons are `pt-btn` plus `pt-btn-primary`, `pt-btn-tonal`, `pt-btn-outline` or `pt-btn-text` (sizes `pt-btn-xs`, `pt-btn-sm`, `pt-btn-lg`). Also `pt-card`, `pt-chip`, `pt-badge`, `pt-segment` (2 to 4 options), `pt-switch`, and `<TextField>` for inputs. Text Inputs are outlined with a floating label: never a label row above the field.
   - Icons: `<Icon name="…" />` with a Material Symbols name, `filled` for selected states, sizes 16, 18, 20 or 24. No emoji, no hand-drawn SVG icons.
   - No shadows, except on things that float over the page (`shadow-elevation-3`, as on the control panel). Cards get a 1px border. No gradients.
   - The playground's own pages have a light and a dark theme (the switch at the top right). A prototype keeps its own look in both, so build it for Pantheon's POS Light unless the request says otherwise. The dark values in `app/globals.css` follow Pantheon's rule for POS Dark (the grey ramp inverts) until its exact tokens are copied in.
   - The painted banners, folder drawings and device frames are the playground's own illustrations, kept in the brand blue. Don't reuse them inside prototypes.
   - First exception: the inventory revamp in Billing has its own library, which replaces Pantheon there. Its files and rules are in `public/static/inventory-table/`. Follow its `CLAUDE.md` for inventory screens and don't restyle it. Its sample names differ from the design lead's master copy, because this repository is public: keep them that way when a new copy comes in.
   - Second exception: Item On/Off New Design in Billing tries the team's new design (maroon, thin lines). It lives in `public/static/item-on-off-new-design/`, with its rules in that folder's `CLAUDE.md`. Don't use its look anywhere else.
2. **The repository is public.** No secrets, keys, passwords, personal data, merchant or customer data, test-account names, third-party logos or voice recordings. Keys go in Vercel's environment settings, never in code. The playground's two passwords are kept only as hashes in `lib/access.json`: never write a password into a file, a commit or a pull request. Why: anyone can read this repository.
3. **Real product, demo business.** Use Petpooja's real product names and the products' own labels. For a restaurant, use the demo brand Delhi Darbar and its variants (Delhi Darbar (North), Delhi Darbar 1). Every number on a screen agrees with every other.
4. **Never overwrite a prototype to try an idea.** Make a variant (below). Why: people compare versions side by side, and someone may be reviewing the original.
5. **Stay in your folder.** A task changes its own prototype folder only, unless the request says otherwise.
6. **Copy only code you may reuse.** Never paste code, docs or images from a repository or product the team doesn't own or have permission to use.

## Recipes

### Add a prototype

1. Branch from `Petpooja-Main`: `git switch -c prototype/<name>`.
2. Make `prototypes/<name>/`, named in lower-case words joined by hyphens.
3. Write `meta.json`:

   ```json
   {
     "title": "Split the bill",
     "summary": "One or two sentences: what it does and who it's for.",
     "products": ["captain-app"],
     "owner": "Who asked for it",
     "created": "2026-12-15",
     "kind": "code",
     "frame": "phone"
   }
   ```

   To put it in a folder inside its product, add `"folder": "Inventory"`. The folder appears by itself, and prototypes with the same folder name share it.

   `products` are ids from the hub's `products.json` (the list can be empty); the prototype shows in each product's folder, or in Other prototypes when the list is empty. `frame` is the device it opens in: `phone`, `tablet`, `desktop` or `full`.
4. Write `Prototype.tsx`: a default-exported React component. Put `"use client";` at the top if it has state, effects or event handlers. Fill the screen (`min-h-dvh`) and design for the frame's size. The first render must be the same on the server and in the browser: `Date.now()` and `Math.random()` go inside effects or event handlers only.
5. If the request mentions things to tune (speed, colour, thresholds, on or off), add `<ControlPanel>` from `@/components/ControlPanel`. It gives Pantheon segments and switches with Randomize and Reset; see `prototypes/kitchen-ticket-timer/` for an example.
6. Run `npm run check` and fix everything it reports. Look at `/prototypes/<name>` (`npm run dev`) at the Phone and Desktop sizes.
7. The folder's card shows the prototype itself, running and scaled down. Add a `cover.png` (1600 × 900) only if a still picture shows it better.
8. Commit, push the branch and open a pull request into `Petpooja-Main`. Reply with the preview link Vercel posts on the pull request, once the repository is connected to Vercel.

### Bring in a project someone already built

| The project is… | What to do | What you need |
| --- | --- | --- |
| Already online, in any framework | `"kind": "embed"` with `"url": "https://…"`. It shows inside the device frame. If it stays blank, the site refuses frames: use `"kind": "link"` instead | The live URL |
| A small React or Next.js prototype | Move it into `prototypes/<name>/Prototype.tsx` and restyle it to Pantheon | The code, from a repository the team may reuse |
| A static build (HTML, Vite…) that isn't online | Copy the build into `public/static/<name>/` and use `"kind": "embed"` with `"url": "/static/<name>/index.html"` | The built files |

If the request doesn't say, embed or link the live version. It is the fastest way and nothing breaks.

### Make a version or experiment

1. Make a new folder, `prototypes/<original>-<what-changes>/`.
2. Its `meta.json` has everything a prototype has, plus `"variantOf": "<original>"` and a `"variantNote"` that says what it changes and what it tests.
3. Reuse the original's component (export it with props from the original, as `kitchen-ticket-timer` does) or copy it. Never change how the original behaves.
4. The variant gets its own card right after the original, labelled "Variant of …", and both prototype pages get a "Versions" switcher.

### Pick the version that won

Set `"status": "hidden"` on the versions that lost. Hidden versions leave the gallery but keep their pages. Don't delete them unless asked.

### Make a prototype public

Set `"public": true` on a code prototype. It then opens at `/p/<name>` without either password. Say so in the pull request: anyone with the link can see it.

### Passwords and sessions

The playground has two passwords. Anyone opening a link without one gets a popup asking for it, at the same address.

| Password | Opens |
| --- | --- |
| Playground (`team`) | Everything |
| Share (`share`) | Prototype pages and the files they load, Docs and the Markdown documents in it. Anything else asks for the playground password |

A session ends after 2 hours without use, and always 12 hours after signing in (`IDLE_SECONDS` and `MAX_SECONDS` in `lib/auth.ts`). To change a password, run `node scripts/set-password.mjs team` or `share`: it prints a new random password once and saves only its hash in `lib/access.json`. Give the password to the design lead in the chat, never in a file, then commit `lib/access.json` and push. Everyone signed in with the old one is asked again.

### Add research

Research documents go in the hub's `research/` folder, one Markdown file each, its first heading as the title. Take out the names of merchants, customers and staff first.

## Running it

- Install once with `npm install` (Node 20.9 or newer), then `npm run dev` and open http://localhost:3000. There's no password on your own computer with `npm run dev`; `npm start` asks for the passwords, as the live site does.
- `npm run check` runs the sync, the type check and a production build. Run it before every pull request.
- In the Claude desktop app's sandbox, Turbopack can't open the local port it needs. Check with `npm run sync && npx next build --webpack` instead, and preview with the `playground` entry in the hub's `.claude/launch.json`.
- Deployed on Vercel with Root Directory `playground` (see README.md). The passwords are in the code (as hashes), so Vercel needs no settings for them.
