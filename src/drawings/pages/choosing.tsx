import {
  arrow,
  box,
  ease,
  part,
  path,
  settle,
  slants,
  soft,
  spring,
  springAcross,
} from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan } from '@/drawings/plan';

const keys = [
  { name: 'Low', x: 76 },
  { name: 'Normal', x: 168 },
  { name: 'High', x: 260 },
  { name: 'Urgent', x: 352 },
];
const presses = [
  { at: 1, key: 3, last: 1 },
  { at: 3.2, key: 0, last: 3 },
  { at: 5.4, key: 2, last: 0 },
  { at: 7.6, key: 1, last: 2 },
];
const locked = 38;
const head = { top: 46, w: 66, h: 26 };
const stem = 10;
const wedge = { top: 112, h: 18, out: 10 };
const latch = { left: 28, right: 414, top: 134, bottom: 148 };
const gap = { before: stem + 12, behind: stem + 2 };
const floor = { left: 28, right: 398, top: 238, bottom: 246 };
const wall = { left: 456, right: 466, top: 120, bottom: 162 };

const goesIn = (time: number, at: number) =>
  43 * ease(part(time, at, at + 0.6)) - 5 * ease(part(time, at + 0.62, at + 0.8));
const comesOut = (time: number, at: number) => locked * settle(part(time, at + 0.32, at + 0.56));

const depthAt = (time: number, key: number) => {
  const pressed = presses.find((press) => press.key === key)?.at ?? 0;
  const freed = presses.find((press) => press.last === key)?.at ?? 0;
  if (pressed < freed) return goesIn(time, pressed) - comesOut(time, freed);
  return time < pressed ? locked - comesOut(time, freed) : goesIn(time, pressed);
};

const pushOf = (depth: number) => {
  const flat = wedge.top + depth;
  if (flat + wedge.h <= latch.top || flat >= latch.bottom) return 0;
  const reach = wedge.out * (1 - (Math.max(latch.top, flat) - flat) / wedge.h);
  return Math.max(0, reach - 2);
};

const Latch = ({ push }: { push: number }) => {
  const starts = [latch.left, ...keys.map(({ x }) => x + gap.behind)];
  const ends = [...keys.map(({ x }) => x - gap.before), latch.right];
  const pieces = starts.map((start, index) => ({ start, end: ends.at(index) ?? start }));
  const middle = (latch.top + latch.bottom) / 2;
  return (
    <>
      <Ink
        d={pieces
          .map(
            ({ start, end }) =>
              `M${start + push} ${latch.top}H${end + push}V${latch.bottom}H${start + push}z`
          )
          .join('')}
      />
      <Ink as="detail" d={springAcross(middle, latch.right + push, wall.left, 5)} />
    </>
  );
};

const Ground = ({ id }: { id: string }) => (
  <>
    <Clip
      id={`${id}-ground`}
      d={`M${wall.left} ${wall.top}h10v42h-10zM${floor.left} ${floor.top}H${floor.right}v8H${floor.left}z`}
    />
    <Ink d={`M${wall.left} ${wall.top}V${wall.bottom}M${floor.left} ${floor.top}H${floor.right}`} />
    <Ink as="detail" clip={`${id}-ground`} d={slants(wall, 8) + slants(floor, 8)} />
  </>
);

type KeyProps = { name: string; x: number; depth: number; pressing: number };

const Key = ({ name, x, depth, pressing }: KeyProps) => {
  const neck = head.top + head.h + depth;
  const flat = wedge.top + depth;
  const foot = 176 + depth;
  const finger = head.top + depth;
  return (
    <>
      <Ink as="detail" d={spring(x, foot, floor.top, 6)} />
      <Ink d={box({ x: x - head.w / 2, y: head.top + depth, w: head.w, h: head.h, r: 7 })} />
      <Ink
        d={`M${x - stem} ${neck}V${foot}H${x + stem}V${flat + wedge.h}L${x + stem + wedge.out} ${flat}H${x + stem}V${neck}`}
      />
      <Label quiet={depth < 20} x={x} y={head.top + head.h / 2 + depth}>
        {name}
      </Label>
      <Ink
        as="transfer"
        d={path([
          { x, y: finger - 30 },
          { x, y: finger - 8 },
        ])}
        opacity={pressing}
      />
      <Ink d={arrow({ x, y: finger - 5 }, Math.PI / 2)} opacity={0.6 * pressing} />
    </>
  );
};

const pressingAt = (time: number, key: number) => {
  const at = presses.find((press) => press.key === key)?.at ?? 0;
  return soft(time, at - 0.35, at - 0.1) * (1 - soft(time, at + 0.4, at + 0.7));
};

export const { Hero, Compact, Still } = makePlan({
  loop: 8.8,
  still: 1.38,
  compact: { x: 22, y: 26, width: 448, height: 224 },
  draw: (time, id) => {
    const depths = keys.map((_, key) => depthAt(time, key));

    return (
      <>
        <Latch push={Math.max(...depths.map(pushOf))} />
        <Ground id={id} />
        {keys.map(({ name, x }, key) => (
          <Key
            key={name}
            name={name}
            x={x}
            depth={depths.at(key) ?? 0}
            pressing={pressingAt(time, key)}
          />
        ))}
        <Label x={214} y={12}>
          One goes in, and the last one comes out
        </Label>
      </>
    );
  },
});
