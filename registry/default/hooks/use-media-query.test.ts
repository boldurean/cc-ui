import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { breakpoints, parseQuery } from './use-media-query';

const tailwind = Object.fromEntries(
  [
    ...readFileSync('node_modules/tailwindcss/theme.css', 'utf8').matchAll(
      /--breakpoint-(\w+): ([\d.]+)rem/g
    ),
  ].map(([, name, width]) => [name, Number(width)])
);

describe('the widths', () => {
  it('are the ones of Tailwind, so a hook and a class change at the same moment', () => {
    expect(Object.keys(tailwind)).toHaveLength(5);
    expect(breakpoints).toMatchObject(tailwind);
  });
});

describe('a question about the screen', () => {
  it.each([
    ['md', '(width >= 48rem)'],
    ['max-md', '(width < 48rem)'],
    ['sm:max-lg', '(width >= 40rem) and (width < 64rem)'],
    ['(prefers-reduced-motion: reduce)', '(prefers-reduced-motion: reduce)'],
    ['print', 'print'],
  ])('%s asks %s', (words, query) => expect(parseQuery(words)).toBe(query));

  it('takes widths in px and the kind of pointer', () => {
    expect(parseQuery({ max: 900, min: 'sm' })).toBe('(width >= 40rem) and (width < 900px)');
    expect(parseQuery({ pointer: 'coarse' })).toBe('(pointer: coarse)');
    expect(parseQuery({})).toBe('(width >= 0px)');
  });
});
