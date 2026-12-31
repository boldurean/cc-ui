import { describe, expect, it } from 'vitest';
import { countsOf, withCounts } from './counts.js';

const card = '<Scene name="card-5">\n</Scene>\n<Scene name="card-6" wide>\n</Scene>';
const stepper = '<Scenes>\n<Scene name="stepper-5">\n</Scene>\n</Scenes>';
const line = 'description: In code you own: 9 components, and 12 scenes from real work.';

describe('countsOf', () => {
  it('counts the pages, and the scenes on them', () => {
    expect(countsOf([card, stepper])).toEqual({ components: 2, scenes: 3 });
  });
});

describe('withCounts', () => {
  it('puts both numbers into the line, and leaves the rest alone', () => {
    expect(withCounts(line, { components: 65, scenes: 869 })).toBe(
      'description: In code you own: 65 components, and 869 scenes from real work.'
    );
  });

  it('writes thousands with a comma, and finds them again', () => {
    const large = withCounts(line, { components: 80, scenes: 1204 });
    expect(large).toContain('1,204 scenes');
    expect(withCounts(large, { components: 80, scenes: 1210 })).toContain('1,210 scenes');
  });
});
