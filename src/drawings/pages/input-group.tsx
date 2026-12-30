import {
  beat,
  type Box,
  box,
  cornersOf,
  journey,
  middleOf,
  part,
  path,
  soft,
  type Spot,
  swing,
  trip,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const center = 240;
const [top, tall, radius] = [150, 52, 12];
const middle = top + tall / 2;
const prefix = { x: 73, w: 84 };
const control = { x: 157, w: 190 };
const copy = { x: 347, w: 60 };
const gap = 20;

const [thick, pitch] = [6, 8];
const head: Box = { x: center - 12, y: top - 20, w: 24, h: 20, r: 4 };
const tail = { half: 4, short: 30 };

const pulls = [0.5, 1.4];
const [merges, splits, loosens] = [2.3, 5.7, 6.1];
const [focuses, runs, leaves] = [3.1, 1, 5.4];

const gapAt = (time: number) =>
  gap * (1 - pulls.reduce((sum, at) => sum + beat(time, at, 0.6) / 2, 0) + beat(time, loosens, 1));
const tipAt = (open: number) => head.y - tail.short - 4 * (gap - open);
const partBox = (x: number, w: number): Box => ({ x, y: top, w, h: tall, r: radius });

const comb = (from: number, to: number, shift: number) => {
  const first = from + ((((shift - from) % pitch) + pitch) % pitch);
  return Array.from(
    { length: Math.ceil((to - first) / pitch) },
    (_, index) => first + index * pitch
  );
};

const ribsOf = ({ x, y, w, h, r }: Box, tip: number) =>
  [
    ...comb(center, x + w - r, center).map((at) => `M${at} ${y}v${-thick}`),
    ...comb(y + r, y + h - r, -w / 2).map((at) => `M${x + w} ${at}h${thick}`),
    ...comb(x + r, x + w - r, w).map((at) => `M${at} ${y + h}v${thick}`),
    ...comb(y + r, y + h - r, 1.5 * w).map((at) => `M${x} ${at}h${-thick}`),
    ...comb(x + r, center, -2 * w).map((at) => `M${at} ${y}v${-thick}`),
    ...comb(tip + pitch, head.y, tip).map((at) => `M${center - tail.half} ${at}h${2 * tail.half}`),
  ].join('');

const routeTo = (stops: readonly Spot[], far: number) =>
  stops.reduce<{ spots: Spot[]; rest: number }>(
    ({ spots, rest }, stop) => {
      const last = spots.at(-1) ?? stop;
      const length = Math.hypot(stop.x - last.x, stop.y - last.y);
      const share = length > 0 ? Math.min(1, Math.max(0, rest) / length) : 0;
      return { spots: [...spots, middleOf(last, stop, share)], rest: rest - length };
    },
    { spots: [], rest: far }
  ).spots;

const sweep = (around: Box, share: number) => {
  const { x, y, w, h } = around;
  const start = { x: x + w / 2, y };
  const corners = cornersOf(around);
  const stops = [start, ...corners.slice(1), ...corners.slice(0, 1), start];
  return `${path([{ x: x + w / 2, y: y + h / 2 }, ...routeTo(stops, share * 2 * (w + h))])}z`;
};

type StrapProps = { id: string; frame: Box; tip: number; ring: number; glow: number };

const Strap = ({ id, frame, tip, ring, glow }: StrapProps) => {
  const { x, y, w, h, r } = frame;
  const outside: Box = {
    x: x - thick,
    y: y - thick,
    w: w + 2 * thick,
    h: h + 2 * thick,
    r: r + thick,
  };
  return (
    <>
      <Clip id={`${id}-strap`} d={box(outside) + box(frame)} />
      <g clipPath={`url(#${id}-strap)`}>
        <Tint d={sweep(outside, ring)} opacity={4 * glow} />
      </g>
      <Ink as="guide" d={ribsOf(frame, tip)} opacity={1.4} />
      <Ink d={box(outside) + box(frame)} />
      <Ink d={`M${center - tail.half} ${head.y}V${tip + 6}l3 -6h2l3 6V${head.y}`} />
      <Solid d={box(head)} />
    </>
  );
};

const Parts = ({ id, open, merged }: { id: string; open: number; merged: number }) => {
  const door = (tall / 2 + 1) * (1 - merged);
  const icon = { x: copy.x + open + copy.w / 2, y: middle };
  const shapes = [
    partBox(prefix.x - open, prefix.w),
    partBox(control.x, control.w),
    partBox(copy.x + open, copy.w),
  ];
  return (
    <>
      <Clip
        id={`${id}-doors`}
        d={`M0 ${top - 1}H480v${door}H0zM0 ${top + tall + 1}H480v${-door}H0z`}
      />
      <Ink clip={`${id}-doors`} d={shapes.map(box).join('')} />
      <Ink
        as="hidden"
        d={`M${control.x} ${top + 6}v${tall - 12}M${copy.x} ${top + 6}v${tall - 12}`}
        opacity={merged}
      />
      <Label opacity={0.7} x={prefix.x - open + prefix.w / 2} y={middle}>
        https://
      </Label>
      <Label anchor="start" x={control.x + 14} y={middle}>
        rack-a4.local
      </Label>
      <Ink d={box({ x: icon.x - 3, y: icon.y - 3, w: 11, h: 11, r: 3 })} />
      <Solid d={box({ x: icon.x - 8, y: icon.y - 8, w: 11, h: 11, r: 3 })} />
    </>
  );
};

const pointerAt = (time: number) =>
  journey(time, { x: center, y: tipAt(gap) + 9 }, [
    { at: 1.1, takes: 0.6, x: center, y: tipAt(gap / 2) + 9 },
    { at: 2, takes: 0.6, x: center, y: tipAt(0) + 9 },
    { at: focuses, takes: 0.7, x: center + 48, y: middle + 8 },
    { at: 7.5, takes: 0.9, x: center, y: tipAt(gap) + 9 },
  ]);

export const { Hero, Compact } = makePlan({
  loop: 7.6,
  still: 4.6,
  compact: { x: 38, y: 8, width: 404, height: 208 },
  draw: (time, id) => {
    const open = gapAt(time);
    const merged = trip(time, merges, splits, 0.4);
    const focus = soft(time, focuses, focuses + 0.15) * (1 - soft(time, leaves, leaves + 0.3));
    const ring = swing(part(time, focuses, focuses + runs));
    const frame = partBox(prefix.x - open, prefix.w + control.w + copy.w + 2 * open);
    const pointer = pointerAt(time);

    return (
      <>
        <Strap frame={frame} glow={focus} id={id} ring={ring} tip={tipAt(open)} />
        <Parts id={id} merged={merged} open={open} />
        <Ink d={`M${control.x + 86} ${middle - 10}v20`} opacity={focus} />
        <Joint {...pointer} r={7} />
        <Pointer press={soft(time, focuses, focuses + 0.5)} {...pointer} />
        <Label note x={center} y={235}>
          One frame holds all three
        </Label>
      </>
    );
  },
});
