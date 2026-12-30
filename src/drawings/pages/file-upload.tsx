import {
  areaOf,
  around,
  beat,
  type Box,
  box,
  circle,
  mix,
  morph,
  part,
  path,
  runsEvenly,
  seen,
  settle,
  slants,
  soft,
} from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Words } from '@/drawings/plan';

const perMegabyte = 9;
const ground = 206;
const limit = ground - 10 * perMegabyte;
const wall = { x: 240, y: 18, w: 12, h: limit - 18 };
const beam = { x: 216, y: 18, w: 60, h: 10 };
const belt: Box = { x: 58, y: ground, w: 244, h: 16, r: 8 };
const rollers = [66, 98.5, 131, 163.5, 196, 228.5, 261, 294];
const sheet = { w: 44, fold: 10 };

const [starts, knocks, clears, renews] = [0.5, 3.3, 6.1, 6.5];
const loop = 7.1;
const queue = { x: 62, pitch: 58 };
const files = [
  { name: 'Site plan', size: 4, x: queue.x + 2 * queue.pitch, leaves: 2.1 },
  { name: 'Rack photo', size: 8, x: queue.x + queue.pitch, leaves: 3.2 },
  { name: 'Site video', size: 14, x: queue.x, leaves: 2 * loop },
];
const way = wall.x - sheet.w - queue.x;
const top = ground - 14 * perMegabyte;

const list: Box = { x: 316, y: 56, w: 150, h: 150, r: 12 };
const rowAt = (row: number) => list.y + 48 + row * 36;

const beltAt = (time: number) => {
  const runs = way * runsEvenly(part(time, starts, knocks), 0.12);
  const bounces = 6 * Math.sin(Math.PI * part(time, knocks, knocks + 0.4));
  return runs - bounces;
};

const outlineOf = ({ x, y, w, h, r }: Box) =>
  `M${x} ${y}h${w - r}l${r} ${r}v${h - r}h${-w}zM${x + w - r} ${y}v${r}h${r}`;

type FileProps = (typeof files)[number] & { time: number; row: number };

const File = ({ name, size, x, leaves, time, row }: FileProps) => {
  const h = size * perMegabyte;
  const carried = x + beltAt(Math.min(time, leaves + 0.2));
  const moved = beat(time, leaves, 0.75);
  const at = morph(
    { x: carried, y: ground - h, w: sheet.w, h, r: sheet.fold },
    { x: list.x + 18, y: rowAt(row) - 8, w: 13, h: 16, r: 4 },
    moved
  );
  const written = soft(moved, 0.8, 1);
  return (
    <>
      <Solid d={outlineOf(at)} />
      <Label x={at.x + at.w / 2} y={ground - 17} opacity={1 - soft(moved, 0, 0.12)}>
        {`${size} MB`}
      </Label>
      <Label anchor="start" x={list.x + 39} y={rowAt(row)} opacity={written}>
        {name}
      </Label>
      <Label quiet anchor="end" x={list.x + list.w - 15} y={rowAt(row)} opacity={written}>
        {`${size} MB`}
      </Label>
    </>
  );
};

const List = () => (
  <>
    <Ink as="detail" d={box(list)} />
    <Label anchor="start" x={list.x + 13} y={list.y + 18}>
      Files
    </Label>
    {files.map(({ name }, row) => (
      <Ink
        as="hidden"
        key={name}
        d={box({ x: list.x + 9, y: rowAt(row) - 14, w: list.w - 18, h: 28, r: 7 })}
      />
    ))}
  </>
);

const Belt = ({ moved }: { moved: number }) => (
  <>
    <Ink d={box(belt)} />
    <Ink
      as="detail"
      d={rollers
        .map((x) => {
          const hub = { x, y: ground + belt.r };
          return circle(x, hub.y, 5) + path([hub, around(hub, 5, moved / belt.r)]);
        })
        .join('')}
    />
  </>
);

const Gate = ({ id }: { id: string }) => {
  const outline = `M${beam.x} ${beam.y}h${beam.w}v${beam.h}H${wall.x + wall.w}V${limit}H${wall.x}V${beam.y + beam.h}H${beam.x}z`;
  const [middle, foot] = [(limit + ground) / 2, 34];
  return (
    <>
      <Clip id={`${id}-wall`} d={outline} />
      <Ink as="detail" clip={`${id}-wall`} d={slants(areaOf({ ...beam, h: wall.h }), 8)} />
      <Ink d={outline} />
      <Ink as="axis" d={`M${foot - 12} ${limit}H${wall.x - 4}`} />
      <Words>
        <Ink
          as="detail"
          d={`M${foot} ${limit}V${middle - 10}M${foot} ${middle + 10}V${ground}M${foot - 4} ${limit + 4}l8 -8M${foot - 4} ${ground + 4}l8 -8M${foot - 12} ${ground}h24`}
        />
      </Words>
      <Label quiet x={foot} y={middle}>
        10 MB
      </Label>
    </>
  );
};

const Excess = ({ id, x, opacity }: { id: string; x: number; opacity: number }) => {
  const over = { x, y: top, w: sheet.w, h: limit - top };
  return (
    <g opacity={opacity}>
      <Clip
        id={`${id}-over`}
        d={`M${x} ${top}h${sheet.w - sheet.fold}v${sheet.fold}h${sheet.fold}V${limit}H${x}z`}
      />
      <Ink as="detail" clip={`${id}-over`} d={slants(areaOf(over), 7)} />
      <Label quiet anchor="end" x={x - 10} y={(top + limit) / 2}>
        4 MB too big
      </Label>
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.4,
  compact: { x: 48, y: 12, width: 426, height: 218 },
  draw: (time, id) => {
    const isNew = time > renews;
    const clock = isNew ? 0 : time;
    const arrives = isNew ? mix(-12, 0, settle(part(time, renews, loop))) : 0;
    const there = isNew ? soft(time, renews, loop - 0.1) : 1 - soft(time, clears, renews);

    return (
      <>
        <List />
        <Belt moved={beltAt(clock) + arrives} />
        <Gate id={id} />
        <g opacity={there} transform={`translate(${arrives} 0)`}>
          {files.map((file, row) => (
            <File key={file.name} {...file} row={row} time={clock} />
          ))}
        </g>
        <Excess
          id={id}
          x={queue.x + beltAt(clock)}
          opacity={seen(time, knocks + 0.1, renews, 0.4)}
        />
        <Label quiet x={180} y={238}>
          What fits goes through
        </Label>
      </>
    );
  },
});
