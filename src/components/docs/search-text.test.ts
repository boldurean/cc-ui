import { describe, expect, it } from 'vitest';
import { hitsOf, plainText, resultLabel } from '@/components/docs/search-text';

describe('plainText', () => {
  it('drops inline markdown marks', () => {
    expect(plainText('**Pending** shows the `compact` loader')).toBe(
      'Pending shows the compact loader'
    );
  });

  it('keeps a tag whole and drops the mark of a quote', () => {
    expect(plainText('> Renders the native `<input>`')).toBe('Renders the native <input>');
  });

  it('keeps link text and drops the url', () => {
    expect(plainText('See [Loader](/docs/loader) first')).toBe('See Loader first');
  });

  it('keeps only the last row of a table', () => {
    expect(
      plainText('| Prop | Type | Default |\n| --- | --- | --- |\n| pending | boolean | false |')
    ).toBe('pending boolean false');
  });

  it('flattens a table row', () => {
    expect(plainText('| pending | boolean | false |')).toBe('pending boolean false');
  });
});

describe('hitsOf', () => {
  const row = (id: string) => ({ id, url: `/docs/x#${id}`, type: 'text' as const, content: id });

  it('turns every table row into its own hit', () => {
    const hits = hitsOf([row('a'), { type: 'table', rows: [row('b'), row('c')] }, row('d')]);
    expect(hits.map((hit) => hit.id)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('keeps the section name only on pages', () => {
    const page = {
      id: 'p',
      url: '/docs/x',
      type: 'page' as const,
      content: 'Button',
      breadcrumbs: ['Components'],
    };
    expect(hitsOf([page]).at(0)?.trail).toBe('Components');
    expect(hitsOf([{ ...row('t'), breadcrumbs: ['Components'] }]).at(0)?.trail).toBeUndefined();
  });
});

describe('resultLabel', () => {
  it('says nothing before the first search, the list asks for a query', () => {
    expect(resultLabel()).toBe('');
  });

  it('says nothing when nothing matches, the list says so', () => {
    expect(resultLabel(0)).toBe('');
  });

  it('uses the singular for one result', () => {
    expect(resultLabel(1)).toBe('1 result');
  });

  it('uses the plural otherwise', () => {
    expect(resultLabel(12)).toBe('12 results');
  });
});
