'use client';

import { type ComponentProps, type CSSProperties, useEffect, useId, useState } from 'react';
import { cn } from 'cn';

const pitch = 6;
const radius = 1.5;
const rows = 2;

export const loaderColumns = { compact: 3, strip: 32 } as const;

export const loaderRhythms = {
  strip: { shortest: 700, spread: 200, animation: 'animate-loader-dot' },
  compact: { shortest: 750, spread: 175, animation: 'animate-loader-dot-compact' },
} as const;

type Rhythm = (typeof loaderRhythms)[keyof typeof loaderRhythms];

export const loaderWidth = (columns: number) => columns * pitch - pitch / 2;

const mix = (value: number) => {
  const a = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  const b = Math.imul(a ^ (a >>> 15), 0x846ca68b);
  return (b ^ (b >>> 16)) >>> 0;
};

const unit = (seed: number, cell: number, salt: number) =>
  mix(mix(seed + Math.imul(cell + 1, 0x9e3779b1)) + salt) / 4294967296;

export const seedFrom = (text: string) =>
  [...text].reduce((seed, char) => mix(seed + (char.codePointAt(0) ?? 0)), 0x9e3779b9);

export const dotTiming = (seed: number, cell: number, rhythm: Rhythm = loaderRhythms.strip) => {
  const cycle = Math.round(rhythm.shortest + unit(seed, cell, 1) * rhythm.spread);
  const delay = -Math.round(unit(seed, cell, 2) * cycle);
  return { cycle, delay };
};

export const cellsOf = (columns: number, seed = 0, rhythm: Rhythm = loaderRhythms.strip) =>
  Array.from({ length: columns * rows }, (_, index) => ({
    index,
    x: (index % columns) * pitch + radius,
    y: Math.floor(index / columns) * pitch + radius,
    ...dotTiming(seed, index, rhythm),
  }));

const dotStyle = (cycle: number, delay: number) =>
  ({ '--dot-cycle': `${cycle}ms`, '--dot-delay': `${delay}ms` }) as CSSProperties;

export const useLoaderVisible = (active: boolean, { delay = 300, minimum = 500 } = {}) => {
  const [shownAt, setShownAt] = useState<number | null>(null);

  useEffect(() => {
    if (active && shownAt === null) {
      const id = window.setTimeout(() => setShownAt(Date.now()), delay);
      return () => window.clearTimeout(id);
    }
    if (!active && shownAt !== null) {
      const wait = Math.max(0, shownAt + minimum - Date.now());
      const id = window.setTimeout(() => setShownAt(null), wait);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [active, shownAt, delay, minimum]);

  return shownAt !== null;
};

type LoaderProps = Omit<ComponentProps<'output'>, 'children'> & {
  size?: keyof typeof loaderColumns;
  columns?: number;
  label?: string;
  showLabel?: boolean;
};

export const Loader = ({
  size = 'strip',
  columns = loaderColumns[size],
  label = 'Loading',
  showLabel = false,
  className,
  ...props
}: LoaderProps) => {
  const seed = seedFrom(useId());
  const rhythm = loaderRhythms[size];
  const width = loaderWidth(columns);
  const height = rows * pitch - pitch / 2;

  return (
    <output
      data-slot="loader"
      data-size={size}
      className={cn(
        'inline-flex flex-col items-center justify-center gap-4',
        size === 'strip' && 'text-muted-foreground',
        className
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        // size-auto keeps the drawn size: icon rules in buttons and fields size every svg that has
        // no size- class, and would stretch the 6 px grid to 16 px.
        className={cn('size-auto shrink-0 overflow-visible', size === 'strip' && 'text-loader')}
      >
        {cellsOf(columns, seed, rhythm).map(({ index, x, y, cycle, delay }) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={radius}
            fill="currentColor"
            style={dotStyle(cycle, delay)}
            className={cn(rhythm.animation, 'motion-reduce:animate-loader-dot-reduced')}
          />
        ))}
      </svg>
      <span data-slot="loader-label" className={cn(showLabel ? 'text-sm' : 'sr-only')}>
        {label}
      </span>
    </output>
  );
};
