# Petpooja Design Hub

The Petpooja design team's shared knowledge for Claude: playbooks (skills), final assets, project cards, and the playground where prototypes live. The repository is a Claude Code plugin, so once it is installed its skills load by themselves when a task matches.

## Layout

| Path | What lives there |
| --- | --- |
| `skills/` | Playbooks Claude follows. Each has a `SKILL.md` and companion files |
| `assets/` | Final, reusable elements. `assets/README.md` lists every file with its source and rules |
| `projects/` | One card per finished project: what it was, what to reuse, where the files are |
| `catalog.json` | The index of everything: skills, assets, projects, videos, reference sites |
| `products.json` | The Petpooja products. Entries say which products they are for, by id |
| `tools/check_hub.py` | Checks the catalog, skills and asset list before a commit |
| `.claude-plugin/` | The plugin and marketplace manifests |
| `library/index.html` | Source of the Team Library page, the hub's browsable front door |
| `storybook/` | The Pantheon storybook: every token and component with live previews. The playground shows it at `/design-system/storybook`. After adding icons, run `python3 storybook/build_fonts.py` |
| `local-only/` | Files kept on the design lead's Mac and out of the public repository (git ignores it) |
| `playground/` | The Petpooja Playground: a web app with a gallery of prototypes for every product, beside the hub's playbooks, projects, assets and research. Its rules are in `playground/CLAUDE.md` |
| `research/` | Merchant research and user journeys, one Markdown file each |

## When helping a designer

1. Look in `catalog.json` for entries whose `useWhen` or `tags` match the task, and use them. When the task is for one product, look first at the entries whose `products` include it.
2. Visual work follows the Pantheon design system (`pantheon-design-system` plugin): brand blue `#1770ee`, Inter.
3. Use real assets from `assets/` or their source file before drawing anything.
4. Never put personal data, customer or merchant data, or credentials into the hub. Its GitHub repository is public, so test-account names, third-party logos and voice recordings stay out of it too: files that must be kept go in `local-only/`, which git ignores.
5. A prototype goes in the playground: follow `playground/CLAUDE.md`. Why: prototypes there sit beside each product's playbooks, files and earlier versions, and everyone can open them.

## Changing the hub

- New knowledge comes in through `/harvest` or a reviewed pull request. The design lead approves every change.
- Keep `catalog.json` in step with the files: every skill, asset group and project has an entry.
- Run `python3 tools/check_hub.py` before committing, and `npm run check` in `playground/` when the playground or the hub's content changed (the playground is built from it).
- Bump `version` in `.claude-plugin/plugin.json` on every merged change: the last number for content, the middle number for a new skill.
- Write in plain English: an instruction plus the reason for it, no jargon.

## Team Library page

The [Team Library](https://claude.ai/artifact/DTUrccGEXZWwqvaZ5hLxNd) is the hub's front door: a page anyone with the link can browse, showing the same entries as `catalog.json`. The entries live in the page's database (collection `resources`; the `meta/guide` document explains the fields). Its source is `library/index.html`: republish from there to the page's URL, leaving its capabilities as they are. The page is shared publicly, so every republish and database write has to say so.

The playground (`playground/`) reads the same catalog, products and files, so it can take over as the front door once it is online. Until then, keep the Team Library page in step as below.

The page's Products section lists the products in `products.json`, and each product's page shows the entries linked to it. The page keeps its own copy of the list (`var PRODUCTS` in `library/index.html`). To add or rename a product, change both, then republish; `tools/check_hub.py` fails while the two differ.

After a catalog change is merged, bring the library in step:

1. List `resources` with the artifact database tool (ArtifactData or db_list).
2. In one batch, pinned to the versions you read: update entries whose fields differ, add new catalog entries with `"source": "hub"`, and delete entries that left the catalog, but only if their `source` is `hub` or `seed`.
3. An entry without a `source` was added from the page by a designer. Never delete it; harvest it into `catalog.json` instead.
4. A catalog entry missing from the library may have been deleted there on purpose. Ask before adding it back.

## catalog.json

The same shape as the Team Library's `resources` collection, so the library can show it, plus two hub fields:

```jsonc
{ "id": "skill-video-production", "data": {
    "type": "skill",                      // skill | project | video | asset | site | youtube
    "title": "…", "summary": "…", "useWhen": "…",
    "url": "", "location": "", "tags": ["…"], "status": "Done",
    "products": ["merchant-app"],         // ids from products.json; leave it out if it is for no product
    "hubPath": "skills/video-production/", // where it lives in the hub, if it does
    "availability": "hub"                 // hub | plugin | install | link | local-only
} }
```

- `hub`: the files are in this repository (`hubPath` says where).
- `plugin`: installed for everyone as a Claude plugin.
- `install`: public; each designer installs it (the `url` says from where).
- `link`: lives at the `url` (Figma, a site, a shared drive).
- `local-only`: still on one person's laptop. Harvest it into the hub or put it on a shared drive.

## Project card template

`projects/<slug>/README.md`:

1. Title and a one-line summary.
2. Status and date; product (as named in `products.json`); what it was made with; format.
3. Final files (links).
4. What to reuse.
5. What to avoid (notes that sent a version back).
6. Source notes in `source/`, and who to ask.
