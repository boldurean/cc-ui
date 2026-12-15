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
  /** Left empty when the number does not fit and stands beside the line. */
  label: string;
};

/** A width, with its number set into the line. */
export const Measure = ({ from, to, at, foot, label }: MeasureProps) => {
  const middle = (from + to) / 2;
  const gap = label.length * 3.6 + 4;
  const end = at + (foot > at ? -6 : 6);
  const line = label
    ? `M${from} ${at}H${middle - gap}M${middle + gap} ${at}H${to}`
    : `M${from} ${at}H${to}`;

  return (
    <g>
      <path d={`M${from} ${foot}V${end}M${to} ${foot}V${end}`} className="stroke-draw-faint" />
      <path
        d={`${line}M${from - 4} ${at + 4}l8 -8M${to - 4} ${at + 4}l8 -8`}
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

const fadeTime = 0.15;

/** Seen from one second to another, gone for the rest of the loop. From 0 it is part of the still. */
export const shown = (loop: number, from: number, to: number): Stop[] =>
  from <= 0
    ? opacity([0, 1], [to, 1], [to + fadeTime, 0], [loop - fadeTime, 0], [loop, 1])
    : opacity([0, 0], [from, 0], [from + fadeTime, 1], [to, 1], [to + fadeTime, 0], [loop, 0]);

/** Seen all the time except between two seconds. */
export const hidden = (loop: number, from: number, to: number): Stop[] =>
  opacity([0, 1], [from, 1], [from + fadeTime, 0], [to, 0], [to + fadeTime, 1], [loop, 1]);

/** A press: it lands, holds for a moment and lifts. */
export const pressed = (loop: number, ...seconds: readonly number[]): Stop[] =>
  opacity(
    [0, 0],
    ...seconds.flatMap(
      (second) =>
        [
          [second - 0.45, 0],
          [second - 0.25, 1],
          [second + 0.1, 1],
          [second + 0.3, 0],
        ] as const
    ),
    [loop, 0]
  );

/** Moves between places: hold each until its second, then take `time` to reach the next. */
export const moves = (
  loop: number,
  time: number,
  ...places: readonly (readonly [until: number, transform: string])[]
): Stop[] => {
  const first = places.at(0)?.[1] ?? '';
  return [
    [0, `transform:${first}`],
    ...places.flatMap(([until, place], index): Stop[] => [
      [until, `transform:${place}`],
      [Math.min(until + time, loop), `transform:${places.at(index + 1)?.[1] ?? first}`],
    ]),
    [loop, `transform:${first}`],
  ];
};

export const across = (x: number, y = 0) => `translate(${x}px,${y}px)`;

type Place = { x: (real: number) => number; y: (real: number) => number; scale: number };

type Spec = {
  name: string;
  loop: number;
  tracks: Tracks;
  /** The size of the part in real px. At most 340 wide, so a phone shows it at its own size. */
  width: number;
  height: number;
  /** How many times larger the hero draws it. */
  scale?: number;
  /** Where the part starts in the hero. Centered when left out. */
  top?: number;
  part: ReactNode | ((id: string) => ReactNode);
  /** Measures and notes, in the hero only. */
  notes?: (place: Place) => ReactNode;
};

const sheet = { width: 480, height: 224, phone: 336 };

// One part, drawn in real px, makes both sizes: the hero enlarges it and adds the notes, the phone
// shows it alone.
export const makeDrawing = ({
  name,
  loop,
  tracks,
  width,
  height,
  scale = 1.3,
  top,
  part,
  notes,
}: Spec) => {
  const partFor = (size: string) => (typeof part === 'function' ? part(`${name}-${size}`) : part);
  const left = sheet.width - width * scale - 1;
  const start = top ?? (sheet.height - height * scale) / 2;
  const place: Place = {
    x: (real) => left + real * scale,
    y: (real) => start + real * scale,
    scale,
  };
  // A part drawn larger than life stays large on the phone, the rest keeps close to its real size.
  const small = Math.min((sheet.phone - 2) / width, scale > 2 ? scale : 1.25);

  const Hero = () => (
    <Drawing width={sheet.width} height={sheet.height}>
      <Timeline name={name} loop={loop} tracks={tracks} />
      <g transform={`translate(${left} ${start}) scale(${scale})`}>{partFor('hero')}</g>
      {notes?.(place)}
    </Drawing>
  );

  const Compact = () => (
    <Drawing width={sheet.phone} height={height * small + 4}>
      <Timeline name={name} loop={loop} tracks={tracks} />
      <g transform={`translate(1 2) scale(${small})`}>{partFor('compact')}</g>
    </Drawing>
  );

  return { Hero, Compact };
};
