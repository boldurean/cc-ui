import { around, box, rod, seen, soft, type Spot, trip } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const square = { x: 78, y: 30, w: 64, h: 64, r: 18 };
const tile = { w: 48, h: 48, r: 12 };
const tray = { w: 216, h: 6, r: 3 };
const stick = { x: square.x + square.w / 2, long: 73 };
const stem = { x: 297, long: 112 };

const floor = 188;
const [half, bend] = [6, 9];
const down = 42;
const cranks = {
  box: { x: 171, y: floor, long: 65, side: 1 },
  words: { x: 269.5, y: floor, long: 29, side: -1 },
};
const widest = 0.5;

const loop = 6.6;
const [words, back, takes] = [1, 4.1, 0.5];

const crank = (long: number) =>
  `M${-long} ${-half}H0a${half} ${half} 0 0 1 ${half} ${half}V${down}a${half} ${half} 0 0 1 ${-2 * half} 0V${half + bend}a${bend} ${bend} 0 0 0 ${-bend} ${-bend}H${-long}a${half} ${half} 0 0 1 0 ${-2 * half}z`;

const topOf = (end: Spot, { x, long }: { x: number; long: number }): Spot => ({
  x,
  y: end.y - Math.sqrt(long ** 2 - (end.x - x) ** 2),
});

type CrankProps = Spot & { long: number; side: number; turned: number };

const Crank = ({ x, y, long, side, turned }: CrankProps) => (
  <>
    <g transform={`translate(${x} ${y}) rotate(${(turned * 180) / Math.PI}) scale(${side} 1)`}>
      <Solid d={crank(long)} />
      <Joint x={-long} y={0} r={2.5} />
      <Joint x={0} y={down} r={2.5} />
    </g>
    <Joint x={x} y={y} r={4} />
    <Dot x={x} y={y} r={1.5} />
  </>
);

const Tile = ({ y }: { y: number }) => {
  const shape = box({ x: stick.x - tile.w / 2, y: y - tile.h, ...tile });
  return (
    <>
      <Solid d={shape} />
      <Tint d={shape} opacity={2} />
      <Ink d={`M${stick.x - 11} ${y - 23}l8 8l15 -18`} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.2,
  compact: { x: 62, y: 20, width: 366, height: 224 },
  draw: (time) => {
    const turned = widest * (2 * trip(time, words, back, takes) - 1);
    const left = around(cranks.box, cranks.box.long, Math.PI + turned);
    const right = around(cranks.words, cranks.words.long, turned);
    const [lift, top] = [topOf(left, stick), topOf(right, stem)];
    const low = Math.PI / 2 + turned;
    const hands = [
      { at: words, x: stem.x + 64, y: top.y - 18 },
      { at: back, x: square.x + square.w - 12, y: square.y + square.h - 12 },
    ];

    return (
      <>
        <Ink as="detail" d={box({ x: 151, y: floor - 11, w: 138.5, h: 22, r: 11 })} />
        <Solid d={rod(left, lift, 3.5) + rod(right, top, 3.5)} />
        <Tile y={lift.y} />
        <Ink d={box(square)} />
        <Solid d={box({ x: stem.x - tray.w / 2, y: top.y - tray.h, ...tray })} />
        <Solid d={rod(around(cranks.box, down, low), around(cranks.words, down, low), 4)} />
        <Crank {...cranks.box} turned={turned} />
        <Crank {...cranks.words} turned={turned} />
        <Label x={stem.x - 8} y={top.y - 22}>
          Call before delivery
        </Label>
        {hands.map(({ at, x, y }) => (
          <g key={at} opacity={seen(time, at - 0.5, at + 1.6)}>
            <Pointer press={soft(time, at, at + 0.5)} x={x} y={y} />
          </g>
        ))}
        <Label note x={394} y={floor}>
          Words and box move together
        </Label>
      </>
    );
  },
});
