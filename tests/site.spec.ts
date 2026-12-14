import { test, expect, type Page } from '@playwright/test';

const EMAIL = 'Jwinterhouse3@gmail.com';

// Collect real errors, ignoring blocked third-party requests (fonts, badge) in offline runs.
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    const t = m.text();
    if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(t)) errors.push(t);
  });
  return errors;
}

test.describe('home page', () => {
  test('loads with the right title and headline', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/');
    await expect(page).toHaveTitle(/John Winterhouse.*SDET/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('I keep test suites green so teams can ship.');
    expect(errors).toEqual([]);
  });

  test('says what role, setup and availability John wants', async ({ page }) => {
    await page.goto('/');
    const glance = page.getByRole('list', { name: 'Roles' });
    await expect(glance.getByText('Quality Engineer')).toBeVisible();
    await expect(glance.getByText('Test Engineer')).toBeVisible();
    await expect(glance.getByText('QA Automation Engineer')).toBeVisible();
    await expect(glance.getByText('SDET')).toBeVisible();
    await expect(glance.getByText('Automation Engineer', { exact: true })).toBeVisible();
    const strip = page.getByLabel('At a glance');
    await expect(strip).toContainText('Remote');
    await expect(strip).toContainText('Immediately');
    await expect(strip).toContainText('JavaScript');
    await expect(strip).toContainText('SDET');
    await expect(strip).toContainText('AI-assisted testing');
  });

  test('every email link goes to the right address', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('a[href^="mailto:"]');
    expect(await links.count()).toBeGreaterThanOrEqual(3);
    for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')!))) {
      expect(href).toContain(EMAIL);
    }
  });

  test('there is a LinkedIn link and no "Book a call" button', async ({ page }) => {
    await page.goto('/');
    const li = page.getByRole('link', { name: 'Connect on LinkedIn' });
    await expect(li).toHaveAttribute('href', 'https://www.linkedin.com/in/johnwinterhouse/');
    await expect(page.getByRole('link', { name: 'Book a call' })).toHaveCount(0);
  });

  test('the resume PDF is reachable', async ({ page, request }) => {
    await page.goto('/');
    const href = await page.getByRole('link', { name: 'Download my resume' }).first().getAttribute('href');
    const res = await request.get(`/${href}`);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('pdf');
  });

  test('every in-page link points at a real section', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!));
    for (const h of hrefs.filter((h) => h.length > 1)) {
      await expect(page.locator(h), `missing ${h}`).toHaveCount(1);
    }
  });

  test('shows all five jobs and the key results', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.job')).toHaveCount(5);
    for (const text of ['8+ hrs', '33%', '20%+', '30 min', '24 hrs', '16 hrs']) {
      await expect(page.locator('.results')).toContainText(text);
    }
    await expect(page.locator('.also li')).toHaveCount(6);
    await expect(page.getByRole('heading', { name: 'Quality Engineer II', exact: true })).toBeVisible();
    await expect(page.locator('body')).not.toContainText('AI-Quality Engineer');
    await expect(page.locator('.results')).not.toContainText('backend coverage');
    await expect(page.locator('.results')).not.toContainText('debugged with Claude');
    await expect(page.locator('#projects')).toContainText('100+ automated tests');
    await expect(page.getByRole('heading', { name: 'My 30, 60 and 90 day plan' })).toBeVisible();
  });

  test('tells John\'s story, with a link on to contact', async ({ page }) => {
    await page.goto('/');
    const story = page.locator('#story');
    await expect(story.getByRole('heading', { name: 'My story' })).toBeVisible();
    for (const text of ['Dire Wolf Digital', 'Catalyst Healthcare', 'Connect for Health Colorado', 'GoFundMe']) {
      await expect(story).toContainText(text);
    }
    await expect(story.getByRole('link', { name: /love to talk/ })).toHaveAttribute('href', '#contact');
  });

  test('has no horizontal scroll', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('has share-preview tags and the preview image exists', async ({ page, request }) => {
    await page.goto('/');
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image).toMatch(/^https:\/\/.+\/og\.png$/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    const res = await request.get('/og.png');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toBe('image/png');
  });

  test('result tiles lift without tilting, so their text stays crisp', async ({ page }) => {
    await page.goto('/');
    const tile = page.locator('.res').first();
    await tile.scrollIntoViewIfNeeded();
    expect(await tile.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
    await tile.hover();
    await expect
      .poll(() => tile.evaluate((el) => getComputedStyle(el).transform))
      .toBe('matrix(1, 0, 0, 1, -2, -2)');
  });

  test('images have alt text', async ({ page }) => {
    await page.goto('/');
    const missing = await page.locator('img:not([alt])').count();
    expect(missing).toBe(0);
  });
});

