import { test, expect, type Page } from '@playwright/test';

const localization = (en: string, ru = en) => ({ mark: { en, ru }, description: { en: 'Test vessel' } });
const icons = { tiny: '/icon.svg', default: '/icon.svg', medium: '/icon.svg', large: '/icon.svg' };

async function intercept(page: Page, failOnce = false) {
  const fixtures: Record<string, unknown> = {
    media_path: '',
    nations: ['North', 'South'].map(name => ({ name, localization: localization(name), icons })),
    vehicle_types_common: { Cruiser: { icons, localization: localization('Cruiser'), sort_order: 1 } },
    vehicles: Object.fromEntries(Array.from({ length: 300 }, (_, id) => [id, {
      name: 'id_' + id,
      level: id % 10 + 1,
      nation: id % 2 ? 'South' : 'North',
      localization: id === 0 ? localization('Orion', 'Орион') : localization('Vessel ' + id),
      tags: ['Cruiser'],
      icons,
    }])),
  };
  await page.route('**/icon.svg', route => route.fulfill({
    contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>',
  }));
  await page.route('**/api/encyclopedia/en/*/', route => {
    const key = new URL(route.request().url()).pathname.split('/').at(-2)!;
    if (failOnce && key === 'vehicles') {
      failOnce = false;
      return route.fulfill({ status: 503 });
    }
    return route.fulfill({ json: { status: 'ok', data: fixtures[key] } });
  });
  await page.goto('/');
}

test('virtual grid, translated search and keyboard dialog', async ({ page }) => {
  await intercept(page);
  await expect(page.getByText('Total: 300')).toBeVisible();
  const cards = page.locator('.ship-card');
  await expect(cards.first()).toBeVisible();
  expect(await cards.count()).toBeLessThan(300);
  await page.getByRole('textbox').fill(' ориОн ');
  await expect(page.getByText('Total: 1')).toBeVisible();
  const card = page.getByRole('button', { name: /Orion/ });
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Orion' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(card).toBeFocused();
});

test('filter facets, empty results and reset', async ({ page }) => {
  await intercept(page);
  const north = page.getByRole('button', { name: /North 150/ });
  await north.press('Space');
  await expect(page.getByText('Total: 150')).toBeVisible();
  await page.getByRole('textbox').fill('missing');
  await expect(page.getByText('No ships found')).toBeVisible();
  await page.locator('.active-filters__reset').click();
  await expect(page.getByText('Total: 300')).toBeVisible();
  await expect(north).toHaveAttribute('aria-pressed', 'false');
});

test('mobile: translated failure, retry and language fallback', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await intercept(page, true);
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Русский' }).click();
  await expect(page.getByRole('alert')).toHaveText('Не удалось загрузить данные');
  await page.getByRole('button', { name: 'Попробовать снова' }).click();
  await expect(page.getByText('Всего: 300')).toBeVisible();
  await page.getByRole('textbox').fill('Orion');
  await page.getByRole('button', { name: /Орион/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Test vessel');
  await page.getByRole('button', { name: 'Закрыть', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
