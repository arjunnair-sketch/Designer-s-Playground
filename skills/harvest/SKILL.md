---
name: harvest
description: Save what a finished project taught into the Petpooja Design Hub. Use when a designer says "harvest", "save this to the hub", "add this to the playground" or "add this to the library", or finishes a film, prototype, banner or handoff that others should learn from. Reads the project's brief, review notes and the feedback given in the session; separates reusable rules from one-off facts; proposes edits to the hub's playbooks, a project card, asset files and catalog entries; stops for approval; then writes them to the designer's copy of the hub and prepares a pull request for the design lead.
argument-hint: <project folder, or what the project was>
---

# Harvest

The request: $ARGUMENTS

The hub only grows if every project leaves something behind. This skill turns a finished project into reviewed, reusable knowledge. A person always approves what goes in.

## 1. Find the copy of the hub to write to

- An installed plugin is a read-only copy: never edit files under `~/.claude/plugins/`.
- Look for the designer's working copy of the hub: a folder containing `.claude-plugin/plugin.json` with `"name": "petpooja-design-hub"`. Check the current folder and its parents, then ask.
- No working copy: offer to clone the hub's GitHub repository (this needs access to it). If that isn't possible, write everything into a `harvest-<project>-<date>/` folder next to the project, laid out like the hub, and tell the designer to send it to the design lead.

## 2. Gather the sources

Read only what the designer points to, or what sits in the project folder:

- the brief, spec, storyboard, review notes, handoff docs, and the project's CLAUDE.md or README;
- the feedback the designer gave in this conversation, in their own words;
- final files they name as assets.

Never read or copy: personal memory files, `.env` files or any credentials, customer or merchant data, private messages, or anything personal (CVs, salaries, HR notes). Skip files over 10 MB unless the designer names them as final assets. When unsure, ask.

## 3. Sort what you found

| Kind | Goes to | Example |
| --- | --- | --- |
| Reusable rule: how we work, taste, a trap | the matching skill file, e.g. `skills/video-production/sound.md` | "Cut narration only at real pauses" |
| Fact about this project | `projects/<slug>/README.md` | final length, voice used, where the files are |
| Final element others will reuse | `assets/<kind>/` plus its line in `assets/README.md` | a logo animation, an approved voice sample |
| Pointer: a site, video, tool or Figma file | `catalog.json` | a reference reel |
| One-off or personal | leave it out | a typo fixed on one screen |

- Write each rule as an instruction plus the reason, in plain English, quoting the note that caused it when it is short: "Do X. Why: …".
- A rule nobody asked for (Claude's own idea) is marked *proposed*.
- Read the target file before adding to it. Don't duplicate. If something contradicts an existing rule, don't overwrite it: flag the conflict for the design lead.
- No skill fits yet (the first banner, the first prototype)? Propose a new skill folder with a short SKILL.md, and say so.

## 4. Stop for approval

Show one table: # | finding | goes to | change | evidence (a quote or a file). Ask: Apply all / Pick some / Cancel. Nothing is written before the answer.

## 5. Write

1. Make the approved edits.
2. Write or update the project card, `projects/<slug>/README.md`, using the template in the hub's CLAUDE.md. Copy the brief and review notes into `projects/<slug>/source/` when they are useful as a worked example.
3. Assets: copy files under 5 MB. For bigger files (final renders, raw footage) add a shared-drive link instead. Note each file's source and any licence (third-party logos, fonts). The hub's repository is public: third-party logos, voice recordings and anything naming test accounts or merchants stay out of it (files that must be kept go in `local-only/`, which git ignores).
4. Add or update entries in `catalog.json` (schema in the hub's CLAUDE.md), with `availability` saying where each thing lives and `products` naming the products it was for (ids from `products.json`; ask the designer if it isn't clear).
5. Bump `version` in `.claude-plugin/plugin.json`: the last number for content changes, the middle number for a new skill. Installed copies update from this.
6. Run `python3 tools/check_hub.py` and fix everything it reports.

## 6. Hand over for review

- If the hub copy is a git repository: create a branch `harvest/<project-slug>` and commit with a message that lists the findings. Ask before pushing. With the designer's OK, push and open a pull request for the design lead. Never push to the default branch (`Petpooja-Main`).
- Otherwise, tell the designer where the harvest folder is and that the design lead merges it.
- Reply with what went where, what was left out and why, and anything flagged for the design lead.
