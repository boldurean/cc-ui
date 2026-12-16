import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { pictureSvg } from './link-picture.mjs';
import { stamps } from './link-stamps.mjs';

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

  it('puts one stamp in Cobalt, among eleven others', () => {
    const svg = pictureSvg({ slug: 'dialog', title: 'Dialog', widthOf });
    expect(svg.match(/height="168" fill="#0D21A0"/g)).toHaveLength(1);
    expect(svg.match(/height="168" fill="#F6F6F6"/g)).toHaveLength(11);
  });

  it('gives two words two lines, small enough for the longest', () => {
    const svg = pictureSvg({ slug: 'segmented-control', title: 'Segmented control', widthOf });
    expect(svg).toContain('>Segmented</text>');
    expect(svg).toContain('>control</text>');
    const [, size = '0'] = /font-weight="700" font-size="(\d+)"/.exec(svg) ?? [];
    expect(Math.round(widthOf('Segmented', Number(size)))).toBeLessThanOrEqual(396);
  });
});
