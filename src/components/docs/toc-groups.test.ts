import type { TOCItemType } from 'fumadocs-core/toc';
import { describe, expect, it } from 'vitest';
import { createElement, Fragment } from 'react';
import { groupToc, sceneGroups, shortenApiParts, textOf } from '@/components/docs/toc-groups';

const item = (title: string): TOCItemType => ({
  title,
  url: `#${title.toLowerCase().replaceAll(' ', '-')}`,
  depth: 2,
});

const titles = (toc: ReturnType<typeof groupToc>) =>
  toc.map(({ label, items }) => [label, items.map(({ title }) => title)]);

describe('groupToc', () => {
  it('keeps one group for a page without an Installation section', () => {
    expect(titles(groupToc([item('Overview'), item('Usage')]))).toEqual([
      ['On this page', ['Overview', 'Usage']],
    ]);
  });

  it('splits a component page into guidelines, developers and closing links', () => {
    const toc = [
      item('Best practices'),
      item('Behavior'),
      item('Installation'),
      item('API reference'),
      item('Resources'),
      item('Change log'),
    ];

    expect(titles(groupToc(toc))).toEqual([
      ['Guidelines', ['Best practices', 'Behavior']],
      ['For developers', ['Installation', 'API reference']],
      [undefined, ['Resources', 'Change log']],
    ]);
  });

  it('drops a group that would be empty', () => {
    expect(titles(groupToc([item('Installation'), item('Usage')]))).toEqual([
      ['For developers', ['Installation', 'Usage']],
    ]);
  });
});

const at = (title: string, url: string, depth: number): TOCItemType => ({ title, url, depth });

describe('shortenApiParts', () => {
  const toc = [
    at('Anatomy', '#anatomy', 2),
    at('API reference', '#api-reference', 2),
    at('AlertDialog', '#alertdialog', 3),
    at('AlertDialogTrigger', '#alertdialogtrigger', 3),
    at('AlertDialogPortal, AlertDialogBackdrop and AlertDialogViewport', '#portal', 3),
    at('useAlertDialogState', '#hook', 3),
    at('Examples', '#examples', 2),
    at('AlertDialog with a form', '#with-form', 3),
  ];
  const shortened = shortenApiParts(toc).map(({ title }) => title);

  it('drops the component name from the parts under API reference', () => {
    expect(shortened.slice(3, 5)).toEqual(['Trigger', 'Portal, Backdrop and Viewport']);
  });

  it('keeps the root part, hooks and every heading outside API reference', () => {
    expect(shortened.at(2)).toBe('AlertDialog');
    expect(shortened.at(5)).toBe('useAlertDialogState');
    expect(shortened.at(7)).toBe('AlertDialog with a form');
  });

  it('reads headings that MDX hands over as elements', () => {
    const asElement = [
      at('API reference', '#api-reference', 2),
      { ...at('', '#root', 3), title: createElement(Fragment, null, 'Slider') },
      { ...at('', '#value', 3), title: createElement(Fragment, null, 'SliderValue') },
    ];
    expect(shortenApiParts(asElement).map(({ title }) => textOf(title))).toEqual([
      'API reference',
      'Slider',
      'Value',
    ]);
  });

  it('leaves a page without API reference alone', () => {
    const page = [at('Overview', '#overview', 2)];
    expect(shortenApiParts(page)).toBe(page);
  });
});

describe('sceneGroups', () => {
  const scene = (id: string, title: string) =>
    createElement(
      'article',
      { key: id },
      '\n',
      createElement('h3', { id }, title),
      createElement('p', {}, 'What it shows')
    );

  it('puts the scenes below their task', () => {
    const children = [
      '\n',
      createElement('section', { key: 'find', title: 'Find' }, [
        scene('open-tickets', 'Open tickets'),
        scene('nothing-fits', 'Nothing fits'),
      ]),
      createElement('section', { key: 'act', title: 'Act' }, scene('approve', 'Approve several')),
    ];

    expect(sceneGroups(children)).toEqual([
      {
        label: 'Find',
        items: [
          { depth: 2, title: 'Open tickets', url: '#open-tickets' },
          { depth: 2, title: 'Nothing fits', url: '#nothing-fits' },
        ],
      },
      { label: 'Act', items: [{ depth: 2, title: 'Approve several', url: '#approve' }] },
    ]);
  });

  it('keeps one group for a page without tasks', () => {
    const [only, ...others] = sceneGroups([scene('racks', 'The racks'), scene('desks', 'Desks')]);

    expect(only?.label).toBe('On this page');
    expect(only?.items.map(({ url }) => url)).toEqual(['#racks', '#desks']);
    expect(others).toEqual([]);
  });
});
