import { describe, expect, it } from 'vitest';
import { countsOf, withCounts } from './counts.js';

const card = '<Scene name="card-5">\n</Scene>\n<Scene name="card-6" wide>\n</Scene>';
const stepper = '<Scenes>\n<Scene name="stepper-5">\n</Scene>\n</Scenes>';
const line = 'description: 9 React components to copy. With scenes from real work: 12 in all.';

describe('countsOf', () => {
  it('counts the pages, and the scenes on them', () => {
    expect(countsOf([card, stepper])).toEqual({ components: 2, scenes: 3 });
  });
});

describe('withCounts', () => {
  it('puts both numbers into the line, and leaves the rest alone', () => {
    expect(withCounts(line, { components: 65, scenes: 869 })).toBe(
      'description: 65 React components to copy. With scenes from real work: 869 in all.'
    );
  });

  it('writes thousands with a comma, and finds them again', () => {
    const large = withCounts(line, { components: 80, scenes: 1204 });
    expect(large).toContain('1,204 in all');
    expect(withCounts(large, { components: 80, scenes: 1210 })).toContain('1,210 in all');
  });
});
