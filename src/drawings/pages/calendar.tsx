import { beat, type Box, box, part, settle, soft, swing } from '@/drawings/geometry';
import { Ink, Label, makePlan, Solid } from '@/drawings/plan';

const cell = 28;
const strip = 22;
const pitch = 25;
const [left, cut] = [44, 44 + 7 * cell];
const feed = 180;
const card: Box = { x: left, y: 20, w: 7 * cell, h: 194, r: 12 };
const drum = { x: 380, r: 36 };

const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const weeks = [
  { week: 0, first: 1, end: 6, pulls: 6 },
  { week: 1, first: 7, end: 13, pulls: 7 },
  { week: 2, first: 14, end: 20, pulls: 7 },
  { week: 3, first: 21, end: 27, pulls: 7 },
  { week: 4, first: 28, end: 31, pulls: 7 },
];
const days = Array.from({ length: 31 }, (_, index) => index + 1);

const [starts, each] = [0.4, 1.1];
const takes = { pull: 0.62, chop: 0.12, lift: 0.3 };
const [clears, renews] = [6.9, 7.4];
const loop = 8.2;

const pullOf = (week: number) => starts + week * each;
const cutOf = (week: number) => pullOf(week) + takes.pull;
const chops = weeks.slice(0, -1).map(({ week }) => ({ week, at: cutOf(week) }));

const pulledAt = (time: number, week: number) =>
  time > renews
    ? 7 * (swing(part(time, renews, loop)) - 1)
    : weeks
        .slice(0, week + 1)
        .reduce(
          (sum, one) => sum + one.pulls * swing(part(time, pullOf(one.week), cutOf(one.week))),
          0
        );

const liftAt = (time: number, week: number) =>
  chops.slice(week).reduce((sum, { at }) => sum + pitch * beat(time, at + 0.18, takes.lift), 0);

const bladeAt = (time: number) =>
  chops.reduce(
    (sum, { at }) =>
      sum + part(time, at, at + takes.chop) - settle(part(time, at + 0.2, at + 0.2 + takes.lift)),
    0
  );

const turnAt = (x: number) => Math.min(Math.max((x - drum.x) / drum.r, 0), Math.PI / 2);
const onDrum = (x: number) => Math.min(x, drum.x) + drum.r * Math.sin(turnAt(x));

type StripProps = { from: number; to: number; pulled: number; y: number };

const Strip = ({ from, to, pulled, y }: StripProps) => {
  const xOf = (day: number) => cut + (day - 1 - pulled) * cell;
  const inside = days.filter((day) => day >= from && day <= to);
  const [start, end] = [onDrum(xOf(from)), onDrum(xOf(to + 1))];
  if (end - start < 0.5) return null;
  return (
    <>
      <Solid d={`M${start} ${y}H${end}v${strip}H${start}z`} />
      <Ink as="guide" d={inside.map((day) => `M${onDrum(xOf(day))} ${y}v${strip}`).join('')} />
      {inside.map((day) => {
        const middle = xOf(day) + cell / 2;
        const faces = Math.cos(turnAt(middle));
        return faces > 0.3 ? (
          <g
            key={day}
            transform={`translate(${onDrum(middle)} ${y + strip / 2}) scale(${faces} 1)`}
          >
            <Label x={0} y={0} opacity={soft(faces, 0.3, 0.6)}>
              {`${day}`}
            </Label>
          </g>
        ) : null;
      })}
    </>
  );
};

const Drum = () => (
  <>
    <Ink as="axis" d={`M${drum.x} ${feed - 22}v${strip + 44}`} />
    <Ink as="detail" d={`M${drum.x - 7} ${feed}v${strip}m14 0v${-strip}`} />
    {[feed - 7, feed + strip + 2].map((y) => (
      <Solid key={y} d={box({ x: drum.x - drum.r - 5, y, w: 2 * drum.r + 10, h: 5, r: 2.5 })} />
    ))}
  </>
);

const Blade = ({ down }: { down: number }) => {
  const tip = feed - 8 + down * (strip + 10);
  return <Solid d={`M${cut} ${tip}V${tip - 46}h18v7h-13v34z`} />;
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.48,
  compact: { x: 32, y: 10, width: 400, height: 214 },
  draw: (time) => {
    const isNew = time > renews;
    const done = isNew ? [] : weeks.slice(0, chops.filter(({ at }) => time >= at).length);
    const next = weeks.at(done.length);

    return (
      <>
        <Ink as="detail" d={box(card)} />
        <Label anchor="start" x={card.x + 9} y={40}>
          December 2026
        </Label>
        {weekdays.map((name, column) => (
          <Label key={name} quiet x={left + (column + 0.5) * cell} y={66}>
            {name}
          </Label>
        ))}
        <Drum />
        <g opacity={isNew ? 1 : 1 - soft(time, clears, renews)}>
          {done.map(({ week, first, end }) => (
            <Strip
              key={week}
              from={first}
              to={end}
              pulled={pulledAt(time, week)}
              y={feed - liftAt(time, week)}
            />
          ))}
          <Strip
            from={next?.first ?? 1}
            to={31}
            pulled={pulledAt(time, next?.week ?? 0)}
            y={feed}
          />
        </g>
        <Blade down={bladeAt(time)} />
        <Label quiet anchor="start" x={278} y={112}>
          One line of 31 days,
        </Label>
        <Label quiet anchor="start" x={278} y={128}>
          cut after every Sunday
        </Label>
      </>
    );
  },
});
