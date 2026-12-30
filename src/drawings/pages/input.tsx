import {
  around,
  type Box,
  box,
  circle,
  mix,
  part,
  path,
  seen,
  settle,
  soft,
  trip,
} from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid } from '@/drawings/plan';

const cell = 28;
const pad = cell / 2;
const zero = 74;
const beam = { top: 56, bottom: 82, end: 454 };
const head = { top: 48, bottom: 90 };
const [ear, elbow, tip] = [28, 108, 200];
const slider = 98;
const wheel = { x: 76, y: beam.bottom + 10, r: 10 };
const field = { y: 134, h: 46, r: 10 };
const middle = field.y + field.h / 2;

const [opens, closes, slides] = [0.35, 4.95, 1];
const each = 0.2;
const answers = [
  { name: 'Order number', value: 'PO-48213', shows: 0, types: 1.6, clears: 4.5 },
  { name: 'Rack', value: 'A4', shows: 4.8, types: 6.15, clears: 7.9 },
];

const signsAt = (time: number) => mix(2, 8, trip(time, opens, closes, slides));
const ticks = Array.from({ length: 27 }, (_, index) => zero + (index * cell) / 2)
  .map((x, index) => `M${x} ${beam.bottom}v${index % 2 === 0 ? -9 : -5}`)
  .join('');
const cells = Array.from({ length: 9 }, (_, index) => zero + pad + index * cell)
  .map((x) => `M${x} ${field.y}v${field.h}`)
  .join('');

const fixedJaw = `M${zero} ${beam.bottom}V${tip}h-12L${zero - 40} ${elbow}V${head.top + 4}a4 4 0 0 1 4 -4H${zero}V${ear}l18 ${beam.top - ear}H${beam.end}V${beam.bottom}z`;
const slidingJaw = (x: number) =>
  `M${x - 18} ${beam.top}L${x} ${ear}V${head.top}h${slider - 4}a4 4 0 0 1 4 4V${head.bottom - 4}a4 4 0 0 1 -4 4H${x + 40}V${elbow}L${x + 12} ${tip}H${x}V${beam.top}z`;

const Wheel = ({ x }: { x: number }) => {
  const at = { x: x + wheel.x, y: wheel.y };
  const knurls = Array.from({ length: 14 }, (_, index) => (index * Math.PI) / 7 - x / wheel.r);
  return (
    <>
      <Ink d={circle(at.x, at.y, wheel.r)} />
      <Ink
        as="detail"
        d={knurls
          .map((heading) =>
            path([around(at, wheel.r - 4, heading), around(at, wheel.r - 1, heading)])
          )
          .join('')}
      />
    </>
  );
};

type AnswerProps = (typeof answers)[number] & { face: number; time: number };

const Answer = ({ name, value, shows, types, clears, face, time }: AnswerProps) => {
  const signs = [...value].map((sign, index) => {
    const at = types + index * each;
    return { sign, x: zero + pad + (index + 0.5) * cell, typed: settle(part(time, at, at + 0.12)) };
  });
  const caret = zero + pad + signs.reduce((sum, { typed }) => sum + typed, 0) * cell;
  const here = seen(time, shows, clears + 0.3, 0.3);
  return (
    <g opacity={here}>
      <Label anchor="start" x={zero + 6} y={field.y - 14}>
        {name}
      </Label>
      {signs.map(({ sign, x, typed }) => (
        <g key={x}>
          <Label quiet opacity={0.6 * soft(face, x + 6, x + 20) * (1 - typed)} x={x} y={middle}>
            {sign}
          </Label>
          <Label opacity={1.25 * typed} x={x} y={middle}>
            {sign}
          </Label>
        </g>
      ))}
      <Ink d={`M${caret} ${middle - 11}v22`} opacity={soft(time, types - 0.4, types - 0.2)} />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.2,
  still: 3.4,
  compact: { x: 24, y: 18, width: 440, height: 192 },
  draw: (time, id) => {
    const count = signsAt(time);
    const face = zero + (count + 1) * cell;
    const room: Box = { x: zero, y: field.y, w: face - zero, h: field.h, r: field.r };

    return (
      <>
        <Clip id={`${id}-room`} d={box(room)} />
        <Ink d={fixedJaw} />
        <Ink as="detail" d={ticks} />
        <Ink as="guide" clip={`${id}-room`} d={cells} />
        <Ink d={box(room)} />
        <Wheel x={face} />
        <Solid d={slidingJaw(face)} />
        {answers.map((answer) => (
          <Answer key={answer.name} {...answer} face={face} time={time} />
        ))}
        <Label x={face + slider / 2} y={(head.top + head.bottom) / 2}>
          {`${Math.round(count)} characters`}
        </Label>
        <Label note x={240} y={230}>
          The box is as long as the answer
        </Label>
      </>
    );
  },
});
