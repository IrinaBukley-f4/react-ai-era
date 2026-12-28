import { test, expect } from '@playwright/test';

test.describe('Catalog', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('J4: catalog loads products', async ({ page }) => {
    await page.goto('/catalog');
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.locator('li')).toHaveCount(20, { timeout: 10000 });
  });

  test('J5: filters by category', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('combobox').selectOption("women's clothing");
    const cards = page.locator('li');
    await expect(cards.first()).toBeVisible();
    const titles = await cards.locator('h3').allTextContents();
    expect(titles.length).toBeGreaterThan(0);
    expect(titles.length).toBeLessThan(20);
  });

  test('J6: adds product to cart', async ({ page }) => {
    await page.goto('/catalog');
    const firstCard = page.locator('li').first();
    await firstCard.getByRole('button', { name: 'В корзину' }).click();
    await expect(firstCard.getByRole('button', { name: 'В корзину' })).toHaveCount(0);
    await expect(firstCard.getByText('1', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Корзина' })).toContainText('1');
  });

  test('J7: toggles favorite and shows in /favorites', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByLabel('В избранное').first().click();
    await expect(page.getByLabel('Убрать из избранного').first()).toBeVisible();
    await page.getByRole('link', { name: 'Избранное' }).click();
    await expect(page).toHaveURL(/\/favorites/u);
    await expect(page.locator('li')).toHaveCount(1);
  });

  test('J8: navigates to cart from header', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.getByLabel('Корзина').click();
    await expect(page).toHaveURL(/\/cart/u);
    await expect(page.getByRole('heading', { name: /Корзина/iu })).toBeVisible();
  });
});

test.describe('Catalog', () => {
  test('J15: opens product page from card', async ({ page }) => {
    await page.goto('/catalog');
    await page.locator('li').first().getByRole('link').first().click();
    await expect(page).toHaveURL(/\/catalog\/\d+/u);
    await expect(page.getByRole('heading', { level: 3 })).toBeVisible();
    await page.getByRole('button', { name: 'В корзину' }).click();
    await expect(page.getByLabel('Корзина')).toContainText('1');
  });
});
