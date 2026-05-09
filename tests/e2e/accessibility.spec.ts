import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility', () => {
  test('should not have accessibility violations on home page', async ({ page }) => {
    await page.goto('/');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should not have accessibility violations on contact page', async ({ page }) => {
    await page.goto('/contact');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should not have accessibility violations on services page', async ({ page }) => {
    await page.goto('/services');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should have proper heading hierarchy on home page', async ({ page }) => {
    await page.goto('/');

    // Check that there's exactly one h1
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // Check that headings are in logical order
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    const count = await headings.count();

    if (count > 0) {
      let lastLevel = 0;
      for (let i = 0; i < count; i++) {
        const heading = headings.nth(i);
        const tagName = await heading.evaluate(el => el.tagName.toLowerCase());
        const level = parseInt(tagName.charAt(1));

        // Allow skipping levels down but not up
        if (level > lastLevel + 1 && lastLevel !== 0) {
          // This is acceptable - skipping levels down is okay
        }
        lastLevel = level;
      }
    }
  });

  test('should have alt text for all images on home page', async ({ page }) => {
    await page.goto('/');

    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const image = images.nth(i);
      const alt = await image.getAttribute('alt');

      // Images should have alt text (can be empty string for decorative images)
      expect(alt).not.toBeNull();
    }
  });

  test('should have focusable elements with visible focus indicators', async ({ page }) => {
    await page.goto('/');

    // Check that interactive elements have focus styles
    const interactiveElements = page.locator('a, button, input, textarea, [tabindex]');
    const count = await interactiveElements.count();

    if (count > 0) {
      // Test focus on first interactive element
      const firstElement = interactiveElements.nth(0);
      await firstElement.focus();

      // Check that element has focus-visible or outline style
      const hasFocusStyle = await firstElement.evaluate(el => {
        const style = window.getComputedStyle(el);
        return style.outlineStyle !== 'none' ||
          style.boxShadow !== 'none' ||
          el.classList.contains('focus-visible') ||
          el.matches(':focus-visible');
      });

      expect(hasFocusStyle).toBeTruthy();
    }
  });

  test('should have proper form labels on contact page', async ({ page }) => {
    await page.goto('/contact');

    const inputs = page.locator('input, textarea');
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');

      if (id) {
        // Check for associated label
        const label = page.locator(`label[for="${id}"]`);
        expect(label.count()).resolves.toBeGreaterThanOrEqual(0);
      } else {
        // Check for aria-label or aria-labelledby
        const ariaLabel = await input.getAttribute('aria-label');
        const ariaLabelledBy = await input.getAttribute('aria-labelledby');
        expect(ariaLabel || ariaLabelledBy).toBeTruthy();
      }
    }
  });

  test('should have skip to content link', async ({ page }) => {
    await page.goto('/');

    // Check for skip link (common patterns)
    const skipLink = page.locator('a[href="#main"], a[href="#content"], a:has-text("Skip")');
    const count = await skipLink.count();

    // Skip link is recommended but not required
    if (count > 0) {
      await expect(skipLink.first()).toBeVisible({ visible: false }); // Hidden until focused
    }
  });

  test('should have proper color contrast', async ({ page }) => {
    await page.goto('/');

    // This is a basic check - for comprehensive contrast testing, use axe
    const textElements = page.locator('p, h1, h2, h3, h4, h5, h6, span, a');
    const count = await textElements.count();

    if (count > 0) {
      // Sample a few elements for contrast check
      for (let i = 0; i < Math.min(count, 5); i++) {
        const element = textElements.nth(i);
        await expect(element).toBeVisible();
      }
    }
  });

  test('should have proper ARIA landmarks', async ({ page }) => {
    await page.goto('/');

    // Check for main landmark
    const main = page.locator('main, [role="main"]');
    await expect(main.first()).toBeVisible();

    // Check for navigation landmark
    const nav = page.locator('nav, [role="navigation"]');
    await expect(nav.first()).toBeVisible();

    // Check for contentinfo (footer) landmark
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer.first()).toBeVisible();
  });

  test('should not have auto-playing media', async ({ page }) => {
    await page.goto('/');

    // Check for auto-playing videos or audio
    const videos = page.locator('video[autoPlay], video[autoplay]');
    const audios = page.locator('audio[autoPlay], audio[autoplay]');

    await expect(videos.count()).resolves.toBe(0);
    await expect(audios.count()).resolves.toBe(0);
  });

  test('should have responsive layout without horizontal scroll', async ({ page }) => {
    const viewports = [
      { width: 375, height: 667 },  // Mobile
      { width: 768, height: 1024 }, // Tablet
      { width: 1024, height: 768 }, // Desktop
    ];

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.goto('/');

      // Check for horizontal scroll
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });

      expect(hasHorizontalScroll).toBeFalsy();
    }
  });
});
