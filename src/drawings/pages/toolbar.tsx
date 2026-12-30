import { beat, box, slants, soft, spring } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Span } from '@/drawings/plan';

const names = ['Filter', 'Sort', 'Export', 'Print', 'Share', 'Archive'];
const tool = { y: 39, w: 60, h: 28, r: 7 };
const pad = 7;
const across = tool.w + pad;
const down = tool.h + 6;
const left = 14;
const [top, bottom, floor] = [tool.y - pad, tool.y + tool.h + pad, 246];
const room = { left: 0, right: 470, top: 10, bottom: floor };
const barAt = (index: number) => left + pad + index * across;

const last = names.length - 1;
const leaving = [4, 3, 2];
const moves = leaving.map((index, turn) => ({
  index,
  goes: 0.6 + turn * 1.15,
  returns: 6.7 - turn * 0.85,
}));
const loop = 8.4;
type Move = (typeof moves)[number];

const slidesAt = (time: number, { goes, returns }: Move) =>
  beat(time, goes, 0.65) - beat(time, returns + 0.3, 0.55);
const sinksAt = (time: number, { goes, returns }: Move) =>
  beat(time, goes + 0.6, 0.4) - beat(time, returns, 0.35);

const endAt = (time: number) =>
  barAt(last) - across * moves.reduce((sum, move) => sum + slidesAt(time, move), 0);
const rowAt = (time: number, index: number) =>
  moves
    .filter((move) => move.index <= index)
    .reduce((sum, move) => sum + sinksAt(time, move), index === last ? 1 : 0);

const bodyAt = (end: number) => {
  const [wall, right] = [end - pad, end + tool.w + pad];
  return `M${left + 14} ${top}H${right - 14}a14 14 0 0 1 14 14V${floor - 14}a14 14 0 0 1 -14 14H${wall + 14}a14 14 0 0 1 -14 -14V${bottom + 8}a8 8 0 0 0 -8 -8H${left + 14}a14 14 0 0 1 -14 -14V${top + 14}a14 14 0 0 1 14 -14z`;
};

type ToolProps = { name: string; index: number; row: number; end: number };

const Tool = ({ name, index, row, end }: ToolProps) => {
  const [x, y] = [Math.min(barAt(index), end), tool.y + row * down];
  const uncovered = soft(end - barAt(index), 0.6 * tool.w, tool.w);
  return (
    <>
      <Solid d={box({ ...tool, x, y })} />
      <Label
        opacity={Math.max(uncovered, soft(row, 0.4, 0.9))}
        x={x + tool.w / 2}
        y={y + tool.h / 2}
      >
        {name}
      </Label>
    </>
  );
};

const Taken = ({ id, from }: { id: string; from: number }) => {
  const { right, top: high, bottom: low } = room;
  return (
    <>
      <Clip id={`${id}-taken`} d={`M${from} ${high}H${right}V${low}H${from}z`} />
      <Ink as="hatch" clip={`${id}-taken`} d={slants(room, 14)} opacity={0.75} />
      <Ink d={`M${from} ${high}V${low}`} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.83,
  compact: { x: 6, y: 24, width: 466, height: 230 },
  draw: (time, id) => {
    const end = endAt(time);
    const platform = tool.y + (rowAt(time, last) + 1) * down - 1;

    return (
      <>
        <Taken from={end + tool.w + 2 * pad} id={id} />
        <Ink d={bodyAt(end)} />
        <Ink as="detail" d={spring(end + tool.w / 2, platform + 5, floor, 13, 6)} />
        <Solid d={box({ x: end + 2, y: platform, w: tool.w - 4, h: 5, r: 2 })} />
        {names
          .map((name, index) => (
            <Tool key={name} end={end} index={index} name={name} row={rowAt(time, index)} />
          ))
          .toReversed()}
        <Plate at={{ ...tool, x: end }} name="More" tint={2} />
        <Span from={barAt(0)} to={barAt(1) + tool.w} at={16} foot={top - 2}>
          Used most
        </Span>
      </>
    );
  },
});
