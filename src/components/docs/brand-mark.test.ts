import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  faviconHref,
  loadingFrames,
  markDots,
  markSvg,
  restOpacity,
} from '@/components/docs/brand-mark';

describe('brand mark', () => {
  it('lays the loader dots out 3 across and 2 down', () => {
    expect(markDots).toHaveLength(6);
    expect(new Set(markDots.map(({ x }) => x)).size).toBe(3);
    expect(new Set(markDots.map(({ y }) => y)).size).toBe(2);
  });

  it('gives every frame and the rest state one opacity per dot', () => {
    expect([restOpacity, ...loadingFrames].every((frame) => frame.length === markDots.length)).toBe(
      true
    );
  });

  it('draws both inks, so the tab icon reads on a light or a dark tab bar', () => {
    const svg = markSvg(restOpacity);
    expect(svg).toContain('prefers-color-scheme:dark');
    expect(svg.match(/<circle/g)).toHaveLength(6);
    expect(svg).toContain('fill-opacity="0.4"');
  });

  it('encodes the icon as a data URL', () => {
    expect(faviconHref(restOpacity).startsWith('data:image/svg+xml,')).toBe(true);
  });

  it('matches the still icon file the site serves', () => {
    expect(readFileSync('public/favicon.svg', 'utf8')).toBe(markSvg(restOpacity));
  });

  it('draws a dark tile for light pages and a light tile for dark ones', () => {
    expect(markSvg(restOpacity, 'light')).toContain('.t{fill:#2a2a2b}');
    expect(markSvg(restOpacity, 'light')).not.toContain('@media');
    expect(markSvg(restOpacity, 'dark')).toContain('.t{fill:#eff1f4}');
  });
});
