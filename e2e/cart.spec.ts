import { test, expect } from '@playwright/test';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('J9: shows empty state', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.getByText(/Корзина пуста/iu)).toBeVisible();
    await expect(page.getByRole('link', { name: /Перейти в каталог/iu })).toBeVisible();
  });

  test('J10: increments and decrements quantity, removes at 1', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.getByLabel('Корзина').click();
    await expect(page).toHaveURL(/\/cart/u);

    await page.getByLabel('Увеличить количество').click();
    await expect(page.getByRole('listitem').getByText('2', { exact: true })).toBeVisible();

    await page.getByLabel('Уменьшить количество').click();
    await expect(page.getByRole('listitem').getByText('1', { exact: true })).toBeVisible();
    await page.getByLabel('Уменьшить количество').click();
    await expect(page.getByText(/Корзина пуста/iu)).toBeVisible();
  });

  test('J11: removes item and clears cart', async ({ page }) => {
    // добавим два товара
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).nth(0).click();
    await page.getByRole('button', { name: 'В корзину' }).nth(1).click();
    await page.getByLabel('Корзина').click();

    await expect(page.locator('li')).toHaveCount(2);
    await page.getByText('Удалить').first().click();
    await expect(page.locator('li')).toHaveCount(1);

    await page.getByText('Очистить корзину').click();
    await expect(page.getByText(/Корзина пуста/iu)).toBeVisible();
  });
});

test.describe('Cart', () => {
  test('J12: total equals sum of price * qty', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.getByLabel('Корзина').click();

    const priceText = await page.locator('li').first().locator('p').last().textContent();
    const price = Number(priceText!.replaceAll(/[^0-9.]/gu, ''));
    await expect(page.getByText(`Итого: $${price.toFixed(2)}`)).toBeVisible();
  });

  test('J13: cart persists across reload', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.reload();
    await page.getByLabel('Корзина').click();
    await expect(page.locator('li')).toHaveCount(1);
  });

  test('J14: checkout shows alert', async ({ page }) => {
    page.on('dialog', async (dialog) => {
      expect(dialog.message()).toMatch(/заказ/iu);
      await dialog.dismiss();
    });
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await page.getByLabel('Корзина').click();
    await page.getByText('Оформить заказ').click();
  });
});
