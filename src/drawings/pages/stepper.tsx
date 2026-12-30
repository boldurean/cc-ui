import { around, circle, part, path, rod, soft, type Spot, swing } from '@/drawings/geometry';
import { Clip, Dot, Drawn, Ink, Joint, Label, makePlan, Span, Tint, Words } from '@/drawings/plan';

const pitch = 92;
const reach = pitch / 2;
const hub: Spot = { x: 240, y: 170 };
const strip = { top: 56, bottom: 160, corner: 10 };
const slot = { half: 8, top: 113 };
const seat = 29;
const seatHalf = Math.sqrt(seat ** 2 - (hub.y - strip.bottom) ** 2);
const lock = { radius: 27, flat: 7.2 };
const station = { y: 84, radius: 18 };
const steps = [1, 2, 3];
const turnTakes = 1.9;
const presses = [
  { at: 0.7, by: 1 },
  { at: 3.1, by: 1 },
  { at: 6, by: -1 },
  { at: 8.4, by: -1 },
];

const turnedAt = (time: number) =>
  presses.reduce((sum, { at, by }) => sum + by * swing(part(time, at, at + turnTakes)), 0);

const movedBy = (angle: number) => {
  if (angle < Math.PI / 2) return 0;
  return angle > 1.5 * Math.PI ? 1 : (1 - Math.sin(angle)) / 2;
};

const driveAt = (time: number) => {
  const turned = turnedAt(time);
  const whole = Math.floor(turned);
  const angle = (turned - whole) * 2 * Math.PI;
  return { heading: Math.PI / 2 - angle, place: whole + movedBy(angle) + 1 };
};

const seatAt = (x: number) =>
  `H${x + seatHalf}A${seat} ${seat} 0 0 0 ${x - seatHalf} ${strip.bottom}`;
const slotAt = (x: number) =>
  `H${x + slot.half}V${slot.top + slot.half}a${slot.half} ${slot.half} 0 0 0 ${-2 * slot.half} 0V${strip.bottom}`;

const stripAt = (place: number) => {
  const left = hub.x + (0.5 - place) * pitch;
  const right = left + steps.length * pitch;
  const { top, bottom, corner } = strip;
  const under = steps.toReversed().map((step) => {
    const x = hub.x + (step - place) * pitch;
    return step === 1 ? seatAt(x) : seatAt(x) + slotAt(x - reach);
  });
  return `M${left + corner} ${top}H${right - corner}a${corner} ${corner} 0 0 1 ${corner} ${corner}V${bottom - corner}a${corner} ${corner} 0 0 1 ${-corner} ${corner}${under.join('')}H${left + corner}a${corner} ${corner} 0 0 1 ${-corner} ${-corner}V${top + corner}a${corner} ${corner} 0 0 1 ${corner} ${-corner}z`;
};

const lockAt = (heading: number) => {
  const half = Math.acos(lock.flat / lock.radius);
  const [from, to] = [
    around(hub, lock.radius, heading + half),
    around(hub, lock.radius, heading - half),
  ];
  return `M${from.x} ${from.y}A${lock.radius} ${lock.radius} 0 1 1 ${to.x} ${to.y}z`;
};

const Station = ({ step, place }: { step: number; place: number }) => {
  const ahead = step - place;
  const x = hub.x + ahead * pitch;
  const { y, radius } = station;
  const reached = 1 - soft(ahead, 0.3, 0.7);
  return (
    <>
      <Ink as="hidden" d={circle(x, y, radius)} opacity={1 - reached} />
      <Ink d={circle(x, y, radius)} opacity={reached} />
      <Drawn
        d={`M${x - 6.5} ${y + 0.5}l4.6 4.6 8.6-9.4`}
        opacity={soft(-ahead, 0.5, 0.6)}
        share={soft(-ahead, 0.45, 0.85)}
      />
      <Label quiet={reached < 0.5} opacity={1 - soft(-ahead, 0.2, 0.45)} x={x} y={y}>
        {step}
      </Label>
    </>
  );
};

const Axes = () => (
  <>
    <Ink
      as="axis"
      d={`M${hub.x} 26V${station.y - station.radius - 3}M${hub.x} ${station.y + station.radius + 3}V${hub.y - 9}M${hub.x} ${hub.y + 9}V238M${hub.x - 66} ${hub.y}h57M${hub.x + 9} ${hub.y}h57`}
    />
    <Ink as="axis" d={circle(hub.x, hub.y, reach)} />
  </>
);

const Leaders = ({ turn, hold }: { turn: Spot; hold: Spot }) => (
  <Ink
    as="detail"
    d={`${path([turn, { x: hub.x + 52, y: hub.y + 46 }])}h14${path([hold, { x: hub.x - 56, y: hub.y + 46 }])}h-14`}
  />
);

const Notes = () => {
  const [turn, hold] = [around(hub, reach, 0.7), around(hub, lock.radius, 2.75)];
  return (
    <>
      <Label quiet x={hub.x - pitch} y={16}>
        Done
      </Label>
      <Label x={hub.x} y={16}>
        Now
      </Label>
      <Label quiet x={hub.x + pitch} y={16}>
        To come
      </Label>
      <Span from={hub.x} to={hub.x + pitch} at={37} foot={strip.top - 4}>
        1 step
      </Span>
      <Label note anchor="start" x={hub.x + 72} y={hub.y + 46}>
        One press, one turn
      </Label>
      <Label quiet anchor="end" x={hub.x - 76} y={hub.y + 46}>
        Locked in between
      </Label>
      <Words>
        <Leaders turn={turn} hold={hold} />
      </Words>
    </>
  );
};

export const { Hero, Compact, Still } = makePlan({
  loop: 10.6,
  still: 2.8,
  compact: { x: 4, y: 48, width: 472, height: 184 },
  draw: (time, id) => {
    const { heading, place } = driveAt(time);
    const pin = around(hub, reach, heading);
    const body = stripAt(place);
    const arm = rod(around(hub, 8, heading), pin, 10);

    return (
      <>
        <Clip id={`${id}-body`} d={body} />
        <Clip id={`${id}-open`} d={`M-20 -20H500V276H-20z${body}${lockAt(heading)}`} />
        <g clipPath={`url(#${id}-body)`}>
          <Tint d={`M${hub.x - reach} ${strip.top}h${pitch}V${strip.bottom}h${-pitch}z`} />
        </g>
        <Axes />
        <Ink d={body} />
        {steps.map((step) => (
          <Station key={step} step={step} place={place} />
        ))}
        <Ink clip={`${id}-open`} d={arm} />
        <Ink as="hidden" clip={`${id}-body`} d={arm} />
        <Ink d={lockAt(heading) + circle(hub.x, hub.y, 5)} />
        <Joint {...pin} r={6} />
        <Dot {...pin} />
        <Notes />
      </>
    );
  },
});
