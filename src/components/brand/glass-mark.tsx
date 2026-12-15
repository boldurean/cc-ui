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

// The part of the 32-unit tile a picture shows: all of it, or the six dots alone.
type View = { x: number; y: number; width: number; height: number };
const wholeTile: View = { x: 0, y: 0, width: 32, height: 32 };
const dotsOnly: View = { x: 5.05, y: 8.55, width: 21.9, height: 14.9 };

// A square around a point, as shares of the view.
const square = ({ x, y }: { x: number; y: number }, size: number, view: View): CSSProperties => ({
  left: `${((x - size / 2 - view.x) / view.width) * 100}%`,
  top: `${((y - size / 2 - view.y) / view.height) * 100}%`,
  width: `${(size / view.width) * 100}%`,
  height: `${(size / view.height) * 100}%`,
});

// A dot's picture is 260 of the tile's 1024 px, with the dot, 253 px wide, in its middle.
const pictureUnits = 260 / 32;
const dotUnits = 253 / 32;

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

const LitDots = ({ view, className }: { view: View; className: string }) =>
  markDots.map((dot, index) => {
    const lit = restOpacity.at(index) === 1;
    return (
      <span
        key={dot.key}
        style={{
          ...square(dot, pictureUnits, view),
          ...layer(String(index)),
          ...timing(index, lit),
        }}
        className={cn(
          'absolute motion-safe:animate-glass-dot',
          layerClassName,
          !lit && 'opacity-0',
          className
        )}
      />
    );
  });

// Until the pictures arrive, a plain Cobalt tile stands in their place.
export const GlassMark = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn('@container relative', className)}>
    <div className="absolute inset-[2%] rounded-[24%] bg-linear-to-b from-cobalt-600 to-cobalt-800 dark:from-cobalt-900 dark:to-cobalt-950" />
    <div style={layer('base')} className={cn('absolute inset-0', layerClassName)} />
    <LitDots view={wholeTile} className="drop-shadow-[0_1.7cqw_2cqw_rgb(4_16_63/0.42)]" />
  </div>
);

// The six dots without their tile, for a surface that is already Cobalt. Six clear lenses stay in
// place, and the lit dots come and go on top of them.
export const GlassDots = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn('@container relative aspect-[21.9/14.9]', className)}>
    {markDots.map((dot) => (
      <span
        key={dot.key}
        style={square(dot, dotUnits, dotsOnly)}
        className="absolute rounded-full bg-linear-to-b from-white/34 to-white/14 inset-ring inset-ring-white/32"
      />
    ))}
    <LitDots view={dotsOnly} className="drop-shadow-[0_2.5cqw_3cqw_rgb(4_16_63/0.42)]" />
  </div>
);
