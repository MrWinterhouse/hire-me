import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('total includes tax for two lattes', async ({ page }) => {
  await page.getByLabel('Drink').selectOption('latte');
  await page.getByLabel('Quantity').fill('2');
  await expect(page.locator('#subtotal')).toHaveText('$9.00');
  await expect(page.locator('#tax')).toHaveText('$0.72');
  await expect(page.locator('#total')).toHaveText('$9.72');
});

test('switching drinks changes the price', async ({ page }) => {
  await page.getByLabel('Drink').selectOption('mocha');
  await expect(page.locator('#total')).toHaveText('$5.94');
});

test('places an order with a valid email', async ({ page }) => {
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('status')).toContainText('on its way');
});

test('asks for an email before ordering', async ({ page }) => {
  await page.locator('#submit-order').click();
  await expect(page.locator('#email-error')).toHaveText('Enter your email');
});
