import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('should display contact form with all fields', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /contact/i })).toBeVisible();

    // Check for form fields
    await expect(page.getByLabel(/name/i)).toBeVisible();
    await expect(page.getByLabel(/phone/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/message/i)).toBeVisible();

    // Check for submit button
    await expect(page.getByRole('button', { name: /submit/i })).toBeVisible();
  });

  test('should submit form with valid data', async ({ page }) => {
    // Fill out the form
    await page.getByLabel(/name/i).fill('John Doe');
    await page.getByLabel(/phone/i).fill('812-555-1234');
    await page.getByLabel(/email/i).fill('john@example.com');
    await page.getByLabel(/message/i).fill('I am interested in a kitchen remodel for my home in Terre Haute. Looking for a quote.');

    // Submit the form
    await page.getByRole('button', { name: /submit/i }).click();

    // Wait for success message (adjust selector based on actual implementation)
    await expect(page.getByText(/thank you|submission received|we will contact you/i)).toBeVisible({ timeout: 10000 });
  });

  test('should show validation errors for empty required fields', async ({ page }) => {
    // Try to submit without filling any fields
    await page.getByRole('button', { name: /submit/i }).click();

    // Check for validation error messages
    const errorMessage = page.locator('[role="alert"], .error-message, text=Required');
    await expect(errorMessage.first()).toBeVisible();
  });

  test('should show validation error for invalid email', async ({ page }) => {
    await page.getByLabel(/name/i).fill('John Doe');
    await page.getByLabel(/phone/i).fill('812-555-1234');
    await page.getByLabel(/email/i).fill('invalid-email');
    await page.getByLabel(/message/i).fill('Test message for validation');

    await page.getByRole('button', { name: /submit/i }).click();

    // Check for email validation error
    await expect(page.getByText(/invalid email|email is invalid/i)).toBeVisible();
  });

  test('should show validation error for short phone number', async ({ page }) => {
    await page.getByLabel(/name/i).fill('John Doe');
    await page.getByLabel(/phone/i).fill('123');
    await page.getByLabel(/message/i).fill('Test message for validation');

    await page.getByRole('button', { name: /submit/i }).click();

    // Check for phone validation error
    await expect(page.getByText(/phone.*invalid|phone.*short/i)).toBeVisible();
  });

  test('should show validation error for short message', async ({ page }) => {
    await page.getByLabel(/name/i).fill('John Doe');
    await page.getByLabel(/phone/i).fill('812-555-1234');
    await page.getByLabel(/message/i).fill('Short');

    await page.getByRole('button', { name: /submit/i }).click();

    // Check for message validation error
    await expect(page.getByText(/message.*short|message.*10/i)).toBeVisible();
  });

  test('should clear form after successful submission', async ({ page }) => {
    // Fill out the form
    await page.getByLabel(/name/i).fill('Jane Smith');
    await page.getByLabel(/phone/i).fill('812-555-5678');
    await page.getByLabel(/email/i).fill('jane@example.com');
    await page.getByLabel(/message/i).fill('This is a test message that should be cleared after submission.');

    // Submit the form
    await page.getByRole('button', { name: /submit/i }).click();

    // Wait for success message
    await expect(page.getByText(/thank you|submission received/i)).toBeVisible({ timeout: 10000 });

    // Check that form fields are cleared
    await expect(page.getByLabel(/name/i)).toHaveValue('');
    await expect(page.getByLabel(/phone/i)).toHaveValue('');
    await expect(page.getByLabel(/email/i)).toHaveValue('');
    await expect(page.getByLabel(/message/i)).toHaveValue('');
  });
});
