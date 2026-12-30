import {
  around,
  beat,
  type Box,
  box,
  circle,
  ease,
  middleOf,
  mix,
  part,
  path,
  runsEvenly,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Dot, Drawn, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const unit = 8;
const sheet: Box = { x: 42, y: 32, w: 24 * unit, h: 24 * unit, r: 0 };
const rails = { top: 16, bottom: 240, left: sheet.x - 14, right: sheet.x + sheet.w + 14 };
const card = { x: 312, w: 140, h: 44, r: 12 };

const quarter = Array.from({ length: 7 }, (_, index) => (index * Math.PI) / 12);
const bend = (x: number, y: number, start: number) =>
  quarter.map((angle) => around({ x, y }, 2, start + angle));
const spots = (...places: [number, number][]) => places.map(([x, y]) => ({ x, y }));
const [right, down, left, up] = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];

const strokes = [
  { icon: 'Delete', at: 0.4, takes: 0.45, line: spots([3, 6], [21, 6]) },
  {
    icon: 'Delete',
    at: 0.95,
    takes: 0.9,
    line: [...spots([19, 6]), ...bend(17, 20, right), ...bend(7, 20, down), ...spots([5, 6])],
  },
  {
    icon: 'Delete',
    at: 2,
    takes: 0.45,
    line: [...spots([8, 6]), ...bend(10, 4, left), ...bend(14, 4, up), ...spots([16, 6])],
  },
  { icon: 'Delete', at: 2.65, takes: 0.2, line: spots([10, 11], [10, 17]) },
  { icon: 'Delete', at: 3, takes: 0.2, line: spots([14, 11], [14, 17]) },
  { icon: 'Close', at: 3.9, takes: 0.4, line: spots([18, 6], [6, 18]) },
  { icon: 'Close', at: 4.45, takes: 0.4, line: spots([6, 6], [18, 18]) },
  { icon: 'Done', at: 5.55, takes: 0.6, line: spots([4, 12], [9, 17], [20, 6]) },
];
const icons = [
  { name: 'Delete', middle: 64, ready: 3.3 },
  { name: 'Close', middle: 128, ready: 4.95 },
  { name: 'Done', middle: 192, ready: 6.25 },
];
const [leaves, loop] = [7.9, 8.8];

const placed = (line: readonly Spot[], { x, y }: Spot, scale: number) =>
  line.map((spot) => ({ x: x + spot.x * scale, y: y + spot.y * scale }));

const spotOn = (line: readonly Spot[], share: number) => {
  const steps = line.map((spot, index) => {
    const before = line.at(Math.max(index - 1, 0)) ?? spot;
    return { spot, long: Math.hypot(spot.x - before.x, spot.y - before.y) };
  });
  const goal = share * steps.reduce((sum, { long }) => sum + long, 0);
  return steps.reduce(
    ({ at, rest }, { spot, long }) => ({
      at: long > 0 ? middleOf(at, spot, Math.min(rest / long, 1)) : at,
      rest: Math.max(rest - long, 0),
    }),
    { at: line.at(0) ?? sheet, rest: goal }
  ).at;
};

const shareAt = (time: number, { at, takes }: (typeof strokes)[number]) =>
  runsEvenly(part(time, at, at + takes), 0.25);

const penAt = (time: number) => {
  const index = strokes.findLastIndex(({ at }) => at <= time);
  const [now, next] = [strokes.at(Math.max(index, 0)), strokes.at((index + 1) % strokes.length)];
  if (!now || !next) return sheet;
  const goes = part(time, now.at + now.takes, next.at > now.at ? next.at : loop);
  const from = spotOn(now.line, shareAt(time, now));
  return middleOf(from, next.line.at(0) ?? from, index < 0 ? 0 : ease(goes));
};

const middle = { x: sheet.x + sheet.w / 2, y: sheet.y + sheet.h / 2 };
const grid = Array.from({ length: 13 }, (_, index) => index * 2 * unit)
  .map((at) => `M${sheet.x + at} ${sheet.y}v${sheet.h}M${sheet.x} ${sheet.y + at}h${sheet.w}`)
  .join('');
const inset = { x: sheet.x + 3 * unit, y: sheet.y + 3 * unit, w: 18 * unit, h: 18 * unit, r: 16 };
const diagonals = `M${sheet.x} ${sheet.y}l${sheet.w} ${sheet.h}M${sheet.x} ${sheet.y + sheet.h}l${sheet.w} ${-sheet.h}`;

const Icon = ({ of, time }: { of: (typeof icons)[number]; time: number }) => {
  const { name, ready } = of;
  const mine = strokes.filter(({ icon }) => icon === name);
  const goes = beat(time, ready, 0.65);
  const stays = 1 - soft(time, leaves, leaves + 0.5);
  const slot = { x: card.x + 14, y: of.middle - 12 };
  const place = middleOf(sheet, slot, goes);
  return (
    <>
      <Ink as="detail" d={box({ ...card, y: of.middle - card.h / 2 })} />
      <Ink as="hidden" d={box({ ...slot, w: 24, h: 24, r: 3 })} opacity={1 - goes * stays} />
      <Label anchor="start" opacity={0.5 + 0.5 * goes * stays} x={slot.x + 38} y={of.middle}>
        {name}
      </Label>
      {mine.map((stroke) => {
        const share = shareAt(time, stroke);
        const line = placed(stroke.line, place, mix(unit, 1, goes));
        return (
          <Drawn key={stroke.at} d={path(line)} opacity={share > 0 ? stays : 0} share={share} />
        );
      })}
    </>
  );
};

const Plotter = ({ time }: { time: number }) => {
  const pen = placed([penAt(time)], sheet, unit).at(0) ?? middle;
  const draws = strokes.some(({ at, takes }) => time > at && time < at + takes);
  return (
    <>
      <Ink
        as="detail"
        d={`M${rails.left} ${rails.top}H${rails.right}M${rails.left} ${rails.bottom}H${rails.right}M${pen.x - 5} ${rails.top}V${rails.bottom}M${pen.x + 5} ${rails.top}V${rails.bottom}`}
      />
      <Joint {...pen} r={8} />
      <Dot {...pen} r={draws ? 2.5 : 1} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 5.85,
  compact: { x: 20, y: 10, width: 440, height: 236 },
  draw: (time) => (
    <>
      <Ink as="guide" d={grid} opacity={0.7} />
      <Ink as="guide" d={circle(middle.x, middle.y, 10 * unit) + box(inset)} opacity={2} />
      <Ink as="axis" d={diagonals} />
      {icons.map((icon) => (
        <Icon key={icon.name} of={icon} time={time} />
      ))}
      <Plotter time={time} />
      <Label quiet x={card.x + card.w / 2} y={rails.bottom - 2}>
        One grid for all
      </Label>
    </>
  ),
});
