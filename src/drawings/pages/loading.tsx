import { beat, type Box, box, circle, mix, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Span } from '@/drawings/plan';

const tray: Box = { x: 24, y: 32, w: 222, h: 176, r: 12 };
const parts = [
  { d: box({ x: 44, y: 116, w: 182, h: 72, r: 8 }), axis: 152, end: 226, at: 0.8 },
  { d: circle(64, 72, 20), axis: 72, end: 84, at: 1.9 },
  { d: box({ x: 100, y: 56, w: 126, h: 12, r: 6 }), axis: 62, end: 226, at: 2.7 },
  { d: box({ x: 100, y: 78, w: 82, h: 12, r: 6 }), axis: 84, end: 182, at: 3.1 },
];
const travel = 236;
const takes = 0.95;
const leaves = 6;

const arrivedAt = (time: number) =>
  parts.map(({ at }, index) => beat(time, at, takes) - beat(time, leaves + 0.12 * index, takes));

export const { Hero, Compact, Still } = makePlan({
  loop: 8,
  still: 2.6,
  compact: { x: 18, y: 26, width: 456, height: 188 },
  draw: (time) => {
    const arrived = arrivedAt(time);

    return (
      <>
        <Ink d={box(tray)} />
        <Ink as="hidden" d={parts.map(({ d }) => d).join('')} />
        <Ink
          as="axis"
          d={parts.map(({ axis, end }) => `M${end + 6} ${axis}H472`).join('')}
          opacity={0.55}
        />
        {parts.map(({ d, axis }, index) => {
          const share = arrived.at(index) ?? 0;
          return (
            <g key={axis} transform={`translate(${travel * (1 - share)} 0)`}>
              <Ink d={d} opacity={mix(0.42, 1, soft(share, 0, 0.3))} />
            </g>
          );
        })}
        <Span from={tray.x} to={tray.x + tray.w} at={228} foot={tray.y + tray.h + 4}>
          Same size all along
        </Span>
        <Label x={tray.x + tray.w / 2} y={16}>
          The place is ready first
        </Label>
        <Label quiet x={375} y={16}>
          On its way
        </Label>
        <Label quiet x={375} y={228}>
          {`${arrived.filter((share) => share > 0.98).length} of ${parts.length} here`}
        </Label>
      </>
    );
  },
});
