import { test, expect } from '@playwright/test';

test('opens detail overlay and closes it', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();

  await page.getByRole('link', { name: /bulbasaur/iu }).click();

  await expect(page).toHaveURL(/\/character\/1/u);

  await expect(page.getByRole('heading', { name: /bulbasaur/iu })).toBeVisible();

  await page.getByRole('button', { name: /закрыть/iu }).click();

  await expect(page).not.toHaveURL(/\/character\/1/u);
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();
});

test('shows 404 page for unknown route', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();

  await page.evaluate(() => {
    window.history.pushState({}, '', '/react-ai-era/unknown-route');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  await expect(page.getByText('Такой страницы нет.')).toBeVisible();
});
