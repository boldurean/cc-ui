import type { ReactNode } from 'react';
import { cn } from 'cn';

// The parts every header drawing is built from. A drawing shows a component in its real theme colors
// on the page's own ground. What explains it, the measures and notes, stays thin and gray. Colors
// come from tokens only, so one drawing serves light and dark.

type DrawingProps = { width: number; height: number; className?: string; children: ReactNode };

export const Drawing = ({ width, height, className, children }: DrawingProps) => (
  <svg
    aria-hidden="true"
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    strokeLinejoin="round"
    className={cn('h-auto w-full overflow-visible font-sans', className)}
  >
    {children}
  </svg>
);

/** The baseline that centers capitals of this size on a line. */
export const baseline = (center: number, size: number) => center + size * 0.364;

type WordsProps = {
  x: number;
  /** The middle of the line, not its baseline. */
  y: number;
  size: number;
  anchor?: 'start' | 'middle' | 'end';
  className?: string;
  children: ReactNode;
};

/** Text people read in the product, drawn to scale with its part. */
export const Words = ({ x, y, size, anchor = 'start', className, children }: WordsProps) => (
  <text
    x={x}
    y={baseline(y, size)}
    fontSize={size}
    textAnchor={anchor}
    className={cn('fill-foreground font-medium tabular-nums', className)}
  >
    {children}
  </text>
);

const noteSize = 12;

/** A word about the drawing, not from the product. */
export const Note = (props: Omit<WordsProps, 'size'>) => (
  <Words
    size={noteSize}
    {...props}
    className={cn('fill-muted-foreground font-normal', props.className)}
  />
);

type MeasureProps = {
  from: number;
  to: number;
  /** Where the line runs. */
  at: number;
  /** Where its two witness lines start, next to the part. */
  foot: number;
  label: string;
};

/** A width, with its number set into the line. */
export const Measure = ({ from, to, at, foot, label }: MeasureProps) => {
  const middle = (from + to) / 2;
  const gap = label.length * 3.6 + 4;
  const end = at + (foot > at ? -6 : 6);

  return (
    <g>
      <path d={`M${from} ${foot}V${end}M${to} ${foot}V${end}`} className="stroke-draw-faint" />
      <path
        d={`M${from} ${at}H${middle - gap}M${middle + gap} ${at}H${to}M${from - 4} ${at + 4}l8 -8M${to - 4} ${at + 4}l8 -8`}
        className="stroke-draw-line"
      />
      <Note x={middle} y={at} anchor="middle">
        {label}
      </Note>
    </g>
  );
};

type LeaderProps = { d: string };

/** A thin line from a note to the thing it names. */
export const Leader = ({ d }: LeaderProps) => <path d={d} className="stroke-draw-line" />;

/** A moment in the loop: the second, and the CSS that holds then. */
export type Stop = readonly [second: number, css: string];
export type Tracks = Readonly<Record<string, readonly Stop[]>>;

export const opacity = (...stops: readonly (readonly [second: number, value: number])[]): Stop[] =>
  stops.map(([second, value]) => [second, `opacity:${value}`]);

const percent = (second: number, loop: number) => `${Number(((second / loop) * 100).toFixed(2))}%`;

// Each track is one class, `name-track`. Its first stop is also the still, so the first frame is
// complete, and with reduced motion it is the only one.
export const timelineCss = (name: string, loop: number, tracks: Tracks) =>
  Object.entries(tracks)
    .map(([track, stops]) => {
      const id = `${name}-${track}`;
      const still = stops.at(0)?.[1] ?? '';
      const frames = stops.map(([second, css]) => `${percent(second, loop)}{${css}}`).join('');
      return [
        `@keyframes ${id}{${frames}}`,
        `.${id}{${still};animation:${id} ${loop}s cubic-bezier(.4,0,.2,1) infinite}`,
        `@media (prefers-reduced-motion:reduce){.${id}{animation:none}}`,
      ].join('');
    })
    .join('');

type TimelineProps = { name: string; loop: number; tracks: Tracks };

export const Timeline = ({ name, loop, tracks }: TimelineProps) => (
  <style>{timelineCss(name, loop, tracks)}</style>
);
