import { test, expect } from '@playwright/test';

test.describe('Login Test', () => {

  test('successful login', async ({ page }) => {

    await page.goto('https://example.com/login');

    await page.locator('[data-testid="username"]')
      .fill('testuser');

    await page.locator('[data-testid="password"]')
      .fill('Password123');

    await page.locator('[data-testid="login-button"]')
      .click();

    await page.waitForURL('**/dashboard');

    await expect(
      page.locator('[data-testid="dashboard-page"]')
    ).toBeVisible();

    await expect(
      page.locator('.success-message')
    ).toContainText('Login Success');

  });

});