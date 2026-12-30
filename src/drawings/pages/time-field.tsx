import {
  around,
  type Box,
  box,
  circle,
  ease,
  mix,
  part,
  path,
  type Spot,
  swing,
} from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Span } from '@/drawings/plan';

const radius = 48;
const hour = 2 * Math.PI * radius;
const quarter = hour / 4;
const start = 240 - hour / 2;
const ground = 194;
const field: Box = { x: 184, y: 18, w: 112, h: 34, r: 8 };
const middle = field.y + field.h / 2;
const icon = { x: field.x + field.w - 20, y: middle };
const times = ['09:00', '09:15', '09:30', '09:45', '10:00'];
const marks = Array.from({ length: 13 }, (_, index) => ({
  at: index / 3,
  length: index % 3 === 0 ? 10 : 5,
}));

const first = 0.5;
const each = 1.15;
const rolls = 0.65;
const back = { at: 6, takes: 1.7 };
const loop = 8.2;

const quartersAt = (time: number) => {
  const steps = [0, 1, 2, 3].map((step) => first + step * each);
  const forward = steps.reduce((sum, at) => sum + ease(part(time, at, at + rolls)), 0);
  return forward - 4 * swing(part(time, back.at, back.at + back.takes));
};
const angleOf = (quarters: number) => (quarters * Math.PI) / 2;

const arcOf = (hub: Spot, from: number, to: number) =>
  path(Array.from({ length: 49 }, (_, index) => around(hub, radius, mix(from, to, index / 48))));

const Hands = ({ hub, r, quarters }: { hub: Spot; r: number; quarters: number }) => {
  const slow = Math.PI + angleOf(quarters) / 12;
  const minute = angleOf(quarters - 1);
  return <Ink d={path([around(hub, r * 0.44, slow), hub, around(hub, r * 0.7, minute)])} />;
};

const Wheel = ({ hub, quarters }: { hub: Spot; quarters: number }) => (
  <>
    <Ink as="detail" d={circle(hub.x, hub.y, radius)} />
    <Ink
      as="detail"
      d={marks
        .slice(1)
        .map(({ at, length }) => {
          const heading = angleOf(quarters - at + 1);
          return path([around(hub, radius - length, heading), around(hub, radius, heading)]);
        })
        .join('')}
    />
    <Ink d={arcOf(hub, angleOf(1), angleOf(quarters - 3))} />
    <Hands hub={hub} quarters={quarters} r={radius} />
    <Joint {...hub} r={3} />
  </>
);

const Scale = ({ quarters }: { quarters: number }) => (
  <>
    <Ink as="detail" d={`M${start - 48} ${ground}H${start + hour + 48}`} />
    <Ink
      d={`M${start} ${ground}H${start + quarters * quarter}${marks
        .filter(({ at }) => at <= quarters + 0.001)
        .map(({ at, length }) => `M${start + at * quarter} ${ground}v${-length}`)
        .join('')}`}
    />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.55,
  compact: { x: 34, y: 8, width: 412, height: 196 },
  draw: (time) => {
    const quarters = quartersAt(time);
    const now = Math.round(quarters);
    const x = start + quarters * quarter;

    return (
      <>
        <Scale quarters={quarters} />
        <Wheel hub={{ x, y: ground - radius }} quarters={quarters} />
        <Dot x={x} y={ground} r={3} />
        {times.map((name, index) => (
          <Label key={name} quiet={index !== now} x={start + index * quarter} y={ground + 16}>
            {name}
          </Label>
        ))}
        <Ink d={box(field)} />
        <Label anchor="start" x={field.x + 14} y={middle}>
          {times.at(now)}
        </Label>
        <Ink as="detail" d={circle(icon.x, icon.y, 7)} />
        <Hands hub={icon} quarters={quarters} r={7} />
        <Span from={start} to={start + hour} at={236} foot={224}>
          One turn is one hour
        </Span>
      </>
    );
  },
});
