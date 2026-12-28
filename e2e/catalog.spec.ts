import { test, expect, type Page } from '@playwright/test';

const mockProducts = [
  { id: 1, title: 'Alpha', price: 10, description: 'd', category: "men's clothing", image: '' },
  { id: 2, title: 'Beta', price: 20, description: 'd', category: "women's clothing", image: '' },
  { id: 3, title: 'Gamma', price: 30, description: 'd', category: "men's clothing", image: '' },
];

async function openCatalog(page: Page) {
  await page.route('**/products', (route) => route.fulfill({ json: mockProducts }));
  await page.goto('catalog');
  await expect(page.locator('li').first()).toBeVisible({ timeout: 10_000 });
}

test.describe('Catalog', () => {
  test('J4: catalog loads products', async ({ page }) => {
    await page.route('**/products', (route) => route.fulfill({ json: mockProducts }));
    await page.goto('catalog');
    await expect(page.getByRole('combobox')).toBeVisible({ timeout: 10_000 });
    await expect(page.locator('li')).toHaveCount(mockProducts.length);
  });

  test('J5: filters by category', async ({ page }) => {
    await openCatalog(page);
    await page.getByRole('combobox').selectOption("women's clothing");
    const cards = page.locator('li');
    await expect(cards.first()).toBeVisible();
    await expect(cards).toHaveCount(1);
    const titles = await cards.locator('h3').allTextContents();
    expect(titles).toEqual(['Beta']);
  });

  test('J6: adds product to cart', async ({ page }) => {
    await openCatalog(page);
    const firstCard = page.locator('li').first();
    await firstCard.getByRole('button', { name: 'В корзину' }).click();
    await expect(firstCard.getByRole('button', { name: 'В корзину' })).toHaveCount(0);
    await expect(firstCard.getByText('1', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Корзина' })).toContainText('1');
  });

  test('J7: toggles favorite and shows in /favorites', async ({ page }) => {
    await openCatalog(page);
    await page.getByRole('button', { name: 'В избранное' }).first().click();
    await expect(page.getByRole('button', { name: 'Убрать из избранного' }).first()).toBeVisible();
    await page.getByRole('link', { name: 'Избранное' }).click();
    await expect(page).toHaveURL(/\/favorites/u);
    await expect(page.locator('li')).toHaveCount(1);
  });

  test('J8: navigates to cart from header', async ({ page }) => {
    await openCatalog(page);
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.getByRole('link', { name: 'Корзина' }).click();
    await expect(page).toHaveURL(/\/cart/u);
    await expect(page.getByRole('heading', { name: /Корзина/iu })).toBeVisible();
  });
});
test.describe('Catalog', () => {
  test('J15: opens product page from card', async ({ page }) => {
    await openCatalog(page);
    await page.locator('li').first().getByRole('link').first().click();
    await expect(page).toHaveURL(/\/catalog\/\d+/u);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('button', { name: 'В корзину' }).click();
    await expect(page.getByRole('link', { name: 'Корзина' })).toContainText('1');
  });
});
