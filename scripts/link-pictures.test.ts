import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { pictureSvg, square } from './link-picture.js';
import { stamps } from './link-stamps.js';
import site from '../registry/site.json';

const root = new URL('../', import.meta.url);
const components = readdirSync(new URL('content/docs/scenes/', root)).map((file) =>
  file.replace(/\.mdx$/, '')
);

const tilesOf = (svg: string) =>
  [
    ...svg.matchAll(
      /translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)" clip-path="url\(#tile\)"><rect width="248" height="168" fill="(#\w+)"/g
    ),
  ].map(([, x, y, scale, fill]) => ({
    from: Number(x),
    to: Number(x) + 248 * Number(scale),
    middle: Number(y) + 84 * Number(scale),
    fill,
  }));

describe('the pictures for shared links', () => {
  it.each(components)('%s has a stamp and a picture', (slug) => {
    expect(stamps[slug]).toBeDefined();
    expect(existsSync(new URL(`public${site.pictures}/${slug}.png`, root))).toBe(true);
  });

  it('puts one stamp in Cobalt in the very middle, among many others', () => {
    const tiles = tilesOf(pictureSvg('dialog'));
    const [own, ...more] = tiles.filter(({ fill }) => fill === '#0D21A0');
    expect(more).toHaveLength(0);
    expect(own?.from).toBeGreaterThan(square.from);
    expect(own?.to).toBeLessThan(square.to);
    expect([(own?.from ?? 0) + (own?.to ?? 0), own?.middle]).toEqual([1200, 315]);
    expect(tiles.length).toBeGreaterThan(12);
  });

  it.each(components)('shows %s and its neighbors once each', (slug) => {
    const drawn = pictureSvg(slug).match(
      /<g transform="translate.*?(?=<g transform="translate|<\/svg>)/gs
    );
    const shapes = (drawn ?? []).map((tile) =>
      tile.replace(/^<g[^>]*>/, '').replace(/(fill|stroke)="#?\w+"/g, '')
    );
    expect(new Set(shapes).size).toBe(shapes.length);
  });

  it('sends the old addresses to the pictures and icons of today', () => {
    const targets = readFileSync(new URL('public/_redirects', root), 'utf8')
      .trim()
      .split('\n')
      .map((line) => line.split(' ').at(1));
    expect(targets).toEqual([
      `${site.pictures}/site.png`,
      `${site.pictures}/:picture`,
      `${site.icons}/favicon.ico`,
      `${site.icons}/favicon.svg`,
      `${site.icons}/apple-touch-icon.png`,
    ]);
  });
});
