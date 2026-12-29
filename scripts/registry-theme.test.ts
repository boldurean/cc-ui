import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { chartFields, rolesShadcnLacks, styleFields, tokenFields } from './registry-theme.js';

const sample = `
/* A comment */
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-gray-50: #f6f7f9;
  --color-cobalt-800: #0d21a0;
  --color-cobalt: var(--color-cobalt-800);
  --font-sans: 'Inter Tight', sans-serif;
  @keyframes spin-dot {
    0% { opacity: 1; }
    100% { opacity: 0; }
  }
}

:root {
  color-scheme: light;
  --radius: 10px;
  --primary: var(--color-cobalt-800);
  --loader: var(--color-cobalt-800);
}

.dark {
  color-scheme: dark;
  --primary: var(--color-gray-50);
  --loader: var(--color-gray-50);
}

@theme inline {
  --color-primary: var(--primary);
  --animate-dot: spin-dot var(--dot-cycle, 800ms)
    linear infinite;
}

@layer base {
  *,
  ::after {
    border-color: var(--color-border);
  }
  body {
    background-color: var(--color-background);
  }
}

@keyframes skeleton {
  to { background-position: -200% 0; }
}
`;

describe('what every component brings', () => {
  const { cssVars, css } = tokenFields(sample);

  it('holds only the roles shadcn/ui lacks, so an app keeps its own colors', () => {
    expect(cssVars.light).toEqual({ loader: 'var(--color-cobalt-800)' });
    expect(cssVars.dark).toEqual({ loader: 'var(--color-gray-50)' });
    expect(css[':root']).toBeUndefined();
    expect(css['.dark']).toBeUndefined();
  });

  it('names our hues for Tailwind, or a badge in an app has no color', () => {
    expect(cssVars.theme['color-cobalt-800']?.trim()).toBe('#0d21a0');
    expect(cssVars.theme['color-cobalt']?.trim()).toBe('#0d21a0');
    expect(cssVars.theme['color-primary']).toBe('var(--primary)');
  });

  it('puts a space before a hue, or the CLI adds a second name such as --color-color-cobalt', () => {
    const hues = Object.entries(cssVars.theme).filter(([name]) => name.startsWith('color-cobalt'));
    expect(hues.filter(([, value]) => !value.startsWith(' '))).toEqual([]);
  });

  it('leaves the grays and the fonts of the app alone', () => {
    const names = Object.keys(cssVars.theme);
    expect(names.filter((name) => /gray|font/.test(name))).toEqual([]);
  });

  it('brings the base styles and every keyframes block, without the dark variant', () => {
    expect(css['@layer base']).toEqual({ '*, ::after': { 'border-color': 'var(--color-border)' } });
    expect(css['@keyframes spin-dot']).toEqual({
      '0%': { opacity: '1' },
      '100%': { opacity: '0' },
    });
    expect(css['@keyframes skeleton']).toEqual({ to: { 'background-position': '-200% 0' } });
    expect(Object.keys(css).some((key) => key.startsWith('@custom-variant'))).toBe(false);
  });
});

describe('the look people ask for by name', () => {
  const { cssVars, css } = styleFields(sample);

  it('writes every role over the ones of the app', () => {
    expect(css[':root']).toEqual({
      'color-scheme': 'light',
      '--radius': '10px',
      '--primary': 'var(--color-cobalt-800)',
      '--loader': 'var(--color-cobalt-800)',
    });
    expect(css['.dark']?.['--primary']).toBe('var(--color-gray-50)');
  });

  it('paints the page itself, and no component does', () => {
    expect(css['@layer base']).toEqual({
      body: { 'background-color': 'var(--color-background)' },
    });
    expect(tokenFields(sample).css['@layer base']).not.toHaveProperty('body');
  });

  it('brings our grays and fonts', () => {
    expect(cssVars.theme['color-gray-50']?.trim()).toBe('#f6f7f9');
    expect(cssVars.theme['font-sans']).toBe("'Inter Tight', sans-serif");
  });
});

it('lets an app keep its own chart colors', () => {
  const { cssVars } = chartFields(
    ':root { --chart-petrol: #104e64; } .dark { --chart-petrol: #007595; }'
  );
  expect(cssVars).toEqual({
    light: { 'chart-petrol': '#104e64' },
    dark: { 'chart-petrol': '#007595' },
  });
});

describe('the real theme', () => {
  const { cssVars } = tokenFields(readFileSync('registry/default/styles/cc.css', 'utf8'));
  const code = globSync('registry/default/{ui,lib,hooks}/*.{ts,tsx}')
    .filter((file) => !file.includes('.test.'))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');

  it('has a value in light and dark for every role shadcn/ui lacks', () => {
    const roles = rolesShadcnLacks.map((role) => role.slice(2)).toSorted();
    expect(Object.keys(cssVars.light).toSorted()).toEqual(roles);
    expect(Object.keys(cssVars.dark).toSorted()).toEqual(roles);
  });

  it('knows every hue a component uses', () => {
    const hues = code.match(/(?<=-)(cobalt|azure|navy|scarlet|danger|iris|jade|ember|citron)-\d+/g);
    const unknown = [...new Set(hues)].filter((hue) => !(`color-${hue}` in cssVars.theme));
    expect(hues?.length).toBeGreaterThan(20);
    expect(unknown).toEqual([]);
  });

  it('never uses our grays in a component, because an app may have its own', () => {
    expect(code.match(/-gray-\d+/g)).toBeNull();
  });
});
