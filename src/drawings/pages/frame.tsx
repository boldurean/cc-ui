import { around, type Box, box, middleOf, type Spot } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const gap = 14;
const frame: Box = { x: 66, y: 14, w: 348, h: 204, r: 34 };
const middle: Spot = { x: frame.x + frame.w / 2, y: frame.y + frame.h / 2 };
const size = { w: frame.w - 2 * gap, h: (frame.h - 3 * gap) / 2, r: frame.r - gap };
const panels = [
  { name: 'Address', y: frame.y + gap, rows: [82, 116, 64, 88] },
  { name: 'Opening hours', y: middle.y + gap / 2, rows: [74, 92, 98, 70] },
];

const turn = frame.r - gap / 2;
const [left, right] = [frame.x + gap / 2, frame.x + frame.w - gap / 2];
const top = frame.y + gap / 2;
const near = { left: left + turn, right: right - turn, top: top + turn, middle: middle.y - turn };

type Piece = { length: number; at: (share: number) => Spot };

const run = (from: Spot, to: Spot): Piece => ({
  length: Math.hypot(to.x - from.x, to.y - from.y),
  at: (share) => middleOf(from, to, share),
});
const bend = (center: Spot, heading: number): Piece => ({
  length: (turn * Math.PI) / 2,
  at: (share) => around(center, turn, heading + (share * Math.PI) / 2),
});
const lengthOf = (pieces: readonly Piece[]) => pieces.reduce((sum, { length }) => sum + length, 0);

const upper = [
  bend({ x: near.left, y: near.middle }, Math.PI / 2),
  run({ x: left, y: near.middle }, { x: left, y: near.top }),
  bend({ x: near.left, y: near.top }, Math.PI),
  run({ x: near.left, y: top }, { x: near.right, y: top }),
  bend({ x: near.right, y: near.top }, -Math.PI / 2),
  run({ x: right, y: near.top }, { x: right, y: near.middle }),
  bend({ x: near.right, y: near.middle }, 0),
  run({ x: near.right, y: middle.y }, { x: near.left, y: middle.y }),
].map((piece, index, pieces) => ({ ...piece, start: lengthOf(pieces.slice(0, index)) }));
const round = lengthOf(upper);

const onUpper = (way: number) =>
  upper.reduce<Spot>(
    (place, { start, length, at }) => (way < start ? place : at((way - start) / length)),
    middle
  );
const placeOf = (way: number) => {
  const { x, y } = onUpper(way % round);
  return { x, y: way % (2 * round) < round ? y : 2 * middle.y - y };
};

const count = 17;
const pitch = (2 * round) / count;
const balls = Array.from({ length: count }, (_, index) => index * pitch);
const loop = 7;
const speed = (3 * pitch) / loop;

const Panel = ({ name, y, rows }: (typeof panels)[number]) => {
  const x = frame.x + gap;
  const [first, second, ...values] = rows;
  const end = x + size.w - 20;
  return (
    <>
      <Solid d={box({ x, y, ...size })} />
      <Label anchor="start" x={x + 20} y={y + 22}>
        {name}
      </Label>
      <Ink
        as="detail"
        d={`M${x + 20} ${y + 44}h${first}M${x + 20} ${y + 60}h${second}${values.map((length, index) => `M${end} ${y + 44 + index * 16}h${-length}`).join('')}`}
      />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 0,
  compact: { x: 58, y: 6, width: 364, height: 220 },
  draw: (time) => (
    <>
      <Tint d={box(frame)} opacity={2} />
      <Ink d={box(frame)} />
      {panels.map((panel) => (
        <Panel key={panel.name} {...panel} />
      ))}
      {balls.map((start) => (
        <Joint key={start} {...placeOf(start + time * speed)} r={gap / 2 - 0.5} />
      ))}
      <Label quiet x={middle.x} y={frame.y + frame.h + 22}>
        One ball fits every gap
      </Label>
    </>
  ),
});
