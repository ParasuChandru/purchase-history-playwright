// Playwright script for verifying Purchase History
const { test, expect } = require('@playwright/test');

test('User can view purchase history and download games', async ({ page }) => {
  // 1. Login to the application
  await page.goto('https://your-app-url.com/login');
  await page.fill('#username', 'testuser');
  await page.fill('#password', 'testpassword');
  await page.click('button[type=submit]');

  // 2. Navigate to the account dashboard
  await expect(page).toHaveURL(/.*dashboard/);
  
  // 3. Click the 'Purchase History' link
  await page.click('text=Purchase History');
  await expect(page).toHaveURL(/.*purchase-history/);

  // 4. Verify list of purchased games with required details
  const purchases = await page.$$('.purchase-entry');
  expect(purchases.length).toBeGreaterThan(0);
  for (const purchase of purchases) {
    await expect(purchase.locator('.purchase-date')).toBeVisible();
    await expect(purchase.locator('.order-number')).toBeVisible();
    await expect(purchase.locator('.purchase-price')).toBeVisible();
    await expect(purchase.locator('button.download')).toBeVisible();
  }

  // 5. Test download button for first entry
  await purchases[0].locator('button.download').click();
  // Optionally: Add assertion to verify download started, e.g., check for a success message or mock network request
  await expect(page.locator('.notification-success')).toBeVisible();
});
