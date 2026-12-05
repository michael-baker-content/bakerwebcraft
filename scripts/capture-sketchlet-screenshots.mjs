import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const outputDirectory = fileURLToPath(new URL('../public/images/sketchlet/', import.meta.url));
await mkdir(outputDirectory, { recursive: true });

// Use a fresh, unauthenticated browser context. The timed round only creates
// local demo state; the gallery capture is limited to Michael Baker's own entry.
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1360, height: 980 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  await page.goto('https://sketchlet.app/timed', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'play today' }).click();
  await page.getByRole('heading', { name: 'round 1 of 3' }).waitFor({ state: 'visible' });
  await page.getByRole('region', { name: 'round 1 of 3' }).screenshot({
    path: join(outputDirectory, 'timed-round-one.png'),
    animations: 'disabled',
  });

  await page.goto('https://sketchlet.app/profile', { waitUntil: 'domcontentloaded' });
  const transferRegion = page.getByRole('region', {
    name: 'bring drawings from another browser or address',
  });
  await transferRegion.waitFor({ state: 'visible' });
  await transferRegion.screenshot({
    path: join(outputDirectory, 'profile-transfer-guidance.png'),
    animations: 'disabled',
  });

  await page.goto('https://sketchlet.app/free-draw', { waitUntil: 'domcontentloaded' });
  await page.getByRole('region', { name: 'Drawing studio' }).waitFor({ state: 'visible' });
  await page.screenshot({
    path: join(outputDirectory, 'free-draw-workspace.png'),
    fullPage: true,
    animations: 'disabled',
  });

  await page.goto('https://sketchlet.app/timed-gallery', { waitUntil: 'domcontentloaded' });
  await page.getByRole('region', { name: 'timed gallery' }).waitFor({ state: 'visible' });
  const ownEntry = page.locator('article').filter({ hasText: 'by Michael Baker' });
  if ((await ownEntry.count()) !== 1) {
    throw new Error('Expected one public timed-gallery entry by Michael Baker.');
  }
  const artworkImages = ownEntry.locator('figure img');
  if ((await artworkImages.count()) < 3) {
    throw new Error('Expected three drawings in the selected timed-gallery entry.');
  }
  await artworkImages.evaluateAll(async (images) => {
    await Promise.all(images.map((image) => image.decode()));
  });
  await ownEntry.screenshot({
    path: join(outputDirectory, 'timed-gallery-trio.png'),
    animations: 'disabled',
  });

  console.log(`Screenshots saved to ${outputDirectory}`);
} finally {
  await browser.close();
}
