// CVX-TEST-003 | e2e/home.spec.ts
import { test, expect } from '@playwright/test';

test('home page has a visible main heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
