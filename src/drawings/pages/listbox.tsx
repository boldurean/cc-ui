import { type Box, box, ease, journey, mix, part, soft } from '@/drawings/geometry';
import { Plate, Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const list: Box = { x: 152, y: 16, w: 196, h: 218, r: 13 };
const pitch = 30;
const names = ['Rack A1', 'Rack A2', 'Rack A3', 'Rack A4', 'Rack A5', 'Rack A6', 'Rack A7'];
const topOf = (index: number) => list.y + 4 + index * pitch;
const middleOf = (index: number) => topOf(index) + pitch / 2;

const anchor = 3;
const reaches = [
  { at: 2.2, to: 6 },
  { at: 4.2, to: 1 },
];
const picks = 0.9;
const clears = 6.2;
const loop = 7;
const sweeps = 0.6;

const endAt = (time: number) =>
  reaches.reduce((end, { at, to }) => mix(end, to, ease(part(time, at, at + sweeps))), anchor);

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.4,
  compact: { x: 54, y: 8, width: 304, height: 236 },
  draw: (time) => {
    const end = endAt(time);
    const [from, to] = [Math.min(anchor, end), Math.max(anchor, end)];
    const isOn = soft(time, picks, picks + 0.15) * (1 - soft(time, clears, clears + 0.4));
    const range: Box = {
      x: list.x + 5,
      y: topOf(from),
      w: list.w - 10,
      h: (to - from + 1) * pitch,
      r: 8,
    };
    const count = Math.round(to - from) + 1;
    const shift = soft(time, 1.7, 1.9) * (1 - soft(time, 5.4, 5.6));
    const pointer = journey(time, { x: 300, y: 246 }, [
      { at: picks, x: 300, y: middleOf(anchor) + 2 },
      ...reaches.map(({ at, to: row }) => ({ at, x: 300, y: middleOf(row) + 2 })),
      { at: loop, x: 300, y: 246 },
    ]);
    const pressed = [picks, ...reaches.map(({ at }) => at)].findLast((at) => time >= at);
    const x = list.x - 22;

    return (
      <>
        <Ink d={box(list)} />
        <Tint d={box(range)} opacity={1.8 * isOn} />
        <Ink d={box(range)} opacity={isOn} />
        <Ink as="axis" d={`M${list.x + list.w + 6} ${middleOf(anchor)}h20`} opacity={isOn} />
        {names.map((name, index) => (
          <Label anchor="start" key={name} x={list.x + 24} y={middleOf(index)}>
            {name}
          </Label>
        ))}
        <g opacity={isOn}>
          <Ink
            as="detail"
            d={`M${x} ${range.y + 3}V${range.y + range.h - 3}M${x - 4} ${range.y + 7}l8 -8M${x - 4} ${range.y + range.h + 1}l8 -8`}
          />
          <Label anchor="end" x={x - 12} y={range.y + range.h / 2 + (count === 1 ? -14 : 0)}>
            {`${count} ${count === 1 ? 'rack' : 'racks'}`}
          </Label>
          <Label anchor="start" quiet x={list.x + list.w + 32} y={middleOf(anchor)}>
            The first stays
          </Label>
        </g>
        <g transform={`translate(0 ${2 * shift})`}>
          <Plate at={{ x: 62, y: 204, w: 58, h: 28, r: 7 }} name="Shift" tint={3 * shift} />
        </g>
        <Pointer
          press={pressed === undefined ? 0 : soft(time, pressed, pressed + 0.45)}
          {...pointer}
        />
      </>
    );
  },
});
