import { describe, expect, it } from 'vitest';
import { placesOf } from '@/registry/default/lib/chart-picture';

const chart = { width: 400, height: 200 };

describe('placesOf', () => {
  it('leaves the same edge on both sides', () => {
    expect(placesOf(chart, {})).toMatchObject({ width: 448, left: 24 });
  });

  it('takes no room for words that are not there', () => {
    const full = placesOf(chart, { description: 'December', source: 'Help desk' });
    const { height } = placesOf(chart, {});
    expect(height).toBe(24 + 20 + 16 + 200 + 24);
    expect(full.height).toBe(height + 20 + 36);
  });

  it('puts the source below the chart', () => {
    const { top, source, height } = placesOf(chart, { source: 'Help desk' });
    expect(source).toBeGreaterThan(top + 200);
    expect(source).toBeLessThan(height);
  });
});
