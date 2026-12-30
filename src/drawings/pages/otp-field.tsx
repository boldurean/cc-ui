import { beat, type Box, box, mix, morph, part, settle, soft } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const middle = 240;
const pitch = 54;
const digits = [
  { name: '4', x: middle - 3 * pitch },
  { name: '8', x: middle - 2 * pitch },
  { name: '2', x: middle - pitch },
  { name: '9', x: middle + pitch },
  { name: '1', x: middle + 2 * pitch },
  { name: '3', x: middle + 3 * pitch },
];

const key: Box = { x: middle - 36, y: 8, w: 72, h: 28, r: 8 };
const stem: Box = { x: middle - 5, y: 30, w: 10, h: 24, r: 2 };
const bar: Box = { x: 60, y: 48, w: 360, h: 8, r: 4 };
const pin: Box = { x: -5, y: 52, w: 10, h: 40, r: 2 };
const strip: Box = { x: 46, y: 96, w: 388, h: 34, r: 6 };
const piece: Box = { x: -15, y: 101, w: 30, h: 24, r: 5 };
const slot: Box = { x: -22, y: 174, w: 44, h: 46, r: 9 };
const stroke = 38;

const [comes, press, drops, clears] = [0.05, 1, 1.24, 5.2];
const loop = 6;

const on = (x: number, at: Box): Box => ({ ...at, x: x + at.x });

const pressedAt = (time: number) => stroke * beat(time, press, 0.26);

const fallenAt = (time: number) => {
  const pushed = Math.max(pin.y + pin.h + pressedAt(time), piece.y);
  const lands = drops + 0.42;
  const rest = slot.y + (slot.h - piece.h) / 2;
  const bounce = 4 * Math.sin(Math.PI * part(time, lands, lands + 0.2));
  return mix(pushed, rest, part(time, drops, lands) ** 2) - bounce;
};

const Strip = () => (
  <>
    <Solid d={box(strip)} />
    <Tint d={box(strip)} opacity={1.6} />
    {digits.map(({ x }) => (
      <Solid key={x} d={box(on(x, piece))} />
    ))}
  </>
);

const Pieces = ({ y, fills }: { y: number; fills: number }) =>
  digits.map(({ name, x }) => {
    const at = morph(on(x, { ...piece, y }), on(x, slot), fills);
    return (
      <g key={x}>
        <Solid d={box(at)} />
        <Tint d={box(at)} opacity={2} />
        <Label x={x} y={at.y + at.h / 2}>
          {name}
        </Label>
      </g>
    );
  });

const Punch = () => (
  <>
    {digits.map(({ x }) => (
      <Solid key={x} d={box(on(x, pin))} />
    ))}
    <Solid d={box(stem)} />
    <Solid d={box(bar)} />
    <Plate at={key} name="Paste" />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.46,
  compact: { x: 36, y: 2, width: 408, height: 224 },
  draw: (time) => {
    const there = soft(time, comes, comes + 0.45) * (1 - soft(time, clears, clears + 0.4));
    const arrives = 36 * (1 - settle(part(time, comes, comes + 0.6)));
    const leaves = -36 * beat(time, clears, 0.5);
    const rises = stroke * beat(time, drops + 0.35, 0.6);

    return (
      <>
        <Ink as="axis" d={digits.map(({ x }) => `M${x} ${strip.y + strip.h}V${slot.y}`).join('')} />
        <Ink d={digits.map(({ x }) => box(on(x, slot))).join('')} />
        <Ink d={`M${middle - 6} ${slot.y + slot.h / 2}h12`} />
        <g opacity={there}>
          <g transform={`translate(${arrives + leaves} 0)`}>
            <Strip />
          </g>
          <g transform={`translate(${arrives} 0)`}>
            <Pieces y={fallenAt(time)} fills={settle(part(time, drops + 0.6, drops + 1))} />
          </g>
        </g>
        <g transform={`translate(0 ${pressedAt(time) - rises})`}>
          <Punch />
        </g>
        <Label quiet x={middle} y={240}>
          One paste fills every box
        </Label>
      </>
    );
  },
});
