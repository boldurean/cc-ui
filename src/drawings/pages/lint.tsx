import { type Box, box, mix, seen, slants, trip } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const [left, level, wall] = [20, 274, 448];
const [top, pitch] = [48, 40];
const names = ['Copy', 'Share', 'Print', 'Move'];
const wrong = 'Print';
const bottom = top + names.length * pitch;
const middleOf = (line: number) => top + (line + 0.5) * pitch;

const missing = 118;
const slot = { x: level - missing - 14, w: missing - 8, h: 22, r: 5 };

const pushed = missing + 8;
const pin = { length: 154, before: pushed + 12, pitch: 8 };
const pins = names.flatMap((name, line) =>
  [0, 1, 2, 3, 4].map((index) => ({ name, y: top + line * pitch + (index + 0.5) * pin.pitch }))
);
const away = wall - pin.length + pin.before;
const near = level + pin.before - pushed;

const [comes, found, mends, goes, forgets] = [0.7, 1.95, 3.6, 6, 7.1];

const gaugeAt = (time: number) => mix(away, near, trip(time, comes, goes, 1.25));
const namedAt = (time: number, name: string) =>
  name === wrong ? trip(time, mends, forgets, 0.9) : 1;
const endOf = (named: number) => level - missing * (1 - named);

const pinAt = (time: number, name: string) => {
  const tip = gaugeAt(time) - pin.before;
  return time < goes
    ? Math.max(endOf(namedAt(time, name)), tip)
    : Math.min(tip + pushed, wall - pin.length);
};

const Block = ({ time }: { time: number }) => {
  const steps = names.map((name) => `H${endOf(namedAt(time, name))}v${pitch}`).join('');
  const rules = names.slice(1).map((_, line) => `M${left} ${top + (line + 1) * pitch}H${level}`);
  return (
    <>
      <Ink as="guide" d={rules.join('')} />
      <Ink d={`M${left} ${top + 8}a8 8 0 0 1 8 -8${steps}H${left + 8}a8 8 0 0 1 -8 -8z`} />
    </>
  );
};

type LineProps = { id: string; name: string; y: number; named: number };

const Line = ({ id, name, y, named }: LineProps) => {
  const end = endOf(named) - 8;
  const w = Math.max(slot.w * named, 0.1);
  const opened: Box = { ...slot, y: y - slot.h / 2, w, r: Math.min(slot.r, w / 2) };
  return (
    <>
      <Ink d={`M${left + 17} ${y - 5}l-5 5 5 5M${end - 5} ${y - 5}l5 5 -5 5`} />
      <Ink as="detail" d={`M${left + 26} ${y}h38M${left + 73} ${y}h34`} />
      <Clip id={`${id}-${name}`} d={box(opened)} />
      <g opacity={named > 0 ? 1 : 0}>
        <g clipPath={`url(#${id}-${name})`}>
          <Label anchor="start" x={slot.x + 9} y={y}>
            {`aria-label="${name}"`}
          </Label>
        </g>
        <Ink as="detail" d={box(opened)} />
      </g>
    </>
  );
};

const Gauge = ({ time }: { time: number }) => {
  const x = gaugeAt(time);
  return (
    <>
      <Ink d={pins.map(({ name, y }) => `M${pinAt(time, name)} ${y}h${pin.length}`).join('')} />
      <Solid d={box({ x: x - 10, y: top - 20, w: 20, h: bottom - top + 40, r: 7 })} />
      <Joint x={x} y={top - 10} r={4} />
      <Joint x={x} y={bottom + 10} r={4} />
    </>
  );
};

const Wall = ({ id }: { id: string }) => (
  <>
    <Clip id={`${id}-wall`} d={`M${wall} ${top}h10V${bottom}h-10z`} />
    <Ink d={`M${wall} ${top}V${bottom}`} />
    <Ink
      as="detail"
      clip={`${id}-wall`}
      d={slants({ left: wall, right: wall + 10, top, bottom }, 8)}
    />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 2.6,
  compact: { x: 12, y: 20, width: 454, height: 216 },
  draw: (time, id) => (
    <>
      <Block time={time} />
      {names.map((name, line) => (
        <Line key={name} id={id} name={name} named={namedAt(time, name)} y={middleOf(line)} />
      ))}
      <Wall id={id} />
      <Gauge time={time} />
      <Label
        note
        x={level + pin.length - missing / 2}
        y={middleOf(names.indexOf(wrong))}
        opacity={seen(time, found, mends)}
      >
        No name
      </Label>
    </>
  ),
});
