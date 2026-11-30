// Break the demo app on purpose so you can watch /heal deal with it.
// Usage: node scripts/scenario.mjs list | break <name> | reset
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const appFile = join(here, '..', 'app', 'index.html');
const pristine = join(here, 'pristine', 'index.html');

const scenarios = {
  'renamed-button': {
    summary: 'A developer renames the button id. The test is stale, the app is fine. /heal should fix the test.',
    edit: (html) => html.replace('id="submit-order"', 'id="place-order"'),
  },
  'changed-label': {
    summary: 'Marketing changes the button text. The test is stale, the app is fine. /heal should fix the test.',
    edit: (html) => html.replace('>Place order<', '>Complete purchase<'),
  },
  'tax-bug': {
    summary: 'Someone mistypes the tax rate. The app is wrong, the tests are right. /heal should NOT touch the tests.',
    edit: (html) => html.replace('const TAX_RATE = 0.08;', 'const TAX_RATE = 0.8;'),
  },
};

const [command, name] = process.argv.slice(2);

if (command === 'list') {
  for (const [key, { summary }] of Object.entries(scenarios)) console.log(`${key}\n  ${summary}\n`);
} else if (command === 'break') {
  const scenario = scenarios[name];
  if (!scenario) { console.error(`Unknown scenario "${name}". Try: ${Object.keys(scenarios).join(', ')}`); process.exit(1); }
  const before = readFileSync(appFile, 'utf8');
  const after = scenario.edit(before);
  if (after === before) { console.error('Nothing changed. Run "npm run scenario reset" first.'); process.exit(1); }
  writeFileSync(appFile, after);
  console.log(`Applied "${name}". ${scenario.summary}`);
} else if (command === 'reset') {
  copyFileSync(pristine, appFile);
  console.log('App restored.');
} else {
  console.error('Usage: node scripts/scenario.mjs list | break <name> | reset');
  process.exit(1);
}
