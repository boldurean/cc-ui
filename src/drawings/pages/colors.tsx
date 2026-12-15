import type { ReactNode } from 'react';
import { Drawing, Note, opacity, type Stop, Timeline, Words } from '@/drawings/kit';
import { cn } from 'cn';

// A part asks for a role, and the role picks a step of the palette. The theme changes the step and
// never the part, so the dark drawing shows dark's own steps: the main button is gray 50 there.
// Literal class names, so Tailwind writes every step into the stylesheet.
const palette = [
  'fill-gray-50 fill-gray-100 fill-gray-200 fill-gray-300 fill-gray-400 fill-gray-500 fill-gray-600 fill-gray-700 fill-gray-800 fill-gray-900 fill-gray-950',
  'fill-cobalt-50 fill-cobalt-100 fill-cobalt-200 fill-cobalt-300 fill-cobalt-400 fill-cobalt-500 fill-cobalt-600 fill-cobalt-700 fill-cobalt-800 fill-cobalt-900 fill-cobalt-950',
  'fill-azure-50 fill-azure-100 fill-azure-200 fill-azure-300 fill-azure-400 fill-azure-500 fill-azure-600 fill-azure-700 fill-azure-800 fill-azure-900 fill-azure-950',
].map((steps) => steps.split(' '));

const rows = [46, 112, 178];
const chip = { x: 152, width: 104, height: 24 };
const chipEnd = chip.x + chip.width;
const step = { x: 295, size: 15, pitch: 17, drop: 10 };
const stepLeft = (index: number) => step.x + index * step.pitch;
const stepTop = (row: number) => (rows.at(row) ?? 0) + step.drop;

type Target = { row: number; index: number; name: string };

// From above, straight down into its step. A role that leaves its own row goes around by the gutter.
const pathTo = (from: number, { row, index }: Target) => {
  const y = rows.at(from) ?? 0;
  const middle = stepLeft(index) + step.size / 2;
  return row === from
    ? `M${chipEnd} ${y}H${middle}V${stepTop(row) - 5}`
    : `M${chipEnd} ${y}H${step.x - 18}V${stepTop(row) + step.size / 2}H${stepLeft(index) - 5}`;
};

const Mark = ({ row, index, name }: Target) => (
  <>
    <rect
      x={stepLeft(index) - 3}
      y={stepTop(row) - 3}
      width={step.size + 6}
      height={step.size + 6}
      rx="6"
      strokeWidth="1.5"
      className="stroke-foreground"
    />
    <Note
      x={index === 0 ? step.x : stepLeft(index) + step.size / 2}
      y={stepTop(row) + step.size + 15}
      anchor={index === 0 ? 'start' : 'middle'}
    >
      {name}
    </Note>
  </>
);

const Save = ({ y }: { y: number }) => (
  <>
    <rect x="0" y={y - 16} width="54" height="32" rx="10" className="fill-primary" />
    <Words x={27} y={y} size={14} anchor="middle" className="fill-primary-foreground">
      Save
    </Words>
  </>
);

const FocusedField = ({ y }: { y: number }) => (
  <>
    <rect
      x="1.5"
      y={y - 14.5}
      width="109"
      height="29"
      rx="10"
      strokeWidth="3"
      className="stroke-ring/24"
    />
    <rect
      x="3.5"
      y={y - 12.5}
      width="105"
      height="25"
      rx="8"
      className="fill-background stroke-ring"
    />
    <Words x={14} y={y} size={14} className="font-normal">
      Leeds
    </Words>
    <path d={`M54.5 ${y - 7}v14`} className="stroke-foreground" />
  </>
);

type Chain = {
  key: string;
  role: string;
  part: ReactNode;
  partEnd: number;
  line: string;
  /** The role's own color, for the small drawing. */
  swatch: string;
  light: Target;
  dark: Target;
};

const chains: readonly Chain[] = [
  {
    key: 'text',
    role: '--foreground',
    part: (
      <Words x={0} y={46} size={14}>
        Order 4821 is ready.
      </Words>
    ),
    partEnd: 133,
    line: 'stroke-foreground',
    swatch: 'fill-foreground',
    light: { row: 0, index: 9, name: 'Gray 900' },
    dark: { row: 0, index: 0, name: 'Gray 50' },
  },
  {
    key: 'action',
    role: '--primary',
    part: <Save y={112} />,
    partEnd: 62,
    line: 'stroke-primary',
    swatch: 'fill-primary',
    light: { row: 1, index: 8, name: 'Cobalt 800' },
    dark: { row: 0, index: 0, name: 'Gray 50' },
  },
  {
    key: 'focus',
    role: '--ring',
    part: <FocusedField y={178} />,
    partEnd: 120,
    line: 'stroke-ring',
    swatch: 'fill-ring',
    light: { row: 2, index: 5, name: 'Azure 500' },
    dark: { row: 2, index: 4, name: 'Azure 400' },
  },
];

// Everything shows first. Then each chain takes a turn: its line runs from the part to the role and
// on to the step. The others rest at a strength people can still read, with their lines gray.
const resting = 0.6;
const lead = 1.6;
const turn = 2.8;
const loop = lead + turn * chains.length + 0.4;

