import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { blockOf, pickRamps, rampsOf, themesOf } from './color-values';

const css = `
@theme {
  --color-gray-50: #FAFAFA;
  --color-gray-950: #151618;
  --color-cobalt-800: #0d21a0;
  --font-sans: 'Inter Tight';
}

:root {
  /* A comment: with a colon; and a semicolon */
  --background: #ffffff;
  --primary: var(--color-cobalt-800);
}

.dark {
  --background: var(--color-gray-950);
}
`;

describe('rampsOf', () => {
  it('groups palette steps by name, in file order, with lower-case hex', () => {
    expect(rampsOf(css)).toEqual([
      {
        name: 'gray',
        swatches: [
          { step: '50', hex: '#fafafa' },
          { step: '950', hex: '#151618' },
        ],
      },
      { name: 'cobalt', swatches: [{ step: '800', hex: '#0d21a0' }] },
    ]);
  });
});

describe('pickRamps', () => {
  it('keeps the asked order and skips unknown names', () => {
    expect(pickRamps(rampsOf(css), ['cobalt', 'iris', 'gray']).map(({ name }) => name)).toEqual([
      'cobalt',
      'gray',
    ]);
  });
});

describe('blockOf', () => {
  it('reads declarations and ignores comments', () => {
    expect(blockOf(css, ':root')).toEqual({
      '--background': '#ffffff',
      '--primary': 'var(--color-cobalt-800)',
    });
  });

  it('finds the steps of the corners in our theme', () => {
    const theme = new URL('../../../../registry/default/styles/cc.css', import.meta.url);
    const steps = Object.keys(blockOf(readFileSync(theme, 'utf8'), '@theme inline'));
    expect(steps).toEqual(
      ['sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((step) => `--radius-${step}`)
    );
  });

  it('returns nothing for a missing rule', () => {
    expect(blockOf(css, '.contrast')).toEqual({});
  });
});

describe('themesOf', () => {
  it('fills dark from light where dark sets nothing', () => {
    expect(themesOf(css).dark).toEqual({
      '--background': 'var(--color-gray-950)',
      '--primary': 'var(--color-cobalt-800)',
    });
  });
});
