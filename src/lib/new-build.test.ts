import { describe, expect, it, vi } from 'vitest';
import { isMissingFile, isNoAnswer, missingFileScript } from '@/lib/new-build';

const here = 'https://cc-ui.dev/docs/check';
const button = 'https://cc-ui.dev/docs/button';
const key = 'cc-ui-new-build /docs/check';

// Runs the script of the head as a browser does, in a page at `here`.
const openPage = (store: Map<string, string>, { online = true, missingStyles = false } = {}) => {
  const location = {
    href: here,
    pathname: '/docs/check',
    origin: 'https://cc-ui.dev',
    reload: vi.fn(),
    assign: vi.fn(),
  };
  const storage = {
    getItem: (name: string) => store.get(name) ?? null,
    setItem: (name: string, value: string) => void store.set(name, value),
  };
  const styles = [{ href: 'https://cc-ui.dev/assets/app-1.css', sheet: missingStyles ? null : {} }];
  const listeners = new Map<string, (event: object) => void>();
  const page = { readyState: 'loading', querySelectorAll: () => styles };
  const window: { loadNewBuild?: (href: string, most?: number) => boolean } = {};

  new Function(
    ...['window', 'document', 'location', 'sessionStorage', 'navigator', 'addEventListener'],
    missingFileScript
  )(window, page, location, storage, { onLine: online }, (name: string, run: () => void) =>
    listeners.set(name, run)
  );

  return {
    location,
    page,
    load: (href = here, most?: number) => window.loadNewBuild?.(href, most),
    fail: (src: string) => listeners.get('error')?.({ target: { src } }),
  };
};

describe('a file of another build is gone', () => {
  it('loads the page again at once, then after longer waits, then stops', () => {
    vi.useFakeTimers();
    const store = new Map<string, string>();
    const tryOnce = (wait: number) => {
      const { load, location } = openPage(store);
      const willLoad = load();
      vi.advanceTimersByTime(wait);
      return [willLoad, location.reload.mock.calls.length];
    };

    expect([0, 3000, 8000, 20_000, 30_000, 60_000].map(tryOnce)).toEqual([
      [true, 1],
      [true, 1],
      [true, 1],
      [true, 1],
      [true, 1],
      [false, 0],
    ]);
    vi.useRealTimers();
  });

  it('tries only as often as asked', () => {
    const store = new Map<string, string>();
    expect(openPage(store).load(here, 1)).toBe(true);
    expect(openPage(store).load(here, 1)).toBe(false);
    expect(openPage(store).load()).toBe(true);
  });

  it('starts over for a later release', () => {
    const store = new Map([[key, JSON.stringify({ tries: 5, at: 0 })]]);
    expect(openPage(store).load()).toBe(true);
  });

  it('counts the tries of each page on its own', () => {
    const store = new Map([
      ['cc-ui-new-build /examples/sheet-6', JSON.stringify({ tries: 5, at: Date.now() })],
    ]);
    expect(openPage(store).load()).toBe(true);
  });

  it('plans one load, however many files are gone', () => {
    vi.useFakeTimers();
    const { fail, location } = openPage(new Map());
    fail('https://cc-ui.dev/assets/one.js');
    fail('https://cc-ui.dev/assets/two.js');
    vi.advanceTimersByTime(60_000);
    expect(location.reload).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('loads the page people go to', () => {
    vi.useFakeTimers();
    const { load, location } = openPage(new Map());
    load(button);
    vi.advanceTimersByTime(0);
    expect(location.assign).toHaveBeenCalledWith(button);
    vi.useRealTimers();
  });

  it('leaves people alone who went on to another page', () => {
    vi.useFakeTimers();
    const store = new Map([[key, JSON.stringify({ tries: 2, at: Date.now() })]]);
    const { load, location } = openPage(store);
    load();
    location.href = button;
    vi.advanceTimersByTime(60_000);
    expect(location.reload).not.toHaveBeenCalled();
    expect(location.assign).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('looks at our own files only, and only while the page loads', () => {
    const store = new Map<string, string>();
    const { fail, page } = openPage(store);
    fail('https://example.com/assets/one.js');
    page.readyState = 'complete';
    fail('https://cc-ui.dev/assets/one.js');
    expect(store.size).toBe(0);
  });

  it('sees that the styles did not come', () => {
    const store = new Map<string, string>();
    openPage(store, { missingStyles: true });
    expect(store.size).toBe(1);
  });

  it('stays on the page when there is no network', () => {
    expect(openPage(new Map(), { online: false }).load()).toBe(false);
  });
});

describe('isMissingFile', () => {
  it.each([
    'Failed to fetch dynamically imported module: https://cc-ui.dev/assets/one.js',
    'error loading dynamically imported module: https://cc-ui.dev/assets/one.js',
    'Importing a module script failed.',
    'Unable to preload CSS for /assets/one.css',
  ])('knows how a browser says it: %s', (message) => {
    expect(isMissingFile(new TypeError(message))).toBe(true);
  });

  it('leaves other faults alone', () => {
    expect(isMissingFile(new TypeError('x is not a function'))).toBe(false);
    expect(isMissingFile('gone')).toBe(false);
  });
});

describe('isNoAnswer', () => {
  it.each([
    'Failed to fetch',
    'NetworkError when attempting to fetch resource.',
    'Load failed',
    'Load failed (cc-ui.dev)',
  ])('knows how a browser says it: %s', (message) => {
    expect(isNoAnswer(new TypeError(message))).toBe(true);
  });

  it('leaves a missing file and a page we do not know alone', () => {
    expect(
      isNoAnswer(new TypeError('Failed to fetch dynamically imported module: /assets/one.js'))
    ).toBe(false);
    expect(isNoAnswer(new Error('unknown page: charts.mdx'))).toBe(false);
  });
});
