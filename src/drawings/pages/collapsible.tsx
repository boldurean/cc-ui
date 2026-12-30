import {
  around,
  beat,
  type Box,
  box,
  circle,
  mix,
  path,
  rod,
  type Spot,
} from '@/drawings/geometry';
import { Lines } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const bar = 108;
const [folded, raised] = [0.08, 0.8];
const slide = bar * (Math.cos(folded) - Math.cos(raised));
const depth = bar * Math.sin(folded);
const wheel = { x: 370, r: slide / Math.PI };
const row = 2 * (wheel.r + depth);
const card = { x: 86, y: 20, w: 308, r: 13 };
const upper = card.y + row;
const fixed: Spot = { x: 230, y: upper - depth };
const text = card.x + 18;

const leanAt = (time: number) => mix(folded, raised, beat(time, 0.9, 1.3) - beat(time, 4.6, 1.3));

const across = (from: number, to: number) => `M${card.x} ${from}h${card.w}V${to}h${-card.w}z`;
const slotAt = (y: number) =>
  box({ x: fixed.x + bar * Math.cos(raised) - 6, y: y - 6, w: slide + 12, h: 12, r: 6 });

type Pose = { reach: number; down: number };

const Bars = ({ reach, down, y }: Pose & { y: number }) => {
  const [left, right] = [fixed.x, fixed.x + reach];
  return (
    <>
      <Solid d={rod({ x: right, y }, { x: left, y: y + down }, 3.5)} />
      <Solid d={rod({ x: left, y }, { x: right, y: y + down }, 3.5)} />
      <Joint x={left + reach / 2} y={y + down / 2} r={2} />
    </>
  );
};

const Lift = ({ reach, down }: Pose) => (
  <>
    {[0, 1].map((stage) => (
      <Bars down={down} key={stage} reach={reach} y={fixed.y + stage * down} />
    ))}
    {[0, 1, 2].map((level) => (
      <g key={level}>
        <Joint x={fixed.x} y={fixed.y + level * down} />
        <Joint x={fixed.x + reach} y={fixed.y + level * down} />
      </g>
    ))}
  </>
);

const Arrow = ({ turned }: { turned: number }) => {
  const center = { x: wheel.x, y: card.y + row / 2 };
  const heading = Math.PI / 2 + turned;
  const tip = around(center, 3, heading);
  const wing = (side: number) => around(tip, 7, heading + (side * 3 * Math.PI) / 4);
  return (
    <>
      <Solid d={circle(center.x, center.y, wheel.r)} />
      <Ink d={path([wing(-1), tip, wing(1)])} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7,
  still: 3.2,
  compact: { x: 76, y: 10, width: 328, height: 236 },
  draw: (time, id) => {
    const lean = leanAt(time);
    const [reach, down] = [bar * Math.cos(lean), bar * Math.sin(lean)];
    const turned = (bar * Math.cos(folded) - reach) / wheel.r;
    const lower = fixed.y + 2 * down - depth;
    const whole: Box = { ...card, h: lower + row - card.y };

    return (
      <>
        <Clip id={`${id}-trigger`} d={across(card.y, upper)} />
        <Clip id={`${id}-panel`} d={across(upper, lower)} />
        <g clipPath={`url(#${id}-trigger)`}>
          <Tint d={box(whole)} opacity={2} />
        </g>
        <g clipPath={`url(#${id}-panel)`}>
          <Lines lengths={[104, 84, 98, 72, 90]} pitch={22} x={text} y={upper + 26} />
        </g>
        <Ink d={`${box(whole)}M${card.x} ${upper}h${card.w}M${card.x} ${lower}h${card.w}`} />
        <Ink as="detail" d={slotAt(fixed.y) + slotAt(lower + depth)} />
        <Arrow turned={turned} />
        <Ink d={`M${fixed.x + reach} ${fixed.y}H${wheel.x}`} />
        <Lift down={down} reach={reach} />
        <Label anchor="start" x={text} y={card.y + row / 2}>
          {turned > Math.PI / 2 ? 'Hide delivery notes' : 'Show delivery notes'}
        </Label>
        <Label anchor="start" x={text} y={lower + row / 2}>
          Invoice
        </Label>
      </>
    );
  },
});
