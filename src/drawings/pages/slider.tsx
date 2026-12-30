import { type Box, box, mix, runsEvenly, part, path, soft, settle } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const track: Box = { x: 60, y: 26, w: 320, h: 34, r: 17 };
const thumb = { w: 48, h: 34 };
const [from, to] = [track.x + thumb.w / 2, track.x + track.w - thumb.w / 2];
const values = [0, 20, 40, 60, 80, 100];
const pitch = (to - from) / (values.length - 1);
const [floor, ceiling] = [212, 88];
const rise = (floor - ceiling) / (values.length - 1);

const stairs = values.flatMap((_, index) => {
  const y = floor - index * rise;
  return [
    { x: Math.max(from, from + (index - 0.5) * pitch), y },
    { x: Math.min(to, from + (index + 0.5) * pitch), y },
  ];
});

const [starts, turns, ends] = [0.6, 4, 7.2];
const loop = 7.8;
const handAt = (time: number) =>
  mix(
    0.05,
    0.93,
    runsEvenly(part(time, starts, turns), 0.2) - runsEvenly(part(time, turns + 0.4, ends), 0.2)
  );

const switches = values.slice(1).map((_, index) => (index + 0.5) / (values.length - 1));
const moments = Array.from({ length: 780 }, (_, index) => index * 0.01);
const crossings = moments.flatMap((time, index) => {
  const [before, now] = [handAt(moments.at(index - 1) ?? 0), handAt(time)];
  const passed = index > 0 && switches.some((at) => before < at !== now < at);
  return passed ? [{ at: time, step: now > before ? 1 : -1 }] : [];
});
const stepAt = (time: number) =>
  crossings.reduce((step, one) => step + one.step * settle(part(time, one.at, one.at + 0.22)), 0);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.75,
  compact: { x: 48, y: 14, width: 344, height: 222 },
  draw: (time) => {
    const hand = mix(from, to, handAt(time));
    const step = stepAt(time);
    const x = from + step * pitch;
    const y = floor - step * rise;
    const value = values.at(Math.round(step)) ?? 0;

    return (
      <>
        <Ink d={box(track)} />
        <Tint d={box({ ...track, w: x - track.x + thumb.w / 2 })} opacity={2} />
        <Solid d={box({ x: x - thumb.w / 2, y: track.y, ...thumb, r: 17 })} />
        <Ink
          as="guide"
          d={values.map((_, index) => `M${from + index * pitch} ${track.y + 42}v8`).join('')}
          opacity={2}
        />
        <Ink as="axis" d={`M${hand} ${track.y + thumb.h + 14}V${floor + 10}`} />
        <Ink d={path(stairs)} />
        <Ink as="transfer" d={`M${hand + 8} ${y}H${to + 28}`} />
        <Dot x={hand} y={y} r={3.5} />
        <Label anchor="start" x={to + 36} y={y}>
          {`${value}%`}
        </Label>
        <Pointer
          press={soft(time, starts - 0.3, starts + 0.1)}
          x={hand}
          y={track.y + thumb.h / 2}
        />
        <Label quiet x={(from + to) / 2} y={floor + 24}>
          The hand glides, the value takes steps
        </Label>
      </>
    );
  },
});
