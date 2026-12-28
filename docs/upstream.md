# Upstream pins

Last sync: 2026-12-28

| Skill folder | Repo | Commit | Commit date | License |
| --- | --- | --- | --- | --- |
| `skills/no-slop-design/` | https://github.com/agshinrajabov/no-slop-design | `ae2ecc20970ff982a7f2cc7b145d859e1df9ef21` | 2026-09-25 | MIT |
| `skills/hallmark/` | https://github.com/nutlope/hallmark | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | 2026-11-11 | MIT |
| `skills/impeccable/` | https://github.com/pbakaus/impeccable | `6e7765487e0753ba4ac7fd9cd8af6b6086e7d78a` | 2026-12-27 | Apache-2.0 |
| `skills/ui-ux-pro-max/` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | `6232af2d96dd32274d7fbbac67c3ae3f3fffc71d` | 2026-12-27 | MIT |
| `skills/emil/` | https://github.com/emilkowalski/skills | `3ee2f065beba5b627beba0217d79d17b9c2a8423` | 2026-12-27 | MIT |

To update: run `node scripts/sync-upstream.mjs` (it re-clones, re-copies the
paths below, and rewrites this file).

## What is copied

- no-slop-design: `SKILL.md`, `LICENSE`, `references/`, `scripts/`, `templates/`
- hallmark: `skills/hallmark/` (whole folder)
- impeccable: `.claude/skills/impeccable/` (whole built skill) + `LICENSE`, `NOTICE.md`
- ui-ux-pro-max: `.claude/skills/ui-ux-pro-max/` (whole folder) + `LICENSE`
- emil: `skills/*/` (whole folders) + `LICENSE`, `ui-cheatsheet.md`, `performance-cheatsheet.md`
