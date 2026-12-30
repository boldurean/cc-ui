import { arrow, mix, trip } from '@/drawings/geometry';
import { Ink, Label, makePlan, Words } from '@/drawings/plan';

const size = 165;
const left = 98;
const baseline = 150;
const [light, bold] = [400, 600];

const lines = [
  { name: 'Capitals', y: baseline - 0.7275 * size },
  { name: 'x-height', y: baseline - 0.5459 * size },
  { name: 'Baseline', y: baseline },
  { name: 'Descender', y: baseline + 0.2041 * size },
];
const lowest = lines.at(-1)?.y ?? baseline;

const letters = [
  { letter: 'C', thin: 0.6807, thick: 0.7064 },
  { letter: 'h', thin: 0.5449, thick: 0.5773 },
  { letter: 'i', thin: 0.1904, thick: 0.2232 },
  { letter: 'p', thin: 0.5615, thick: 0.5857 },
];
const stem = {
  order: 3,
  thin: { from: 0.0537, to: 0.137 },
  thick: { from: 0.0475, to: 0.176 },
};

const shareAt = (time: number, order: number) =>
  trip(time, 0.7 + order * 0.3, 3.8 + order * 0.3, 0.9);

const placeAt = (time: number, order: number) =>
  letters
    .slice(0, order)
    .reduce((x, { thin, thick }, index) => x + mix(thin, thick, shareAt(time, index)) * size, left);

const Stem = ({ time }: { time: number }) => {
  const { order, thin, thick } = stem;
  const share = shareAt(time, order);
  const from = placeAt(time, order) + mix(thin.from, thick.from, share) * size;
  const to = placeAt(time, order) + mix(thin.to, thick.to, share) * size;
  const y = lowest + 24;

  return (
    <>
      <Ink as="guide" d={`M${from} ${lowest + 4}V${y + 6}M${to} ${lowest + 4}V${y + 6}`} />
      <Ink as="detail" d={`M${from - 24} ${y}H${from}M${to} ${y}h24`} />
      <Ink d={arrow({ x: from, y }, 0, 5) + arrow({ x: to, y }, Math.PI, 5)} opacity={0.6} />
      <Words>
        <Label anchor="end" x={from - 32} y={y}>
          {`Weight ${Math.round(mix(light, bold, share) / 10) * 10}`}
        </Label>
      </Words>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 1.55,
  compact: { x: 84, y: 14, width: 372, height: 212 },
  draw: (time) => (
    <>
      <Ink as="detail" d={lines.map(({ y }) => `M76 ${y}H464`).join('')} />
      {lines.map(({ name, y }) => (
        <Label quiet anchor="end" key={name} x={66} y={y}>
          {name}
        </Label>
      ))}
      {letters.map(({ letter }, order) => (
        <text
          fill="none"
          fontSize={size}
          fontWeight={mix(light, bold, shareAt(time, order))}
          key={letter}
          stroke="currentColor"
          x={placeAt(time, order)}
          y={baseline}
        >
          {letter}
        </text>
      ))}
      <Stem time={time} />
      <Label quiet anchor="start" x={76} y={236}>
        The weight changes, the lines stay
      </Label>
    </>
  ),
});
