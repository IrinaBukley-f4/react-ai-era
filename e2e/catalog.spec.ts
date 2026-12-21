import { test, expect } from '@playwright/test';

test('app loads and shows the starting page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /назад/iu })).toBeVisible();
  await expect(page.getByRole('button', { name: /вперёд/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /ivysaur/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /venusaur/iu })).toBeVisible();
});

test('paginates to next page and back', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();

  await expect(page.getByRole('button', { name: /назад/iu })).toBeDisabled();

  await page.getByRole('button', { name: /вперёд/iu }).click();

  await expect(page.getByRole('link', { name: /weedle/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeHidden();

  await expect(page.getByRole('button', { name: /назад/iu })).toBeEnabled();

  await page.getByRole('button', { name: /назад/iu }).click();
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();
});
test('searches for pika and shows pikachu', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();

  await page.getByPlaceholder(/поиск pokémon/iu).fill('pika');

  await expect(page.getByRole('link', { name: /pikachu/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeHidden();

  await page.getByPlaceholder(/поиск pokémon/iu).fill('');
  await expect(page.getByRole('link', { name: /bulbasaur/iu })).toBeVisible();
});
