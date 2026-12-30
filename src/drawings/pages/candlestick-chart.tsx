import {
  box,
  mix,
  part,
  path,
  runsEvenly,
  seen,
  settle,
  slants,
  type Spot,
} from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const day = { from: 40, to: 292 };
const [ceiling, floor, axis] = [44, 190, 216];
const candle = { x: 354, w: 44 };
const spine = candle.x + candle.w / 2;
const names = candle.x + candle.w + 16;

const prices = [
  40, 44, 42, 47, 43, 38, 40, 35, 33, 36, 28, 24, 26, 19, 15, 17, 10, 7, 12, 10, 18, 16, 25, 31, 28,
  30, 39, 45, 42, 51, 49, 58, 66, 63, 65, 74, 80, 78, 88, 95, 100, 94, 96, 89, 83, 85, 78, 80, 74,
  69, 72, 66, 70,
];
const spots = prices.map((price, index) => ({
  x: mix(day.from, day.to, index / (prices.length - 1)),
  y: mix(floor, ceiling, price / 100),
}));
const first: Spot = { x: day.from, y: spots.at(0)?.y ?? floor };

const [opens, closes, returns] = [0.5, 5, 6.8];
const loop = 8;
const timeOfDay = (time: number) =>
  runsEvenly(part(time, opens, closes), 0.12) - settle(part(time, returns, returns + 0.9));

const pathUntil = (x: number) => {
  const past = spots.filter((spot) => spot.x <= x);
  const before = past.at(-1) ?? first;
  const next = spots.at(past.length) ?? before;
  const share = part(x, before.x, next.x) || 0;
  return [...past, { x, y: mix(before.y, next.y, share) }];
};

type CandleProps = { now: Spot; highest: Spot; lowest: Spot; id: string };

const Candle = ({ now, highest, lowest, id }: CandleProps) => {
  const [top, bottom] = [Math.min(first.y, now.y), Math.max(first.y, now.y)];
  const height = bottom - top;
  const body = box({ ...candle, y: top, h: height, r: Math.min(4, height / 2) });
  const whole = { left: candle.x, right: candle.x + candle.w, top: ceiling, bottom: floor };

  return (
    <>
      <Clip id={id} d={body} />
      <Ink d={`M${spine} ${highest.y}V${top}M${spine} ${bottom}V${lowest.y}`} />
      <Solid d={body} />
      {now.y < first.y ? (
        <Tint d={body} opacity={2} />
      ) : (
        <Ink as="hatch" clip={id} d={slants(whole, 7)} opacity={2} />
      )}
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 6,
  compact: { x: 28, y: 32, width: 384, height: 196 },
  draw: (time, id) => {
    const past = pathUntil(mix(day.from, day.to, timeOfDay(time)));
    const now = past.at(-1) ?? first;
    const highest = past.reduce((top, spot) => (spot.y < top.y ? spot : top));
    const lowest = past.reduce((low, spot) => (spot.y > low.y ? spot : low));
    const isOver = seen(time, closes, returns);

    return (
      <>
        <Ink as="guide" d={path(spots)} opacity={1.5} />
        <Ink
          as="transfer"
          d={`M${first.x} ${first.y}H${candle.x}M${now.x} ${now.y}H${candle.x}M${highest.x} ${highest.y}H${spine}M${lowest.x} ${lowest.y}H${spine}`}
        />
        <Ink d={path(past)} />
        <Candle highest={highest} id={`${id}-body`} lowest={lowest} now={now} />
        <Ink as="detail" d={`M${day.from} ${axis}H${day.to}M${candle.x} ${axis}h${candle.w}`} />
        <Ink d={`M${day.from} ${axis}H${now.x}`} />
        <Ink as="axis" d={`M${now.x} ${axis}V${ceiling - 10}`} />
        <Dot {...first} r={2.5} />
        <Dot {...highest} r={2.5} />
        <Dot {...lowest} r={2.5} />
        <Joint {...now} r={4} />
        <Joint x={now.x} y={axis} r={4} />
        <Label anchor="start" x={names} y={first.y}>
          First
        </Label>
        <g opacity={isOver}>
          <Label anchor="start" x={names} y={now.y}>
            Last
          </Label>
          <Label anchor="start" x={names} y={highest.y}>
            Highest
          </Label>
          <Label anchor="start" x={names} y={lowest.y}>
            Lowest
          </Label>
        </g>
        <Label anchor="start" x={day.from} y={18}>
          SSD, 1 TB
        </Label>
        <Label anchor="start" quiet x={day.from} y={axis + 18}>
          9:00
        </Label>
        <Label anchor="end" quiet x={day.to} y={axis + 18}>
          17:00
        </Label>
        <Label quiet x={spine} y={axis + 18}>
          Monday
        </Label>
      </>
    );
  },
});
