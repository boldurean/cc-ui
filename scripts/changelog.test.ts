import { describe, expect, it } from 'vitest';
import { changeRows, changelogPage, mdxText } from './changelog.mjs';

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
    },
    { name: '9 December 2026', description: "It's the first release." },
  ]}
/>
`;

describe('changeRows', () => {
  it('reads only the rows of the Change log section, in either quote style', () => {
    expect(changeRows(page)).toEqual([
      { date: '10 December 2026', change: 'Added variant="bare" to DialogPopup.' },
      { date: '9 December 2026', change: "It's the first release." },
    ]);
  });

  it('returns nothing for a page without a change log', () => {
    expect(changeRows('## Usage\n\nText')).toEqual([]);
  });
});

describe('changelogPage', () => {
  it('groups changes by date, newest first, pages by title', () => {
    const text = changelogPage([
      { title: 'Tooltip', slug: 'tooltip', rows: [{ date: '9 December 2026', change: 'A.' }] },
      { title: 'Button', slug: 'button', rows: [{ date: '10 December 2026', change: 'B.' }] },
      { title: 'Alert', slug: 'alert', rows: [{ date: '10 December 2026', change: 'C.' }] },
    ]);
    const body = text.slice(text.indexOf('## '));
    expect(body).toBe(
      [
        '## 10 December 2026',
        '',
        '- **[Alert](/docs/alert)**: C.',
        '- **[Button](/docs/button)**: B.',
        '',
        '## 9 December 2026',
        '',
        '- **[Tooltip](/docs/tooltip)**: A.',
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