test.describe('interactive bits', () => {
  test('the terminal fails, heals, breaks again and heals again', async ({ page }) => {
    await page.goto('/');
    const chip = page.locator('#chip');
    await expect(chip).toHaveText('all passing', { timeout: 15_000 });
    await page.getByRole('button', { name: 'Break a test' }).click();
    await expect(chip).toHaveText('1 failing', { timeout: 10_000 });
    await page.getByRole('button', { name: 'Run /heal' }).click();
    await expect(chip).toHaveText('all passing', { timeout: 10_000 });
  });

  test('the die reveals a fact about John', async ({ page }) => {
    await page.goto('/');
    const fact = page.locator('#fact');
    await expect(fact).toHaveText('Roll the die for a fact about me.');
    await page.getByRole('button', { name: /Roll the die/ }).click();
    await expect(fact).not.toHaveText('Roll the die for a fact about me.', { timeout: 5_000 });
    await expect(fact).toHaveText(/^I(\s|')/);
  });

  test('the scoreboard reaches 5/5 as you scroll the page', async ({ page }) => {
    await page.goto('/');
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= height; y += 500) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    await expect(page.locator('#scoreText')).toContainText('5/5 passing', { timeout: 5_000 });
  });

  test('reduced motion shows the finished state straight away', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('#chip')).toHaveText('all passing', { timeout: 3_000 });
    await context.close();
  });
});

test.describe('writing page', () => {
  test('the article loads and links back home', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/writing/heal-skill.html');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('How a test-healing skill works');
    await expect(page.getByRole('link', { name: /John Winterhouse/ }).first()).toHaveAttribute('href', '../index.html');
    expect(errors).toEqual([]);
  });

  test('the home page links to the article', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /How a test-healing skill works/ }).click();
    await expect(page).toHaveURL(/writing\/heal-skill\.html$/);
  });
});

