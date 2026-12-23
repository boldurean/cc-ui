import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AnimatedList, AnimatedListItem } from './animated-list';
import { AnimatedSteps } from './animated-steps';
import { Button, ButtonStates } from './button';
import { FileUploadItem, FileUploadList } from './file-upload';

const html = renderToStaticMarkup;

describe('the animated list', () => {
  it('stands still when the page opens', () => {
    const markup = html(
      make(AnimatedList, null, make(AnimatedListItem, { key: 'dock' }, 'Docking station'))
    );
    expect(markup).toMatch(/^<ul/);
    expect(markup).toContain('data-slot="animated-list-item"');
    expect(markup).not.toContain('opacity:0');
    expect(markup).not.toContain('inert');
  });

  it('moves the rows of a file upload and keeps their look', () => {
    const row = make(FileUploadItem, { key: 'plan', render: make(AnimatedListItem) }, 'Rack plan');
    const markup = html(make(FileUploadList, { render: make(AnimatedList) }, row));
    expect(markup.match(/<li/g)).toHaveLength(1);
    expect(markup).toContain('min-h-14');
    expect(markup).toContain('border-t');
  });
});

describe('the rows of a file upload', () => {
  it('are a plain list without the animated parts', () => {
    const row = make(FileUploadItem, { key: 'plan', state: 'failed' }, 'Rack plan');
    const markup = html(make(FileUploadList, null, row));
    expect(markup).toContain('data-slot="file-upload-list"');
    expect(markup).toContain('data-slot="file-upload-item"');
    expect(markup).toContain('data-state="failed"');
  });
});

describe('the animated steps', () => {
  it('show the step at once, in its own height', () => {
    const markup = html(make(AnimatedSteps, { children: 'Where does it go?', value: 2 }));
    expect(markup).toContain('Where does it go?');
    expect(markup).toContain('height:auto');
    expect(markup).not.toContain('opacity:0');
  });
});

describe('the states of a button', () => {
  const states = { rest: 'Save changes', saving: 'Saving', saved: 'Saved' };
  const placesFor = (value: keyof typeof states) =>
    [
      ...html(
        make(Button, null, make(ButtonStates<keyof typeof states>, { states, value }))
      ).matchAll(/data-place="(\w+)"/g),
    ].map(([, place]) => place);

  it('puts the words that are over below and the next ones above', () => {
    expect(placesFor('rest')).toEqual(['now', 'next', 'next']);
    expect(placesFor('saving')).toEqual(['past', 'now', 'next']);
    expect(placesFor('saved')).toEqual(['past', 'past', 'now']);
  });
});
