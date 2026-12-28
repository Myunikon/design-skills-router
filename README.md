# design-skills-router

Five popular design skills for coding agents all try to answer the same
question: *how do I stop the agent from producing generic "AI slop" UI?* Loaded
together they contradict each other. This repo bundles them and adds a
**router** that picks exactly one per task.

No new design advice here — just the good parts, pinned, plus the glue.

## Demo

![design-skills-router](site/og.svg)

**[Try the router in your browser →](https://Myunikon.github.io/design-skills-router/)**

Click a prompt and see which skill gets loaded. (Works offline too: open
`site/index.html`.)

## The problem

| Skill | Says |
| --- | --- |
| no-slop-design | research first, build tokens, then compose |
| hallmark | take a dealt theme, pass the browser lint, hit the gates |
| impeccable | run `critique` / `audit` / `polish` |
| ui-ux-pro-max | pick a style from the 80-style database |
| emil | fix the easing and the duration |

An agent asked to "build a landing page" will happily load three of them and
follow whichever paragraph it read last. The result is worse than using one.

## The fix

`skills/design-router/SKILL.md` is a decision table plus hard rules:

- **one skill per task**
- never `hallmark` + `ui-ux-pro-max` together (both define a visual direction)
- never `no-slop-design` + `hallmark` together for the same page

```
Using: impeccable (audit)
```

That one line is the whole idea.

## What is inside

| Skill | What it is for | Upstream | License |
| --- | --- | --- | --- |
| `design-router` | **Original.** Picks one skill per task | this repo | MIT |
| `no-slop-design` | Research → tokens → composition → self-critique | [agshinrajabov/no-slop-design](https://github.com/agshinrajabov/no-slop-design) | MIT |
| `hallmark` | Anti-slop landing pages, dealt theme, browser lint, gates | [nutlope/hallmark](https://github.com/nutlope/hallmark) | MIT |
| `impeccable` | Critique, audit, polish, 24 commands, native refs | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 |
| `ui-ux-pro-max` | Searchable styles, palettes, fonts, charts, stacks | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT |
| `emil/*` | Craft-level motion, gestures, prototypes, review | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT |

Motion/rendering libraries are **not** vendored — they are different kinds of
software. See `docs/motion-toolkit.md`.

## Install

**Claude Code plugin:**

```bash
/plugin marketplace add Myunikon/design-skills-router
```

Or from a local clone: `/plugin marketplace add C:\Users\Nitro\Downloads\design-skills-router`

**Generic Agent Skills (Codex, Cursor, Copilot, OpenCode, Gemini CLI…):**

Copy the folders under `skills/` into your agent's skills directory, or point
the agent at this repo. Skills are plain `SKILL.md` folders.

> `impeccable` and `ui-ux-pro-max` ship scripts. If you want their full CLI,
> install upstream (`npx impeccable install`, `ui-ux-pro-max` CLI) — this repo
> only vendors the skill folders.

## Router table

| Intent | Skill |
| --- | --- |
| New project from zero, needs discovery / tokens | `no-slop-design` |
| A landing page that must not look generated | `hallmark` |
| Audit, critique, polish, bolder/quieter, harden | `impeccable` |
| Pick a style, palette, font, chart, stack pattern | `ui-ux-pro-max` |
| Animation, easing, gestures, motion review | `emil/emil-design-eng` |
| Build several variants to choose from | `emil/prototype` |
| Worst-case data / layout robustness | `emil/break-ui` |
| React Native / Expo motion | `emil/animate-expo` |

## Keeping it fresh

```bash
node scripts/sync-upstream.mjs        # pull new upstream commits, re-vendor
node scripts/check-licenses.mjs       # verify LICENSE files exist and are unchanged
```

`docs/upstream.md` records the pinned commit for every upstream. CI runs the
license check weekly.

## Articles

- **Why loading five design skills at once makes your agent worse** — *coming soon* (Dev.to / Medium)

## Credits

Every skill under `skills/` is the work of its upstream author. See
[NOTICE.md](NOTICE.md) and `docs/provenance/`. This repo claims no authorship
of those skills; it only packages them.

## License

MIT for this repo's own files (`skills/design-router`, `scripts/`, `docs/`,
`site/`). Vendored folders keep their own licenses — see `NOTICE.md`.
