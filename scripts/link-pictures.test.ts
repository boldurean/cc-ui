import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { pictureSvg, square } from './link-picture.js';
import { stamps } from './link-stamps.js';

const root = new URL('../', import.meta.url);
const components = readdirSync(new URL('content/docs/scenes/', root)).map((file) =>
  file.replace(/\.mdx$/, '')
);
const widthOf = (text: string, size: number) => text.length * size * 0.55;

describe('the pictures for shared links', () => {
  // A new component needs a stamp, and then `pnpm link-pictures`.
  it.each(components)('%s has a stamp and a picture', (slug) => {
    expect(stamps[slug]).toBeDefined();
    expect(existsSync(new URL(`public/og/${slug}.png`, root))).toBe(true);
  });

  it('puts one stamp in Cobalt, among eight others', () => {
    const svg = pictureSvg({ slug: 'dialog', title: 'Dialog', widthOf });
    expect(svg.match(/height="168" fill="#0D21A0"/g)).toHaveLength(1);
    expect(svg.match(/height="168" fill="#F6F6F6"/g)).toHaveLength(8);
  });

  // Teams and WhatsApp show only the middle.
  it('keeps the stamp and the name in the middle square, and the others out of it', () => {
    const svg = pictureSvg({ slug: 'dialog', title: 'Dialog', widthOf });
    const tiles = [...svg.matchAll(/translate\(([\d.-]+) [\d.-]+\) scale\(([\d.]+)\)/g)].map(
      ([, x, scale]) => ({ from: Number(x), to: Number(x) + 248 * Number(scale) })
    );
    const inside = tiles.filter(({ from, to }) => from >= square.from && to <= square.to);
    const outside = tiles.filter(({ from, to }) => to <= square.from || from >= square.to);
    expect([inside.length, outside.length]).toEqual([1, 8]);
  });

  it('makes a long name small enough for the square', () => {
    const title = 'Navigation menu with a long name';
    const svg = pictureSvg({ slug: 'navigation-menu', title, widthOf });
    const [, size = '0'] = /font-weight="700" font-size="(\d+)"/.exec(svg) ?? [];
    expect(widthOf(title, Number(size))).toBeLessThanOrEqual(square.room);
  });
});
