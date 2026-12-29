import { describe, expect, it } from 'vitest';
import { currentPageScript, showInMenu } from '@/lib/current-page';

type Box = { clientHeight: number; scrollTop: number; getBoundingClientRect: () => object };

const boxOf = (): Box => ({
  clientHeight: 700,
  scrollTop: 0,
  getBoundingClientRect: () => ({ bottom: 800, top: 100 }),
});
const linkAt = (top: number, box: Box | null, href = '/docs/tooltip') =>
  ({
    closest: () => box,
    getAttribute: () => href,
    getBoundingClientRect: () => ({ bottom: top + 32, top }),
  }) as unknown as Element;

describe('showInMenu', () => {
  it('brings a page further down into the middle of the menu', () => {
    const box = boxOf();
    showInMenu(linkAt(1600, box));
    expect(box.scrollTop).toBe(1150);
  });

  it.each([
    ['at the top', 100],
    ['at the bottom', 768],
  ])('leaves the menu alone when the page is in view %s', (_where, top) => {
    const box = boxOf();
    showInMenu(linkAt(top, box));
    expect(box.scrollTop).toBe(0);
  });

  it('shows a page once, so people who scroll the menu keep their place', () => {
    const box = boxOf();
    showInMenu(linkAt(1600, box));
    Object.assign(box, { scrollTop: 300 });
    showInMenu(linkAt(1600, box));
    expect(box.scrollTop).toBe(300);

    showInMenu(linkAt(1600, box, '/docs/tree'));
    expect(box.scrollTop).toBe(1450);
  });

  it('does nothing without a menu, such as on a phone', () => {
    expect(() => showInMenu(null)).not.toThrow();
    expect(() => showInMenu(linkAt(1600, null))).not.toThrow();
  });
});

it('runs on its own before the page paints, so the menu never jumps', () => {
  const box = boxOf();
  const page = { querySelector: () => linkAt(1600, box) };
  new Function('document', currentPageScript)(page);
  expect(box.scrollTop).toBe(1150);
});
