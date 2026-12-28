import type { SortedResult } from 'fumadocs-core/search';
import { describe, expect, it } from 'vitest';
import { bestFirst, readableContents } from '@/lib/search';

const page = (content: string): SortedResult => ({
  id: content,
  url: `/docs/${content}`,
  type: 'page',
  content,
});
const text = (id: string, type: 'text' | 'heading' = 'text'): SortedResult => ({
  id,
  url: `/docs/x#${id}`,
  type,
  content: id,
});
const pagesOf = (results: readonly SortedResult[]) =>
  results.filter(({ type }) => type === 'page').map(({ content }) => content);

describe('bestFirst', () => {
  it('puts the page with that name first, then the names that start with it, then the rest', () => {
    const results = ['Number field', 'OTP input', 'Input group', 'Input'].map(page);
    expect(pagesOf(bestFirst(results, ' INPUT '))).toEqual([
      'Input',
      'Input group',
      'OTP input',
      'Number field',
    ]);
  });

  it('takes the shortest name first while people still type', () => {
    const results = ['Input group scenes', 'Input scenes', 'Input group', 'Input'].map(page);
    expect(pagesOf(bestFirst(results, 'inp'))).toEqual([
      'Input',
      'Input group',
      'Input scenes',
      'Input group scenes',
    ]);
  });

  it('puts a page with the words in a heading before one that only mentions them', () => {
    const results = [
      page('Colors'),
      text('dark mode is calm'),
      page('Installation'),
      text('Turn on dark mode', 'heading'),
    ];
    expect(pagesOf(bestFirst(results, 'dark mode'))).toEqual(['Installation', 'Colors']);
  });

  it('knows what other libraries call it, after the page that has the word as its name', () => {
    const results = [page('Button'), page('Select'), page('Menu'), page('Toast')].map((result) => ({
      ...result,
      url: result.url.toLowerCase(),
    }));
    expect(pagesOf(bestFirst(results, 'dropdown')).slice(0, 2)).toEqual(['Menu', 'Select']);
    expect(pagesOf(bestFirst(results, 'snack')).at(0)).toBe('Toast');
    expect(pagesOf(bestFirst(results, 'button')).at(0)).toBe('Button');
  });

  it('shows the line with the other names before the rest of a page', () => {
    const results = [
      { ...page('Dialog'), url: '/docs/dialog' },
      ...['a', 'b', 'c', 'Also called modal or popup window'].map((id) => text(id)),
    ];
    expect(bestFirst(results, 'modal').at(1)?.content).toBe('Also called modal or popup window');
  });

  it('keeps the order of the engine when nothing tells two pages apart', () => {
    const results = ['Colors', 'Theming', 'About'].map(page);
    expect(pagesOf(bestFirst(results, 'cobalt'))).toEqual(['Colors', 'Theming', 'About']);
  });

  it('keeps what it found with its page, and at most three of each', () => {
    const results = [page('Field'), ...['a', 'b', 'c', 'd'].map((id) => text(id)), page('Input')];
    expect(bestFirst(results, 'input').map(({ id }) => id)).toEqual([
      'Input',
      'Field',
      'a',
      'b',
      'c',
    ]);
  });

  it('answers nothing with nothing', () => {
    expect(bestFirst([], 'input')).toEqual([]);
  });
});

describe('readableContents', () => {
  it('takes tags out of the text and leaves out lines that were only code', () => {
    const contents = [
      { heading: 'installation', content: '<Install item="input" />' },
      { heading: 'log', content: '**<NewMark id="a" />[Input](/docs/input)**: New. <PullLink />' },
      { heading: 'size', content: 'Fits when width < 384 px or > 2 buttons.' },
      { heading: 'root', content: 'The native `<input>` with its <Kbd>K</Kbd> hint.' },
    ];
    expect(readableContents(contents)).toEqual([
      { heading: 'log', content: '** [Input](/docs/input)**: New.' },
      { heading: 'size', content: 'Fits when width < 384 px or > 2 buttons.' },
      { heading: 'root', content: 'The native `<input>` with its K hint.' },
    ]);
  });
});
