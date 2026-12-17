import { getSchema } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  linkOptions,
  TextEditor,
  TextEditorLimit,
  type TextEditorOptions,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from './text-editor';

const draw = (options: Partial<TextEditorOptions> = {}, max = 20) => {
  const Answer = () => {
    const state = useTextEditor({ label: 'Answer', ...options });
    return make(
      TextEditor,
      { state },
      make(TextEditorTools, null, make(TextEditorTool, { tool: 'bold' })),
      make(TextEditorWords),
      make(TextEditorLimit, { max })
    );
  };
  return renderToStaticMarkup(make(Answer));
};

const content = {
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'It is the switch' }] }],
};

// The server has no editor yet. People see the text at once, and nothing jumps when it comes.
describe('the text editor on the server', () => {
  it('draws the text it starts with', () => {
    expect(draw({ content })).toContain('<p>It is the switch</p>');
  });

  it('draws the placeholder when there is no text', () => {
    expect(draw({ placeholder: 'Write an answer' })).toContain('Write an answer');
  });

  it('keeps the tools off until there is an editor', () => {
    expect(draw({ content })).toMatch(
      /<button[^>]*aria-disabled="true"[^>]*aria-label="Bold"|<button[^>]*aria-label="Bold"[^>]*aria-disabled="true"/
    );
  });

  it('counts what is left, and what is too much', () => {
    expect(draw({ content })).toContain('4 characters left');
    expect(draw({ content }, 15)).toContain('1 character too many');
  });
});

// What the editor writes into the page for a link that comes with a stored or a pasted text.
describe('a link in the editor', () => {
  const schema = getSchema([StarterKit.configure({ link: linkOptions })]);
  const hrefOf = (href: string) => {
    const drawn = schema
      .mark('link', { href })
      .type.spec.toDOM?.(schema.mark('link', { href }), true);
    return Array.isArray(drawn) ? (drawn[1] as { href?: string }).href : undefined;
  };

  it.each(['https://example.com', 'mailto:tim@example.com', '/docs/button'])('keeps %s', (href) => {
    expect(hrefOf(href)).toBe(href);
  });

  it.each([
    'javascript:alert(1)',
    'javascript:1/alert(1)',
    'JAVASCRIPT:1/alert(1)',
    "\u0001javascript:alert(1)+'@a.b'",
    "javascript:alert(1)//'@a.b",
    ' javascript:alert(1)',
    'java\tscript:alert(1)',
    'data:1/html,<script>alert(1)</script>',
    'vbscript:1',
  ])('empties %j', (href) => {
    expect(hrefOf(href)).toBe('');
  });
});
