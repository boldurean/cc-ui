import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { CopyState } from '../hooks/use-copy';
import { CopyStateIcon } from './copy-state-icon';

const isAway = (icon: string) => icon.includes('opacity-0');
const iconsOf = (state: CopyState) =>
  (renderToStaticMarkup(make(CopyStateIcon, { state })).match(/<svg[^>]*>/g) ?? []).map(
    (icon) => !isAway(icon)
  );

describe('the icon that shows whether copying worked', () => {
  it.each([
    ['idle', [true, false, false]],
    ['copied', [false, true, false]],
    ['failed', [false, false, true]],
  ] as const)('shows only one of the three when it is %s', (state, seen) => {
    expect(iconsOf(state)).toEqual(seen);
  });

  it('swaps at once for people who asked for less motion', () => {
    const markup = renderToStaticMarkup(make(CopyStateIcon, { state: 'copied' }));
    const moving = markup.match(/class="[^"]*transition-\[[^"]*"/g) ?? [];
    expect(moving).toHaveLength(4);
    expect(moving.every((words) => words.includes('motion-reduce:transition-none'))).toBe(true);
  });
});
