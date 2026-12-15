import { describe, expect, it } from 'vitest';
import { baseline, opacity, timelineCss } from '@/drawings/kit';

describe('drawing kit', () => {
  it('turns seconds into shares of the loop', () => {
    const css = timelineCss('b', 4, { rest: opacity([0, 1], [1, 0], [4, 1]) });
    expect(css).toContain('@keyframes b-rest{0%{opacity:1}25%{opacity:0}100%{opacity:1}}');
  });

  it('keeps the first stop as the still for people who ask for less motion', () => {
    const css = timelineCss('b', 4, { note: opacity([0, 0], [2, 1]) });
    expect(css).toContain('.b-note{opacity:0;animation:b-note 4s');
    expect(css).toContain('@media (prefers-reduced-motion:reduce){.b-note{animation:none}}');
  });

  it('centers capitals on a line', () => {
    expect(baseline(100, 10)).toBeCloseTo(103.64);
  });
});