test.describe('ask the bot', () => {
  test('opens, answers a starter question and offers related ones', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.locator('#askChips .chip-q', { hasText: 'Why should we hire John?' }).click();
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('builds automation, keeps it healthy');
    await expect(page.locator('#askChips .chip-q').first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('answers typed questions, including different wording', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    const cases: [string, string][] = [
      ['do you know sql', 'PostgreSQL'],
      ['when can he start', 'Right away'],
      ['can he work from home', 'remote role'],
      ['does he know python', 'None of those are on his resume'],
      ['is the bot tested', 'every question in its list returns its own answer'],
    ];
    for (const [q, a] of cases) {
      await page.locator('#askInput').fill(q);
      await page.locator('#askInput').press('Enter');
      await expect(page.locator('#askLog .msg.bot').last()).toContainText(a);
    }
  });

  test('says it does not know instead of making something up', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await page.locator('#askInput').fill('what is the weather on mars');
    await page.locator('#askInput').press('Enter');
    const last = page.locator('#askLog .msg.bot').last();
    await expect(last).toContainText('I do not have an answer for that one');
    await expect(last.getByRole('link', { name: 'Email John' })).toHaveAttribute('href', new RegExp(`mailto:${EMAIL}`));
  });

  test('does not run HTML typed into it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await page.locator('#askInput').fill('<img src=x onerror=window.__pwned=1>');
    await page.locator('#askInput').press('Enter');
    await expect(page.locator('#askLog .msg.you').last()).toContainText('<img src=x');
    expect(await page.evaluate(() => (window as any).__pwned)).toBeUndefined();
  });

  test('every question returns its own answer and every link and related question is real', async ({ page }) => {
    await page.goto('/');
    const report = await page.evaluate(() => {
      const A = (window as any).AskJohn;
      const bad: string[] = [];
      const ids = new Set<string>();
      for (const d of A.data) {
        if (ids.has(d.id)) bad.push('duplicate id ' + d.id);
        ids.add(d.id);
        const m = A.match(d.title);
        if (!m || m.id !== d.id) bad.push('title of ' + d.id + ' returned ' + (m && m.id));
        for (const r of d.r) if (!A.byId[r]) bad.push(d.id + ' relates to missing ' + r);
        if (!d.a || d.a.length < 20) bad.push(d.id + ' has no real answer');
        for (const [label, href] of d.l) {
          if (!label || !href) bad.push(d.id + ' has an empty link');
          if (href.startsWith('#') && !document.querySelector(href)) bad.push(d.id + ' links to missing section ' + href);
        }
      }
      return { count: A.data.length, bad };
    });
    expect(report.count).toBeGreaterThanOrEqual(90);
    expect(report.bad).toEqual([]);
  });

  test('never shares a phone number and keeps facts that match the resume', async ({ page }) => {
    await page.goto('/');
    const text = await page.evaluate(() => (window as any).AskJohn.data.map((d: any) => d.a).join(' '));
    expect(text).not.toMatch(/\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/);
    for (const fact of ['33%', '24 hours to 16', '8+ hours', '30 minutes', '20%+', '100+', '15+ Checkly', 'June 2015', 'October 20, 2026']) {
      expect(text).toContain(fact);
    }
  });

  test('browse list shows every question and works on a phone-sized screen', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    const total = await page.evaluate(() => (window as any).AskJohn.data.length);
    await page.getByText('Browse all questions').click();
    await expect(page.locator('#askList .browse-q')).toHaveCount(total);
    await page.locator('#askList .browse-q', { hasText: 'Is this chatbot even tested?' }).click();
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('Playwright tests');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });

  test('closes with Escape and returns focus to the button', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Ask about John' });
    await btn.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(btn).toBeFocused();
  });
});

