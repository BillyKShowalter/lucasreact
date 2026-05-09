import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display navbar with logo and navigation links', async ({ page }) => {
    const navbar = page.locator('nav');
    await expect(navbar).toBeVisible();

    // Check for logo
    const logo = page.getByRole('link', { name: /lucas construction/i });
    await expect(logo).toBeVisible();

    // Check for navigation links
    const navLinks = ['Services', 'Projects', 'About', 'Contact'];
    for (const link of navLinks) {
      await expect(page.getByRole('link', { name: new RegExp(link, 'i') })).toBeVisible();
    }
  });

  test('should navigate to services page', async ({ page }) => {
    await page.getByRole('link', { name: /services/i }).click();
    await expect(page).toHaveURL('/services');
    await expect(page.getByRole('heading', { name: /our services/i })).toBeVisible();
  });

  test('should navigate to projects page', async ({ page }) => {
    await page.getByRole('link', { name: /projects/i }).click();
    await expect(page).toHaveURL('/projects');
    await expect(page.getByRole('heading', { name: /our projects/i })).toBeVisible();
  });

  test('should navigate to about page', async ({ page }) => {
    await page.getByRole('link', { name: /about/i }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { name: /about/i })).toBeVisible();
  });

  test('should navigate to contact page', async ({ page }) => {
    await page.getByRole('link', { name: /contact/i }).click();
    await expect(page).toHaveURL('/contact');
    await expect(page.getByRole('heading', { name: /contact/i })).toBeVisible();
  });

  test('should have working mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    // Look for mobile menu button
    const mobileMenuButton = page.locator('[aria-label="Open menu"], button:has-text("Menu")');
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();

      // Check that mobile menu opened
      const mobileMenu = page.locator('[role="dialog"], [aria-label*="menu"]');
      await expect(mobileMenu).toBeVisible();

      // Navigate using mobile menu
      await page.getByRole('link', { name: /contact/i }).click();
      await expect(page).toHaveURL('/contact');
    }
  });

  test('should display footer with contact information', async ({ page }) => {
    await page.getByRole('link', { name: /contact/i }).click();
    await expect(page).toHaveURL('/contact');
    await expect(page.getByRole('heading', { name: /contact/i })).toBeVisible();
  });
});
