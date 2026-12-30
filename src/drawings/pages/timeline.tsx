import { around, beat, circle, mix, path, soft, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const events = [
  { name: 'Ordered', when: '5 December' },
  { name: 'Packed', when: 'Yesterday' },
  { name: 'On its way', when: 'Today' },
  { name: 'Arrives', when: 'Thursday' },
];
const pitch = 45;
const heightOf = (place: number) => 98 + place * pitch;

const clock: Spot & { r: number } = { x: 134, y: 40, r: 30 };
const drum = pitch / (2 * Math.PI);
const line = clock.x + drum;
const names = line + 32;
const edge = 384;

const leaves = [0.9, 2.5, 4.1];
const takes = 1;
const wound = { at: 6.1, takes: 1.1 };
const loop = 7.6;

const turnsAt = (time: number) => leaves.reduce((sum, at) => sum + beat(time, at, takes), 0);

const ticks = Array.from({ length: 12 }, (_, hour) => (hour / 6) * Math.PI)
  .map((heading) =>
    path([around(clock, clock.r - 6, heading), around(clock, clock.r - 3, heading)])
  )
  .join('');

const Clock = ({ turns }: { turns: number }) => (
  <>
    <Solid d={circle(clock.x, clock.y, clock.r)} />
    <Ink as="detail" d={ticks} />
    <Solid d={circle(clock.x, clock.y, drum)} />
    <Ink d={path([clock, around(clock, clock.r - 9, (2 * turns - 0.5) * Math.PI)])} />
    <Dot {...clock} r={2} />
  </>
);

const Weight = ({ y }: { y: number }) => {
  const body = `M${line - 7} ${y - 11}h14l4 25h-22z`;
  return (
    <>
      <Solid d={body} />
      <Tint d={body} opacity={2.4} />
      <Joint x={line} y={y - 14} r={3} />
    </>
  );
};

type RowProps = (typeof events)[number] & { index: number; place: number };

const Row = ({ name, when, index, place }: RowProps) => {
  const spot = { x: line, y: heightOf(index) };
  const reached = mix(0.6, 1, soft(place, index - 0.4, index));
  return (
    <>
      {place > index ? (
        <Dot {...spot} r={4 * soft(place - index, 0.4, 0.7)} />
      ) : (
        <Joint {...spot} r={4} />
      )}
      <Label anchor="start" x={names} y={spot.y} opacity={reached}>
        {name}
      </Label>
      <Label anchor="end" x={edge} y={spot.y} opacity={0.7 * reached}>
        {when}
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.8,
  compact: { x: 98, y: 4, width: 292, height: 248 },
  draw: (time) => {
    const turns = turnsAt(time);
    const place = turns * (1 - beat(time, wound.at, wound.takes));
    const y = heightOf(place);

    return (
      <>
        <Label anchor="start" x={names} y={clock.y}>
          PO-48213
        </Label>
        <Clock turns={turns} />
        <Ink as="hidden" d={`M${line} ${heightOf(events.length - 1)}V${y}`} />
        <Ink d={`M${line} ${clock.y}V${y}`} />
        {events.map((event, index) => (
          <Row key={event.name} {...event} index={index} place={place} />
        ))}
        <Weight y={y} />
      </>
    );
  },
});
