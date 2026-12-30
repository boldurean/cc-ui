import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { lights, loadingIcons, markSvg, places } from '@/components/docs/brand-mark';
import { iconAt } from '@/lib/meta';

const spot = ({ x, y }: { x: number; y: number }) => `${x} ${y}`;

describe('brand mark', () => {
  it('lights six of sixteen places, and they are two C turned to each other', () => {
    expect(places).toHaveLength(16);
    expect(new Set(lights.map(spot)).size).toBe(6);
    expect(lights.map(({ x, y }) => spot({ x: 3 - x, y: 3 - y })).toSorted()).toEqual(
      lights.map(spot).toSorted()
    );
  });

  it('steps from the two C to the two rows of the loader', () => {
    const rows = lights.map(({ step: [right, down], x, y }) => spot({ x: x + right, y: y + down }));
    expect(rows.toSorted()).toEqual(['0 2', '1 1', '1 2', '2 1', '2 2', '3 1']);
  });

  it('shows one main button, by day and at night', () => {
    const icons = [markSvg('light'), markSvg('dark')];
    expect(new Set(icons).size).toBe(2);
    expect(icons.map((svg) => svg.match(/fill="url\(#main\)"/g)?.length)).toEqual([1, 1]);
    expect(icons.map((svg) => svg.match(/fill="url\(#light\)"/g)?.length)).toEqual([5, 5]);
  });

  it('moves the icon in the tab between two pictures', () => {
    const pictures = loadingIcons.flatMap(({ light, dark }) => [light, dark]);
    expect(new Set(pictures).size).toBe(4);
    expect(pictures.every((icon) => icon.startsWith('data:image/svg+xml,'))).toBe(true);
  });

  it('matches the still icon files the site serves', () => {
    expect(readFileSync(`public${iconAt('favicon.svg')}`, 'utf8')).toBe(markSvg('light'));
    expect(readFileSync(`public${iconAt('favicon-dark.svg')}`, 'utf8')).toBe(markSvg('dark'));
  });

  it('names the icons of today in the manifest', () => {
    const { icons } = JSON.parse(readFileSync('public/site.webmanifest', 'utf8'));
    const files = icons.map(({ src }: { src: string }) => src);
    expect(files).toEqual(
      ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png'].map((file) => iconAt(file))
    );
    expect(files.every((file: string) => existsSync(`public${file}`))).toBe(true);
  });
});
