import { around, arrow, beat, type Box, box, mix, rod, soft, type Spot } from '@/drawings/geometry';
import { Clip, Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const track: Box = { x: 36, y: 46, w: 400, h: 40, r: 10 };
const end = track.x + track.w;
const root = track.y + track.h;
const teeth = 10;
const pitch = track.w / teeth;
const depth = 17;
const rake = 12;
const labels = 120;

const first = 6;
const strokes = [0.6, 1.8, 3, 4.2];
const pushes = 0.62;
const returns = 0.5;
const done = 6.1;
const starts = done + 0.4;
const loop = 8;

type Pawl = { pivot: Spot; reach: number };

const tipOf = ({ pivot, reach }: Pawl, low: number): Spot => ({
  x: pivot.x + Math.sqrt(reach ** 2 - (pivot.y - root - low) ** 2),
  y: root + low,
});

const holder: Pawl = { pivot: { x: track.x + 3 * pitch - 56, y: root + 42 }, reach: 70 };
const pushed = track.x + (first - 1) * pitch;
const lever = { arm: 106, leans: 0.2, floor: 234 };
const fingerAt = (base: Spot, lean: number): Pawl => ({
  pivot: around(base, lever.arm, lean - Math.PI / 2),
  reach: holder.reach,
});
const farthest = tipOf(fingerAt({ x: 0, y: lever.floor }, lever.leans), 0).x;
const base: Spot = { x: pushed + pitch - farthest, y: lever.floor };

const feederAt = (time: number) => {
  const share = strokes.reduce(
    (sum, at) => sum + beat(time, at, pushes) - beat(time, at + pushes + 0.08, returns),
    0
  );
  return fingerAt(base, mix(-lever.leans, lever.leans, share));
};

const shiftAt = (time: number) => {
  if (time > starts) return first * pitch * beat(time, starts, 1.1);
  const begun = strokes.findLast((at) => at <= time);
  if (begun === undefined) return first * pitch;
  const before = first + strokes.indexOf(begun);
  if (time > begun + pushes) return (before + 1) * pitch;
  return before * pitch + Math.max(0, tipOf(feederAt(time), 0).x - pushed);
};

const lowOf = (pawl: Pawl, shift: number) => {
  const edge = track.x + shift;
  if (tipOf(pawl, 0).x >= edge) return 0;
  const notch = edge + pitch * Math.ceil((tipOf(pawl, depth).x - rake - edge) / pitch);
  const slope = (pitch - rake) / depth;
  const [across, up] = [notch - pawl.pivot.x, root - pawl.pivot.y];
  const half = (slope * across - up) / (slope ** 2 + 1);
  const rest = (across ** 2 + up ** 2 - pawl.reach ** 2) / (slope ** 2 + 1);
  const low = half - Math.sqrt(Math.max(0, half ** 2 - rest));
  return Math.min(depth, Math.max(0, low));
};

const springsUp = (lowAt: (time: number) => number, time: number) =>
  Math.max(...[0, 1, 2, 3, 4, 5].map((ago) => lowAt(time - ago * 0.016) - depth * (ago / 5) ** 2));

const outlineOf = (pawl: Pawl, low: number, r = 7) => {
  const { pivot, reach } = pawl;
  const tip = tipOf(pawl, low);
  const heading = Math.atan2(tip.y - pivot.y, tip.x - pivot.x);
  const half = Math.acos(r / reach);
  const [from, to] = [around(pivot, r, heading - half), around(pivot, r, heading + half)];
  return `M${to.x} ${to.y}A${r} ${r} 0 1 1 ${from.x} ${from.y}L${tip.x} ${tip.y}z`;
};

const repeated = (count: number, draw: (index: number) => string) =>
  Array.from({ length: count }, (_, index) => draw(index)).join('');

const rackAt = (front: number) =>
  `M${front} ${root}${repeated(teeth, () => `l${rake - pitch} ${depth}l${-rake} ${-depth}`)}`;

const Ground = ({ x, y }: Spot) => (
  <>
    <Ink d={`M${x - 14} ${y}h28`} />
    <Ink as="detail" d={repeated(5, (index) => `M${x - 9 + index * 5.5} ${y}l-6 6`)} />
  </>
);

const Bar = ({ id, shift }: { id: string; shift: number }) => {
  const front = track.x + shift;
  const out = shift % pitch;
  const cut = depth * Math.min(out / (pitch - rake), (pitch - out) / rake);
  return (
    <>
      <Clip id={`${id}-done`} d={`M${track.x - 2} ${track.y - 2}H${front}V${root + 2}H20z`} />
      <Clip id={`${id}-rack`} d={`M${track.x} ${root - 1}H${end + 1}v${depth + 3}H${track.x}z`} />
      <Ink clip={`${id}-done`} d={box(track)} />
      <g clipPath={`url(#${id}-track)`}>
        <Tint d={box({ ...track, w: shift, r: 0 })} opacity={2} />
        <Ink d={`M${front} ${track.y}V${root}`} />
      </g>
      <Ink clip={`${id}-rack`} d={rackAt(front)} />
      <Ink d={`M${track.x} ${root}v${cut}`} />
    </>
  );
};

const Frame = ({ id }: { id: string }) => (
  <>
    <Clip id={`${id}-track`} d={box(track)} />
    <Ink as="detail" d={box(track)} />
    <Ink d={`M${end} ${track.y - 6}V${root + depth + 6}`} />
    <Ink as="detail" d={repeated(10, (index) => `M${end} ${track.y + 1 + index * 7}l7 -7`)} />
  </>
);

const Ways = () => (
  <>
    <Ink as="transfer" d="M296 132H346M302 192H346" />
    <Ink
      d={
        arrow({ x: 350, y: 132 }, 0) +
        arrow({ x: 350, y: 192 }, 0) +
        arrow({ x: 296, y: 192 }, Math.PI)
      }
    />
    <Label anchor="start" quiet x={360} y={132}>
      Only forward
    </Label>
    <Label anchor="start" quiet x={360} y={192}>
      Back and forth
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.74,
  compact: { x: 28, y: 36, width: 424, height: 212 },
  draw: (time, id) => {
    const shift = shiftAt(time);
    const feeder = feederAt(time);
    const holds = springsUp((at) => lowOf(holder, shiftAt(at)), time);
    const feeds = springsUp((at) => lowOf(feederAt(at), shiftAt(at)), time);
    const count = Math.floor((shift / track.w) * labels + 0.01);

    return (
      <>
        <Frame id={id} />
        <g opacity={1 - soft(time, done, starts) + soft(time, starts, starts + 0.1)}>
          <Bar id={id} shift={shift} />
        </g>
        <Ways />
        <Ground x={base.x} y={base.y + 6} />
        <Ink d={rod(base, feeder.pivot, 6)} />
        <Dot {...base} />
        <Solid d={outlineOf(feeder, feeds)} />
        <Dot {...feeder.pivot} />
        <Ground x={holder.pivot.x} y={holder.pivot.y + 7} />
        <Solid d={outlineOf(holder, holds)} />
        <Dot {...holder.pivot} />
        <Label anchor="start" x={track.x} y={26}>
          {count === labels ? 'Labels printed' : 'Printing labels'}
        </Label>
        <Label anchor="end" x={end} y={26}>
          {`${count} of ${labels}`}
        </Label>
      </>
    );
  },
});
