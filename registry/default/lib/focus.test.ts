import type { FocusEvent } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { bringIntoView } from '@/registry/default/lib/focus';

type Focused = { states: string[]; isInside?: boolean };

const focusOn = ({ states, isInside = true }: Focused) => {
  const scrollIntoView = vi.fn();
  const target = { matches: (state: string) => states.includes(state), scrollIntoView };
  const currentTarget = { contains: () => isInside };
  bringIntoView({ currentTarget, target } as unknown as FocusEvent<HTMLElement>);
  return scrollIntoView;
};

describe('bringIntoView', () => {
  test('moves the whole control in when people come with the keys', () => {
    expect(focusOn({ states: [':focus-visible'] })).toHaveBeenCalledWith({
      block: 'nearest',
      inline: 'nearest',
    });
  });

  test('moves nothing under a press', () => {
    expect(focusOn({ states: [':focus-visible', ':active'] })).not.toHaveBeenCalled();
    expect(focusOn({ states: [] })).not.toHaveBeenCalled();
  });

  test('leaves a popup alone that only React puts inside', () => {
    expect(focusOn({ states: [':focus-visible'], isInside: false })).not.toHaveBeenCalled();
  });
});
