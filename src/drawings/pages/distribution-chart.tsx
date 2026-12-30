import { circle, mix, part, path, settle, soft, type Spot } from '@/drawings/geometry';
import { Clip, Dot, Drawn, Ink, Label, makePlan, Tint, Words } from '@/drawings/plan';

const middle = 240;
const [rows, drop, firstPin] = [8, 11.5, 40];
const [bin, r] = [28, 4.5];
const layer = [0, -1, 1];
const counts = [3, 6, 12, 21, 27, 18, 9, 6, 3];
const hours = counts.map((_, index) => `${index + 1}`);
const left = middle - (counts.length * bin) / 2;
const right = middle + (counts.length * bin) / 2;
const [mouth, floor] = [126, 222];

const loop = 9;
const [ends, marks, leaves] = [6.1, 6.7, 8.3];

const pins = Array.from({ length: rows }, (_, row) =>
  Array.from({ length: row + 1 }, (_place, index) => ({
    x: middle + (index - row / 2) * bin,
    y: firstPin + row * drop,
  }))
).flat();

const values = counts.flatMap((count, value) => Array.from({ length: count }, () => value));
const mixed = values.map((_, index) => values.at((index * 37 + 50) % values.length) ?? 0);

const phaseOf = (value: number, index: number) => {
  const pair = Math.floor(index / 2);
  return index % 2 === 0 ? pair % Math.max(value, 1) : value + (pair % Math.max(rows - value, 1));
};

const balls = mixed.map((value, index) => {
  const before = mixed.slice(0, index).filter((one) => one === value).length;
  const turns = Array.from({ length: rows }, (_, row) =>
    (3 * row + phaseOf(value, index)) % rows < value ? 0.5 : -0.5
  );
  const bounces = Array.from({ length: rows + 1 }, (_, row) => ({
    x: middle + turns.slice(0, row).reduce((sum, turn) => sum + turn, 0) * bin,
    y: firstPin + row * drop - r - 2,
  }));
  const place = {
    x: left + (value + 0.5) * bin + (layer.at(before % layer.length) ?? 0) * 2 * r,
    y: floor - r - Math.floor(before / layer.length) * 2 * r,
  };
  return {
    place,
    stops: [{ x: middle, y: -8 }, ...bounces, place],
    starts: index === 0 ? 0.2 : 1.4 + index * 0.039,
    hop: index === 0 ? 0.13 : 0.068,
  };
});

type Ball = (typeof balls)[number];

const spotOf = ({ place, stops, starts, hop }: Ball, time: number): Spot => {
  const steps = Math.max((time - starts) / hop, 0);
  const step = Math.min(Math.floor(steps), rows + 1);
  const from = stops.at(step) ?? place;
  const to = stops.at(step + 1) ?? place;
  const share = part(steps - step, 0, step > rows ? 3.4 : 1);
  const bounce = step === 0 ? 0 : 0.35;
  return {
    x: mix(from.x, to.x, share),
    y: mix(from.y, to.y, share ** 2 * (1 + bounce) - share * bounce),
  };
};

const tops = counts.flatMap((count, value) => {
  const y = floor - (count / layer.length) * 2 * r;
  return [
    { x: left + value * bin, y },
    { x: left + (value + 1) * bin, y },
  ];
});
const shape = path([{ x: left, y: floor }, ...tops, { x: right, y: floor }]);
const mark = mouth + 5;

const walls = [
  { x: 24, y: 10 },
  { x: 8, y: 21 },
  { x: 8, y: 28 },
  { x: right - middle, y: mouth },
  { x: right - middle, y: floor },
];
const board = path([
  ...walls.map(({ x, y }) => ({ x: middle - x, y })),
  ...walls.map(({ x, y }) => ({ x: middle + x, y })).toReversed(),
]);
const dividers = counts
  .slice(1)
  .map((_, index) => `M${left + (index + 1) * bin} ${mouth + 10}V${floor}`)
  .join('');

export const { Hero, Compact } = makePlan({
  loop,
  still: 7.6,
  compact: { x: 104, y: 2, width: 272, height: 230 },
  draw: (time, id) => {
    const sinks = part(time, leaves, leaves + 0.6) ** 2 * 100;
    const places = balls.map((ball) => spotOf(ball, time));
    const all = places.map(({ x, y }) => circle(x, y + sinks, r)).join('');
    const first = places.at(0) ?? { x: middle, y: floor };
    const fades = 1 - soft(time, leaves - 0.2, leaves);
    const shareOf = (from: number, takes: number) => settle(part(time, from, from + takes));

    return (
      <>
        <Clip id={`${id}-board`} d={`M${left} 8H${right}V${floor}H${left}z`} />
        <Ink as="detail" d={board} />
        <Ink d={pins.map(({ x, y }) => circle(x, y, 1.5)).join('')} opacity={0.6} />
        <Ink as="guide" d={dividers} />
        <g clipPath={`url(#${id}-board)`}>
          <Tint d={all} opacity={2} />
          <Ink d={all} />
          <Dot x={first.x} y={first.y + sinks} r={r} />
        </g>
        <g opacity={fades}>
          <Drawn d={shape} share={shareOf(ends, 0.8)} />
          <Drawn d={`M${middle} ${floor - r}V${mark}`} share={shareOf(marks, 0.3)} />
          <Words>
            <Drawn d={`M${middle} ${mark}H${right + 12}`} share={shareOf(marks + 0.3, 0.3)} />
            <Label anchor="start" x={right + 18} y={mark} opacity={shareOf(marks + 0.4, 0.4)}>
              The middle one
            </Label>
          </Words>
        </g>
        {hours.map((hour, index) => (
          <Label key={hour} quiet x={left + (index + 0.5) * bin} y={floor + 14}>
            {hour}
          </Label>
        ))}
        <Label anchor="end" quiet x={left - 12} y={floor + 14}>
          Hours per ticket
        </Label>
      </>
    );
  },
});
