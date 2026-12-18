import { describe, expect, it } from 'vitest';
import { isEmptyText, toHref, wordsOf } from './rich-text';

const line = (...texts: string[]) => ({
  type: 'paragraph',
  content: texts.map((text) => ({ type: 'text', text })),
});

describe('wordsOf', () => {
  it('puts each block on a line of its own', () => {
    expect(
      wordsOf({
        type: 'doc',
        content: [
          line('It is the ', 'switch'),
          { type: 'bulletList', content: [{ type: 'listItem', content: [line('Restarted it')] }] },
        ],
      })
    ).toBe('It is the switch\nRestarted it');
  });

  it('writes people with their name, and a break as a new line', () => {
    const content = [
      { type: 'mention', attrs: { id: 'tim', label: 'Tim Collins' } },
      { type: 'hardBreak' },
      { type: 'text', text: 'thank you' },
    ];
    expect(wordsOf({ type: 'paragraph', content })).toBe('@Tim Collins\nthank you');
  });
});

describe('isEmptyText', () => {
  it('sees that empty lines are no text', () => {
    expect(isEmptyText({ type: 'doc', content: [{ type: 'paragraph' }, line('  ')] })).toBe(true);
    expect(isEmptyText({ type: 'doc', content: [line('Hello')] })).toBe(false);
  });
});

describe('toHref', () => {
  it.each([
    ['example.com', 'https://example.com'],
    ['  example.com/port-plan ', 'https://example.com/port-plan'],
    ['http://example.com', 'http://example.com'],
    ['localhost:3000', 'https://localhost:3000'],
    ['files.example.com:8080/plan', 'https://files.example.com:8080/plan'],
    ['tim@example.com', 'mailto:tim@example.com'],
    ['tel:+35315550100', 'tel:+35315550100'],
    ['/docs/button', '/docs/button'],
    ['#content', '#content'],
  ])('%s opens %s', (typed, href) => {
    expect(toHref(typed)).toBe(href);
  });

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    ' javascript:alert(1)',
    'java\nscript:alert(1)',
    'javascript:1/alert(1)',
    'javascript:1',
    'data:1/html,<script>alert(1)</script>',
    "\u0001javascript:alert(1)+'@a.b'",
    '\u200Bjavascript:alert(1)',
    "javascript:alert(1)//'@a.b",
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    'file:///etc/passwd',
    'the port plan',
    'switch',
    '',
  ])('%j is no link', (typed) => {
    expect(toHref(typed)).toBeNull();
  });

  it('takes only text', () => {
    expect(toHref(undefined)).toBeNull();
    expect(toHref({ href: 'https://example.com' })).toBeNull();
  });
});
