---
name: heal
description: Investigate failing Playwright tests, fix test-side causes such as stale locators or changed labels, prove the fix, and open a pull request. Stops and reports when the cause is a product bug. Use when the suite fails after a change to the app.
---

# Heal failing Playwright tests

Use this when the Playwright suite fails after a change to the app. Your job is to find out why each test fails, fix the ones that fail because the **test** is out of date, and hand everything else to a person with evidence.

You never make a test pass by making it check less.

## 1. See what is failing

1. Run `npm test`.
2. Run `npm run failures` for a short list of failing tests: title, file and line, and the first lines of the error. It reads `test-results/report.json`.
3. If nothing fails, say so and stop.

## 2. Investigate each failure on its own

Before you change anything, for every failing test:

- Read the error and the failing line in the test.
- Look at the failure screenshot and trace in `test-results/`.
- Read the app code for the screen the test touches (`app/`).
- Check what changed recently with `git log -5 --stat -- app/` and `git diff`.

Then decide which kind of failure it is:

| Kind | What it looks like | What to do |
| --- | --- | --- |
| Stale locator | Timeout waiting for a locator, and the element still exists under a new id, label or position | Fix the test |
| Changed label or copy | A role name or text no longer matches, but the behavior is the same and the change looks intentional | Fix the test |
| Timing | Passes on a rerun, or the test acts before the page is ready | Fix with Playwright's auto-waiting and web-first assertions. Never add a fixed sleep |
| Product bug | An assertion fails because the app now computes or shows the wrong thing | Do not edit the test. Report it |
| Unclear | You cannot tell which side is wrong | Report what you checked. Do not guess |

The hint printed by `npm run failures` is only a first guess. Your investigation decides.

## 3. Fix only what is safe

Hard rules:

- **Never weaken, loosen or delete an assertion.** Expected values come from the requirements, not from whatever the app prints today. If a total should be $9.72 and the app says $16.20, that is a bug report.
- **Never hide a failure.** No `test.skip`, no added retries, no longer timeouts to get a pass.
- **Never edit the product.** Do not change anything under `app/`.
- **Prefer user-facing locators.** Use `getByRole` and `getByLabel` over ids and CSS selectors.
- **Change as little as possible.** Do not refactor tests that are not failing.
- **Two honest attempts per failure.** After that, stop and report what you learned.

## 4. Prove the fix

1. Run each changed test with `npx playwright test <file> --repeat-each=3`.
2. Run the full suite with `npm test`.
3. If a test that passed before now fails, undo your change and investigate again.

## 5. Hand it off

If you changed any tests:

1. Create a branch named `heal/<short-description>`. Never work on `main`.
2. Commit with a message that says what changed and why.
3. Push the branch and open a pull request with `gh pr create` if `gh` is available and signed in. If it is not, print the title and body for the person to paste.
4. Never merge. Never push to `main`.

Write the pull request body with these headings:

- **What failed**: the tests, and the error in one line each.
- **Why**: the evidence that the test was stale, such as the app change that caused it.
- **What I changed**: the exact edit.
- **What I left alone**: any failure you did not fix, and why.
- **How I verified**: the commands you ran and what they showed.

If any failure was a product bug, do not open a pull request for it. Report the test, the expected and actual values, the line in the app that is probably responsible, and why you think it is a bug and not an intended change.

## 6. Finish with a short summary

Tell the person, in plain words, which failures you healed, which you reported as product bugs, and which you could not classify.
