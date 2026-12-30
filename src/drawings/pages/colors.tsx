import { type Box, box, circle, journey, slants, soft } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const rail = 28;
const wall = { left: 292, right: 326, top: 10, bottom: 246 };
const plug = { w: 66, half: 15, r: 7, pin: 18 };
const [out, inside] = [52, wall.left - plug.w];
const stuck = inside - plug.pin;
const before = stuck - 10;

const pins = {
  round: 'h8a10 10 0 0 1 0 20h-8',
  fork: 'h18v6h-18v8h18v6h-18',
  step: 'h9v5h9v10h-9v5h-9',
  square: 'h18v20h-18',
  point: 'l18 10l-18 10',
};

type UseProps = { name: string; y: number; lit: number };

const frameAt = (y: number, inset = 0): Box => ({
  x: 348 + inset,
  y: y - 14 + inset,
  w: 96 - 2 * inset,
  h: 28 - 2 * inset,
  r: 8 - inset,
});

const Button = ({ name, y, lit }: UseProps) => <Plate at={frameAt(y)} name={name} tint={2 * lit} />;

const Ring = ({ name, y, lit }: UseProps) => (
  <>
    <Ink d={box(frameAt(y))} />
    <Tint d={box(frameAt(y))} opacity={3 * lit} />
    <Plate at={frameAt(y, 5)} name={name} />
  </>
);

const Paragraph = ({ name, y }: UseProps) => (
  <>
    <Label anchor="start" x={356} y={y}>
      {name}
    </Label>
    <Lines lengths={[52, 36]} pitch={9} x={392} y={y - 4} />
  </>
);

const Tick = ({ name, y }: UseProps) => (
  <>
    <Ink d={`${circle(358, y, 10)}M353.5 ${y}l3.5 3.5 6 -7`} />
    <Label anchor="start" x={378} y={y}>
      {name}
    </Label>
  </>
);

const rows = [
  { color: 'Cobalt', pin: pins.round, name: 'Main button', Use: Button, y: 40, fits: 1.1 },
  { color: 'Azure', pin: pins.fork, name: 'Focus', Use: Ring, y: 84, fits: 1.35 },
  { color: 'Gray', pin: pins.step, name: 'Text', Use: Paragraph, y: 128, fits: 1.6 },
  { color: 'Red', pin: pins.square, name: 'Delete', Use: Button, y: 172, fits: 4.7 },
  { color: 'Green', pin: pins.point, name: 'Done', Use: Tick, y: 216, fits: 5.5 },
];
type Row = (typeof rows)[number];

const mistake = [
  { x: before, y: 172, at: 2.3 },
  { x: before, y: 216, at: 2.65, takes: 0.45 },
  { x: stuck, y: 216, at: 2.85, takes: 0.2 },
  { x: stuck - 6, y: 216, at: 3.15, takes: 0.2 },
  { x: stuck, y: 216, at: 3.35, takes: 0.2 },
  { x: before, y: 216, at: 3.85, takes: 0.25 },
  { x: before, y: 172, at: 4.25, takes: 0.45 },
];

const placeOf = (time: number, { color, y, fits }: Row) =>
  journey(time, { x: out, y }, [
    ...(color === 'Red' ? mistake : []),
    { x: inside, y, at: fits },
    { x: out, y, at: 7.6, takes: 0.8 },
  ]);

const shapeOf = (x: number, y: number, pin: string) => {
  const { w, half, r } = plug;
  return `M${x + r} ${y - half}H${x + w}v${half - 10}${pin}v${half - 10}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * (r - half)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
};

const Plug = ({ time, row }: { time: number; row: Row }) => {
  const { x, y } = placeOf(time, row);
  const end = x - 9;
  const bend = Math.max(rail, end - 46);
  const shape = shapeOf(x, y, row.pin);
  return (
    <>
      <Ink
        as="detail"
        d={`M${rail} ${row.y}H${bend}C${bend + 23} ${row.y} ${end - 23} ${y} ${end} ${y}`}
      />
      <Solid d={`M${x} ${y - 4}h-9v8h9`} />
      <Solid d={shape} />
      <Tint d={shape} opacity={2 * soft(x, inside - 3, inside)} />
      <Label x={x + plug.w / 2} y={y}>
        {row.color}
      </Label>
    </>
  );
};

const wallShape = `M${wall.right} ${wall.top}H${wall.left}${rows.map(({ y, pin }) => `V${y - 10}${pin}`).join('')}V${wall.bottom}H${wall.right}z`;

const Wall = ({ id }: { id: string }) => (
  <>
    <Clip d={wallShape} id={`${id}-wall`} />
    <Ink as="hatch" clip={`${id}-wall`} d={slants(wall, 9)} />
    <Ink d={wallShape} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8.3,
  still: 2.85,
  compact: { x: 18, y: 2, width: 436, height: 252 },
  draw: (time, id) => (
    <>
      <Ink as="detail" d={`M${rail} ${wall.top}V${wall.bottom}`} />
      <Wall id={id} />
      {rows.map((row) => {
        const { Use, name, y } = row;
        const lit = soft(placeOf(time, row).x, inside - 4, inside);
        return (
          <g key={name} opacity={0.45 + 0.55 * lit}>
            <Ink as="detail" d={`M${wall.right} ${y}h22`} />
            <Use lit={lit} name={name} y={y} />
          </g>
        );
      })}
      {rows.map((row) => (
        <Plug key={row.color} row={row} time={time} />
      ))}
      {rows.map(({ y }) => (
        <Joint key={y} x={rail} y={y} />
      ))}
    </>
  ),
});
