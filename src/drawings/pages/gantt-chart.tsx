import { beat, type Box, box, part, seen, settle, slants, springAcross } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Span, Tint } from '@/drawings/plan';

const [start, day] = [32, 27];
const [top, pitch, height] = [50, 44, 30];
const [finger, reach] = [8, 34];
const slip = 2;

const barOf = (index: number, from: number, to: number): Box => ({
  x: start + from * day,
  y: top + index * pitch,
  w: (to - from) * day,
  h: height,
  r: 7,
});
const order = barOf(0, 0, 4);
const rack = barOf(1, 4, 8);
const cable = barOf(2, 8, 11);
const test = barOf(3, 11, 13);
const today = start + 3 * day;
const wall = { left: 464, right: 472, top: test.y - 6, bottom: test.y + height + 6 };

const [pulls, lets] = [0.7, 3.8];
const loop = 5.6;
const slipAt = (time: number) =>
  slip * day * (beat(time, pulls, 1.1) - settle(part(time, lets, lets + 0.7)));

const withFinger = ({ x, y, w, h, r }: Box) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h + reach - r - 3}a3 3 0 0 1 -3 3h${6 - finger}a3 3 0 0 1 -3 -3v${3 - reach}h${finger + r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;

const doneUntil = (end: number, { x, y, h, r }: Box) =>
  `M${end} ${y}H${x + r}a${r} ${r} 0 0 0 ${-r} ${r}v${h - 2 * r}a${r} ${r} 0 0 0 ${r} ${r}H${end}z`;

const ruler = Array.from({ length: 17 }, (_, index) => {
  const size = index % 5 === 0 ? 9 : 5;
  return `M${start + index * day} ${top - 14}v${-size}`;
}).join('');

const Task = ({ name, at, d }: { name: string; at: Box; d: string }) => (
  <>
    <Ink as="guide" d={`M${at.x + at.w} ${at.y + height / 2}H${wall.left}`} />
    <Solid d={d} />
    <Label x={at.x + at.w / 2} y={at.y + height / 2}>
      {name}
    </Label>
  </>
);

const Spring = ({ from, id }: { from: number; id: string }) => (
  <>
    <Clip id={id} d={`M${wall.left} ${wall.top}H${wall.right}V${wall.bottom}H${wall.left}z`} />
    <Ink as="detail" d={springAcross(test.y + height / 2, from, wall.left, 7, 5)} />
    <Ink as="detail" d={`M${wall.left} ${wall.top}V${wall.bottom}`} />
    <Ink as="hatch" clip={id} d={slants(wall, 7)} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.6,
  compact: { x: 22, y: 26, width: 456, height: 200 },
  draw: (time, id) => {
    const late = slipAt(time);
    const moved = (bar: Box): Box => ({ ...bar, x: bar.x + late });
    const middle = rack.y + height / 2;

    return (
      <>
        <Ink as="guide" d={`${ruler}M${start} ${top - 14}h${16 * day}`} opacity={1.6} />
        <Ink as="hidden" d={[rack, cable, test].map(box).join('')} />
        <Task at={order} d={withFinger(order)} name="Order" />
        <Task at={moved(rack)} d={withFinger(moved(rack))} name="Rack" />
        <Task at={moved(cable)} d={withFinger(moved(cable))} name="Cable" />
        <Task at={moved(test)} d={box(moved(test))} name="Test" />
        <Spring from={test.x + test.w + late} id={`${id}-wall`} />
        <Tint d={doneUntil(today, order)} opacity={2} />
        <Ink as="axis" d={`M${today} 26V${test.y + height + 10}`} />
        <Label x={today} y={16}>
          Today
        </Label>
        <g opacity={seen(time, pulls + 0.9, lets + 0.1)}>
          <Span at={middle} foot={middle} from={rack.x} to={rack.x + late}>
            2 days
          </Span>
          <Span
            at={test.y + height + 22}
            foot={test.y + height + 4}
            from={test.x + test.w}
            to={test.x + test.w + late}
          >
            2 days
          </Span>
        </g>
        <g opacity={seen(time, pulls - 0.6, lets + 0.15)}>
          <Pointer press={part(time, pulls - 0.3, pulls + 0.1)} x={rack.x + late + 22} y={middle} />
        </g>
      </>
    );
  },
});
