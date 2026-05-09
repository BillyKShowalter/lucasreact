import { test, expect } from '@playwright/test';

test.describe('Page Rendering', () => {
  test.describe('Home Page', () => {
    test('should render home page with hero section', async ({ page }) => {
      await page.goto('/');

      // Check for hero section
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByText(/precision remodeling|custom exteriors/i)).toBeVisible();

      // Check for call-to-action buttons
      await expect(page.getByRole('link', { name: /request consultation/i })).toBeVisible();
      await expect(page.getByRole('link', { name: /call/i })).toBeVisible();
    });

    test('should display services section on home page', async ({ page }) => {
      await page.goto('/');

      await expect(page.getByText(/contractor services|expertise/i)).toBeVisible();

      // Check for service cards
      const serviceCards = page.locator('article');
      await expect(serviceCards.count()).resolves.toBeGreaterThanOrEqual(3);
    });

    test('should display testimonials section', async ({ page }) => {
      await page.goto('/');

      await expect(page.getByText(/testimonials|what our clients say/i)).toBeVisible();

      // Check for testimonial content
      const testimonials = page.locator('[data-testid="testimonial"], .testimonial');
      await expect(testimonials.first()).toBeVisible();
    });

    test('should display trust indicators', async ({ page }) => {
      await page.goto('/');

      // Check for trust badges
      await expect(page.getByText(/licensed|insured|local/i)).toBeVisible();
    });
  });

  test.describe('Services Pages', () => {
    const services = [
      { name: 'Roofing', slug: 'roofing' },
      { name: 'Additions', slug: 'additions' },
      { name: 'Patios', slug: 'patios' },
      { name: 'New Construction', slug: 'new-construction' },
      { name: 'Kitchen & Bath Remodels', slug: 'kitchen-bath-remodels' },
      { name: 'Decks', slug: 'decks' },
      { name: 'Custom Cabinets', slug: 'custom-cabinets' },
    ];

    for (const service of services) {
      test(`should render ${service.name} service page`, async ({ page }) => {
        await page.goto(`/services/${service.slug}`);

        // Check for service title
        await expect(page.getByRole('heading', { name: new RegExp(service.name, 'i') })).toBeVisible();

        // Check for service content
        await expect(page.getByRole('main')).toBeVisible();

        // Check for contact CTA
        await expect(page.getByRole('link', { name: /contact|request|quote/i })).toBeVisible();
      });
    }
  });

  test.describe('Blog Page', () => {
    test('should render blog listing page', async ({ page }) => {
      await page.goto('/blog');

      await expect(page.getByRole('heading', { name: /blog/i })).toBeVisible();

      // Check for blog posts
      const blogPosts = page.locator('article');
      await expect(blogPosts.first()).toBeVisible();
    });

    test('should render individual blog post', async ({ page }) => {
      await page.goto('/blog');

      // Find and click on first blog post
      const firstPost = page.locator('article').first();
      const postLink = firstPost.locator('a').first();

      if (await postLink.isVisible()) {
        await postLink.click();

        // Check for blog post content
        await expect(page.getByRole('article')).toBeVisible();
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      }
    });
  });

  test.describe('Projects Page', () => {
    test('should render projects gallery', async ({ page }) => {
      await page.goto('/projects');

      await expect(page.getByRole('heading', { name: /projects/i })).toBeVisible();

      // Check for project images
      const projectImages = page.locator('img');
      await expect(projectImages.first()).toBeVisible();
    });
  });

  test.describe('About Page', () => {
    test('should render about page with company information', async ({ page }) => {
      await page.goto('/about');

      await expect(page.getByRole('heading', { name: /about/i })).toBeVisible();

      // Check for company story content
      await expect(page.getByText(/lucas construction|terre haute/i)).toBeVisible();

      // Check for trust indicators
      await expect(page.getByText(/licensed|insured|experience/i)).toBeVisible();
    });
  });
});
