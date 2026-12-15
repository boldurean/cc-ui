import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Field, FieldError, type FieldMessage } from './field';
import { Form } from './form';

const withError = (props: { children?: string; errors?: readonly FieldMessage[] }) =>
  renderToStaticMarkup(
    createElement(
      Form,
      { errors: { order: 'From the form.' } },
      createElement(Field, { name: 'order' }, createElement(FieldError, props))
    )
  );

describe('FieldError', () => {
  it('shows the message of the form when it has none of its own', () => {
    expect(withError({})).toContain('From the form.');
  });

  it('shows its own text first', () => {
    const html = withError({ children: 'Enter the order number.' });
    expect(html).toContain('Enter the order number.');
    expect(html).not.toContain('From the form.');
  });

  it('shows messages from outside, each once', () => {
    const html = withError({ errors: ['Too short.', { message: 'Too short.' }, null] });
    expect(html.match(/Too short\./g)).toHaveLength(1);
  });
});
