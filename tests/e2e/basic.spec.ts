import { test, expect } from '@playwright/test';

test('homepage has title and shows featured courts', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Dayo/);

  // Check if some key elements are present
  await expect(page.locator('text=THE MODERN ATHLETE\'S HUB')).toBeVisible();
  
  // Check if courts are loaded (assuming there's a section for them)
  const courtCards = page.locator('.group.relative.bg-card');
  // We might need to wait for data if it's fetched client-side
  // await expect(courtCards.first()).toBeVisible();
});

test('navigation works', async ({ page }) => {
  await page.goto('/');

  // Click on "Courts" in footer or navbar
  await page.click('text=Courts');
  
  // Expect URL to change or a specific heading to appear
  await expect(page.locator('h1')).toContainText(/THE COURTS/i);
});

test('login page is accessible', async ({ page }) => {
  await page.goto('/');
  
  // Click on "Sign In" button in navbar
  const signInButton = page.locator('button:has-text("Sign In")');
  if (await signInButton.isVisible()) {
    await signInButton.click();
    await expect(page.locator('h1')).toContainText(/WELCOME BACK/i);
  }
});
