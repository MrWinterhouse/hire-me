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
    for (const text of ['5+ hrs', '33%', '20%+', '30%', '100+']) {
      await expect(page.locator('.results')).toContainText(text);
    }
    await expect(page.locator('.also li')).toHaveCount(6);
    await expect(page.getByRole('heading', { name: 'My first 30 days' })).toBeVisible();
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
