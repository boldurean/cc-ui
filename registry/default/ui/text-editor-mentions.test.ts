import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import {
  type MentionItem,
  type Mentions,
  useMentions,
} from '@/registry/default/ui/text-editor-mentions';

const people = [
  { id: 'anton', name: 'Anton Klymko' },
  { id: 'anthony', name: 'Anthony Quane' },
];

const mentionsFor = (): Mentions<MentionItem> => {
  const seen: { mentions?: Mentions<MentionItem> } = {};
  const Probe = () => {
    Object.assign(seen, { mentions: useMentions<MentionItem>(people) });
    return null;
  };
  renderToStaticMarkup(make(Probe));
  return seen.mentions as Mentions<MentionItem>;
};

// What the editor tells the list while somebody writes.
const listOf = () => {
  const { extension, list } = mentionsFor();
  const heard = extension.options.suggestion.render?.();
  const pick = vi.fn();
  const written = (items: MentionItem[], from = 1) =>
    ({
      items,
      range: { from, to: from + 1 },
      command: pick,
    }) as never;
  const press = (key: string) =>
    heard?.onKeyDown?.({ event: { key, stopPropagation: () => undefined } } as never);

  return { list, heard, pick, written, press };
};

describe('the list of people behind an @', () => {
  it('opens at the @', () => {
    const { list, heard, written } = listOf();
    heard?.onStart?.(written(people, 7));
    expect(list.get()).toMatchObject({ isOpen: true, from: 7, marked: 0 });
  });

  // A popup that is taken out of the page while it is open flies in from the corner the next time.
  it('keeps its people and its place when it closes', () => {
    const { list, heard, written } = listOf();
    heard?.onStart?.(written(people, 7));
    heard?.onExit?.(written(people, 7));
    expect(list.get()).toMatchObject({ isOpen: false, from: 7, items: people });
  });

  it('closes when nobody has that name, and opens again', () => {
    const { list, heard, written } = listOf();
    heard?.onStart?.(written(people));
    heard?.onUpdate?.(written([]));
    expect(list.get()).toMatchObject({ isOpen: false, items: people });
    heard?.onUpdate?.(written(people));
    expect(list.get()?.isOpen).toBe(true);
  });

  it('takes the keys only while it is open', () => {
    const { heard, pick, written, press } = listOf();
    expect(press('Enter')).toBe(false);
    heard?.onStart?.(written(people));
    press('ArrowDown');
    expect(press('Escape')).toBe(true);
    expect(press('Enter')).toBe(false);
    expect(pick).not.toHaveBeenCalled();
  });

  it('puts in the marked person', () => {
    const { heard, pick, written, press } = listOf();
    heard?.onStart?.(written(people));
    press('ArrowDown');
    expect(press('Enter')).toBe(true);
    expect(pick).toHaveBeenCalledExactlyOnceWith({ id: 'anthony', label: 'Anthony Quane' });
  });
});
