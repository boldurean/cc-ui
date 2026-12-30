import { around, circle, mix, part, path, runsEvenly, soft, type Spot } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const radius = 55;
const thick = 19;
const rail = { left: 67, y: 86 };
const length = 2 * Math.PI * radius;

const parts = [
  { name: 'Laptops 47%', share: 0.47, tint: 4 },
  { name: 'Phones', share: 0.26, tint: 2.6 },
  { name: 'Screens', share: 0.17, tint: 1.4 },
  { name: 'Other', share: 0.1, tint: 0.4 },
].map((one, index, all) => {
  const from = all.slice(0, index).reduce((sum, { share }) => sum + share, 0);
  return { ...one, from, to: from + one.share };
});

const steps = Array.from({ length: 49 }, (_, index) => index / 48);

const hubAt = (rolled: number): Spot => ({ x: rail.left + rolled * length, y: rail.y + radius });

const spotOn = (rolled: number, along: number, deep: number): Spot =>
  along <= rolled
    ? { x: rail.left + along * length, y: rail.y + deep }
    : around(hubAt(rolled), radius - deep, 2 * Math.PI * (along - rolled) - Math.PI / 2);

const pieceAt = (rolled: number, from: number, to: number) => {
  const edge = (deep: number) => steps.map((step) => spotOn(rolled, mix(from, to, step), deep));
  return `${path([...edge(0), ...edge(thick).toReversed()])}z`;
};

const Wheel = ({ rolled }: { rolled: number }) => {
  const hub = hubAt(rolled);
  const mark = around(hub, radius - thick, -Math.PI / 2 - 2 * Math.PI * rolled);
  return (
    <>
      <Ink as="hidden" d={circle(hub.x, hub.y, radius)} />
      <Ink as="detail" d={path([hub, mark])} />
      <Joint {...hub} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 2.5,
  compact: { x: 6, y: 58, width: 468, height: 146 },
  draw: (time) => {
    const rolled = runsEvenly(part(time, 0.9, 3.7), 0.25) - runsEvenly(part(time, 5.2, 7.7), 0.25);

    return (
      <>
        <Ink as="guide" d={`M12 ${rail.y}H468`} />
        <Ink as="axis" d={`M${hubAt(0).x} ${hubAt(0).y}H${hubAt(1).x}`} />
        <Ink as="hidden" d={parts.map(({ from, to }) => pieceAt(1, from, to)).join('')} />
        <Wheel rolled={rolled} />
        {parts.toReversed().map(({ name, from, to, tint }) => (
          <g key={name}>
            <Solid d={pieceAt(rolled, from, to)} />
            <Tint d={pieceAt(rolled, from, to)} opacity={tint} />
            <Label
              x={rail.left + ((from + to) / 2) * length}
              y={rail.y - 16}
              opacity={mix(0.5, 1, soft(rolled, from, to))}
            >
              {name}
            </Label>
          </g>
        ))}
      </>
    );
  },
});
