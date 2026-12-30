import { beat, box, part, slants, springAcross, trip } from '@/drawings/geometry';
import { Clip, Drawn, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const tall = 140;
const [left, top] = [76, 40];
const middle = top + tall / 2;
const pixel = tall / 18;
const [digit, pad] = [7 * pixel, 4 * pixel];
const widthOf = (digits: number) => Math.max(tall, digits * digit + 2 * pad);

const [gap, thick, plate, wall] = [4, 17, 11, 420];
const start = left - gap - thick;
const rail = top + tall + gap + thick;
const gauge = `M${start} ${top}H${left - gap}V${rail - thick}H${left + tall}V${rail}H${start}z`;
const frame = `M${wall} ${top}h9V${rail + 9}H${start}v-9H${wall}z`;
const ground = slants({ left: start - 9, right: wall + 9, top, bottom: rail + 9 }, 8);

const signs = {
  seven: 'M-18 -33H18L-5 33',
  one: 'M-10 -21L4 -33V33',
  two: 'M-18 -15A18 18 0 1 1 14.2 -3.9L-18 33H19',
  eight: 'M0 -3a18 18 0 1 1 0 36a18 18 0 1 1 0 -36a15 15 0 1 1 0 -30a15 15 0 1 1 0 30',
};
const placeOf = (index: number) => left + pad + (index + 0.5) * digit;

const [two, three, one, loop] = [1, 2.9, 4.9, 7.2];
const digits = [
  { d: signs.one, x: placeOf(0), from: two + 0.2, to: one },
  { d: signs.two, x: placeOf(1), from: two + 0.35, to: one },
  { d: signs.eight, x: placeOf(2), from: three + 0.15, to: one },
];

const widthAt = (time: number) =>
  tall +
  (widthOf(2) - tall) * trip(time, two, one + 0.15, 0.6) +
  (widthOf(3) - widthOf(2)) * trip(time, three, one + 0.15, 0.6);

const Digit = ({ d, x, share }: { d: string; x: number; share: number }) => (
  <g transform={`translate(${x} ${middle})`}>
    <Drawn d={d} opacity={share > 0 ? 1 : 0} share={share} />
  </g>
);

const Count = ({ time }: { time: number }) => (
  <>
    <Digit
      d={signs.seven}
      share={1 - part(time, two - 0.1, two + 0.15) + part(time, one + 0.45, one + 0.85)}
      x={left + tall / 2}
    />
    {digits.map(({ d, x, from, to }) => (
      <Digit key={x} d={d} share={beat(time, from, 0.5) - part(time, to, to + 0.3)} x={x} />
    ))}
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.4,
  compact: { x: 46, y: 26, width: 392, height: 188 },
  draw: (time, id) => {
    const wide = widthAt(time);
    const face = left + wide;

    return (
      <>
        <Clip id={`${id}-frame`} d={frame} />
        <Ink as="detail" clip={`${id}-frame`} d={ground} />
        <Ink d={`M${wall} ${top}V${rail}H${start}`} />
        <Tint d={gauge} opacity={2} />
        <Ink d={gauge} />
        <Ink d={box({ x: left, y: top, w: wide, h: tall, r: 6 * pixel })} />
        <Count time={time} />
        <Ink as="detail" d={springAcross(middle, face + plate, wall, 14, 9)} />
        <Solid d={box({ x: face, y: top - 8, w: plate, h: rail - top + 8, r: 2 })} />
        <Label x={start + thick / 2} y={middle}>
          18
        </Label>
        <Label x={left + tall / 2} y={rail - thick / 2}>
          18
        </Label>
        <Label anchor="start" x={start} y={top - 18}>
          New orders
        </Label>
        <Label quiet x={(start + wall) / 2} y={rail + 28}>
          Never narrower than tall
        </Label>
      </>
    );
  },
});
