// Verify that every vendored skill still carries its upstream LICENSE file.
// Fails (exit 1) if a license is missing or its type changed.
// Usage: node scripts/check-licenses.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// folder -> { license, markers: strings that must appear in the LICENSE file }
const EXPECTED = [
  { folder: 'skills/no-slop-design', license: 'MIT', markers: ['MIT License'] },
  { folder: 'skills/hallmark', license: 'MIT', markers: ['MIT'] },
  { folder: 'skills/impeccable', license: 'Apache-2.0', markers: ['Apache License', 'Version 2.0'] },
  { folder: 'skills/ui-ux-pro-max', license: 'MIT', markers: ['MIT'] },
  { folder: 'skills/emil', license: 'MIT', markers: ['MIT'] },
];

let failed = false;

for (const { folder, license, markers } of EXPECTED) {
  const licensePath = join(ROOT, folder, 'LICENSE');
  if (!existsSync(licensePath)) {
    console.error(`FAIL ${folder}: LICENSE file missing (expected ${license})`);
    failed = true;
    continue;
  }
  const text = readFileSync(licensePath, 'utf8');
  const missing = markers.filter((m) => !text.includes(m));
  if (missing.length) {
    console.error(`FAIL ${folder}: LICENSE does not look like ${license} (missing: ${missing.join(', ')})`);
    failed = true;
  } else {
    console.log(`ok   ${folder}  ${license}`);
  }
}

// Apache-2.0 requires the upstream NOTICE to travel with the code.
if (!existsSync(join(ROOT, 'skills/impeccable/NOTICE.md'))) {
  console.error('FAIL skills/impeccable: NOTICE.md missing (Apache-2.0 §4(d))');
  failed = true;
} else {
  console.log('ok   skills/impeccable  NOTICE.md present');
}

process.exit(failed ? 1 : 0);
