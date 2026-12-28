// Re-vendor the upstream skills at their latest commit and refresh the pins.
// Usage: node scripts/sync-upstream.mjs [--dry-run]
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TMP = join(tmpdir(), 'design-skills-router-sync');
const DRY = process.argv.includes('--dry-run');

// One entry per vendored skill folder.
// `copy` lists [upstreamPath, repoRelativePath] pairs; a trailing "/" means recursive.
const UPSTREAMS = [
  {
    name: 'no-slop-design',
    repo: 'agshinrajabov/no-slop-design',
    license: 'MIT',
    copy: [
      ['SKILL.md', 'skills/no-slop-design/SKILL.md'],
      ['LICENSE', 'skills/no-slop-design/LICENSE'],
      ['references/', 'skills/no-slop-design/references/'],
      ['scripts/', 'skills/no-slop-design/scripts/'],
      ['templates/', 'skills/no-slop-design/templates/'],
    ],
  },
  {
    name: 'hallmark',
    repo: 'nutlope/hallmark',
    license: 'MIT',
    copy: [['skills/hallmark/', 'skills/hallmark/']],
  },
  {
    name: 'impeccable',
    repo: 'pbakaus/impeccable',
    license: 'Apache-2.0',
    copy: [
      ['.claude/skills/impeccable/', 'skills/impeccable/'],
      ['LICENSE', 'skills/impeccable/LICENSE'],
      ['NOTICE.md', 'skills/impeccable/NOTICE.md'],
    ],
  },
  {
    name: 'ui-ux-pro-max',
    repo: 'nextlevelbuilder/ui-ux-pro-max-skill',
    license: 'MIT',
    copy: [
      ['.claude/skills/ui-ux-pro-max/', 'skills/ui-ux-pro-max/'],
      ['LICENSE', 'skills/ui-ux-pro-max/LICENSE'],
    ],
  },
  {
    name: 'emil',
    repo: 'emilkowalski/skills',
    license: 'MIT',
    copy: [
      ['skills/', 'skills/emil/'],
      ['LICENSE', 'skills/emil/LICENSE'],
      ['ui-cheatsheet.md', 'skills/emil/ui-cheatsheet.md'],
      ['performance-cheatsheet.md', 'skills/emil/performance-cheatsheet.md'],
    ],
  },
];

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
}

function clone(repo, dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dirname(dir), { recursive: true });
  git(['clone', '--depth', '1', '-q', `https://github.com/${repo}.git`, dir], TMP);
  return {
    commit: git(['rev-parse', 'HEAD'], dir),
    date: git(['log', '-1', '--format=%cI'], dir).slice(0, 10),
  };
}

mkdirSync(TMP, { recursive: true });
const pins = [];

for (const u of UPSTREAMS) {
  const dir = join(TMP, u.repo.replace('/', '_'));
  const { commit, date } = clone(u.repo, dir);

  for (const [src, dst] of u.copy) {
    const from = join(dir, src);
    const to = join(ROOT, dst);
    if (!existsSync(from)) {
      console.error(`MISSING upstream path: ${u.repo}/${src}`);
      process.exitCode = 1;
      continue;
    }
    if (DRY) continue;
    mkdirSync(dirname(to), { recursive: true });
    cpSync(from, to, { recursive: statSync(from).isDirectory() });
  }

  pins.push({ ...u, commit, date });
  console.log(`${u.name.padEnd(16)} ${commit.slice(0, 12)} ${date}`);
}

if (!DRY) {
  writeUpstreamMd(pins);
  console.log('\nWrote docs/upstream.md');
}

function writeUpstreamMd(pins) {
  const today = new Date().toISOString().slice(0, 10);
  const rows = pins
    .map(
      (p) =>
        `| \`skills/${p.name}/\` | https://github.com/${p.repo} | \`${p.commit}\` | ${p.date} | ${p.license} |`,
    )
    .join('\n');
  const current = readFileSync(join(ROOT, 'docs/upstream.md'), 'utf8');
  const updated = current
    .replace(/Last sync: .*/, `Last sync: ${today}`)
    .replace(/(\| Skill folder \| Repo \| Commit \| Commit date \| License \|\n\| --- \| --- \| --- \| --- \| --- \|\n)(\|.*\n)+/, `$1${rows}\n`);
  writeFileSync(join(ROOT, 'docs/upstream.md'), updated);
}
