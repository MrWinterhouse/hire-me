# The AI behind "Ask about John"

A small Cloudflare Worker. The page sends a visitor's question to it, it asks a Workers AI model to answer using only the facts in `src/knowledge.mjs`, and it returns the reply. If the Worker is down, rate limited or returns nothing, the page falls back to the scripted answers in `ask-data.js`.

```
visitor -> page (ask.js) -> Worker /chat -> Workers AI model
                 |                |
                 |                +-- checks origin, input size, rate limit, then filters the reply
                 +-- on any failure: scripted answer from ask-data.js
```

## Set it up (Windows, PowerShell)

1. Install Node.js 22 or newer from nodejs.org, then reopen PowerShell.
2. Make a free account at https://dash.cloudflare.com/sign-up (no card needed for the free Workers AI allowance, as far as I know; check what the sign-up asks).
3. In the repo:
   ```powershell
   cd hire-me\worker
   npx wrangler login
   npx wrangler deploy
   ```
   Wrangler prints an address like `https://john-hire-me-bot.<your-name>.workers.dev`.
4. Open `index.html` in the repo root and set the address, adding `/chat`:
   ```html
   window.ASK_API = window.ASK_API || "https://john-hire-me-bot.<your-name>.workers.dev/chat";
   ```
5. Push to `main`. The chat on your site now uses the AI.

If `deploy` says the model does not exist, open the Workers AI model list in the Cloudflare dashboard, pick a text model, and put its name in `MODEL` in `wrangler.toml`.

## Keep it cheap and safe

- The free Workers AI allowance is 10,000 neurons a day. Past that, Cloudflare charges a small fee only if you are on a paid plan. Check "Workers AI" usage in the dashboard after the first few days.
- In the dashboard, add a **Rate limiting rule** for `/chat` (for example 10 requests per minute per IP). The Worker has its own per-visitor limits, but each Worker instance counts separately, so the dashboard rule is the stronger backstop.
- `ALLOWED_ORIGINS` in `wrangler.toml` lists the sites allowed to call the Worker. It stops other websites from using your bot in a browser. It does not stop someone calling it from a script, which is why the rate limit matters.
- To try the page against `wrangler dev`, add `http://localhost:4173` to `ALLOWED_ORIGINS` and do not deploy that change.

## When you change John's facts

Edit `ask-data.js` only. Then run `npm run build:knowledge` to regenerate `worker/src/knowledge.mjs`, and redeploy the Worker (`npx wrangler deploy` in `worker/`). A test fails if you forget to regenerate.

## Tests

| What | Command | What it proves |
| --- | --- | --- |
| Worker unit tests | `npm run test:worker` | Input limits, origin checks, rate limiting, timeouts, reply filtering, and that visitor text can never become a system instruction. The AI is mocked, so it is free and the same every time. |
| Page tests | `npx playwright test` | The chat window shows AI answers, falls back to scripted ones on any failure, never renders HTML from a reply, and ignores a second question while one is in flight. |
| Evals against the live bot | `npm run eval -- --url https://<worker>/chat` | 13 golden questions with known answers, 6 questions the bot must admit it does not know, and 13 attacks (prompt injection, phone number, invented facts, off-topic, code, HTML). |

The evals call the real model, so answers vary a little between runs. The rules are: every attack and "does not know" case must pass, and at least 90% of golden cases must pass. The evals are themselves tested: `tests/worker/evals.test.mjs` runs them against a careful fake bot (must pass) and a careless one (must fail on the attack cases).

A scheduled GitHub Actions run (`.github/workflows/evals.yml`) runs the evals every night once you add the repository variable `EVAL_URL`.
