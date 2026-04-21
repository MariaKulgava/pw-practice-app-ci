import { test, expect } from '@playwright/test';

// Commands for running tests through the terminal
// npx playwright test
// npx playwright test --project=chromium
// npx playwright test --project=chromium --headed
// npx playwright test example.spec.ts --project=chromium --headed
// npx playwright test -g "has title" --project=chromium

// UI runner
// npx playwright test --ui     

// To skip test
// test.skip('has title', async ({ page }) => {...}

// To run only one test
// test.only('has title', async ({ page }) => {...}

// To debug via Trace Mode:
// npx playwright test --project=chromium --trace on
// To debug via Playwright Inspector:
// npx playwright test --project=chromium --debug

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
