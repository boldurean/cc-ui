import { type Box, box, journey, mix, seen, soft, trip } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Dot, Drawn, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const unit = 6;
const square: Box = { x: 72, y: 70, w: 16 * unit, h: 16 * unit, r: 5 * unit };
const line: Box = { x: 52, y: 50, w: 376, h: 136, r: 22 };
const middle = square.y + square.h / 2;
const tick = 'M96 121l16 18l28 -42';
const grid = [2, 4, 6, 8, 10, 12, 14]
  .map((at) => at * unit)
  .map((at) => `M${square.x + at} ${square.y}v${square.h}M${square.x} ${square.y + at}h${square.w}`)
  .join('');

const [on, off] = [1.2, 4.2];
const words = { x: 316, y: middle + 14 };
const runs = 0.5;

const Pulse = ({ time, at }: { time: number; at: number }) => {
  const share = soft(time, at, at + runs);
  const from = square.x + square.w;
  return share > 0 && share < 1 ? (
    <Dot x={mix(words.x - 10, from, share)} y={middle} r={3} />
  ) : null;
};

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 3,
  compact: { x: 44, y: 42, width: 392, height: 152 },
  draw: (time) => {
    const ticked = trip(time, on + runs, off + runs, 0.35);
    const press = Math.max(soft(time, on, on + 0.5) % 1, soft(time, off, off + 0.5) % 1);
    const pointer = journey(time, { x: 404, y: 226 }, [
      { at: on, ...words },
      { at: off - 0.4, takes: 0.6, x: words.x + 42, y: words.y },
      { at: 6.4, takes: 0.8, x: 404, y: 226 },
    ]);
    const lit = Math.max(seen(time, on, on + 1), seen(time, off, off + 1));

    return (
      <>
        <Tint d={box(line)} opacity={0.7 * lit} />
        <Ink as="transfer" d={box(line)} />
        <Solid d={box(square)} />
        <Ink as="guide" d={grid} />
        <Ink
          as="axis"
          d={`M${square.x - 12} ${middle}h${square.w + 24}M${square.x + square.w / 2} ${square.y - 12}v${square.h + 24}`}
        />
        <Ink as="hidden" d={tick} />
        <Drawn d={tick} opacity={ticked > 0 ? 1 : 0} share={ticked} />
        <Ink as="detail" d={`M${square.x + square.w + 6} ${middle}H${words.x - 16}`} />
        <Pulse at={on} time={time} />
        <Pulse at={off} time={time} />
        <Label anchor="start" x={208} y={middle - 16}>
          Email me when the parts arrive
        </Label>
        <Pointer press={press} {...pointer} />
        <Label quiet x={line.x + line.w / 2} y={line.y + line.h + 22}>
          The whole line is the target
        </Label>
      </>
    );
  },
});
