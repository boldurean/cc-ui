import {
  beat,
  type Box,
  box,
  middleOf,
  mix,
  part,
  path,
  runsEvenly,
  seen,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const command: Box = { x: 14, y: 104, w: 168, h: 36, r: 9 };
const start: Spot = { x: 182, y: 122 };
const wagon: Box = { x: -46, y: -14, w: 92, h: 28, r: 6 };
const [bend, place, buffer] = [148, 404, 456];
const files = [
  { name: 'button.tsx', y: 70, leaves: 1.6 },
  { name: 'loader.tsx', y: 122, leaves: 2.75 },
  { name: 'engine.ts', y: 204, leaves: 3.9 },
];
const folders = [
  { name: 'components/ui', at: { x: 338, y: 28, w: 130, h: 118, r: 10 } },
  { name: 'lib', at: { x: 338, y: 162, w: 130, h: 66, r: 10 } },
];
const [clears, loop] = [6.9, 7.7];

const curveTo = (y: number) => {
  const rise = y - start.y || 0.01;
  const turn = 2 * Math.atan(Math.abs(rise) / bend);
  const radius = bend / (2 * Math.sin(turn));
  const bent = (length: number): Spot => ({
    x: radius * Math.sin(length / radius),
    y: Math.sign(rise) * radius * (1 - Math.cos(length / radius)),
  });
  return { half: turn * radius, bent };
};

const spotOn = (y: number, along: number): Spot => {
  const { half, bent } = curveTo(y);
  if (along < 0) return { x: start.x + along, y: start.y };
  if (along > 2 * half) return { x: start.x + bend + along - 2 * half, y };
  const into = bent(along);
  const out = bent(2 * half - along);
  return along < half
    ? { x: start.x + into.x, y: start.y + into.y }
    : { x: start.x + bend - out.x, y: y - out.y };
};
const lengthTo = (y: number, x: number) => 2 * curveTo(y).half + x - start.x - bend;

const axleOn = (y: number, along: number, reach: number) => {
  const [rear, front] = [spotOn(y, along - reach), spotOn(y, along + reach)];
  return { ...middleOf(rear, front), heading: Math.atan2(front.y - rear.y, front.x - rear.x) };
};

const railsOn = (y: number, length: number) =>
  [-5, 5]
    .map((aside) =>
      path(
        Array.from({ length: 49 }, (_, index) => {
          const { heading, ...middle } = axleOn(y, (index * length) / 48, 0.5);
          return {
            x: middle.x - aside * Math.sin(heading),
            y: middle.y + aside * Math.cos(heading),
          };
        })
      )
    )
    .join('');

const yard = files.map(({ y }) => `${railsOn(y, lengthTo(y, buffer))}M${buffer} ${y - 9}v18`);
const places = files.map(({ y }) => box({ ...wagon, x: place + wagon.x, y: y + wagon.y }));

const switchAt = (time: number) =>
  files.reduce((y, file) => mix(y, file.y, beat(time, file.leaves - 0.3, 0.3)), start.y);

const namedAt = (time: number) => 1 - soft(time, clears, clears + 0.2);

const File = ({ name, y, leaves, time }: (typeof files)[number] & { time: number }) => {
  const run = runsEvenly(part(time, leaves, leaves + 1.5), 0.25);
  const at = axleOn(y, mix(2 * wagon.x, lengthTo(y, place), run), 26);
  return (
    <g
      opacity={1 - soft(time, clears + 0.2, clears + 0.5)}
      transform={`translate(${at.x} ${at.y}) rotate(${(at.heading * 180) / Math.PI})`}
    >
      <Solid d={box(wagon)} />
      <Tint d={box(wagon)} />
      <Label x={0} y={0} opacity={namedAt(time)}>
        {name}
      </Label>
    </g>
  );
};

const Command = ({ id, time }: { id: string; time: number }) => {
  const typed = 20 + 140 * part(time, 0.2, 1.1);
  return (
    <>
      <Solid d={box(command)} />
      <Tint d={box(command)} opacity={2.6 * seen(time, 1.2, 1.7)} />
      <Clip id={`${id}-typed`} d={box({ ...command, w: typed })} />
      <g clipPath={`url(#${id}-typed)`}>
        <Label anchor="start" x={command.x + 14} y={start.y} opacity={namedAt(time)}>
          npx shadcn add @cc/button
        </Label>
      </g>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.8,
  compact: { x: 6, y: 20, width: 470, height: 216 },
  draw: (time, id) => (
    <>
      {folders.map(({ name, at }) => (
        <g key={name}>
          <Ink as="detail" d={box(at)} />
          <Label quiet anchor="start" x={at.x + 20} y={at.y + 14}>
            {name}
          </Label>
        </g>
      ))}
      <Ink as="detail" d={yard.join('')} />
      <Ink as="hidden" d={places.join('')} />
      <Ink d={railsOn(switchAt(time), 38)} />
      {files.map((file) => (
        <File key={file.name} {...file} time={time} />
      ))}
      <Command id={id} time={time} />
    </>
  ),
});
