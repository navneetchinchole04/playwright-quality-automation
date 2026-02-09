import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://216.48.184.249:5289/login');

  await page.fill('input[type="email"]', 'testing@aivoa.net');
  await page.fill('input[type="password"]', 'password123');
  await page.click('button[type="submit"]');

  await page.waitForTimeout(3000);
});

test('Verify New Quality Record page loads successfully', async ({ page }) => {
  await page.goto(
    'http://216.48.184.249:5289/quality/records/new?template_id=c5915aaf-6b3a-48b2-8b2a-190e8d1904c8'
  );

  await expect(page.url()).toContain('/quality/records/new');
});
