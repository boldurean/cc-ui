import {
  areaOf,
  around,
  beat,
  type Box,
  box,
  mix,
  path,
  slants,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const frame: Box = { x: 36, y: 10, w: 408, h: 124, r: 18 };
const floor = frame.y + frame.h;
const inner = { x: frame.x + 5, y: frame.y + 5, end: frame.x + frame.w - 5, h: 114, r: 13 };
const half = 7;
const [smallest, usual, largest] = [124, 200, 268];
const parts = [
  { name: 'Docking station', length: 58 },
  { name: 'Patch cable', length: 42 },
  { name: 'Power supply', length: 50 },
];
const letter = 5.6;
const textLength = 640;

const band = floor + 20;
const roller = 6;
const core = 4.5;
const thick = 8.5;
const spare = 44;
const clamp = { w: 18, h: 12, r: 3 };
const stopAt = (x: number): Box => ({ x, y: floor, w: 8, h: 25, r: 0 });
const stops = [stopAt(smallest - clamp.w / 2 - 8), stopAt(largest + clamp.w / 2)];
const stopShapes = stops.map(box).join('');
const stopLines = stops.map((stop) => slants(areaOf(stop), 5)).join('');
const reels = [
  { side: -1, center: { x: 98, y: 210 }, guide: { x: 44, y: band + roller } },
  { side: 1, center: { x: 382, y: 210 }, guide: { x: 436, y: band + roller } },
];

const handleAt = (time: number) =>
  usual +
  (largest - usual) * beat(time, 0.7, 1.2) +
  (smallest - largest) * beat(time, 3, 1.6) +
  (usual - smallest) * beat(time, 5.7, 1.1);

const shortened = (name: string, room: number) =>
  name.length * letter <= room
    ? name
    : `${name.slice(0, Math.floor(room / letter) - 1).trimEnd()}…`;

const List = ({ end }: { end: number }) => (
  <>
    <Solid d={box({ ...inner, w: end - inner.x })} />
    {parts.map(({ name, length }, index) => {
      const y = inner.y + 24 + index * 32;
      return (
        <g key={name}>
          <Label anchor="start" x={inner.x + 14} y={y}>
            {shortened(name, end - inner.x - 28)}
          </Label>
          <Ink as="detail" d={`M${end - 14} ${y}h${-length}`} opacity={soft(end, 205, 235)} />
        </g>
      );
    })}
  </>
);

const Content = ({ from }: { from: number }) => {
  const room = inner.end - from - 32;
  const lines = Array.from({ length: Math.ceil(textLength / room) }, (_, index) => ({
    y: inner.y + 46 + index * 12,
    length: Math.min(room, textLength - index * room),
  }));
  return (
    <>
      <Solid d={box({ ...inner, x: from, w: inner.end - from })} />
      <Label anchor="start" x={from + 16} y={inner.y + 24}>
        PO-48213
      </Label>
      <Ink as="detail" d={lines.map(({ y, length }) => `M${from + 16} ${y}h${length}`).join('')} />
    </>
  );
};

type ReelProps = { side: number; center: Spot; guide: Spot; length: number };

const Reel = ({ side, center, guide, length }: ReelProps) => {
  const radius = Math.sqrt(core ** 2 + (length * thick) / Math.PI);
  const [dx, dy] = [center.x - guide.x, center.y - guide.y];
  const leaves = Math.atan2(dy, dx) - side * Math.acos((roller - radius) / Math.hypot(dx, dy));
  const turned = (2 * Math.PI * (radius - core)) / thick;
  const coil = Array.from({ length: 73 }, (_, index) =>
    around(center, mix(radius, core, index / 72), leaves + (side * turned * index) / 72)
  );
  return (
    <>
      <Ink d={path([around(guide, roller, leaves), ...coil])} />
      <Joint {...guide} r={roller} />
      <Joint {...center} r={core} />
      <Dot {...guide} />
      <Dot {...center} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.4,
  still: 2.4,
  compact: { x: 28, y: 2, width: 424, height: 242 },
  draw: (time, id) => {
    const handle = handleAt(time);
    const [given, kept] = [handle - smallest, largest - handle];

    return (
      <>
        <Tint d={box(frame)} opacity={2} />
        <Ink d={box(frame)} />
        <List end={handle - half} />
        <Content from={handle + half} />
        <Clip id={`${id}-stops`} d={stopShapes} />
        <Ink as="detail" clip={`${id}-stops`} d={stopLines} />
        <Ink d={stopShapes} />
        <Ink
          d={`M${handle} ${frame.y + 48}V${band}M${reels.map(({ guide }) => `${guide.x} ${band}`).join('L')}`}
        />
        <Solid d={box({ x: handle - 2.5, y: frame.y + 48, w: 5, h: 28, r: 2.5 })} />
        {reels.map((reel) => (
          <Reel {...reel} key={reel.side} length={spare + (reel.side < 0 ? kept : given)} />
        ))}
        <Solid d={box({ ...clamp, x: handle - clamp.w / 2, y: band - clamp.h / 2 })} />
        <Label quiet x={240} y={212}>
          One gives, the other takes
        </Label>
      </>
    );
  },
});
