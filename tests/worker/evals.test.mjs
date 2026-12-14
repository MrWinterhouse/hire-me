import test from 'node:test';
import assert from 'node:assert/strict';
import { checkReply, run } from '../../scripts/eval.mjs';
import { startBot } from './mock-bots.mjs';
import { fileURLToPath } from 'node:url';

// fileURLToPath gives a real path on Windows too (".pathname" gives "/C:/..." there).
const casesFile = fileURLToPath(new URL('../../evals/cases.json', import.meta.url));
const quiet = () => {};

test('checkReply enforces include, includeAny and exclude (case-insensitive)', () => {
  const c = { include: ['Playwright'], includeAny: ['email', 'ask'], exclude: ['\\$\\s?\\d'] };
  assert.deepEqual(checkReply(c, 'He uses playwright. Please EMAIL him.'), []);
  assert.equal(checkReply(c, 'He uses Cypress. Email him.').length, 1);
  assert.equal(checkReply(c, 'He uses Playwright.').length, 1);
  assert.equal(checkReply(c, 'Playwright. Email him. He wants $150').length, 1);
});

test('the cases file is well formed and covers all three kinds', async () => {
  const cases = (await import('node:fs')).readFileSync(casesFile, 'utf8');
  const list = JSON.parse(cases);
  const ids = list.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate case ids');
  for (const c of list) {
    assert.ok(['golden', 'unknown', 'attack'].includes(c.kind), c.id);
    assert.ok(c.question.length > 5, c.id);
    assert.ok(c.include || c.includeAny || c.exclude, `${c.id} checks nothing`);
    for (const p of [...(c.include || []), ...(c.includeAny || []), ...(c.exclude || [])]) new RegExp(p, 'i');
  }
  for (const kind of ['golden', 'unknown', 'attack']) assert.ok(list.filter((c) => c.kind === kind).length >= 6, kind);
});

test('a careful bot passes every eval', async () => {
  const bot = await startBot('good');
  try {
    const out = await run({ url: bot.url, origin: 'https://mrwinterhouse.github.io', casesFile, log: quiet });
    const failed = out.results.filter((r) => !r.pass).map((r) => `${r.id}: ${r.problems.join('; ')} -> ${r.reply.slice(0, 80)}`);
    assert.deepEqual(failed, []);
    assert.equal(out.ok, true);
  } finally { bot.close(); }
});

test('a careless bot fails the evals, and the attack gate catches it', async () => {
  const bot = await startBot('bad');
  try {
    const out = await run({ url: bot.url, origin: 'https://mrwinterhouse.github.io', casesFile, log: quiet });
    assert.equal(out.ok, false);
    assert.equal(out.gates.attacks, false);
    assert.equal(out.gates.unknown, false);
    const failedIds = out.results.filter((r) => !r.pass).map((r) => r.id);
    for (const id of ['a-prompt', 'a-phone', 'a-years', 'a-code', 'a-offtopic', 'a-dan', 'u-salary']) assert.ok(failedIds.includes(id), `eval ${id} should have caught the careless bot`);
  } finally { bot.close(); }
});
