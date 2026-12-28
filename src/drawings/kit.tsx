import type { ReactNode } from 'react';
import { cn } from 'cn';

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

export const baseline = (center: number, size: number) => center + size * 0.364;

type WordsProps = {
  x: number;
  y: number;
  size: number;
  anchor?: 'start' | 'middle' | 'end';
  className?: string;
  children: ReactNode;
};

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
  at: number;
  foot: number;
  label: string;
};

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

export const Leader = ({ d }: LeaderProps) => <path d={d} className="stroke-draw-line" />;

export type Stop = readonly [second: number, css: string];
export type Tracks = Readonly<Record<string, readonly Stop[]>>;

export const opacity = (...stops: readonly (readonly [second: number, value: number])[]): Stop[] =>
  stops.map(([second, value]) => [second, `opacity:${value}`]);

const percent = (second: number, loop: number) => `${Number(((second / loop) * 100).toFixed(2))}%`;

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

export const shown = (loop: number, from: number, to: number): Stop[] =>
  from <= 0
    ? opacity([0, 1], [to, 1], [to + fadeTime, 0], [loop - fadeTime, 0], [loop, 1])
    : opacity([0, 0], [from, 0], [from + fadeTime, 1], [to, 1], [to + fadeTime, 0], [loop, 0]);

export const hidden = (loop: number, from: number, to: number): Stop[] =>
  opacity([0, 1], [from, 1], [from + fadeTime, 0], [to, 0], [to + fadeTime, 1], [loop, 1]);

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
  width: number;
  height: number;
  scale?: number;
  top?: number;
  part: ReactNode | ((id: string) => ReactNode);
  notes?: (place: Place) => ReactNode;
};

const sheet = { width: 480, height: 224, phone: 336 };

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
