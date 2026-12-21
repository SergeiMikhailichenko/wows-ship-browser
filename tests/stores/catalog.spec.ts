import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { loadCatalog } from '@/api/shipsApi';
import { useShipsStore } from '@/stores/shipsStore';
import { languages } from '@/constants/languages';
import { translations } from '@/locales';
import { localize } from '@/types/common';

vi.mock('@/api/shipsApi', () => ({ loadCatalog: vi.fn() }));

const load = vi.mocked(loadCatalog);
const empty = { ships: [], nations: [], shipTypes: [], mediaPath: 'latest/' };

describe('catalog request lifecycle', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    load.mockReset();
  });

  it('keeps the previous data on failure, translates the error and retries', async () => {
    const store = useShipsStore();
    store.mediaPath = 'cached/';
    load.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(empty);
    await store.initialize();
    expect(store.loading).toBe(false);
    expect(store.mediaPath).toBe('cached/');
    expect(store.error).toBe(translations.en.loadError);
    store.setLanguage('ru');
    expect(store.error).toBe(translations.ru.loadError);
    await store.initialize();
    expect(store.error).toBeNull();
    expect(store.mediaPath).toBe('latest/');
  });

  it('ignores a late response even if the transport ignores cancellation', async () => {
    const store = useShipsStore();
    let finish!: (data: typeof empty) => void;
    load.mockReturnValueOnce(new Promise(resolve => { finish = resolve; }))
      .mockResolvedValueOnce(empty);
    const first = store.initialize();
    expect(store.loading).toBe(true);
    await store.initialize();
    expect(load.mock.calls[0]![0].aborted).toBe(true);
    finish({ ...empty, mediaPath: 'stale/' });
    await first;
    expect(store.mediaPath).toBe('latest/');
    expect(store.loading).toBe(false);
  });

  it('does not clear loading when a superseded request fails', async () => {
    const store = useShipsStore();
    let finish!: (data: typeof empty) => void;
    load.mockRejectedValueOnce(new Error('cancelled'))
      .mockReturnValueOnce(new Promise(resolve => { finish = resolve; }));
    const first = store.initialize();
    const latest = store.initialize();
    await first;
    expect(store.loading).toBe(true);
    expect(store.error).toBeNull();
    finish(empty);
    await latest;
    expect(store.loading).toBe(false);
  });
});

it('provides a complete UI dictionary for every selectable language', () => {
  expect(Object.keys(translations).sort()).toEqual(Object.keys(languages).sort());
  for (const dictionary of Object.values(translations)) {
    expect(Object.keys(dictionary).sort()).toEqual(Object.keys(translations.en).sort());
    expect(Object.values(dictionary).every(value => value.trim())).toBe(true);
  }
  expect(localize({ en: 'Orion' }, 'ru')).toBe('Orion');
});
