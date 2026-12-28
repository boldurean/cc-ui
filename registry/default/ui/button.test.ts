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

describe('content of a button', () => {
  it('follows the layout of the button, so justify-between and flex-col work', () => {
    const classes = buttonVariants();
    const inherited = ['align-items', 'flex-direction', 'justify-content'];
    const missing = inherited.filter(
      (name) => !classes.includes(`*:data-[slot=button-label]:[${name}:inherit]`)
    );
    expect(missing).toEqual([]);
  });

  it('fills the button only without an icon, so an icon stays next to its words', () => {
    const labelOf = (props: object) =>
      /<span[^>]*data-slot="button-label"/.exec(
        renderToStaticMarkup(createElement(Button, props, 'Save'))
      )?.[0];
    expect(labelOf({})).toContain('grow');
    expect(labelOf({ icon: '+' })).not.toContain('grow');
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

describe('button on a press', () => {
  const classesOf = (props: object) =>
    renderToStaticMarkup(createElement(Button, props, 'Open')).replaceAll('&gt;', '>');

  it('shrinks', () => {
    expect(classesOf({})).toContain('scale-[0.97]');
  });

  it('keeps its size as a link, so both variants spell the condition the same way', () => {
    expect(classesOf({ variant: 'link' })).not.toContain('scale-[0.97]');
    expect(classesOf({ variant: 'link' })).toContain('scale-100');
  });

  it('keeps its size when it opens a popup next to itself, but not for a dialog', () => {
    expect(classesOf({})).toContain(
      'not-[[aria-haspopup]:not([data-slot$=dialog-trigger],[data-slot=sheet-trigger],[data-slot=drawer-trigger])]:scale-[0.97]'
    );
  });
});
