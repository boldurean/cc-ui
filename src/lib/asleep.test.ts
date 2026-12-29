import { describe, expect, it, vi } from 'vitest';
import { asleep, holdPressScript } from '@/lib/asleep';

type Press = { isAsleep?: boolean; isLink?: boolean; isTrusted?: boolean };

const press = ({ isAsleep = true, isLink = false, isTrusted = true }: Press = {}) => {
  const listeners = new Map<string, (event: object) => void>();
  new Function('addEventListener', holdPressScript)((name: string, run: () => void) =>
    listeners.set(name, run)
  );
  const answers = new Map([
    [asleep, isAsleep],
    ['a[href]', isLink],
  ]);
  const event = {
    isTrusted,
    preventDefault: vi.fn(),
    stopImmediatePropagation: vi.fn(),
    target: { closest: (selector: string) => (answers.get(selector) ? {} : null) },
  };
  listeners.get('click')?.(event);
  return [event.preventDefault, event.stopImmediatePropagation].map(
    ({ mock }) => mock.calls.length
  );
};

const held = [1, 1];
const free = [0, 0];

describe('a press on a part that does not work yet', () => {
  it('does nothing, so a form never sends itself and loads the page again', () => {
    expect(press()).toEqual(held);
  });

  it('works as soon as the part is awake', () => {
    expect(press({ isAsleep: false })).toEqual(free);
  });

  it('opens a link, because a link works without the page', () => {
    expect(press({ isLink: true })).toEqual(free);
  });

  it('leaves presses alone that the page itself makes', () => {
    expect(press({ isTrusted: false })).toEqual(free);
  });
});
