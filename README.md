# Petpooja Design Hub

One place for the design team's final elements, playbooks and project knowledge, packaged so every designer's Claude can use them, with a playground where the team's prototypes live.

Ask Claude for a product film and it already knows how we make films: the steps, the stops for approval, how the narrator should sound, the colours, the transitions, and the checks before delivery. Nobody has to remember to fetch anything.

## What's inside (v0.2)

- **Video production playbook** (`skills/video-production/`): the flow from brief to final cut, plus sound, motion, review and tool notes. Learned on the MerchantApp launch film.
- **Product video playbook** (`skills/product-video/`): one self-contained file for a product video from brief to delivery: the voice brief, approval stops, which tool to use when with a fallback for each, working with helper agents and other sessions, animation style, narration, music and effects, checks and changes. Also written after the MerchantApp launch film.
- **Harvest** (`skills/harvest/`): at the end of a project, turns what it taught into rules, assets and a project card, for the design lead to review.
- **Assets** (`assets/`): Petpooja wordmark parts, product logos, the POSS logo outro and its sting, and the film fonts. This repository is public, so partner logos and narrator recordings stay on the design lead's Mac: ask for them.
- **Projects** (`projects/`): the MerchantApp launch film card, with its full brief and review notes.
- **Catalog** (`catalog.json`): the Team Library's entries plus the hub's own, each saying where the thing lives.
- **Products** (`products.json`): Petpooja's 14 products. Entries and project cards say which products they are for.
- **Team Library** ([open the page](https://claude.ai/artifact/DTUrccGEXZWwqvaZ5hLxNd)): the browsable front door over the same entries, with a section for each kind, a page for each product, and a "where it lives" line on every entry. Its source is `library/index.html`.
- **Playground** (`playground/`): a web app with a gallery of prototypes for every product, each with its versions side by side, beside the hub's playbooks, projects, assets, references and research. Ask Claude for a prototype and it builds it there in Pantheon (see `playground/README.md`).
- **Research** (`research/`): merchant research and user journeys, one Markdown file each.

## Install

- **Claude Code, from a terminal:**
  1. `claude plugin marketplace add arjunnair-sketch/Designer-s-Playground`, or the path to a local copy of this folder.
  2. `claude plugin install petpooja-design-hub@petpooja-design`

  Inside a Claude Code session the same works as `/plugin marketplace add …` and `/plugin install …`.
- **Everyone at once:** a Claude admin for Petpooja can publish the hub from its GitHub repository to the organisation, the same way the Pantheon plugin reaches designers today.
- **For films** also install the HyperFrames skills (github.com/heygen-com/hyperframes) and connect Magnific.

## Use

- Just ask: "Make a 45-second film for the Captain app's new billing screen."
- Or call a playbook: `/petpooja-design-hub:product-video <brief and links>` or `/petpooja-design-hub:video-production <brief and links>`.
- Finished something others should learn from: `/petpooja-design-hub:harvest <project folder>`.
- Want a prototype: open Claude Code in `playground/` (or the repository at claude.ai/code) and describe it, for example "Create a prototype called Split the bill for Captain App". See `playground/README.md`.

## Contribute

1. Run harvest at the end of a project.
2. Approve what it proposes.
3. It prepares a pull request; the design lead reviews and merges.
4. Everyone's copy updates with the next version, and the design lead brings the Team Library page in step (see CLAUDE.md).

Before committing anything by hand, run `python3 tools/check_hub.py`, and `npm run check` in `playground/` if you changed the playground or the hub's content.
