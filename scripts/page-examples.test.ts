import { describe, expect, it } from 'vitest';
import { examplesIn, homeOf, homesOf } from './page-examples.mjs';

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
