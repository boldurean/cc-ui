import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  checkedOf,
  findFrom,
  stepFrom,
  toggleChecked,
  Tree,
  TreeItem,
  TreeNote,
  type TreeProps,
  type TreeRow,
} from './tree';

const row = (text: string, level: number, isOpen?: boolean): TreeRow => ({
  isBranch: isOpen !== undefined,
  isOpen: isOpen ?? false,
  level,
  text,
});

const rows = [
  row('Dublin', 1, true),
  row('Room 1', 2, true),
  row('Server 1', 3),
  row('Server 2', 3),
  row('Room 2', 2, false),
  row('Leeds', 1, false),
];

describe('the arrow keys', () => {
  it('go up and down through the rows in view, and stop at the ends', () => {
    expect(stepFrom(rows, 0, 'ArrowDown')).toEqual({ to: 1 });
    expect(stepFrom(rows, 4, 'ArrowUp')).toEqual({ to: 3 });
    expect(stepFrom(rows, 0, 'ArrowUp')).toBeUndefined();
    expect(stepFrom(rows, 5, 'ArrowDown')).toBeUndefined();
    expect(stepFrom(rows, 3, 'Home')).toEqual({ to: 0 });
    expect(stepFrom(rows, 0, 'End')).toEqual({ to: 5 });
  });

  it('open a branch with Right, and then go into it', () => {
    expect(stepFrom(rows, 4, 'ArrowRight')).toBe('toggle');
    expect(stepFrom(rows, 1, 'ArrowRight')).toEqual({ to: 2 });
    expect(stepFrom(rows, 2, 'ArrowRight')).toBeUndefined();
  });

  it('close a branch with Left, and then go out of it', () => {
    expect(stepFrom(rows, 1, 'ArrowLeft')).toBe('toggle');
    expect(stepFrom(rows, 3, 'ArrowLeft')).toEqual({ to: 1 });
    expect(stepFrom(rows, 4, 'ArrowLeft')).toEqual({ to: 0 });
    expect(stepFrom(rows, 5, 'ArrowLeft')).toBeUndefined();
  });

  it('stay at an open branch with nothing in view inside it', () => {
    expect(stepFrom([row('Cork', 1, true), row('Leeds', 1)], 0, 'ArrowRight')).toBeUndefined();
  });

  it('leave other keys alone', () => {
    expect(stepFrom(rows, 0, 'Tab')).toBeUndefined();
  });
});

describe('typing a name', () => {
  it('goes to the next row with that letter, and starts again at the top', () => {
    expect(findFrom(rows, 0, 'r')).toBe(1);
    expect(findFrom(rows, 1, 'r')).toBe(4);
    expect(findFrom(rows, 4, 'r')).toBe(1);
  });

  it('stays where it is while the word still fits', () => {
    expect(findFrom(rows, 2, 'server')).toBe(2);
    expect(findFrom(rows, 2, 'server 2')).toBe(3);
  });

  it('finds nothing without a match', () => {
    expect(findFrom(rows, 0, 'x')).toBe(-1);
  });
});

describe('ticks', () => {
  const ends = ['switch-1', 'server-2', 'storage-1'];

  it('say all, some or none of what is inside', () => {
    expect(checkedOf(ends, [])).toBe(false);
    expect(checkedOf(ends, ['server-2', 'other'])).toBe('mixed');
    expect(checkedOf(ends, [...ends, 'other'])).toBe(true);
    expect(checkedOf([], ['other'])).toBe(false);
  });

  it('take all of them, and let go only when all were ticked', () => {
    expect(toggleChecked(ends, ['other', 'server-2'])).toEqual(['other', ...ends]);
    expect(toggleChecked(ends, ['other', ...ends])).toEqual(['other']);
  });
});

const places = (checked?: boolean) =>
  make(
    TreeItem,
    { label: 'Dublin', value: 'dublin' },
    make(TreeItem, { checked, label: 'Server 2', value: 'server-2' })
  );

const html = (props: Partial<TreeProps>, content: ReactNode = places()) =>
  renderToStaticMarkup(make(Tree, { 'aria-label': 'Places', ...props }, content));

describe('what a screen reader gets', () => {
  it('hears a tree with one stop for Tab', () => {
    const markup = html({});
    expect(markup).toContain('role="tree"');
    expect(markup.match(/tabindex="0"/gi)).toHaveLength(1);
  });

  it('hears which level a row is on, and whether a branch is open', () => {
    const closed = html({});
    expect(closed).toContain('aria-expanded="false"');
    expect(closed).not.toContain('Server 2');
    const open = html({ defaultOpen: ['dublin'] });
    expect(open).toContain('aria-expanded="true"');
    expect(open).toContain('aria-level="2"');
    expect(open).toContain('role="group"');
  });

  it('hears which row is picked, and only where people can pick', () => {
    const markup = html({
      canPick: (value) => value === 'server-2',
      defaultOpen: ['dublin'],
      defaultValue: 'server-2',
    });
    expect(markup.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(markup).not.toContain('aria-selected="false"');
  });

  it('hears ticks instead of picks', () => {
    const markup = html({ defaultOpen: ['dublin'] }, places(true));
    expect(markup).toContain('aria-checked="true"');
  });

  it('can come to a note, and hears that the rest is on its way', () => {
    const note = make(TreeNote, { loading: true }, 'Loading servers');
    const markup = html(
      { defaultOpen: ['cork'] },
      make(TreeItem, { label: 'Cork', value: 'cork' }, note)
    );
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain('Loading servers');
  });
});
