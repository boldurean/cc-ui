import { beat, box, mix, seen, slants, soft, type Spot } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Tint, Words } from '@/drawings/plan';

const all = 100;
const [left, fork, apart, right] = [64, 152, 316, 374];
const [top, bottom, rise] = [78, 78 + all, 48];

const loop = 8;
const [lanes, spacing] = [[10, 30, 50, 70, 90], 48];
const speed = (7 * spacing) / loop;

const upAt = (time: number) => {
  const now = (time + loop) % loop;
  return 60 + 15 * beat(now, 1.4, 1) - 30 * beat(now, 3.9, 1.3) + 15 * beat(now, 6.7, 1);
};

const third = (apart - fork) / 3;
const bend = (from: number, to: number) =>
  `C${fork + third} ${from} ${apart - third} ${to} ${apart} ${to}`;
const bendBack = (from: number, to: number) =>
  `C${apart - third} ${from} ${fork + third} ${to} ${fork} ${to}`;

const roof = `M${left} ${top}H${fork}${bend(top, top - rise)}H${right}`;
const ground = `M${left} ${bottom}H${fork}${bend(bottom, bottom + rise)}H${right}`;
const channel = `${roof}V${bottom + rise}H${apart}${bendBack(bottom + rise, bottom)}H${left}z`;

const wedge = (nose: number) =>
  `M${fork} ${nose}${bend(nose, nose - rise)}H${right}V${nose + rise}H${apart}${bendBack(nose + rise, nose)}z`;

const laptop = ({ x, y }: Spot) =>
  `${box({ x: x - 5, y: y - 5, w: 10, h: 7, r: 1.5 })}M${x - 7} ${y + 4.5}h14`;

const placeOf = (x: number, lane: number, time: number): Spot => {
  const passed = upAt(time - (x - fork) / speed);
  const up = x < fork ? passed : upAt(time);
  const isUp = lane < passed;
  const [from, was, room] = isUp ? [lane, passed, up] : [all - lane, all - passed, all - up];
  const between = Math.min(Math.max((from / was) * room, 10), room - 10);
  const offset = mix(from, between, soft(x, fork - 50, fork));
  const lifted = rise * soft(x, fork, apart);
  return { x, y: isUp ? top - lifted + offset : bottom + lifted - offset };
};

const laptopsAt = (time: number) =>
  lanes
    .flatMap((lane, row) =>
      Array.from({ length: 8 }, (_, index) => {
        const along = (speed * time + (row * spacing) / 3) % spacing;
        return laptop(placeOf(left + along + (index - 1) * spacing, lane, time));
      })
    )
    .join('');

type EndProps = { x: number; from: number; to: number };

const Height = ({ x, from, to, amount }: EndProps & { amount: number }) => {
  const middle = (from + to) / 2;
  return (
    <Words>
      <Ink
        as="detail"
        d={`M${x} ${from}V${middle - 9}M${x} ${middle + 9}V${to}M${x - 4} ${from + 4}l8 -8M${x - 4} ${to + 4}l8 -8`}
      />
      <Label quiet x={x} y={middle}>
        {`${amount}`}
      </Label>
    </Words>
  );
};

const End = ({ x, from, to }: EndProps) => (
  <Solid d={box({ x: x - 4, y: from, w: 8, h: to - from, r: 2 })} />
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.4,
  compact: { x: 52, y: 20, width: 334, height: 216 },
  draw: (time, id) => {
    const nose = top + upAt(time);
    const upNow = Math.round(upAt(time));
    const again = { x: right, from: top - rise, to: nose - rise };
    const recycled = { x: right, from: nose + rise, to: bottom + rise };
    const isHeld = seen(time, 1, 2.6) + seen(time, 3.5, 5.4) + seen(time, 6.3, 7.9);

    return (
      <>
        <Clip id={`${id}-channel`} d={channel} />
        <Clip id={`${id}-wedge`} d={wedge(nose)} />
        <Tint d={channel} />
        <Ink clip={`${id}-channel`} d={laptopsAt(time)} opacity={0.6} />
        <Ink d={roof + ground} />
        <Solid d={wedge(nose)} />
        <Ink
          as="hatch"
          clip={`${id}-wedge`}
          d={slants({ left: fork, right, top: top - rise, bottom: bottom + rise })}
        />
        <End from={top} to={bottom} x={left} />
        <End {...again} />
        <End {...recycled} />
        <Height amount={all} from={top} to={bottom} x={left - 22} />
        <Height {...again} amount={upNow} x={right + 22} />
        <Height {...recycled} amount={all - upNow} x={right + 22} />
        <Label anchor="start" x={left - 4} y={top - 16}>
          Laptops
        </Label>
        <Label anchor="start" x={right + 38} y={(again.from + again.to) / 2}>
          Used again
        </Label>
        <Label anchor="start" x={right + 38} y={(recycled.from + recycled.to) / 2}>
          Recycled
        </Label>
        <g opacity={isHeld}>
          <Pointer x={apart + 20} y={nose} />
        </g>
      </>
    );
  },
});
