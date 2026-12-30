import { areaOf, type Box, box, slants, soft, trip } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const rows = [
  { name: 'Patch cable', price: '€90' },
  { name: 'SSD', price: '€1,000' },
  { name: 'Rack A4', price: '€11,600' },
  { name: 'Docking station', price: '€340' },
];
const pitch = 36;
const height = rows.length * pitch;
const foot = { x: 240, y: 205, r: 5, floor: 227 };
const tray: Box = { x: -164, y: -height - foot.r, w: 328, h: height, r: 10 };
const lane = { left: -28, right: 150 };
const wall: Box = { x: lane.right, y: tray.y, w: 14, h: tray.h, r: 0 };

const cell = { digit: 11, comma: 5, half: 12, inset: 5 };
const wide = (sign: string) => (sign === ',' ? cell.comma : cell.digit);
const sum = (numbers: readonly number[]) => numbers.reduce((all, one) => all + one, 0);
const units = `M${-cell.inset - cell.digit} ${-cell.half}h${cell.digit}a4 4 0 0 1 4 4v${2 * cell.half - 8}a4 4 0 0 1 -4 4h${-cell.digit}z`;

const prices = rows.map(({ name, price }, index) => {
  const cells = [...price].map((sign, place, signs) => ({
    sign,
    x: -cell.inset - sum(signs.slice(place + 1).map(wide)) - wide(sign) / 2,
  }));
  const width = 2 * cell.inset + sum([...price].map(wide));
  return {
    name,
    cells,
    width,
    way: lane.right - lane.left - width,
    y: tray.y + (index + 0.5) * pitch,
  };
});
type Price = (typeof prices)[number];

const steepest = 8;
const right = { tilts: 0.6, levels: 2.9 };
const left = { tilts: 5.1, levels: 6.8 };
const takes = 0.6;
const loop = 7.8;
const pull = 260;
const bounce = 0.2;

const tiltAt = (time: number) =>
  steepest *
  (trip(time, right.tilts, right.levels, takes) - trip(time, left.tilts, left.levels, takes));

const slidAt = (time: number, tilts: number, way: number) => {
  const since = Math.max(time - tilts - takes / 2, 0);
  const hits = Math.sqrt((2 * way) / pull);
  const after = since - hits;
  if (after < 0) return (pull / 2) * since ** 2;
  return way - Math.max(bounce * pull * hits * after - (pull / 2) * after ** 2, 0);
};

const Amount = ({ cells, width, way, y, time }: Price & { time: number }) => {
  const slid = slidAt(time, right.tilts, way) - slidAt(time, left.tilts, way);
  return (
    <g transform={`translate(${lane.left + width + slid} ${y})`}>
      <Solid d={box({ x: -width, y: -cell.half, w: width, h: 2 * cell.half, r: 4 })} />
      <Tint d={units} opacity={3} />
      {cells.map(({ sign, x }) => (
        <Label key={x} x={x} y={0}>
          {sign}
        </Label>
      ))}
    </g>
  );
};

const Tray = ({ id }: { id: string }) => (
  <>
    <Solid d={box(tray)} />
    <Ink
      as="guide"
      d={prices
        .slice(1)
        .map(({ y }) => `M${tray.x} ${y - pitch / 2}H${wall.x}`)
        .join('')}
    />
    <Ink as="detail" d={`M${lane.left} ${tray.y}v${tray.h}`} />
    <Clip id={`${id}-tray`} d={box(tray)} />
    <Clip id={`${id}-wall`} d={box(wall)} />
    <g clipPath={`url(#${id}-tray)`}>
      <Ink as="hatch" clip={`${id}-wall`} d={slants(areaOf(wall), 7)} opacity={2} />
    </g>
    <Ink d={`M${wall.x} ${tray.y}v${tray.h}`} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.5,
  compact: { x: 50, y: 28, width: 380, height: 206 },
  draw: (time, id) => (
    <>
      <Ink d={`M${foot.x} ${foot.y}V${foot.floor}M${foot.x - 28} ${foot.floor}h56`} />
      <g transform={`translate(${foot.x} ${foot.y}) rotate(${tiltAt(time)})`}>
        <Tray id={id} />
        {prices.map((price) => (
          <g key={price.name}>
            <Label anchor="start" x={tray.x + 16} y={price.y}>
              {price.name}
            </Label>
            <Amount {...price} time={time} />
          </g>
        ))}
      </g>
      <Joint {...foot} />
      <Label quiet x={foot.x} y={243} opacity={soft(time, 2, 2.3) * (1 - soft(time, 5, 5.3))}>
        Units over units
      </Label>
    </>
  ),
});
