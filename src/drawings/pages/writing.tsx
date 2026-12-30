import { beat, type Box, box, part, path, settle, slants, soft } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Span } from '@/drawings/plan';

const middle = 240;
const floor = 148;
const tall = 36;
const beam: Box = { x: 36, y: floor, w: 408, h: 9, r: 1 };
const pivot = { x: middle, y: beam.y + beam.h };
const ground = { left: middle - 26, right: middle + 26, top: pivot.y + 30, bottom: pivot.y + 37 };

const empty = [
  { name: 'Are', w: 35 },
  { name: 'you', w: 36 },
  { name: 'sure', w: 39 },
  { name: 'you', w: 36 },
  { name: 'want', w: 43 },
  { name: 'to', w: 28 },
].map((word, order) => ({ ...word, goes: 1.1 + order * 0.5, returns: 5.9 + order * 0.07 }));
const carrying = [
  { name: 'delete', from: 0, to: 50 },
  { name: 'this', from: 50, to: 86 },
  { name: 'order?', from: 86, to: 136 },
];
const load = { w: 136, h: 62 };
const slope = 0.0008;

type Moves = { goes: number; returns: number };

const closedAt = (time: number, { goes, returns }: Moves) =>
  beat(time, goes + 0.2, 0.45) - beat(time, returns, 0.5);
const liftedAt = (time: number, { goes, returns }: Moves) =>
  settle(part(time, goes, goes + 0.4)) - settle(part(time, returns + 0.3, returns + 0.7));

const sum = (sizes: readonly number[]) => sizes.reduce((all, size) => all + size, 0);

const rowAt = (time: number) => {
  const rooms = empty.map((word) => word.w * (1 - closedAt(time, word)));
  const width = sum(rooms) + load.w;
  const from = middle - width / 2;
  return {
    from,
    to: from + width,
    starts: rooms.map((_, order) => from + sum(rooms.slice(0, order))),
    carried: from + sum(rooms),
    count: carrying.length + empty.filter((word) => closedAt(time, word) < 0.5).length,
  };
};

const leaned = (x: number, tilt: number) =>
  pivot.x + (x - pivot.x) * Math.cos(tilt) + (pivot.y - floor) * Math.sin(tilt);

const Empties = ({ time, starts }: { time: number; starts: readonly number[] }) =>
  empty.map((word, order) => {
    const lifted = liftedAt(time, word);
    const x = starts.at(order) ?? middle;
    const y = floor - tall - 30 * lifted;
    return lifted < 1 ? (
      <g key={word.goes} opacity={1 - lifted}>
        <Ink as="detail" d={box({ x, y, w: word.w, h: tall, r: 5 })} />
        <Label quiet x={x + word.w / 2} y={y + tall / 2}>
          {word.name}
        </Label>
      </g>
    ) : null;
  });

const Load = ({ x }: { x: number }) => {
  const y = floor - tall - load.h;
  return (
    <>
      <Solid d={box({ x, y, ...load, r: 9 })} />
      <Label anchor="start" x={x + 14} y={y + 18}>
        PO-48213
      </Label>
      <Lines lengths={[96, 68]} x={x + 14} y={y + 34} />
    </>
  );
};

const Stand = ({ id }: { id: string }) => (
  <>
    <Clip
      id={`${id}-ground`}
      d={`M${ground.left} ${ground.top}H${ground.right}V${ground.bottom}H${ground.left}z`}
    />
    <Ink d={path([{ x: middle - 15, y: ground.top }, pivot, { x: middle + 15, y: ground.top }])} />
    <Ink d={`M${ground.left} ${ground.top}H${ground.right}`} />
    <Ink as="detail" clip={`${id}-ground`} d={slants(ground, 7)} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7.6,
  still: 0.6,
  compact: { x: 24, y: 30, width: 432, height: 172 },
  draw: (time, id) => {
    const { from, to, starts, carried, count } = rowAt(time);
    const isShort = count === carrying.length;
    const tilt = slope * (carried + load.w / 2 - middle);

    return (
      <>
        <Ink as="axis" d={`M16 ${pivot.y}H464`} />
        <Stand id={id} />
        <g transform={`rotate(${(tilt * 180) / Math.PI} ${pivot.x} ${pivot.y})`}>
          <Solid d={box(beam)} />
          <Empties starts={starts} time={time} />
          {carrying.map(({ name, from: start, to: end }) => (
            <Plate
              at={{ x: carried + start, y: floor - tall, w: end - start, h: tall, r: 5 }}
              key={name}
              name={isShort && name === 'delete' ? 'Delete' : name}
              tint={2}
            />
          ))}
          <Load x={carried} />
          <Label
            quiet
            opacity={1 - soft(time, 1.2, 1.55) + soft(time, 6.8, 7.2)}
            x={(from + carried) / 2}
            y={floor - tall - 24}
          >
            These carry nothing
          </Label>
        </g>
        <Span at={pivot.y + 60} foot={pivot.y + 26} from={leaned(from, tilt)} to={leaned(to, tilt)}>
          {`${count} words`}
        </Span>
      </>
    );
  },
});
