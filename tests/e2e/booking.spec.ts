import { test, expect } from '@playwright/test';

test.describe('Booking Flow', () => {
  test('unauthenticated user is redirected to login when trying to book', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to courts
    await page.click('text=Courts');
    
    // Click on a court (assuming there is at least one)
    const firstCourt = page.locator('text=Book Now').first();
    await firstCourt.click();
    
    // Should see a login prompt or be redirected
    await expect(page.locator('h1')).toContainText(/WELCOME BACK/i);
  });

  test('can see court details without login', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Courts');
    
    // Click on court card (not the book button)
    const courtCard = page.locator('.group.relative.bg-card').first();
    await courtCard.click();
    
    // Should see details
    await expect(page.locator('text=Specifications')).toBeVisible();
    await expect(page.locator('text=Location')).toBeVisible();
  });
});