const isolate = (at: number, rest: number): Stop[] =>
  opacity(
    [0, 1],
    [lead, 1],
    ...chains.flatMap((_, index) => {
      const start = lead + turn * index;
      const value = index === at ? 1 : rest;
      return [
        [start + 0.3, value],
        [start + turn, value],
      ] as const;
    }),
    [loop, 1]
  );

const run = (at: number, from: number, to: number): Stop[] => {
  const start = lead + turn * at;
  return [
    [0, 'stroke-dashoffset:0'],
    [start, 'stroke-dashoffset:0'],
    [start + 0.01, 'stroke-dashoffset:1'],
    [start + from, 'stroke-dashoffset:1'],
    [start + to, 'stroke-dashoffset:0'],
    [loop, 'stroke-dashoffset:0'],
  ];
};

const tracks = Object.fromEntries(
  chains.flatMap(({ key }, index) => [
    [key, isolate(index, resting)],
    [`${key}-link`, isolate(index, 0)],
    [`${key}-ask`, run(index, 0.2, 0.6)],
    [`${key}-pick`, run(index, 0.7, 1.3)],
    [
      `${key}-step`,
      opacity(
        [0, 1],
        [lead + turn * index, 1],
        [lead + turn * index + 0.01, 0],
        [lead + turn * index + 1.2, 0],
        [lead + turn * index + 1.4, 1],
        [loop, 1]
      ),
    ],
  ])
);

type LineProps = { d: string; link: string; className: string };

const Line = ({ d, link, className }: LineProps) => (
  <>
    <path d={d} className="stroke-draw-faint" />
    <g className={link}>
      <path d={d} pathLength="1" strokeDasharray="1" strokeWidth="1.25" className={className} />
    </g>
  </>
);

const Role = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <>
    <rect
      x={x}
      y={y - chip.height / 2}
      width={chip.width}
      height={chip.height}
      rx="6"
      className="fill-code-chip"
    />
    <Words
      x={x + chip.width / 2}
      y={y}
      size={12}
      anchor="middle"
      className="fill-code-chip-foreground font-mono font-normal"
    >
      {children}
    </Words>
  </>
);

export const Hero = () => (
  <Drawing width={480} height={224}>
    <Timeline name="colors" loop={loop} tracks={tracks} />
    <Note x={0} y={11}>
      Part
    </Note>
    <Note x={chip.x + chip.width / 2} y={11} anchor="middle">
      Role
    </Note>
    <Note x={step.x} y={11}>
      Palette
    </Note>
    {palette.map((steps, row) =>
      steps.map((fill, index) => (
        <rect
          key={fill}
          x={stepLeft(index)}
          y={stepTop(row)}
          width={step.size}
          height={step.size}
          rx="3.5"
          strokeWidth="1"
          className={cn('stroke-border', fill)}
        />
      ))
    )}
    <g className="hidden dark:inline">
      <Note x={step.x} y={stepTop(1) + step.size + 15}>
        Cobalt
      </Note>
    </g>
    {chains.map(({ key, role, part, partEnd, line, light, dark }, index) => {
      const y = rows.at(index) ?? 0;
      return (
        <g key={key} className={`colors-${key}`}>
          {part}
          <Line
            link={`colors-${key}-link`}
            d={`M${partEnd} ${y}H${chip.x}`}
            className={cn(line, `colors-${key}-ask`)}
          />
          <Role x={chip.x} y={y}>
            {role}
          </Role>
          <g className="dark:hidden">
            <Line
              link={`colors-${key}-link`}
              d={pathTo(index, light)}
              className={cn(line, `colors-${key}-pick`)}
            />
            <g className={`colors-${key}-link`}>
              <g className={`colors-${key}-step`}>
                <Mark {...light} />
              </g>
            </g>
          </g>
          <g className="hidden dark:inline">
            <Line
              link={`colors-${key}-link`}
              d={pathTo(index, dark)}
              className={cn(line, `colors-${key}-pick`)}
            />
            <g className={`colors-${key}-link`}>
              <g className={`colors-${key}-step`}>
                <Mark {...dark} />
              </g>
            </g>
          </g>
        </g>
      );
    })}
  </Drawing>
);

// On a phone the palette would be too small to read, so each role ends in its own color.
const smallChip = 170;
const swatch = { x: 308, size: 28 };

export const Compact = () => (
  <Drawing width={336} height={152}>
    <Timeline name="colors" loop={loop} tracks={tracks} />
    <g transform="translate(0 -36)">
      {chains.map(({ key, role, part, partEnd, line, swatch: fill }, index) => {
        const y = rows.at(index) ?? 0;
        return (
          <g key={key} transform={`translate(0 ${(1 - index) * 12})`}>
            <g className={`colors-${key}`}>
              {part}
              <Line
                link={`colors-${key}-link`}
                d={`M${partEnd} ${y}H${smallChip}`}
                className={cn(line, `colors-${key}-ask`)}
              />
              <Role x={smallChip} y={y}>
                {role}
              </Role>
              <Line
                link={`colors-${key}-link`}
                d={`M${smallChip + chip.width} ${y}H${swatch.x - 6}`}
                className={cn(line, `colors-${key}-pick`)}
              />
            </g>
            {/* The color itself never fades, or it would be another color. */}
            <rect
              x={swatch.x}
              y={y - swatch.size / 2}
              width={swatch.size}
              height={swatch.size}
              rx="7"
              className={cn(fill, `colors-${key}-step`)}
            />
          </g>
        );
      })}
    </g>
  </Drawing>
);
