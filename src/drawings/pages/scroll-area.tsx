import { beat, box, middleOf, path, soft, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const names = [
  'Patch cable',
  'SSD',
  'Docking station',
  'Monitor',
  'Headset',
  'Keyboard',
  'Webcam',
  'Router',
  'Rack shelf',
  'Power supply',
];
const row = 22;
const seen = 4;
const share = seen / names.length;
const lamp: Spot = { x: 36, y: 128 };
const list = { x: 296, y: 18, w: 148, h: names.length * row, r: 12 };
const sight = seen * row;
const wide = { track: 20, thumb: 14 };
const letter = 5.2;

const stops = [
  { at: 1, takes: 1.1, rows: 3 },
  { at: 3.2, takes: 1.1, rows: 3 },
  { at: 5.3, takes: 1.4, rows: -6 },
];
const scrolledAt = (time: number) =>
  row * stops.reduce((sum, { at, takes, rows }) => sum + rows * beat(time, at, takes), 0);

const onTrack = (y: number) => middleOf(lamp, { x: list.x, y }, share);
const pill = (from: Spot, to: Spot, w: number) =>
  box({ x: from.x - w / 2, y: from.y, w, h: to.y - from.y, r: w / 2 });

const Rows = ({ top }: { top: number }) =>
  names.map((name, index) => {
    const y = list.y + (index + 0.5) * row;
    const depth = Math.min(y - top, top + sight - y);
    return (
      <g key={name}>
        <Ink
          as="detail"
          d={`M${list.x + 18} ${y}h${name.length * letter}`}
          opacity={0.8 * (1 - soft(depth, -9, -2))}
        />
        <Label anchor="start" opacity={soft(depth, 5, 10)} x={list.x + 18} y={y}>
          {name}
        </Label>
      </g>
    );
  });

const Light = ({ top }: { top: number }) => {
  const [from, to] = [
    { x: list.x, y: top },
    { x: list.x, y: top + sight },
  ];
  const middle = middleOf(from, to);
  const right = list.x + list.w;
  const view = `M${from.x} ${from.y}H${right - 8}a8 8 0 0 1 8 8V${to.y - 8}a8 8 0 0 1 -8 8H${to.x}z`;
  return (
    <>
      <Tint d={`${path([from, lamp, to])}z`} opacity={1.4} />
      <Tint d={view} opacity={1.4} />
      <Ink as="detail" d={path([from, lamp, to])} />
      <Ink d={view} />
      <Label quiet {...middleOf(lamp, middle, share + 0.12)}>
        40%
      </Label>
      <Label anchor="end" quiet x={right - 14} y={middle.y}>
        40%
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.4,
  still: 2.6,
  compact: { x: 24, y: 10, width: 432, height: 236 },
  draw: (time) => {
    const top = list.y + scrolledAt(time);
    const [start, end] = [
      { x: list.x, y: list.y },
      { x: list.x, y: list.y + list.h },
    ];

    return (
      <>
        <Ink as="guide" d={path([start, lamp, end])} />
        <Ink as="hidden" d={box(list)} />
        <Light top={top} />
        <Rows top={top} />
        <Ink as="detail" d={pill(onTrack(start.y), onTrack(end.y), wide.track)} />
        <Solid d={pill(onTrack(top), onTrack(top + sight), wide.thumb)} />
        <Joint {...lamp} r={6} />
        <Dot {...lamp} />
      </>
    );
  },
});
