import { type Box, box, ease, mix, morph, seen, soft } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Tint } from '@/drawings/plan';

const list: Box = { x: 132, y: 58, w: 152, h: 152, r: 12 };
const rowHeight = 28;
const items = ['Edit', 'Duplicate', 'Share', 'Archive', 'Print'];
const rowAt = (index: number): Box => ({
  x: list.x + 6,
  y: list.y + 6 + index * rowHeight,
  w: list.w - 12,
  h: rowHeight,
  r: 7,
});
const last = items.length - 1;

const step = 0.8;
const rests = 0.45;
const loop = items.length * step;
const side = 338;
const small = { w: 34, h: 12, r: 6 };
const over = (y: number): Box => ({ x: side - small.w / 2, y: y - small.h / 2, ...small });
const middleOf = ({ y, h }: Box) => y + h / 2;
const [bottom, top] = [middleOf(rowAt(last)), middleOf(rowAt(0))];

const around = (share: number): Box => {
  const [out, up, back] = [soft(share, 0, 0.3), soft(share, 0.22, 0.78), soft(share, 0.7, 1)];
  const away = morph(rowAt(last), over(bottom), out);
  const lifted = { ...away, y: mix(away.y, over(top).y, up) };
  return morph(lifted, rowAt(0), back);
};

const markAt = (time: number): Box => {
  const index = Math.floor(time / step);
  const moves = Math.max(0, (time % step) / step - rests) / (1 - rests);
  if (index >= last) return around(moves);
  return morph(rowAt(index), rowAt(index + 1), ease(moves));
};

const Way = () => (
  <Ink
    as="transfer"
    d={`M${list.x + list.w + 8} ${bottom}H${side - 22}a22 22 0 0 0 22 -22V${top + 22}a22 22 0 0 0 -22 -22H${list.x + list.w + 8}M${list.x + list.w + 14} ${top - 5}l-6 5l6 5`}
    opacity={0.7}
  />
);

const Presses = ({ time }: { time: number }) => {
  const share = (time % step) / step;
  const down = seen(share, rests - 0.12, rests + 0.3, 0.1) * 3;
  return (
    <g transform={`translate(0 ${down})`}>
      <Plate at={{ x: 60, y: 120, w: 28, h: 28, r: 7 }} tint={down} />
      <Ink d="M74 127v13M69 135l5 5l5 -5" />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.2,
  compact: { x: 50, y: 14, width: 316, height: 204 },
  draw: (time, id) => {
    const mark = markAt(time);
    return (
      <>
        <Plate at={{ x: list.x, y: 22, w: 78, h: 26, r: 8 }} name="Actions" />
        <Way />
        <Ink d={box(list)} />
        <Clip id={`${id}-mark`} d={box(mark)} />
        <Tint d={box(mark)} opacity={1.6} />
        <Ink d={box(mark)} />
        {items.map((name, index) => (
          <Label anchor="start" key={name} x={list.x + 18} y={middleOf(rowAt(index))}>
            {name}
          </Label>
        ))}
        <Presses time={time} />
        <Label anchor="start" quiet x={side + 28} y={middleOf(rowAt(2))}>
          After the last
        </Label>
        <Label anchor="start" quiet x={side + 28} y={middleOf(rowAt(2)) + 17}>
          comes the first
        </Label>
      </>
    );
  },
});
