import { describe, expect, it, vi } from 'vitest';
import { iconAt } from '@/lib/meta';
import { tabIconScript } from '@/lib/tab-icon';

const iconOf = (isDark: boolean) => {
  const append = vi.fn();
  new Function('document', tabIconScript)({
    createElement: () => ({}),
    documentElement: { classList: { contains: () => isDark } },
    head: { append },
  });
  return append.mock.calls.flat();
};

describe('the icon in the tab', () => {
  it('is blue by day and black at night, before the page is there', () => {
    const icon = { rel: 'icon', type: 'image/svg+xml' };
    expect(iconOf(false)).toEqual([{ ...icon, href: iconAt('favicon.svg') }]);
    expect(iconOf(true)).toEqual([{ ...icon, href: iconAt('favicon-dark.svg') }]);
  });
});
