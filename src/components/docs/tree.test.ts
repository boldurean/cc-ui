import type * as PageTree from 'fumadocs-core/page-tree';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { groupsOf, nameUnder, sectionOf } from '@/components/docs/tree';

const page = (name: string, url: string): PageTree.Item => ({ type: 'page', name, url });

const tree: PageTree.Node[] = [
  page('Introduction', '/docs'),
  { type: 'separator', name: 'Components' },
  page('Button', '/docs/button'),
  {
    type: 'folder',
    name: 'Forms',
    index: page('Forms', '/docs/forms'),
    children: [page('Field', '/docs/forms/field')],
  },
];

describe('sectionOf', () => {
  it('returns nothing for a page above every separator', () => {
    expect(sectionOf(tree, '/docs')).toBeUndefined();
  });

  it('returns the nearest separator above the page', () => {
    expect(sectionOf(tree, '/docs/button')).toBe('Components');
  });

  it('returns the folder name for a page inside a folder', () => {
    expect(sectionOf(tree, '/docs/forms/field')).toBe('Forms');
  });

  it('returns the separator for a folder index page', () => {
    expect(sectionOf(tree, '/docs/forms')).toBe('Components');
  });

  it('returns nothing for an unknown url', () => {
    expect(sectionOf(tree, '/docs/missing')).toBeUndefined();
  });
});

describe('nameUnder', () => {
  it('never says the same word twice, in the menu or in the path above the title', () => {
    expect(nameUnder('Hooks', 'Hooks')).toBe('Overview');
    expect(nameUnder('Hooks', 'useCopy')).toBe('useCopy');
    expect(nameUnder(undefined, 'Introduction')).toBe('Introduction');
  });

  it('knows the word when it comes as an element, the way the menu gets it', () => {
    const html = { __html: 'Hooks' };
    const fromServer = createElement('span', { dangerouslySetInnerHTML: html });
    expect(nameUnder(fromServer, 'Hooks')).toBe('Overview');
  });
});

describe('groupsOf', () => {
  it('puts pages above the first separator in a group with no label', () => {
    const first = groupsOf(tree).at(0);
    expect(first?.label).toBeUndefined();
    expect(first?.pages.map((item) => item.name)).toEqual(['Introduction']);
  });

  it('starts a labeled group at each separator', () => {
    expect(groupsOf(tree).at(1)).toMatchObject({
      label: 'Components',
      pages: [{ name: 'Button' }],
    });
  });

  it('makes a folder its own group, index page first', () => {
    expect(
      groupsOf(tree)
        .at(2)
        ?.pages.map((item) => item.name)
    ).toEqual(['Overview', 'Field']);
  });

  it('drops a separator with no pages under it', () => {
    expect(groupsOf([{ type: 'separator', name: 'Empty' }])).toEqual([]);
  });
});
