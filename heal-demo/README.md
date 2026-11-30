# heal-demo

A small demo of a Claude skill that **heals failing Playwright tests**: it works out why a test failed, fixes the test when the test is out of date, and opens a pull request. When the app is the thing that's wrong, it stops and reports a bug instead.

> **Clean-room demo.** Everything here was written from scratch for this repo: the toy app, the tests, the scripts and the skill. It is not based on any employer's code, systems or data.

## What's in the box

| Path | What it is |
| --- | --- |
| `app/index.html` | A toy coffee-order page with a price, tax, validation and a confirmation. |
| `tests/checkout.spec.ts` | Four Playwright tests for that page. They pass on a clean checkout. |
| `scripts/scenario.mjs` | Breaks the app on purpose, three different ways, and resets it. |
| `scripts/failures.mjs` | Turns Playwright's JSON report into a short list of failures, each with a first-guess hint. |
| `.claude/skills/heal/SKILL.md` | The skill. Plain-English instructions for Claude Code. |

## Try it

You need Node 20 or newer and [Claude Code](https://claude.com/claude-code).

```bash
cd heal-demo
npm install
npx playwright install chromium
npm test                      # 4 passed
```

Break the app on purpose, then ask Claude to heal it:

```bash
npm run scenario list         # see the scenarios
npm run scenario break renamed-button
npm test                      # 1 failing
claude                        # open Claude Code in this folder, then run:  /heal
```

When you're done, put the app back with `npm run scenario reset`.

## The three scenarios

| Scenario | What happens | What `/heal` should do |
| --- | --- | --- |
| `renamed-button` | A developer renames the button's id. The test still looks for the old one. | Fix the test. Update the locator, ideally to a role-based one. |
| `changed-label` | The button text changes from "Place order" to "Complete purchase". | Fix the test. The behavior is the same and the change looks intentional. |
| `tax-bug` | Someone mistypes the tax rate. Totals are now wrong. | **Leave the tests alone** and report a product bug with evidence. |

The third one matters most. A tool that turns red tests green is easy to build. The point is that it only does so when the test is the thing that's wrong.

## What the failure list looks like

After `renamed-button`, `npm run failures` prints:

```
1 failing test:

1. asks for an email before ordering
   checkout.spec.ts:26
   hint: looks like a stale locator: the element may have been renamed or moved
   | TimeoutError: locator.click: Timeout 3000ms exceeded.
   | Call log:
   | - waiting for locator('#submit-order')
```

After `tax-bug`, the assertions fail instead of timing out, and the hint changes:

```
2 failing tests:

1. total includes tax for two lattes
   checkout.spec.ts:7
   hint: an assertion did not match: check whether the app or the test is wrong before touching anything
   | Error: expect(locator).toHaveText(expected) failed
   | Locator:  locator('#tax')
   | Expected: "$0.72"
   | Received: "$7.20"

2. switching drinks changes the price
   checkout.spec.ts:15
   hint: an assertion did not match: check whether the app or the test is wrong before touching anything
   | Error: expect(locator).toHaveText(expected) failed
   | Locator:  locator('#total')
   | Expected: "$5.94"
   | Received: "$9.90"
```

Both outputs above came from real runs of this repo's test suite.

## The rules the skill follows

- Never weaken, loosen or delete an assertion.
- Never skip a test, add retries or raise timeouts to get a pass.
- Never edit the product code under `app/`.
- Prefer `getByRole` and `getByLabel` over ids and CSS.
- Two honest attempts per failure, then stop and report.
- Work on a `heal/...` branch, open a pull request, never merge.
- Put the evidence in the pull request: what failed, why, what changed, what was left alone and how it was verified.

The full wording is in [`.claude/skills/heal/SKILL.md`](.claude/skills/heal/SKILL.md).

## What is tested here, and what isn't

GitHub Actions runs the suite on every push and checks that each scenario really does break it, that `failures.mjs` reports the failure, and that `reset` brings it back to green. That keeps the demo from rotting.

The skill itself is a set of instructions for an AI model, so what it does on a given run can vary. That is why the last step is always a pull request for a person to review.