test.describe('ask the bot with the AI turned on', () => {
  const API = 'https://bot.test/chat';
  test.beforeEach(async ({ page }) => {
    await page.addInitScript((api) => { (window as any).ASK_API = api; }, API);
  });
  async function openAndAsk(page: any, q: string) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await page.locator('#askInput').fill(q);
    await page.locator('#askInput').press('Enter');
  }

  test('shows the AI answer, sends the question and recent history', async ({ page }) => {
    const bodies: any[] = [];
    await page.route(API, async (route) => {
      bodies.push(route.request().postDataJSON());
      await route.fulfill({ json: { reply: `AI answer number ${bodies.length}` } });
    });
    await openAndAsk(page, 'Why hire John?');
    await expect(page.locator('#askLog .msg.bot.ai').last()).toHaveText('AI answer number 1');
    await page.locator('#askInput').fill('And his stack?');
    await page.locator('#askInput').press('Enter');
    await expect(page.locator('#askLog .msg.bot.ai').last()).toHaveText('AI answer number 2');
    expect(bodies[0]).toEqual({ message: 'Why hire John?', history: [] });
    expect(bodies[1].history).toEqual([
      { role: 'user', content: 'Why hire John?' },
      { role: 'assistant', content: 'AI answer number 1' },
    ]);
  });

  test('says it is an AI in the header and the greeting', async ({ page }) => {
    await page.route(API, (route) => route.fulfill({ json: { reply: 'ok' } }));
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await expect(page.locator('#askSub')).toContainText('AI answers limited to facts');
    await expect(page.locator('#askLog .msg.bot').first()).toContainText('AI assistant');
  });

  test('shows a thinking message while it waits, then removes it', async ({ page }) => {
    await page.route(API, async (route) => {
      await new Promise((r) => setTimeout(r, 600));
      await route.fulfill({ json: { reply: 'Slow answer' } });
    });
    await openAndAsk(page, 'Why hire John?');
    await expect(page.locator('#askLog .msg.typing')).toBeVisible();
    await expect(page.locator('#askLog .msg.bot.ai').last()).toHaveText('Slow answer');
    await expect(page.locator('#askLog .msg.typing')).toHaveCount(0);
  });

  test('falls back to the scripted answer when the AI fails', async ({ page }) => {
    for (const status of [500, 502, 403]) {
      await page.unroute(API).catch(() => {});
      await page.route(API, (route) => route.fulfill({ status, json: { error: 'nope' } }));
      await openAndAsk(page, 'When can he start?');
      const last = page.locator('#askLog .msg.bot').last();
      await expect(last).toContainText('The AI is not available right now, so here is a scripted answer.');
      await expect(last).toContainText('Right away');
    }
  });

  test('falls back when the network is down or the reply is malformed', async ({ page }) => {
    await page.route(API, (route) => route.abort());
    await openAndAsk(page, 'Does John know SQL?');
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('PostgreSQL');
    await page.unroute(API);
    await page.route(API, (route) => route.fulfill({ json: { nothing: true } }));
    await page.locator('#askInput').fill('Does John know SQL?');
    await page.locator('#askInput').press('Enter');
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('scripted answer');
  });

  test('tells a visitor who asks too fast, and still answers from the scripted facts', async ({ page }) => {
    await page.route(API, (route) => route.fulfill({ status: 429, json: { error: 'slow down' } }));
    await openAndAsk(page, 'When can he start?');
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('You are asking quickly');
    await expect(page.locator('#askLog .msg.bot').last()).toContainText('Right away');
  });

  test('says so when neither the AI nor the scripted bot knows', async ({ page }) => {
    await page.route(API, (route) => route.fulfill({ status: 502, json: {} }));
    await openAndAsk(page, 'what is the weather on mars');
    const last = page.locator('#askLog .msg.bot').last();
    await expect(last).toContainText('I do not have an answer for that one');
    await expect(last.getByRole('link', { name: 'Email John' })).toBeVisible();
  });

  test('ignores a second question while the first is still being answered', async ({ page }) => {
    let calls = 0;
    await page.route(API, async (route) => {
      calls++;
      await new Promise((r) => setTimeout(r, 500));
      await route.fulfill({ json: { reply: 'Only once' } });
    });
    await openAndAsk(page, 'Why hire John?');
    await page.locator('#askInput').fill('A second question');
    await page.locator('#askInput').press('Enter');
    await expect(page.locator('#askLog .msg.bot.ai')).toHaveCount(1);
    expect(calls).toBe(1);
  });

  test('shows AI text as plain text, never as HTML', async ({ page }) => {
    await page.route(API, (route) => route.fulfill({ json: { reply: '<img src=x onerror=window.__pwned=1> hello' } }));
    await openAndAsk(page, 'Why hire John?');
    await expect(page.locator('#askLog .msg.bot.ai').last()).toContainText('<img src=x');
    expect(await page.evaluate(() => (window as any).__pwned)).toBeUndefined();
  });

  test('stays scripted when no AI address is set', async ({ page }) => {
    await page.addInitScript(() => { (window as any).ASK_API = ''; });
    let called = false;
    await page.route('**/chat', (route) => { called = true; route.abort(); });
    await page.goto('/');
    await page.getByRole('button', { name: 'Ask about John' }).click();
    await expect(page.locator('#askSub')).toContainText('scripted bot');
    expect(called).toBe(false);
  });
});
