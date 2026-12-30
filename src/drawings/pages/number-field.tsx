import {
  arrow,
  type Box,
  ease,
  mix,
  part,
  path,
  rod,
  seen,
  settle,
  slants,
  soft,
  spring,
} from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const middle = 240;
const pitch = 20;
const most = 6;
const beyond = 2;
const values = Array.from({ length: most + 1 }, (_, value) => value);
const teeth = Array.from({ length: most + 2 * beyond + 1 }, (_, tooth) => tooth - beyond);

const rack = { crest: 146, valley: 156, middle: 176, bottom: 192 };
const reach = (most + beyond + 0.5) * pitch;
const wall = { left: middle - reach, right: middle + reach, top: 134, deep: 9 };
const row = { y: 36, h: 32, r: 8 };
const display: Box = { ...row, x: middle - 34, w: 68 };

const arm = 50;
const lean = 14;
const tip = 3.5;
const seat = rack.valley - tip * Math.SQRT2;
const free = 13;
const uprightOf = (push: number) => Math.sqrt(arm ** 2 - (lean + push) ** 2);
const full = free + uprightOf(0) - uprightOf(pitch);

const start = 4;
const takes = { down: 0.5, holds: 0.16, up: 0.42 };
const presses = [
  { at: 0.6, side: 1, goes: full },
  { at: 1.85, side: 1, goes: full },
  { at: 3.1, side: 1, goes: free },
  { at: 4.9, side: -1, goes: full },
  { at: 6.1, side: -1, goes: full },
];
type Press = (typeof presses)[number];
type Pawl = { push: number; lift: number };

const pressedTo = (depth: number): Pawl =>
  depth < free
    ? { push: 0, lift: free - depth }
    : { push: Math.sqrt(arm ** 2 - (uprightOf(0) + free - depth) ** 2) - lean, lift: 0 };

const goesDown = (time: number, { at, goes }: Press) =>
  pressedTo(goes * ease(part(time, at, at + takes.down)));

const comesBack = ({ push }: Pawl, share: number): Pawl => {
  const climbs = Math.min(push, pitch / 2 - tip / Math.SQRT2) * part(share, 0, 0.4);
  const swings = part(share, 0.4, 1);
  return { push: (push - climbs) * (1 - swings), lift: mix(climbs, free, swings) };
};

const pawlAt = (time: number, side: number) => {
  const press = presses.findLast((one) => one.side === side && one.at <= time);
  if (!press) return pressedTo(0);
  const leaves = press.at + takes.down + takes.holds;
  return comesBack(goesDown(time, press), settle(part(time, leaves, leaves + takes.up)));
};

const placeAt = (time: number) =>
  presses.reduce((place, one) => place + (one.side * goesDown(time, one).push) / pitch, start);

const rollerOver = (place: number, r: number) => {
  const off = pitch / 2 - Math.abs(place - Math.round(place)) * pitch;
  return off < r / Math.SQRT2
    ? rack.crest - Math.sqrt(r ** 2 - off ** 2)
    : rack.crest + off - r * Math.SQRT2;
};

const Rack = ({ place }: { place: number }) => {
  const xOf = (tooth: number) => middle + (tooth - place) * pitch;
  const left = xOf(-beyond - 0.5);
  const edge = teeth.flatMap((tooth) => [
    { x: xOf(tooth), y: rack.valley },
    { x: xOf(tooth + 0.5), y: rack.crest },
  ]);
  return (
    <>
      <Ink d={`${path([{ x: left, y: rack.crest }, ...edge])}V${rack.bottom}H${left}z`} />
      {values.map((value) => (
        <Label
          key={value}
          quiet
          x={xOf(value)}
          y={rack.middle}
          opacity={Math.abs(value - place) < 0.5 ? 1.5 : 1}
        >
          {value}
        </Label>
      ))}
    </>
  );
};

const Trough = ({ id }: { id: string }) => {
  const { left, right, top, deep } = wall;
  const [outer, floor] = [left - deep, rack.bottom + deep];
  const inside = `M${left} ${top}V${rack.bottom}H${right}V${top}`;
  return (
    <>
      <Clip id={`${id}-trough`} d={`${inside}h${deep}V${floor}H${outer}V${top}z`} />
      <Ink
        as="detail"
        clip={`${id}-trough`}
        d={slants({ left: outer, right: right + deep, top, bottom: floor }, 8)}
      />
      <Ink d={inside} />
    </>
  );
};

const Detent = ({ place }: { place: number }) => {
  const y = rollerOver(place, 5);
  return (
    <>
      <Ink as="detail" d={spring(middle, row.y + row.h, y - 34, 7, 3)} />
      <Ink d={`M${middle - 9} ${y - 34}h18M${middle} ${y - 34}V${y}`} />
      <Joint x={middle} y={y} r={5} />
    </>
  );
};

const Finger = ({ x, y, opacity }: { x: number; y: number; opacity: number }) => (
  <g opacity={opacity}>
    <Ink as="transfer" d={`M${x} ${y - 26}v18`} />
    <Ink d={arrow({ x, y: y - 5 }, Math.PI / 2)} opacity={0.6} />
  </g>
);

const Pusher = ({ side, time, spent }: { side: number; time: number; spent: number }) => {
  const { push, lift } = pawlAt(time, side);
  const x = middle + side * (beyond * pitch + lean);
  const joint = { x, y: seat - lift - uprightOf(push) };
  const y = row.y + joint.y - (seat - free - uprightOf(0));
  const sign = side > 0 ? `M${x - 5} ${y + 16}h10m-5 -5v10` : `M${x - 5} ${y + 16}h10`;
  const pressing = presses
    .filter((one) => one.side === side)
    .reduce((sum, { at }) => sum + seen(time, at - 0.3, at + 0.85), 0);
  return (
    <>
      <Solid d={rod({ x, y: y + row.h - 6 }, joint, 5)} />
      <Solid d={rod(joint, { x: x - side * (lean + push), y: seat - lift }, tip)} />
      <Joint {...joint} r={3} />
      <Plate at={{ ...row, x: x - 18, y, w: 36 }} />
      <Ink d={sign} opacity={mix(1, 0.36, spent)} />
      <Finger x={x} y={y} opacity={pressing} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.6,
  still: 1.12,
  compact: { x: 52, y: 6, width: 376, height: 200 },
  draw: (time, id) => {
    const place = placeAt(time);
    const value = Math.round(place);
    const stopped = soft(time, 3.2, 3.4) * (1 - soft(time, 4.6, 4.9));

    return (
      <>
        <Trough id={id} />
        <Rack place={place} />
        <Detent place={place} />
        <Pusher side={-1} time={time} spent={1 - soft(place, 0, 0.5)} />
        <Pusher side={1} time={time} spent={soft(place, most - 0.5, most)} />
        <Plate at={display} />
        <Label
          x={middle}
          y={row.y + row.h / 2}
          opacity={1 - soft(Math.abs(place - value), 0.2, 0.5)}
        >
          {`${value} packs`}
        </Label>
        <Label anchor="end" quiet x={wall.left - 16} y={rack.middle} opacity={1 + 0.5 * stopped}>
          Max 6
        </Label>
        <Label anchor="start" quiet x={wall.right + 16} y={rack.middle}>
          Min 0
        </Label>
        <Label quiet x={middle} y={228}>
          Each press is one step
        </Label>
      </>
    );
  },
});
