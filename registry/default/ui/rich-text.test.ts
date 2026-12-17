import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { RichTextNode } from '../lib/rich-text';
import { RichText } from './rich-text';

// Only what stands inside, without the box and its classes.
const html = (...content: RichTextNode[]) =>
  renderToStaticMarkup(make(RichText, { content: { type: 'doc', content } })).replace(
    /^<div[^>]*>|<\/div>$/g,
    ''
  );
const words = (text: string, ...marks: { type: string; attrs?: Record<string, unknown> }[]) => ({
  type: 'text',
  text,
  marks,
});
const line = (...content: RichTextNode[]) => ({ type: 'paragraph', content });

describe('RichText', () => {
  it('draws words with their looks, one in the other', () => {
    expect(html(line(words('The '), words('switch', { type: 'bold' }, { type: 'italic' })))).toBe(
      '<p>The <em><strong>switch</strong></em></p>'
    );
  });

  it('draws headings and lists', () => {
    const item = { type: 'listItem', content: [line(words('First'))] };
    expect(
      html(
        { type: 'heading', attrs: { level: 3 }, content: [words('The swap')] },
        { type: 'orderedList', attrs: { start: 2 }, content: [item] }
      )
    ).toBe('<h3>The swap</h3><ol start="2"><li><p>First</p></li></ol>');
  });

  it('says whether a thing to do is done', () => {
    const task = { type: 'taskItem', attrs: { checked: true }, content: [line(words('Mount it'))] };
    const drawn = html({ type: 'taskList', content: [task] });
    expect(drawn).toContain('data-checked="true"');
    expect(drawn).toContain('Done');
  });

  it('opens a safe link, and leaves only the words of any other', () => {
    const link = (href: string) => line(words('plan', { type: 'link', attrs: { href } }));
    expect(html(link('https://example.com'))).toContain('href="https://example.com"');
    expect(html(link('javascript:alert(1)'))).toBe('<p>plan</p>');
  });

  it('never takes text for HTML', () => {
    expect(html(line(words('<img src=x onerror=alert(1)>')))).toBe(
      '<p>&lt;img src=x onerror=alert(1)&gt;</p>'
    );
  });

  it('shows the words inside a kind it does not know', () => {
    expect(html({ type: 'callout', content: [line(words('Careful'))] })).toBe('<p>Careful</p>');
  });
});
