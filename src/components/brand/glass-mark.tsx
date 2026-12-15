import type { CSSProperties } from 'react';
import { markDots, restOpacity } from '@/components/docs/brand-mark';
import { dotTiming, loaderRhythms, seedFrom } from '@/registry/default/ui/loader';
import { cn } from 'cn';

// The mark as layered glass, rendered by Icon Composer: the tile with all six dots dim, and each
// lit dot cut out on its own, so the dots can come and go one by one. Light and dark each.
const pictures = import.meta.glob<string>('/src/components/brand/glass-mark/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

// Both pictures travel as variables and the theme picks one, so the browser loads only that one.
const layer = (name: string) =>
  Object.fromEntries(
    ['light', 'dark'].map((theme) => [
      `--${theme}`,
      `url("${pictures[`/src/components/brand/glass-mark/${theme}-${name}.webp`]}")`,
    ])
  ) as CSSProperties;

const layerClassName = 'bg-(image:--light) bg-contain bg-no-repeat dark:bg-(image:--dark)';

// A dot's picture is 260 of the tile's 1024 px, with the dot in its middle.
const tileUnits = 32;
const dotUnits = 260 / 32;
const share = (units: number) => `${(units / tileUnits) * 100}%`;

// Three times slower than the loader: nothing is loading here.
const calm = 3;
const seed = seedFrom('cc-ui-home');

// Every dot keeps its own cycle, as in the loader. It starts inside the part of the cycle that
// matches the mark at rest, lit or dim, so the first frame is always the mark.
const timing = (index: number, lit: boolean): CSSProperties => {
  const { cycle, delay } = dotTiming(seed, index, loaderRhythms.compact);
  const place = -delay / cycle;
  const start = lit ? place * 0.3 : 0.58 + place * 0.24;
  return {
    '--dot-cycle': `${cycle * calm}ms`,
    '--dot-delay': `${Math.round(-start * cycle * calm)}ms`,
  } as CSSProperties;
};

const dots = markDots.map(({ key, x, y }, index) => {
  const lit = restOpacity.at(index) === 1;
  return {
    key,
    lit,
    style: {
      left: share(x - dotUnits / 2),
      top: share(y - dotUnits / 2),
      width: share(dotUnits),
      height: share(dotUnits),
      ...layer(String(index)),
      ...timing(index, lit),
    },
  };
});

// Until the pictures arrive, a plain Cobalt tile stands in their place.
export const GlassMark = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn('@container relative', className)}>
    <div className="absolute inset-[2%] rounded-[24%] bg-linear-to-b from-cobalt-600 to-cobalt-800 dark:from-cobalt-900 dark:to-cobalt-950" />
    <div style={layer('base')} className={cn('absolute inset-0', layerClassName)} />
    {dots.map(({ key, lit, style }) => (
      <span
        key={key}
        style={style}
        className={cn(
          'absolute drop-shadow-[0_1.7cqw_2cqw_rgb(4_16_63/0.42)] motion-safe:animate-glass-dot',
          layerClassName,
          !lit && 'opacity-0'
        )}
      />
    ))}
  </div>
);
