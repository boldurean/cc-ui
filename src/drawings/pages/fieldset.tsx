import { around, type Box, box, path, rod, soft, type Spot, trip } from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const rows = ['Street', 'City', 'Postcode', 'Country'].map((name, index) => ({
  name,
  y: 88 + index * 44,
}));
const [first, last] = [88, 220];
const bus: Box = { x: 34, y: first - 14, w: 10, h: last - first + 28, r: 3 };
const hinge = 78;
const blade = 78;
const contact = hinge + blade;
const tie = 48;
const widest = 0.56;
const field = { x: 232, w: 208, h: 32, r: 9 };
const handle = { reach: 52, w: 14, h: 28, r: 7 };

const [opens, closes, takes] = [0.9, 3.7, 0.8];
const turnedAt = (time: number) => widest * trip(time, opens, closes, takes);

const Pole = ({ y, turned, live }: { y: number; turned: number; live: number }) => {
  const at: Spot = { x: hinge, y };
  const wire = `M${contact + 6} ${y}H${field.x}`;
  return (
    <>
      <Ink d={`M${bus.x + bus.w} ${y}H${hinge}`} />
      <Ink
        as="transfer"
        d={path(
          [0.1, 0.24, 0.38, 0.52, 0.66, 0.8].map((share) => around(at, blade, -widest * share))
        )}
        opacity={0.7}
      />
      <Ink as="hidden" d={wire} opacity={1 - live} />
      <Ink d={wire} opacity={live} />
      <Joint x={contact} y={y} r={6} />
      <Solid d={rod(at, around(at, blade, -turned), 3.5)} />
      <Joint {...at} r={5} />
      <Dot {...at} />
    </>
  );
};

const Field = ({ name, y, live }: { name: string; y: number; live: number }) => {
  const frame = box({ ...field, y: y - field.h / 2 });
  return (
    <>
      <Tint d={frame} opacity={live} />
      <Ink as="hidden" d={frame} opacity={1 - live} />
      <Ink d={frame} opacity={live} />
      <Label anchor="start" opacity={0.45 + 0.55 * live} x={field.x + 14} y={y}>
        {name}
      </Label>
    </>
  );
};

const Lever = ({ turned, live }: { turned: number; live: number }) => {
  const tied = (y: number) => around({ x: hinge, y }, tie, -turned);
  const top = tied(first);
  const grip = { ...handle, x: top.x - handle.w / 2, y: top.y - handle.reach };
  return (
    <>
      <Solid d={rod({ x: top.x, y: grip.y + handle.h }, tied(last), 4.5)} />
      <Solid d={box(grip)} />
      {rows.map(({ name, y }) => (
        <Dot key={name} {...tied(y)} r={2} />
      ))}
      <Label quiet anchor="end" x={grip.x - 11} y={grip.y + handle.h / 2}>
        {live > 0.5 ? 'On' : 'Off'}
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.4,
  still: 2.6,
  compact: { x: 24, y: 6, width: 426, height: 238 },
  draw: (time) => {
    const turned = turnedAt(time);
    const live = 1 - soft(turned, 0.03, 0.14);

    return (
      <>
        <Solid d={box(bus)} />
        {rows.map(({ name, y }) => (
          <g key={name}>
            <Pole live={live} turned={turned} y={y} />
            <Field live={live} name={name} y={y} />
          </g>
        ))}
        <Lever live={live} turned={turned} />
        <Label anchor="start" opacity={0.6 + 0.6 * live} x={field.x + 1} y={52}>
          Delivery address
        </Label>
      </>
    );
  },
});
