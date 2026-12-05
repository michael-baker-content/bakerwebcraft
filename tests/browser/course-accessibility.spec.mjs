import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('course assessments', () => {
  test('radio answers work by keyboard and announce feedback', async ({ page }) => {
    await page.goto('/01-model-behavior/');

    const check = page.locator('#lesson-1-check');
    const status = check.getByRole('status');
    const radios = check.getByRole('radio');

    await radios.nth(0).focus();
    await page.keyboard.press('Space');
    await expect(radios.nth(0)).toBeChecked();
    await page.keyboard.press('ArrowDown');
    await expect(radios.nth(1)).toBeChecked();

    await page.keyboard.press('Tab');
    await expect(check.getByRole('button', { name: 'Check answer' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(status).toContainText('Neither the timer state nor the storage location is visible in this screen.');

    await radios.nth(0).check();
    await check.getByRole('button', { name: 'Check answer' }).click();
    await expect(status).toContainText('Correct. The screenshot shows the first round, prompt, five-minute duration, and Start drawing action.');
  });

  test('unanswered checks explain what to do next', async ({ page }) => {
    await page.goto('/01-model-behavior/');

    const check = page.locator('#lesson-1-check');
    await check.getByRole('button', { name: 'Check answer' }).click();
    await expect(check.getByRole('status')).toHaveText('Choose an answer before checking it.');
  });
});

test.describe('video accessibility', () => {
  test('labels the placeholder, caption status, and source without eagerly loading an iframe', async ({ page }) => {
    await page.goto('/04-interface-and-visual-review/');

    const player = page.locator('lite-youtube[videoid="VFEhfIhuShE"]');
    await expect(player).toHaveAttribute('title', 'Third-party placeholder video');
    await expect(page.getByRole('button', { name: 'Play the third-party placeholder video' })).toBeVisible();
    await expect(page.getByText(/Third-party placeholder.*Caption availability and accuracy have not been verified/s)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Open the video on YouTube' })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=VFEhfIhuShE',
    );
    await expect(player.locator('iframe')).toHaveCount(0);
  });

  test('has no automated WCAG A/AA violations on the assessment and video lessons', async ({ page }) => {
    for (const route of ['/01-model-behavior/', '/04-interface-and-visual-review/']) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(results.violations, `Accessibility violations on ${route}`).toEqual([]);
    }
  });
});

test('wide evidence tables stay keyboard-scrollable on a narrow screen without widening the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/03-evidence-and-tests/');

  const tableRegion = page.getByRole('region', {
    name: 'Evidence types, what they support, and their limits',
  });

  await expect(tableRegion).toHaveAttribute('tabindex', '0');
  await expect
    .poll(() => tableRegion.evaluate((element) => element.scrollWidth > element.clientWidth))
    .toBe(true);
  await tableRegion.focus();
  await expect(tableRegion).toBeFocused();

  const pageOverflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(pageOverflows).toBe(false);
});
