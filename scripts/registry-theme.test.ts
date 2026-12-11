import { describe, expect, it } from 'vitest';
import { themeFields } from './registry-theme.mjs';

const sample = `
/* A comment */
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-cobalt-800: #0d21a0;
  @keyframes spin-dot {
    0% { opacity: 1; }
    100% { opacity: 0; }
  }
}

:root {
  color-scheme: light;
  --radius: 10px;
  --primary: var(--color-cobalt-800);
}

.dark {
  color-scheme: dark;
  --primary: var(--color-gray-50);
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
}

@keyframes skeleton {
  to { background-position: -200% 0; }
}
`;

describe('themeFields', () => {
  const { cssVars, css } = themeFields(sample);

  it('keeps only tokens shadcn will not double in theme', () => {
    expect(cssVars).toEqual({
      theme: {
        'color-primary': 'var(--primary)',
        'animate-dot': 'spin-dot var(--dot-cycle, 800ms) linear infinite',
      },
    });
  });

  it('puts palette colors and :root declarations in :root, in file order', () => {
    expect(css[':root']).toEqual({
      '--color-cobalt-800': '#0d21a0',
      'color-scheme': 'light',
      '--radius': '10px',
      '--primary': 'var(--color-cobalt-800)',
    });
    expect(Object.keys(css[':root'] ?? {}).at(0)).toBe('--color-cobalt-800');
  });

  it('puts .dark declarations in .dark', () => {
    expect(css['.dark']).toEqual({ 'color-scheme': 'dark', '--primary': 'var(--color-gray-50)' });
  });

  it('keeps base styles and every keyframes block, and drops the dark variant', () => {
    expect(css['@layer base']).toEqual({ '*, ::after': { 'border-color': 'var(--color-border)' } });
    expect(css['@keyframes spin-dot']).toEqual({
      '0%': { opacity: '1' },
      '100%': { opacity: '0' },
    });
    expect(css['@keyframes skeleton']).toEqual({ to: { 'background-position': '-200% 0' } });
    expect(Object.keys(css).some((key) => key.startsWith('@custom-variant'))).toBe(false);
  });
});
