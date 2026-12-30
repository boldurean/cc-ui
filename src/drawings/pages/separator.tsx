import {
  around,
  arrow,
  beat,
  type Box,
  box,
  rod,
  seen,
  soft,
  type Spot,
  spring,
} from '@/drawings/geometry';
import { Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const middle = 120;
const row = 29;
const menu = { x: 44, w: 190, pad: 8, r: 14 };
const groups = [
  { side: -1, names: ['Duplicate', 'Edit'] },
  { side: 1, names: ['Archive', 'Delete'] },
];
const pivot: Spot = { x: 336, y: middle };
const slat = { half: 27, r: 3 };
const shoe = { half: 50, h: 6 };

const [first, second, turns] = [1.7, 4.5, 1.1];
const loop = 5.6;

const headingAt = (time: number) =>
  (Math.PI / 2) * (1 - beat(time, first, turns) - beat(time, second, turns));

const Group = ({ side, names, from }: (typeof groups)[number] & { from: number }) => {
  const near = middle + side * (from + shoe.h / 2);
  const far = middle + side * (from + shoe.h + row);
  const block = box({ x: pivot.x - 9, y: far - row, w: 18, h: 2 * row, r: 4 });
  return (
    <>
      {names.map((name, index) => (
        <Label
          anchor="start"
          key={name}
          x={menu.x + 20}
          y={middle + side * (from + shoe.h + (index + 0.5) * row)}
        >
          {name}
        </Label>
      ))}
      <Tint d={block} opacity={2} />
      <Ink d={block} />
      <Solid
        d={box({ x: pivot.x - shoe.half, y: near - shoe.h / 2, w: 2 * shoe.half, h: shoe.h, r: 3 })}
      />
    </>
  );
};

const Turn = ({ opacity }: { opacity: number }) => {
  const [from, to] = [around(pivot, slat.half, 1.25), around(pivot, slat.half, 0.3)];
  return (
    <>
      <Ink
        as="transfer"
        d={`M${from.x} ${from.y}A${slat.half} ${slat.half} 0 0 0 ${to.x} ${to.y}`}
        opacity={opacity}
      />
      <Ink
        d={arrow(around(pivot, slat.half, 0.16), -Math.PI / 2 + 0.2, 5)}
        opacity={0.6 * opacity}
      />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.6,
  compact: { x: 36, y: 8, width: 358, height: 224 },
  draw: (time) => {
    const heading = headingAt(time);
    const opened = Math.abs(Math.sin(heading));
    const face = slat.half * opened;
    const from = face + slat.r;
    const reach = from + shoe.h + 2 * row + menu.pad;
    const list: Box = { x: menu.x, y: middle - reach, w: menu.w, h: 2 * reach, r: menu.r };
    const isLine = 1 - soft(opened, 0.3, 0.95);
    const right = menu.x + menu.w;

    return (
      <>
        <Ink d={box(list)} />
        <Ink
          d={`M${menu.x} ${middle - face}h${menu.w}M${menu.x} ${middle + face}h${menu.w}`}
          opacity={isLine}
        />
        <Ink
          as="guide"
          d={`M${right} ${middle - face}H${pivot.x}M${right} ${middle + face}H${pivot.x}`}
        />
        {[-1, 1].map((side) => (
          <Ink
            as="detail"
            d={spring(pivot.x + side * 41, middle - from, middle + from, 5, 3)}
            key={side}
          />
        ))}
        {groups.map((group) => (
          <Group {...group} from={from} key={group.side} />
        ))}
        <Turn opacity={seen(time, 0, first, 0.4)} />
        <Solid
          d={rod(around(pivot, -slat.half, heading), around(pivot, slat.half, heading), slat.r)}
        />
        <Dot {...pivot} />
        <Label anchor="start" opacity={1 - 0.6 * isLine} x={pivot.x + 68} y={middle - 9}>
          Space
        </Label>
        <Label anchor="start" opacity={0.4 + 0.6 * isLine} x={pivot.x + 68} y={middle + 9}>
          Line
        </Label>
      </>
    );
  },
});
