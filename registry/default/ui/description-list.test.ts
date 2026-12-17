import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from './description-list';

const html = (value: ReactNode, action?: ReactNode) =>
  renderToStaticMarkup(
    make(
      DescriptionList,
      null,
      make(
        DescriptionItem,
        null,
        make(DescriptionLabel, null, 'Phone'),
        make(DescriptionValue, { action }, value)
      )
    )
  );

describe('DescriptionList', () => {
  it('is a real list of names and values', () => {
    expect(html('Cork')).toMatch(/^<dl[^>]*><div[^>]*><dt[^>]*>Phone<\/dt><dd[^>]*>.*Cork/);
  });

  it.each([undefined, null, '', false])('shows a dash for %s, and says it in a word', (value) => {
    const markup = html(value);
    expect(markup).toContain('data-missing=""');
    expect(markup).toMatch(/aria-hidden="true"[^>]*>–<\/span><span class="sr-only">None/);
  });

  it('keeps a zero', () => {
    expect(html(0)).not.toContain('data-missing');
    expect(html(0)).toContain('>0<');
  });

  it('keeps the button of a value that is missing', () => {
    expect(html('', make('button', null, 'Add'))).toContain('<button>Add</button>');
  });
});
