import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button, buttonVariants } from '@/registry/default/ui/button';

const loadingMarkup = () =>
  renderToStaticMarkup(createElement(Button, { loading: true, icon: '+' }, 'Save'));

describe('button while loading', () => {
  it('hides the label and icon with opacity, which keeps them in the accessibility tree', () => {
    const classes = buttonVariants();
    expect(classes).toContain('data-loading:*:data-[slot=button-label]:opacity-0');
    expect(classes).toContain('data-loading:*:data-[slot=button-icon]:opacity-0');
    expect(classes).not.toContain('invisible');
  });

  it('keeps the label text, so the button still has a name', () => {
    expect(loadingMarkup()).toContain('<span data-slot="button-label">Save</span>');
  });

  it('blocks a second press and says so', () => {
    const markup = loadingMarkup();
    expect(markup).toContain('disabled=""');
    expect(markup).toContain('aria-disabled="true"');
    expect(markup).toContain('data-loading=""');
  });

  it('hides the loader from screen readers, so only the label is read', () => {
    expect(loadingMarkup()).toMatch(
      /data-slot="button-loading-indicator"[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-slot="button-loading-indicator"/
    );
  });
});

describe('button that is off but keeps its focus', () => {
  const markup = () =>
    renderToStaticMarkup(
      createElement(Button, { disabled: true, focusableWhenDisabled: true }, 'Send order')
    );

  it('tells screen readers that it is off', () => {
    expect(markup()).toContain('aria-disabled="true"');
    expect(markup()).not.toContain(' disabled=""');
  });
});
