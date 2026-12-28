---
name: design-router
description: "Pick the right design skill for a UI task and load only that one. Use when a task involves designing, redesigning, reviewing, auditing, polishing, styling, choosing a visual direction, or animating a frontend interface (web, mobile, desktop). This skill does not design anything itself; it routes to one vendored skill below."
---

# Design Router

This repo bundles several design skills from different authors. They overlap
heavily, so **loading more than one at once produces contradictory advice**.
This router is the only skill that should always be active. It selects the
single best skill for the task and then hands over.

## Decision table

Read the user's intent and load exactly one row.

| Intent | Load | Why |
| --- | --- | --- |
| New project / page from zero, needs discovery, moodboard, design tokens | `no-slop-design` | Has the full research → tokens → composition → self-critique loop |
| A new landing page or marketing page that must not look generated | `hallmark` | Dealt theme, browser lint against "machine tells", tiered gates |
| Audit, critique, polish, simplify, "make it bolder/quieter", harden, fix hierarchy | `impeccable` | 24 commands, critique rubric, craft floor, native iOS/Android refs |
| Pick a style, palette, font pairing, chart type, or stack-specific pattern | `ui-ux-pro-max` | Searchable database: styles, palettes, fonts, charts, stacks |
| Animation, easing, duration, micro-interaction, gesture, motion review | `emil/emil-design-eng` (or `emil/improve-animations` for existing motion) | Craft-level motion rules |
| Build several UI variants to choose from | `emil/prototype` | Renders variants behind a picker |
| Worst-case data / layout robustness check | `emil/break-ui` | Feeds long names, empty states, extreme numbers |
| Motion in React Native / Expo | `emil/animate-expo` | Reanimated, gestures, haptics |
| Which library to use for a UI primitive | `emil/pick-ui-library` | Curated library list |
| Mobile web that feels native | `emil/mobile-native` | Tap/hover/100vh/zoom fixes |
| Design system documentation (DESIGN.md), tokens extraction | `impeccable` (document/extract) | Built-in |
| Implementation of a motion library (ola, shifty, two.js, motion-canvas) | none — read `docs/motion-toolkit.md` | Not a skill, a reference |

## Hard rules

1. **One skill per task.** Only after the chosen skill is finished, and the user
   asks for something outside its scope, may another skill be loaded.
2. **Never load `hallmark` and `ui-ux-pro-max` together.** Both define a visual
   direction; they will fight.
3. **Never load `no-slop-design` and `hallmark` together** for the same page.
   `no-slop-design` owns the research phase, `hallmark` owns the build. Pick one
   per task, not per step.
4. If the task is clearly multi-part (e.g. "audit then rebuild"), run them in
   sequence, one skill at a time, and say which skill you are using.
5. If no row matches, do not load a skill; just answer.

## Output format when routing

State the chosen skill in one line, then follow it:

```
Using: impeccable (audit)
```

## Paths

Skills live under `skills/` in this repo:

- `skills/no-slop-design/SKILL.md`
- `skills/hallmark/SKILL.md`
- `skills/impeccable/SKILL.md`
- `skills/ui-ux-pro-max/SKILL.md`
- `skills/emil/<skill>/SKILL.md`
