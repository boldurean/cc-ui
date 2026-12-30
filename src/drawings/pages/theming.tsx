import { around, beat, type Box, box, circle, type Spot } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const hub: Spot = { x: 88, y: 142 };
const [rim, knob] = [46, 13];
const dial: Box = { x: hub.x - rim, y: hub.y - rim, w: 2 * rim, h: 2 * rim, r: rim };

const screen: Box = { x: 196, y: 12, w: 262, h: 232, r: 14 };
const marker: Box = { x: 216, y: 48, w: 52, h: 7, r: 3.5 };
const field: Box = { x: 222, y: 80, w: 210, h: 28, r: 7 };
const ring: Box = { x: 216, y: 74, w: 222, h: 40, r: 13 };
const tick: Box = { x: 216, y: 130, w: 24, h: 24, r: 6 };
const track: Box = { x: 216, y: 172, w: 222, h: 12, r: 6 };
const bar: Box = { ...track, w: 138 };
const button: Box = { x: 334, y: 200, w: 104, h: 32, r: 9 };
const word: Box = { x: 368, y: 207, w: 36, h: 18, r: 2 };

const themed = [marker, ring, tick, bar, button];
const shaft = 168;

const degree = Math.PI / 180;
const stops = [
  { name: 'Cobalt', heading: -135 * degree },
  { name: 'Iris', heading: -90 * degree },
  { name: 'Jade', heading: -45 * degree },
];

const placeAt = (time: number) =>
  beat(time, 1, 0.9) + beat(time, 3.1, 0.9) - 2 * beat(time, 5.3, 1.2);

const slats = ({ x, y, w, h }: Box, heading: number, pitch = 7) => {
  const lean = h / 2 / Math.tan(heading);
  const count = Math.ceil((w + h) / pitch);
  return Array.from({ length: count }, (_, index) => x - h / 2 + (index + 0.5) * pitch)
    .map((at) => `M${at - lean} ${y}L${at + lean} ${y + h}`)
    .join('');
};

const regions = [...themed, field, word].map(box).join('') + box(dial) + circle(hub.x, hub.y, knob);

const Dial = ({ heading, place }: { heading: number; place: number }) => {
  const [from, to] = [around(hub, knob, heading), around(hub, rim, heading)];
  return (
    <>
      <Ink d={circle(hub.x, hub.y, rim) + circle(hub.x, hub.y, knob)} />
      <Ink d={`M${from.x} ${from.y}L${to.x} ${to.y}`} />
      <Joint {...to} r={5} />
      {stops.map(({ name, heading: at }, index) => (
        <Label
          key={name}
          opacity={Math.abs(place - index) < 0.5 ? 1.1 : 0.55}
          {...around(hub, rim + 24, at)}
        >
          {name}
        </Label>
      ))}
    </>
  );
};

const Shaft = () => {
  const ends = themed.map(({ x, y, h }) => ({ x, y: y + h / 2 }));
  return (
    <>
      <Ink
        as="detail"
        d={`M${hub.x + rim} ${hub.y}H${shaft}M${shaft} ${ends.at(0)?.y}V${ends.at(-1)?.y}${ends.map(({ x, y }) => `M${shaft} ${y}H${x}`).join('')}`}
      />
      {ends.map(({ y }) => (
        <Joint key={y} r={y === hub.y ? 4 : 2.5} x={shaft} y={y} />
      ))}
    </>
  );
};

const Screen = () => (
  <>
    <Ink as="detail" d={box(screen)} />
    <Ink as="guide" d={`M${marker.x} ${marker.y + marker.h}H438`} />
    <Ink as="detail" d={box(field) + box(track)} />
    <Ink as="detail" d="M290 34h26M338 34h34M236 94h62M252 142h74" />
    <Ink d={themed.map(box).join('')} />
    <Ink d={`M${tick.x + 6.5} ${tick.y + 12.5}l4 4 7.5 -8.5`} />
    <Label x={marker.x + marker.w / 2} y={34}>
      Orders
    </Label>
    <Label x={button.x + button.w / 2} y={button.y + button.h / 2}>
      Save
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7.4,
  still: 2.4,
  compact: { x: 30, y: 6, width: 436, height: 244 },
  draw: (time, id) => {
    const place = placeAt(time);
    const heading = (-135 + 45 * place) * degree;

    return (
      <>
        <Clip d={regions} id={`${id}-themed`} />
        <Shaft />
        <Ink
          as="detail"
          clip={`${id}-themed`}
          d={[...themed, dial].map((part) => slats(part, heading)).join('')}
        />
        <Screen />
        <Dial heading={heading} place={place} />
      </>
    );
  },
});
