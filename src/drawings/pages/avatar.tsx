import { around, beat, circle, mix, part, runsEvenly, seen, slants } from '@/drawings/geometry';
import { Clip, Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const radius = 52;
const gap = (2 * radius) / 16;
const overlap = 0.3 * 2 * radius;
const nudge = 0.3 * (overlap + gap);
const level = 114;
const row = { left: 12, right: 468, top: 42, bottom: 186 };
const band = `M${row.left} ${row.top}H${row.right}V${row.bottom}H${row.left}z`;
const [near, far] = [2 * radius - overlap, 2 * radius + 7];

const letters = {
  A: 'M-9 11L0 -11L9 11M-5.7 3H5.7',
  C: 'M8.4 -7.1A11 11 0 1 0 8.4 7.1',
  F: 'M-6 11V-11H7M-6 -1H5',
  L: 'M-6 -11V11H7',
  M: 'M-9 11V-11L0 4L9 -11V11',
  Q: `${circle(0, 0, 11)}M4 4L11.5 12`,
  T: 'M-8 -11H8M0 -11V11',
};
const people = [
  { name: 'Tim Collins', first: letters.T, last: letters.C },
  { name: 'Michael Lever', first: letters.M, last: letters.L },
  { name: 'Fergal Coffey', first: letters.F, last: letters.C },
  { name: 'Anthony Quane', first: letters.A, last: letters.Q },
];

const [joins, cuts, parts, heals, loop] = [0.5, 1.8, 5, 6.3, 6.8];
const [enters, leaves, turns] = [-1.2, 1.1, 0.9];
const cutsAt = (index: number) => cuts + 0.3 * (index - 1);
const headingAt = (time: number, index: number) => {
  const share = runsEvenly(part(time, cutsAt(index), cutsAt(index) + turns), 0.25);
  return mix(enters, leaves, time > heals ? 0 : share);
};

const grooveAt = (x: number, heading: number) => {
  const center = { x, y: level };
  const punch = radius + gap;
  const [from, back] = [around(center, punch, enters), around(center, radius, enters)];
  const [outer, inner] = [around(center, punch, heading), around(center, radius, heading)];
  const edge = `M${from.x} ${from.y}A${punch} ${punch} 0 0 1 ${outer.x} ${outer.y}A${gap / 2} ${gap / 2} 0 0 1 ${inner.x} ${inner.y}`;
  return { edge, area: `${edge}A${radius} ${radius} 0 0 0 ${back.x} ${back.y}z` };
};

type PersonProps = {
  id: string;
  of: (typeof people)[number];
  x: number;
  shift: number;
  groove: { edge: string; area: string };
};

const Person = ({ id, of: { first, last }, x, shift, groove }: PersonProps) => (
  <>
    <Clip id={`${id}-left`} d={`M0 0H480V256H0z${groove.area}`} />
    <Clip id={`${id}-whole`} d={circle(x, level, radius)} />
    <g clipPath={`url(#${id}-left)`}>
      <Solid d={circle(x, level, radius)} />
    </g>
    <Ink clip={`${id}-whole`} d={groove.edge} />
    <g transform={`translate(${x + shift - 11} ${level})`}>
      <Ink d={first} />
    </g>
    <g transform={`translate(${x + shift + 11} ${level})`}>
      <Ink d={last} />
    </g>
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.7,
  compact: { x: 8, y: 36, width: 464, height: 156 },
  draw: (time, id) => {
    const close = beat(time, joins, 1.1) - beat(time, parts, 1.2);
    const step = mix(far, near, close);
    const seats = people.map((person, index) => ({
      person,
      index,
      front: 240 + (index - 2.5) * step,
      heading: headingAt(time, index),
    }));
    const behind = seats.slice(1);

    return (
      <>
        <Clip id={`${id}-band`} d={band} />
        <Tint d={band} opacity={1.4} />
        <Ink as="hatch" clip={`${id}-band`} d={slants({ ...row, left: 0 }, 8)} />
        <Ink
          as="detail"
          d={`M${row.left} ${row.top}H${row.right}M${row.left} ${row.bottom}H${row.right}`}
        />
        {seats
          .map(({ person, index, front, heading }) => (
            <Person
              key={person.name}
              groove={index > 0 ? grooveAt(front, heading) : { edge: '', area: '' }}
              id={`${id}-${index}`}
              of={person}
              shift={index > 0 ? nudge * close : 0}
              x={front + step}
            />
          ))
          .toReversed()}
        {behind.map(({ person, index, front, heading }) => (
          <g
            key={person.name}
            opacity={seen(time, cutsAt(index) - 0.15, cutsAt(index) + turns + 0.15, 0.15)}
          >
            <Dot {...around({ x: front, y: level }, radius + gap / 2, heading)} r={gap / 2} />
          </g>
        ))}
        <Label quiet x={240} y={row.bottom + 26}>
          The ground shows through
        </Label>
      </>
    );
  },
});
