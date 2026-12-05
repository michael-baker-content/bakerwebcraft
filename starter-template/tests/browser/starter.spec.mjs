import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('relative links reach their pages', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Set up your project' }).click();
  await expect(page).toHaveURL(/\/getting-started\/$/);

  await page.goto('/extensions/');
  await page.locator('main').getByRole('table').getByRole('link', { name: 'Interactive checks' }).click();
  await expect(page).toHaveURL(/\/extensions\/interactive-checks\/$/);
});

test('self-check is keyboard-operable and announces feedback', async ({ page }) => {
  await page.goto('/extensions/interactive-checks/');

  const check = page.locator('#release-check');
  const radios = check.getByRole('radio');
  await radios.nth(0).focus();
  await page.keyboard.press('Space');
  await expect(radios.nth(0)).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(radios.nth(1)).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(check.getByRole('button', { name: 'Check answer' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(check.getByRole('status')).toContainText('Correct. Preview the built site');
});

test('sample content has no automated WCAG A/AA violations', async ({ page }) => {
  await page.goto('/extensions/interactive-checks/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('content remains within a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/extensions/interactive-checks/');

  const pageOverflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(pageOverflows).toBe(false);
});
