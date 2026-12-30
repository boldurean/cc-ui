import { arrow, beat, box, circle, middleOf, path, soft, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const floor = 216;
const left = 50;
const run = 76;
const unit = 1.9;
const lowest = 18;
const months = [
  { name: 'Jan', tickets: 34 },
  { name: 'Feb', tickets: 42 },
  { name: 'Mar', tickets: 88 },
  { name: 'Apr', tickets: 88 },
  { name: 'May', tickets: 50 },
  { name: 'Jun', tickets: 60 },
].map((month, index) => ({
  ...month,
  x: left + index * run,
  y: floor - (month.tickets - lowest) * unit,
}));

const ruler = { length: 196, width: 25, pitch: 7 };
const marks = Array.from({ length: 27 }, (_, index) => index * ruler.pitch + 7);
const rulerTicks = marks
  .map((x, index) => `M${x} ${ruler.width}v${index % 5 === 0 ? -7 : -4}`)
  .join('');

const lineAt = (place: number): Spot => {
  const index = Math.floor(place);
  const from = months.at(index) ?? { x: 0, y: 0 };
  return middleOf(from, months.at(Math.min(index + 1, months.length - 1)) ?? from, place - index);
};

const placeAt = (time: number) =>
  1 + beat(time, 1.6, 1.2) + beat(time, 3.9, 1.2) - 2 * beat(time, 6.4, 1.6);

const wordsFor = (rise: number) => {
  if (Math.abs(rise) < 0.5) return 'Same';
  return `${rise > 0 ? 'Up' : 'Down'} ${Math.round(Math.abs(rise))}`;
};

type Pair = { from: Spot; to: Spot };

const Ruler = ({ from, to }: Pair) => {
  const middle = middleOf(from, to);
  const heading = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  const { length, width } = ruler;
  return (
    <g
      transform={`translate(${middle.x} ${middle.y}) rotate(${heading}) translate(${-length / 2} ${-width})`}
    >
      <Solid d={box({ x: 0, y: 0, w: length, h: width, r: 4 })} />
      <Ink as="detail" d={rulerTicks + circle(length - 11, 9.5, 3)} />
      <Label x={length / 2} y={9.5}>
        {wordsFor((from.y - to.y) / unit)}
      </Label>
    </g>
  );
};

const Triangle = ({ from, to }: Pair) => {
  const rises = to.y < from.y;
  const corner = rises ? { x: to.x, y: from.y } : { x: from.x, y: to.y };
  const rise = Math.abs(to.y - from.y);
  const tip = rises ? to : corner;
  const size = Math.min(6, rise / 4);
  return (
    <>
      <Tint d={`${path([from, corner, to])}z`} opacity={2} />
      <Ink as="detail" d={path([rises ? from : to, corner])} />
      <Ink d={path([corner, rises ? to : from])} />
      <Ink
        d={arrow(
          { x: tip.x, y: tip.y + (rises ? 6 : 0) },
          rises ? -Math.PI / 2 : Math.PI / 2,
          size
        )}
      />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.2,
  still: 0.4,
  compact: { x: 30, y: 8, width: 420, height: 212 },
  draw: (time) => {
    const place = placeAt(time);
    const [from, to] = [lineAt(place), lineAt(place + 1)];

    return (
      <>
        <Ink as="detail" d={`M${left - 16} ${floor}H${left + 5 * run + 16}`} />
        <Ink as="guide" d={`M${from.x} ${floor}V${from.y}M${to.x} ${floor}V${to.y}`} />
        <Triangle from={from} to={to} />
        <Ink d={path(months)} />
        {months.map(({ name, x, y }) => (
          <Dot key={name} x={x} y={y} r={2.5} />
        ))}
        <Ruler from={from} to={to} />
        <Dot {...from} r={4} />
        <Dot {...to} r={4} />
        {months.map(({ name, x }) => {
          const away = Math.min(Math.abs(x - from.x), Math.abs(x - to.x)) / run;
          return (
            <Label key={name} x={x} y={floor + 18} opacity={1 - soft(away, 0.15, 0.5)}>
              {name}
            </Label>
          );
        })}
      </>
    );
  },
});
