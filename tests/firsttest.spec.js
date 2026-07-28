const { test, expect } = require('@playwright/test');

test('Launch application', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    await page.getByText('Get started').click();
    await page.getByText('How to install Playwright').click();



});