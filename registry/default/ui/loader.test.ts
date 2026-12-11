import { describe, expect, it } from 'vitest';
import {
  cellsOf,
  dotTiming,
  loaderRhythms,
  loaderWidth,
  seedFrom,
} from '@/registry/default/ui/loader';

const cells = Array.from({ length: 640 }, (_, cell) => cell);
const litPart = 0.35;

describe('loader timing', () => {
  it('gives every dot its own cycle between 700 and 900 ms, like the Paper indicator', () => {
    const cycles = cells.map((cell) => dotTiming(7, cell).cycle);
    expect(Math.min(...cycles)).toBeGreaterThanOrEqual(700);
    expect(Math.max(...cycles)).toBeLessThanOrEqual(900);
    expect(new Set(cycles).size).toBeGreaterThan(100);
  });

  it('gives the compact loader the slower 750–925 ms rhythm of the Paper sidebar icon', () => {
    const cycles = cells.map((cell) => dotTiming(7, cell, loaderRhythms.compact).cycle);
    expect(Math.min(...cycles)).toBeGreaterThanOrEqual(750);
    expect(Math.max(...cycles)).toBeLessThanOrEqual(925);
  });

  it('starts every dot somewhere inside its own cycle', () => {
    const inside = cells.every((cell) => {
      const { cycle, delay } = dotTiming(7, cell);
      return delay <= 0 && delay >= -cycle;
    });
    expect(inside).toBe(true);
  });

  it('lights about a third of the dots at any moment', () => {
    const lit = cells.filter((cell) => {
      const { cycle, delay } = dotTiming(7, cell);
      return -delay / cycle < litPart;
    });
    const share = lit.length / cells.length;
    expect(share).toBeGreaterThan(0.28);
    expect(share).toBeLessThan(0.42);
  });

  it('is the same for the same seed and cell', () => {
    expect(dotTiming(3, 12)).toEqual(dotTiming(3, 12));
  });

  it('gives two loaders different rhythms', () => {
    const first = cells.slice(0, 64).map((cell) => dotTiming(seedFrom(':r1:'), cell).delay);
    const second = cells.slice(0, 64).map((cell) => dotTiming(seedFrom(':r2:'), cell).delay);
    expect(first).not.toEqual(second);
  });

  it('measures like Paper: 3 columns are 15 px, 32 columns are 189 px', () => {
    expect(loaderWidth(3)).toBe(15);
    expect(loaderWidth(32)).toBe(189);
  });

  it('places two rows on a 6 px grid', () => {
    expect(cellsOf(3).map(({ x, y }) => [x, y])).toEqual([
      [1.5, 1.5],
      [7.5, 1.5],
      [13.5, 1.5],
      [1.5, 7.5],
      [7.5, 7.5],
      [13.5, 7.5],
    ]);
  });
});
