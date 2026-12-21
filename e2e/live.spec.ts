import { expect, test } from '@playwright/test';

test('live encyclopedia through the production preview proxy', async ({ page }) => {
  test.skip(!process.env.LIVE_API, 'Opt in with LIVE_API=1');
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const cards = page.locator('.ship-card');
  await expect(cards.first()).toBeVisible({ timeout: 70_000 });
  await expect.poll(() => page.locator('.ship-card__image img').first()
    .evaluate(node => (node as HTMLImageElement).naturalWidth), { timeout: 15_000 }).toBeGreaterThan(0);
  console.log(await page.locator('.result-count').innerText(), 'DOM cards:', await cards.count());
  if (process.env.CAPTURE_DOCS) {
    for (const [name, width, height] of [['desktop', 1280, 800], ['mobile', 390, 844]] as const) {
      await page.setViewportSize({ width, height });
      await expect.poll(() => page.locator('.ship-card__image img').evaluateAll(nodes =>
        nodes.filter(node => node.getBoundingClientRect().top < innerHeight)
          .every(node => (node as HTMLImageElement).naturalWidth > 0))).toBe(true);
      await page.screenshot({ path: `docs/${name}.jpg`, quality: 87, animations: 'disabled' });
    }
  }
  await cards.first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(errors).toEqual([]);
});
