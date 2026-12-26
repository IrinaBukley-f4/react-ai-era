import { test, expect } from '@playwright/test';

test.describe('Theme', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('J1: toggles theme and updates colorScheme', async ({ page }) => {
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
    await page.getByLabel('Переключить тему').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  });

  test('J2: persists theme across reload', async ({ page }) => {
    await page.getByLabel('Переключить тему').click();
    await page.reload();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
    expect(await page.evaluate(() => localStorage.getItem('shop:theme'))).toBe('dark');
  });

  test('J3: theme survives navigation', async ({ page }) => {
    await page.getByLabel('Переключить тему').click();
    await page.getByRole('link', { name: 'Каталог' }).click();
    await expect(page).toHaveURL(/\/catalog/u);
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  });
});
