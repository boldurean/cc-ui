import { areaOf, beat, type Box, slants, soft } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const wall = 12;
const size = { y: 60, w: 132, h: 108 };
const pitch = size.w - wall;
const corner = 30;
const apart = 28;
const names = ['Files', 'Media', 'More'];
const media = 174;
const words = size.y + size.h + 26;

const joins = [
  { at: 0.6, side: -1 },
  { at: 2.8, side: 1 },
];
const [parts, loop] = [6, 7.8];

const stateAt = (time: number, at: number) => ({
  near: beat(time, at, 0.9) - beat(time, parts + 0.35, 0.9),
  one: beat(time, at + 1.2, 0.6) - beat(time, parts, 0.5),
});

type Sides = { left: number; right: number };
type Place = { x: number; round: Sides };

const outline = ({ x, y, w, h }: Omit<Box, 'r'>, { left, right }: Sides) =>
  `M${x + left} ${y}H${x + w - right}a${right} ${right} 0 0 1 ${right} ${right}V${y + h - right}a${right} ${right} 0 0 1 ${-right} ${right}H${x + left}a${left} ${left} 0 0 1 ${-left} ${-left}V${y + left}a${left} ${left} 0 0 1 ${left} ${-left}z`;

const bodyOf = ({ x, round }: Place, taller = 0) =>
  outline({ x, y: size.y - taller, w: size.w, h: size.h + 2 * taller }, round);

const roomOf = ({ x, round: { left, right } }: Place) => {
  const inside = 1 - wall / corner;
  return outline(
    { x: x + wall, y: size.y + wall, w: size.w - 2 * wall, h: size.h - 2 * wall },
    { left: left * inside, right: right * inside }
  );
};

type RoomProps = { id: string; name: string; place: Place; outside: string };

const Room = ({ id, name, place, outside }: RoomProps) => {
  const hatch = (
    <Ink as="hatch" clip={`${id}-body`} d={slants(areaOf({ x: place.x, ...size }), 8)} />
  );
  return (
    <>
      <Clip id={`${id}-body`} d={bodyOf(place)} />
      <Clip id={`${id}-free`} d={`M0 0H480V256H0z${outside}`} />
      {place.x === media ? hatch : <g clipPath={`url(#${id}-free)`}>{hatch}</g>}
      <Ink clip={`${id}-free`} d={bodyOf(place)} />
      <Solid d={roomOf(place)} />
      <Label x={place.x + size.w / 2} y={size.y + size.h / 2}>
        {name}
      </Label>
    </>
  );
};

const Seam = ({ x, near, one }: { x: number; near: number; one: number }) => (
  <>
    <Label quiet opacity={soft(near, 0.8, 1) * (1 - soft(one, 0, 0.4))} x={x} y={words}>
      Two edges
    </Label>
    <Label note opacity={soft(one, 0.6, 1)} x={x} y={words}>
      One line
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 4,
  compact: { x: 6, y: 48, width: 468, height: 132 },
  draw: (time, id) => {
    const seams = joins.map(({ at, side }) => {
      const { near, one } = stateAt(time, at);
      const shift = side * (pitch + wall * (1 - one) + apart * (1 - near));
      const x = media + (size.w + shift) / 2;
      return { near, one, x, round: corner * (1 - one), beside: media + shift };
    });
    const [before, after] = seams;
    if (!before || !after) return null;
    const files = { x: before.beside, round: { left: corner, right: before.round } };
    const middle = { x: media, round: { left: before.round, right: after.round } };
    const more = { x: after.beside, round: { left: after.round, right: corner } };
    const places = [files, middle, more];

    return (
      <>
        <Tint d={places.map((place) => bodyOf(place)).join('')} opacity={1.4} />
        {places.map((place, index) => {
          const name = names.at(index) ?? '';
          const beside = bodyOf(files, -0.7) + bodyOf(more, -0.7);
          const outside = place === middle ? beside : bodyOf(middle, 0.7);
          return (
            <Room key={name} id={`${id}-${name}`} name={name} outside={outside} place={place} />
          );
        })}
        {seams.map(({ near, one, x }) => (
          <Seam key={Math.sign(x - 240)} near={near} one={one} x={x} />
        ))}
      </>
    );
  },
});
