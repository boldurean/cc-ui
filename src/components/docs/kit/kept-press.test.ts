import { describe, expect, it } from 'vitest';
import { nodeAt, pathTo } from '@/components/docs/kit/kept-press';

type Box = { name: string; children: Box[]; parentElement: Box | null };

const box = (name: string, ...children: Box[]): Box => {
  const parent: Box = { name, children, parentElement: null };
  children.forEach((child) => Object.assign(child, { parentElement: parent }));
  return parent;
};

const fromServer = box('page', box('title'), box('card', box('words'), box('button')));
const alive = box('page', box('title'), box('card', box('words'), box('button')));
const button = fromServer.children.at(1)?.children.at(1);

describe('a press on an example that still sleeps', () => {
  it('finds the same button in the example that woke up', () => {
    const path = pathTo(fromServer, button ?? fromServer);
    expect(path).toEqual([1, 1]);
    expect(nodeAt(alive, path)?.name).toBe('button');
  });

  it('stays on the box itself when people press next to everything', () => {
    expect(nodeAt(alive, pathTo(fromServer, fromServer))?.name).toBe('page');
  });

  it('finds nothing when the example looks different by now', () => {
    expect(nodeAt(box('page', box('title')), [1, 1])).toBeUndefined();
  });
});
