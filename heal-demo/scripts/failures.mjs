// Turn Playwright's JSON report into a short list of failures.
// Usage: node scripts/failures.mjs [path/to/report.json]
// Exits 1 if anything failed, 0 if everything passed.
import { readFileSync, existsSync } from 'node:fs';

const file = process.argv[2] || 'test-results/report.json';
if (!existsSync(file)) {
  console.error(`No report at ${file}. Run "npm test" first.`);
  process.exit(2);
}

const stripAnsi = (s) => s.replace(/\u001b\[[0-9;]*m/g, '');
const report = JSON.parse(readFileSync(file, 'utf8'));
const failures = [];

function walk(suite, trail) {
  const path = suite.title && suite.title !== suite.file ? [...trail, suite.title] : trail;
  for (const spec of suite.specs || []) {
    for (const test of spec.tests || []) {
      if (test.status === 'expected' || test.status === 'skipped') continue;
      const last = test.results[test.results.length - 1] || {};
      const message = stripAnsi(last.error?.message || last.errors?.[0]?.message || 'No error message');
      failures.push({
        title: [...path, spec.title].join(' > '),
        where: `${spec.file}:${spec.line}`,
        status: test.status,
        message,
      });
    }
  }
  for (const child of suite.suites || []) walk(child, path);
}
for (const suite of report.suites || []) walk(suite, []);

// A rough first guess to point you in the right direction. It is a hint, not a verdict.
function hint(message) {
  if (/waiting for (getBy|locator)|locator\.(click|fill)|Timeout .* exceeded/i.test(message) && !/Expected|Received/.test(message))
    return 'looks like a stale locator: the element may have been renamed or moved';
  if (/Expected|Received/.test(message))
    return 'an assertion did not match: check whether the app or the test is wrong before touching anything';
  return 'unclear: investigate';
}

if (!failures.length) {
  console.log('All tests passed.');
  process.exit(0);
}

console.log(`${failures.length} failing test${failures.length === 1 ? '' : 's'}:\n`);
failures.forEach((f, i) => {
  const lines = f.message.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 4);
  console.log(`${i + 1}. ${f.title}`);
  console.log(`   ${f.where}`);
  console.log(`   hint: ${hint(f.message)}`);
  lines.forEach((l) => console.log(`   | ${l}`));
  console.log('');
});
process.exit(1);
