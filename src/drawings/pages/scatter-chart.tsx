import {
  circle,
  journey,
  part,
  path,
  rod,
  settle,
  soft,
  type Spot,
  spring,
} from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const corner: Spot = { x: 98, y: 206 };
const [perYear, perRepair] = [43, 19];
const each = 0.55;
const [arrives, released, leaves] = [4.1, 4.7, 7.5];

const laptops = [
  { years: 6, repairs: 5 },
  { years: 3, repairs: 5 },
  { years: 1, repairs: 1 },
  { years: 5, repairs: 6 },
  { years: 2, repairs: 4 },
  { years: 7, repairs: 8 },
  { years: 4, repairs: 3 },
].map(({ years, repairs }, index) => ({
  x: corner.x + years * perYear,
  y: corner.y - repairs * perRepair,
  at: (index + 1) * each,
  takes: each - 0.1,
}));

const meanOf = (values: readonly number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;
const middle = { x: meanOf(laptops.map(({ x }) => x)), y: meanOf(laptops.map(({ y }) => y)) };
const slope =
  meanOf(laptops.map(({ x, y }) => (x - middle.x) * (y - middle.y))) /
  meanOf(laptops.map(({ x }) => (x - middle.x) ** 2));

const rulers = path([{ x: corner.x, y: 24 }, corner, { x: 454, y: corner.y }]);
const ticks = [
  ...Array.from({ length: 9 }, (_, years) => `M${corner.x + years * perYear} ${corner.y}v-5`),
  ...Array.from({ length: 10 }, (_, repairs) => `M${corner.x} ${corner.y - repairs * perRepair}h5`),
].join('');

const [side, foot] = [corner.x - 3, corner.y + 3];
const sideRider = (y: number) => `M${side} ${y}l-9 -10h-58a6 6 0 0 0 -6 6v8a6 6 0 0 0 6 6h58z`;
const footRider = (x: number) =>
  `M${x} ${foot}l-8 9h-16a6 6 0 0 0 -6 6v9a6 6 0 0 0 6 6h48a6 6 0 0 0 6 -6v-9a6 6 0 0 0 -6 -6h-16z`;
const countOf = (count: number, one: string) => `${count} ${count === 1 ? one : `${one}s`}`;

const Riders = ({ x, y }: Spot) => (
  <>
    <Ink as="detail" d={`M${side} ${y}H${x - 8}M${x} ${foot}V${y + 8}`} />
    <Ink d={circle(x, y, 8)} />
    <Solid d={sideRider(y) + footRider(x)} />
    <Label x={side - 40} y={y}>
      {countOf(Math.round((corner.y - y) / perRepair), 'repair')}
    </Label>
    <Label x={x} y={foot + 20}>
      {countOf(Math.round((x - corner.x) / perYear), 'year')}
    </Label>
  </>
);

const Trend = ({ time }: { time: number }) => {
  const half =
    150 * (settle(part(time, arrives, arrives + 0.5)) - settle(part(time, leaves, leaves + 0.5)));
  const pulled = Math.max(time - released, 0);
  const leans = slope * (1 - Math.exp(-3.4 * pulled) * Math.cos(6.5 * pulled));
  const lineAt = (x: number) => ({ x, y: middle.y + (x - middle.x) * leans });
  if (half < 1) return null;
  return (
    <>
      {laptops.map(({ x, y }) => (
        <Ink
          key={x}
          as="detail"
          d={spring(x, y, lineAt(x).y, 4, 3)}
          opacity={soft(half - Math.abs(x - middle.x), 0, 12)}
        />
      ))}
      <Solid d={rod(lineAt(middle.x - half), lineAt(middle.x + half), 3)} />
      <Joint {...middle} r={2} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.6,
  still: 6.6,
  compact: { x: 14, y: 18, width: 446, height: 230 },
  draw: (time) => {
    const stays = 1 - soft(time, leaves + 0.4, leaves + 0.8);

    return (
      <>
        <Ink as="detail" d={ticks} />
        <Ink d={rulers} />
        <Riders {...journey(time, laptops.at(-1) ?? middle, laptops)} />
        <Trend time={time} />
        {laptops.map(({ x, y, at }) => (
          <Dot key={x} x={x} y={y} r={3.5 * soft(time, at - 0.1, at + 0.08) * stays} />
        ))}
      </>
    );
  },
});
