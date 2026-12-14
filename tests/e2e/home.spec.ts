import { expect, test } from '@playwright/test';

test('renders the placeholder home page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'PrepHub' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Toggle color theme' })).toBeVisible();
});
