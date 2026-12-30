import { describe, expect, it } from 'vitest';
import { examplesIn, groupOf, homeOf, homesOf } from './page-examples.js';

describe('examplesIn', () => {
  it('finds the examples a page names, each one once', () => {
    const text =
      '<Example name="table-2" />\n<Example name="table-1" scene />\n<Do name="table-2" />';

    expect(examplesIn(text, ['table-1', 'table-2', 'table-3'])).toEqual(['table-2', 'table-1']);
  });

  it('leaves out words that are no example', () => {
    expect(examplesIn('<Facts name="table" size="sm" />', ['table-1'])).toEqual([]);
  });
});

describe('homeOf', () => {
  const pages = {
    checkbox: ['checkbox-1', 'checkbox-group-1'],
    'checkbox-group': ['checkbox-group-1'],
    label: ['checkbox-1'],
    'paper-loader': ['loader-1'],
  };

  it('keeps an example with the page it is named after', () => {
    expect(homeOf('checkbox-1', pages)).toBe('checkbox');
  });

  it('takes the longer page name when two fit', () => {
    expect(homeOf('checkbox-group-1', pages)).toBe('checkbox-group');
  });

  it('takes the page that shows it when no name fits', () => {
    expect(homeOf('loader-1', pages)).toBe('paper-loader');
  });

  it('takes the page with the scenes for a scene', () => {
    expect(homeOf('table-8', { table: ['table-1'], 'scenes/table': ['table-8'] })).toBe(
      'scenes/table'
    );
  });

  it('keeps a scene that another page shows too alone', () => {
    expect(homeOf('toast-14', { 'scenes/toast': ['toast-14'], deleting: ['toast-14'] })).toBe(
      'alone/toast-14'
    );
  });

  it('keeps an example of the page with every component alone', () => {
    expect(homeOf('table-1', { components: ['table-1'], table: ['table-1', 'table-2'] })).toBe(
      'alone/table-1'
    );
  });

  it('finds no page for an example nobody shows', () => {
    expect(homeOf('table-1', pages)).toBeUndefined();
  });
});

describe('homesOf', () => {
  it('puts an example that stands on two pages into one file only', () => {
    const pages = { label: ['checkbox-1', 'label-1'], checkbox: ['checkbox-1'] };

    expect(homesOf(pages)).toEqual({ checkbox: ['checkbox-1'], label: ['label-1'] });
  });
});

describe('groupOf', () => {
  const part = (name: string) => `/site/registry/default/ui/${name}.tsx`;
  const docsPage = '/site/src/routes/docs/$.tsx?tsr-split=component';
  const guides = Array.from({ length: 40 }, (_, index) => `guide-${index}`);
  const importersOf: Record<string, string[]> = {
    [part('button')]: ['entry', docsPage],
    [part('table')]: [docsPage, 'guide-1'],
    [part('popover')]: guides,
    [part('slider')]: ['guide-1', part('field')],
    [part('field')]: ['guide-2', part('slider')],
    '/site/node_modules/lucide-react/trash.js': ['guide-1'],
    'entry.ts': ['entry'],
  };
  const modules = {
    getModuleInfo: (id: string) => ({
      isEntry: id === 'entry',
      importers: importersOf[id] ?? [],
      dynamicImporters: id === docsPage || id.startsWith('guide-') ? ['router'] : [],
    }),
  };

  it.each([
    ['what every page needs', part('button'), 'start'],
    ['what every page of the docs needs', part('table'), 'docs-parts'],
    ['what many examples need', part('popover'), 'often-parts'],
    ['an icon of an example', '/site/node_modules/lucide-react/trash.js', 'icons'],
  ])('puts %s into one file', (_, id, group) => {
    expect(groupOf(id, modules)).toBe(group);
  });

  it('leaves a part of few examples, the code as text and everything else to the bundler', () => {
    expect(groupOf(part('slider'), modules)).toBeNull();
    expect(groupOf(`${part('button')}?raw`, modules)).toBeNull();
    expect(groupOf('entry.ts', modules)).toBeNull();
  });
});
