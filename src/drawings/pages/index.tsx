import type { ReactNode } from 'react';
import { type Light, lights, places } from '@/components/docs/brand-mark';
import {
  areaOf,
  type Box,
  box,
  lineBetween,
  mix,
  slants,
  soft,
  type Spot,
  trip,
} from '@/drawings/geometry';
import { Clip, Dot, Ink, Label, makePlan, Solid, Tint, Words } from '@/drawings/plan';

const tileAt = (x: number, y: number, size: number): Box => ({
  x,
  y,
  w: size,
  h: size,
  r: size * 0.26,
});
const large = tileAt(108, 38, 168);
const small = tileAt(366, 110, 24);
const share = { edge: 5 / 56, pitch: 12 / 56, cell: 10 / 56 };

const cellIn = (tile: Box, { x, y }: Spot): Box => {
  const size = tile.w * share.cell;
  return {
    x: tile.x + tile.w * (share.edge + x * share.pitch),
    y: tile.y + tile.w * (share.edge + y * share.pitch),
    w: size,
    h: size,
    r: size / 4,
  };
};
const centerOf = ({ x, y, w, h }: Box): Spot => ({ x: x + w / 2, y: y + h / 2 });
const cornerOf = ({ x, y, w, h }: Box, isLow: boolean): Spot => ({
  x: x + w,
  y: isLow ? y + h : y,
});

const signsAt = (time: number) => 1 - soft(time, 0.9, 1.3) + soft(time, 5.5, 6);
const stepsAt = (time: number) => trip(time, 1.3, 4.7, 0.7);
const rowsAt = (time: number) => trip(time, 2.1, 3.9, 0.6);

const spotOf = ({ step: [right, down], x, y }: Light, time: number): Spot => {
  const slide = y + down === 1 ? -0.5 : 0.5;
  return { x: x + right * stepsAt(time) + slide * rowsAt(time), y: y + down * stepsAt(time) };
};

const lightAt = (light: Light, time: number): Box => {
  const cell = cellIn(large, spotOf(light, time));
  const { x, y } = centerOf(cell);
  const size = cell.w * mix(1, 0.62, rowsAt(time));
  const round = light.part === 'radio' ? Math.max(rowsAt(time), signsAt(time)) : rowsAt(time);
  return { x: x - size / 2, y: y - size / 2, w: size, h: size, r: size * mix(0.25, 0.5, round) };
};

const dots = [-3.6, 3.6].flatMap((y) => [-7, 0, 7].map((x) => ({ x, y })));

const signs: Record<Light['part'], (at: Spot) => ReactNode> = {
  button: ({ x, y }) => <Ink d={`M${x} ${y - 7}v14M${x - 7} ${y}h14`} />,
  loader: ({ x, y }) =>
    dots.map((dot) => <Dot key={`${dot.x} ${dot.y}`} x={x + dot.x} y={y + dot.y} r={1.9} />),
  switch: ({ x, y }) => (
    <>
      <Ink d={box({ x: x - 10.5, y: y - 6.5, w: 21, h: 13, r: 6.5 })} />
      <Dot x={x + 4} y={y} r={3.6} />
    </>
  ),
  cursor: ({ x, y }) => (
    <Ink
      d={`M${x} ${y - 5}v10M${x - 4} ${y - 8}q4 0 4 3q0 -3 4 -3M${x - 4} ${y + 8}q4 0 4 -3q0 3 4 3`}
    />
  ),
  radio: ({ x, y }) => <Dot x={x} y={y} r={5} />,
  check: ({ x, y }) => <Ink d={`M${x - 7} ${y + 0.5}l5 5l9 -10`} />,
};

const middle = centerOf(large);
const step = {
  from: centerOf(cellIn(large, { x: 0, y: 0 })).x,
  to: centerOf(cellIn(large, { x: 1, y: 0 })).x,
};
const above = large.y - 14;
const slash = (x: number) => `M${x - 4} ${above + 4}l8 -8`;

const Step = () => (
  <Words>
    <Ink
      as="guide"
      d={`M${step.from} ${large.y + 31}V${above - 5}M${step.to} ${large.y + 31}V${above - 5}`}
    />
    <Ink as="detail" d={`M${step.from} ${above}H${step.to}${slash(step.from)}${slash(step.to)}`} />
    <Label quiet anchor="end" x={step.from - 12} y={above}>
      One step
    </Label>
  </Words>
);

const Construction = () => (
  <>
    <Ink
      as="axis"
      d={`M${middle.x} ${large.y - 8}v${large.h + 16}M${large.x - 14} ${middle.y}h${large.w + 28}`}
    />
    <Ink as="guide" d={places.map((place) => box(cellIn(large, place))).join('')} />
    <Ink
      as="guide"
      d={[false, true]
        .map((isLow) => lineBetween(cornerOf(large, isLow), cornerOf(small, isLow), 10, 8))
        .join('')}
    />
  </>
);

const LargeLight = ({ light, time, clip }: { light: Light; time: number; clip: string }) => {
  const at = lightAt(light, time);
  const shown = signsAt(time);
  return (
    <>
      <Solid d={box(at)} />
      <Tint d={box(at)} />
      {light.part === 'button' ? (
        <>
          <Clip id={clip} d={box(at)} />
          <Ink as="hatch" clip={clip} d={slants(areaOf(at), 6)} />
        </>
      ) : null}
      {shown > 0 ? <g opacity={shown}>{signs[light.part](centerOf(at))}</g> : null}
    </>
  );
};

export const { Hero, Compact, Still } = makePlan({
  loop: 8,
  still: 0,
  compact: { x: 88, y: 26, width: 372, height: 192 },
  draw: (time, id) => (
    <>
      <Construction />
      <Step />
      <Ink d={box(large)} />
      {lights.map((light) => (
        <LargeLight key={light.part} light={light} time={time} clip={id} />
      ))}
      <Ink d={box(small)} />
      {lights.map((light) => (
        <Dot key={light.part} {...centerOf(cellIn(small, spotOf(light, time)))} r={1.8} />
      ))}
      <Label anchor="start" x={small.x + small.w + 10} y={middle.y}>
        CC UI
      </Label>
      <Label x={middle.x} y={large.y + large.h + 24}>
        Six dots, one step, two C
      </Label>
    </>
  ),
});
