import {
  areaOf,
  beat,
  type Box,
  box,
  circle,
  path,
  slants,
  soft,
  spring,
} from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan } from '@/drawings/plan';

const line = 104;
const shell: Box = { x: 52, y: 20, w: 236, h: 84, r: 8 };
const plugDepth = 82;
const pins = [
  { x: 92, cut: 146, name: 'Name' },
  { x: 136, cut: 160, name: 'Site' },
  { x: 180, cut: 138, name: 'Date' },
  { x: 224, cut: 154, name: 'Mail' },
];
const floor = 168;
const half = 8;
const driver = 24;
const lid = 34;
const travel = 236;
const front = { x: 398, y: line + plugDepth / 2 };

const teeth = pins.flatMap(({ x, cut }, index) => {
  const next = pins.at(index + 1);
  const notch = [
    { x: x - 5, y: cut },
    { x: x + 5, y: cut },
  ];
  return next ? [...notch, { x: (x + next.x) / 2, y: Math.min(cut, next.cut) - 12 }] : notch;
});
const blade = [
  { x: -60, y: 148 },
  { x: 76, y: 148 },
  ...teeth,
  { x: 246, y: 142 },
  { x: 268, y: floor },
];

const heightAt = (x: number) => {
  const index = blade.findIndex((spot) => spot.x >= x);
  const [from, to] = [blade.at(index - 1), blade.at(index)];
  if (index <= 0 || !from || !to) return floor;
  return from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x);
};

const pinsAt = (shift: number) =>
  pins.map(({ x, cut }) => {
    const tip = Math.min(floor, heightAt(x - shift));
    return { x, tip, split: tip - (cut - line) };
  });

const Pin = ({ x, tip, split }: { x: number; tip: number; split: number }) => (
  <>
    <Ink as="detail" d={`M${x - half - 1} ${line}V${lid}h${2 * half + 2}V${line}`} />
    <Ink as="detail" d={spring(x, lid + 2, split - driver, 5)} />
    <Ink d={box({ x: x - half, y: split - driver, w: 2 * half, h: driver, r: 2 })} />
    <Ink d={`M${x - half} ${split}h${2 * half}V${tip - 6}L${x} ${tip}L${x - half} ${tip - 6}z`} />
  </>
);

const Housing = ({ id }: { id: string }) => {
  const { x, y, w, r } = shell;
  const chambers = pins.map(
    (pin) => `M${pin.x - half - 1} ${lid}h${2 * half + 2}V${line}h${-2 * half - 2}z`
  );
  return (
    <>
      <Clip id={`${id}-shell`} d={box(shell) + chambers.join('')} />
      <Ink as="hatch" clip={`${id}-shell`} d={slants(areaOf(shell))} />
      <Ink
        d={`M${x} ${line}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}V${line}M${x} ${line}V${line + plugDepth - r}a${r} ${r} 0 0 0 ${r} ${r}h${w - 2 * r}a${r} ${r} 0 0 0 ${r} ${-r}V${line}`}
      />
    </>
  );
};

const Front = ({ turned }: { turned: number }) => (
  <>
    <Ink as="detail" d={circle(front.x, front.y, 62)} />
    <Ink d={circle(front.x, front.y, plugDepth / 2)} />
    <Ink as="axis" d={`M${front.x} ${front.y - 74}v148M${front.x - 74} ${front.y}h148`} />
    <g transform={`rotate(${90 * turned} ${front.x} ${front.y})`}>
      <Ink d={box({ x: front.x - 4, y: front.y - 8, w: 8, h: 40, r: 2 })} />
    </g>
  </>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 9,
  still: 4.2,
  compact: { x: 0, y: 14, width: 474, height: 206 },
  draw: (time, id) => {
    const shift = -travel * (1 - (beat(time, 0.7, 2.6) - beat(time, 6.6, 1.9)));
    const turned = beat(time, 3.9, 0.8) - beat(time, 5.7, 0.7);
    const stacks = pinsAt(shift);
    const isSet = stacks.every(({ split }) => Math.abs(split - line) < 0.6);

    return (
      <>
        <Clip id={`${id}-sheet`} d="M0 0H480V256H0z" />
        <Housing id={id} />
        <g clipPath={`url(#${id}-sheet)`}>
          <Ink d={`${path(blade.map(({ x, y }) => ({ x: x + shift, y })))}V174H${shift - 60}`} />
        </g>
        {stacks.map((stack) => (
          <Pin key={stack.x} {...stack} />
        ))}
        <Ink as={isSet ? 'form' : 'hidden'} d={`M${shell.x - 26} ${line}H${front.x + 74}`} />
        <Front turned={turned} />
        {pins.map(({ x, name }) => (
          <Label key={name} quiet x={x} y={8}>
            {name}
          </Label>
        ))}
        <Label note x={shell.x + shell.w / 2} y={208}>
          Every answer sits on one line
        </Label>
        <Label note opacity={0.35 + 0.65 * soft(turned, 0, 0.4)} x={front.x} y={232}>
          Then it turns
        </Label>
      </>
    );
  },
});
