import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { changeIds, changeRows, changelogPage, mdxText } from './changelog.js';

const page = `---
title: Dialog
---

## Usage

<FactsTable rows={[{ name: 'Not a change', description: 'Ignored.' }]} />

## Change log

<FactsTable
  columns={['Date', 'Changes']}
  rows={[
    {
      name: '10 December 2026',
      description:
        'Added variant="bare" to DialogPopup.',
      pr: 12,
    },
    { name: '9 December 2026', description: "It's the first release." },
  ]}
/>
`;

describe('changeRows', () => {
  it('reads only the rows of the Change log section, in either quote style', () => {
    expect(changeRows(page)).toEqual([
      { date: '10 December 2026', change: 'Added variant="bare" to DialogPopup.', pr: 12 },
      { date: '9 December 2026', change: "It's the first release." },
    ]);
  });

  it('returns nothing for a page without a change log', () => {
    expect(changeRows('## Usage\n\nText')).toEqual([]);
  });
});

describe('the change logs of our pages', () => {
  const folder = new URL('../content/docs/', import.meta.url);
  const rows = readdirSync(folder)
    .filter((file) => file.endsWith('.mdx'))
    .flatMap((file) => changeRows(readFileSync(new URL(file, folder), 'utf8')));

  it('tell what changes in an app, and nothing about our guides and scenes', () => {
    expect(rows.length).toBeGreaterThan(100);
    expect(rows.filter(({ change }) => /\b(guide|guideline|scene)s?\b/i.test(change))).toEqual([]);
  });
});

describe('changelogPage', () => {
  it('groups changes by date, newest first, pages by title', () => {
    const text = changelogPage([
      { title: 'Tooltip', slug: 'tooltip', rows: [{ date: '9 December 2026', change: 'A.' }] },
      {
        title: 'Button',
        slug: 'button',
        rows: [{ date: '10 December 2026', change: 'B.', pr: 7 }],
      },
      { title: 'Alert', slug: 'alert', rows: [{ date: '10 December 2026', change: 'C.' }] },
    ]);
    const body = text.slice(text.indexOf('## '));
    expect(body).toBe(
      [
        '## 10 December 2026',
        '',
        '- **<NewMark id="alert-2026-12-10" />[Alert](/docs/alert)**: C.',
        '- **<NewMark id="button-2026-12-10" />[Button](/docs/button)**: B. <PullLink pr="7" />',
        '',
        '## 9 December 2026',
        '',
        '- **<NewMark id="tooltip-2026-12-09" />[Tooltip](/docs/tooltip)**: A.',
        '',
      ].join('\n')
    );
  });
});

describe('mdxText', () => {
  it('escapes what MDX would read as code', () => {
    expect(mdxText('Set nativeButton={false} on <a>.')).toBe(
      'Set nativeButton=\\{false\\} on \\<a>.'
    );
  });
});

describe('changeIds', () => {
  const ids = (...dates: string[]) =>
    changeIds([
      { title: 'Badge', slug: 'badge', rows: dates.map((date) => ({ date, change: date })) },
    ]).all;

  it('keeps the name of a change when a newer one of the same day comes on top', () => {
    expect(ids('15 December 2026', '10 December 2026')).toEqual([
      'badge-2026-12-15',
      'badge-2026-12-10',
    ]);
    expect(ids('15 December 2026', '15 December 2026', '10 December 2026')).toEqual([
      'badge-2026-12-15-2',
      'badge-2026-12-15',
      'badge-2026-12-10',
    ]);
  });

  it('lists the changes worth a notice on their own', () => {
    const rows = changeRows(`
## Change log
<FactsTable rows={[
  { name: '15 December 2026', description: 'New.', pr: 3, notify: true },
  { name: '10 December 2026', description: 'A small fix.', pr: 2 },
]} />`);
    expect(changeIds([{ title: 'Badge', slug: 'badge', rows }])).toEqual({
      all: ['badge-2026-12-15', 'badge-2026-12-10'],
      notify: ['badge-2026-12-15'],
    });
  });
});
