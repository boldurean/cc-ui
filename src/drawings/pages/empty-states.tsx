import { arrow, beat, type Box, box, morph, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const list: Box = { x: 60, y: 24, w: 360, h: 200, r: 12 };
const head = 54;
const rowAt = (index: number): Box => ({ x: 72, y: 64 + index * 38, w: 336, h: 30, r: 8 });
const rows = [0, 1, 2, 3].map(rowAt);
const first = rowAt(0);
const button: Box = { x: 196, y: 144, w: 88, h: 22, r: 7 };
const middle = list.x + list.w / 2;
const way = { left: 146, top: first.y + first.h + 8 };

const Frame = () => (
  <>
    <Ink d={box(list)} />
    <Ink as="detail" d={`M${list.x} ${head}H${list.x + list.w}M88 39h38M220 39h52M340 39h44`} />
    <Ink as="hidden" d={rows.map(box).join('')} />
  </>
);

const Content = ({ opacity }: { opacity: number }) => (
  <g opacity={opacity}>
    <Label anchor="start" x={88} y={first.y + 15}>
      Dublin
    </Label>
    <Ink as="detail" d={`M220 ${first.y + 15}h70M340 ${first.y + 15}h36`} />
  </g>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 7.6,
  still: 1.2,
  compact: { x: 54, y: 18, width: 372, height: 212 },
  draw: (time) => {
    const added = beat(time, 1.9, 1) - beat(time, 5.8, 1);
    const empty = 1 - soft(added, 0.02, 0.35);
    const press = soft(time, 1.5, 1.65) * (1 - soft(time, 1.8, 2));

    return (
      <>
        <Frame />
        <Tint d={box(first)} opacity={soft(added, 0.9, 1)} />
        <Tint d={box(button)} opacity={3 * press} />
        <Ink d={box(morph(button, first, added))} />
        <Content opacity={soft(added, 0.8, 1)} />
        <Ink
          as="transfer"
          d={`M${button.x - 4} ${button.y + 11}H${way.left}V${way.top}`}
          opacity={empty}
        />
        <Ink d={arrow({ x: way.left, y: way.top - 3 }, -Math.PI / 2)} opacity={0.6 * empty} />
        <Label opacity={empty} x={middle} y={117}>
          No sites yet
        </Label>
        <Label opacity={empty} x={middle} y={button.y + 11}>
          Add site
        </Label>
        <Label quiet x={middle} y={243}>
          The place stays, and one button fills it
        </Label>
      </>
    );
  },
});
