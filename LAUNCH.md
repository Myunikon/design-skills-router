# Launch checklist

Run in this order. Stop and look at the result after each step.

## 1. Publish the repo

```bash
cd C:\Users\Nitro\Downloads\design-skills-router
git init -b main
git add .
git commit -m "Initial design-skills-router bundle"
gh repo create design-skills-router --public --source=. --push
```

If you do not have `gh`, create the repo on github.com, then:

```bash
git remote add origin https://github.com/Myunikon/design-skills-router.git
git push -u origin main
```

## 2. Repo settings

Description (GitHub → Settings → General → Description):

> Routes to one of five design skills (no-slop-design, hallmark, impeccable, ui-ux-pro-max, emil) so they don't conflict.

Topics:

```
agent-skills  claude-code  codex  cursor  opencode  design  ui  ux  anti-slop  skills  router
```

Then enable **Settings → Pages → Source: GitHub Actions**. The `pages.yml`
workflow will deploy `site/index.html` on the next push.

After the first deploy:

- `https://Myunikon.github.io/design-skills-router/` — the live page
- `.../robots.txt` and `.../sitemap.xml` — already in `site/`
- Submit the sitemap to Google Search Console and Bing Webmaster Tools, then
  use **Request indexing** on the URL.

## 3. Placeholders

All files already use `Myunikon`. Nothing to replace — just double-check:

```bash
grep -rn "Myunikon" . --exclude-dir=skills --exclude-dir=.git
```

## 4. Demo that actually sells

The page in `site/` is the hook. The real proof is two screenshots of the same
prompt, one with the router and one without:

1. Run "Build a landing page for a coffee subscription" with only `hallmark`.
2. Run it again with all five skills enabled and the router off.
3. Save both as `site/before.png` and `site/after.png` and add them to the
   `#why` section of `site/index.html`.

Until then the page works without them.

## 5. Distribution

| Where | What to do |
| --- | --- |
| skills.sh | `npx skills add Myunikon/design-skills-router` — once it works, it is listed |
| Claude Code plugin directory | submit the marketplace URL |
| awesome-design-skills (bergside) | PR: one line, same format as the list |
| awesome-agent-skills (heilcheng) | PR: one line |
| awesome-agent-skills (JackyST0) | PR: one line |
| awesome-llm-skills (Prat011) | PR: one line |

PR line to reuse:

```md
- [design-skills-router](https://github.com/Myunikon/design-skills-router) — Routes to one of five design skills (no-slop-design, hallmark, impeccable, ui-ux-pro-max, emil) so they don't conflict. MIT.
```

## 6. One article

Title idea: **"Why loading five design skills at once makes your agent worse"**.

Structure:

1. The failure: an agent asked for a landing page loads three anti-slop skills.
2. The experiment: same prompt, with and without the router, two screenshots.
3. The fix: the decision table.
4. Link the repo at the top and bottom.

## 7. What not to do

- Do not claim the vendored skills as your own. `NOTICE.md` already credits
  them — keep it visible.
- Do not use upstream names as branding ("official Impeccable", logos, etc.).
- Do not open PRs to many awesome lists in one day. One at a time.
