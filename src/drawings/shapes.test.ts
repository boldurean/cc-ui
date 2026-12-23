import { describe, expect, it } from 'vitest';
import { arcBetween, areaUnder, flowBetween, lineThrough, onCircle } from '@/drawings/shapes';

describe('the shapes of the chart drawings', () => {
  it('joins points and closes an area at the floor', () => {
    expect(
      lineThrough([
        [0, 5],
        [10, 2],
      ])
    ).toBe('M0 5L10 2');
    expect(
      areaUnder(
        [
          [0, 5],
          [10, 2],
        ],
        20
      )
    ).toBe('M0 5L10 2L10 20L0 20Z');
  });

  it('starts a circle at the top and goes to the right', () => {
    const [x, y] = onCircle(0.25, 10, [50, 50]);
    expect([Math.round(x), Math.round(y)]).toEqual([60, 50]);
  });

  it('takes the long way round for more than a half', () => {
    expect(arcBetween(0, 0.25, 10, [50, 50])).toBe('M50 40A10 10 0 0 1 60 50');
    expect(arcBetween(0, 0.75, 10, [50, 50])).toBe('M50 40A10 10 0 1 1 40 50');
  });

  it('leaves and arrives level', () => {
    expect(flowBetween([0, 10], [100, 30])).toBe('M0 10C50 10 50 30 100 30');
  });
});
