import {
  areaOf,
  beat,
  type Box,
  box,
  fold,
  mix,
  part,
  path,
  seen,
  slants,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const page: Box = { x: 52, y: 10, w: 376, h: 206, r: 14 };
const dialog: Box = { x: 96, y: 34, w: 288, h: 136, r: 12 };
const keep: Box = { x: 246, y: 158, w: 58, h: 24, r: 6 };
const remove: Box = { ...keep, x: 312 };

const ball = 5;
const walls = {
  left: dialog.x + ball,
  right: dialog.x + dialog.w - ball,
  top: dialog.y + ball,
  bottom: keep.y - ball,
};
const start: Spot = { x: 130, y: 58 };
const door: Spot = { x: keep.x + keep.w / 2, y: walls.bottom };
const [wide, tall] = [walls.right - walls.left, walls.bottom - walls.top];
const way: Spot = { x: 2 * wide + door.x - start.x, y: 4 * tall + door.y - start.y };

const across = (at: number) => (at - start.x) / way.x;
const down = (at: number) => (at - start.y) / way.y;
const bounces = [
  down(walls.bottom),
  across(walls.right),
  down(walls.bottom + tall),
  down(walls.bottom + 2 * tall),
  down(walls.bottom + 3 * tall),
  across(walls.right + wide),
].toSorted((a, b) => a - b);

const spotAt = (share: number): Spot => ({
  x: fold(start.x + way.x * share, walls.left, walls.right),
  y: fold(start.y + way.y * share, walls.top, walls.bottom),
});

const Trace = ({ share, opacity }: { share: number; opacity: number }) => (
  <Ink
    as="transfer"
    d={path([start, ...bounces.filter((at) => at < share).map(spotAt), spotAt(share)])}
    opacity={0.8 * opacity}
  />
);

const Question = ({ id, opens, opacity }: { id: string; opens: number; opacity: number }) => (
  <g opacity={opacity}>
    <Clip
      id={`${id}-door`}
      d={`${box(page)}M${keep.x} ${keep.y}h${keep.w}v${keep.h}h${-keep.w}z`}
    />
    <Ink clip={`${id}-door`} d={box(dialog)} />
    <Lines lengths={[104, 156, 128]} x={dialog.x + 22} y={dialog.y + 24} />
    <g transform={`rotate(${76 * opens} ${keep.x + 4} ${keep.y + keep.h / 2})`}>
      <Plate at={keep} name="Keep" />
    </g>
    <Plate at={remove} name="Delete" />
  </g>
);

export const { Hero, Compact } = makePlan({
  loop: 8,
  still: 3.1,
  compact: { x: 44, y: 2, width: 392, height: 222 },
  draw: (time, id) => {
    const share = part(time, 0.6, 4.4);
    const { x, y } = spotAt(share);
    const asked = 1 - seen(time, 5.5, 7.9, 0.4);

    return (
      <>
        <Clip id={`${id}-around`} d={`${box(page)}${box(dialog)}`} />
        <Ink as="detail" d={box(page)} />
        <Ink as="hatch" clip={`${id}-around`} d={slants(areaOf(page))} opacity={asked} />
        <Question id={id} opacity={asked} opens={beat(time, 4.3, 0.4)} />
        <Trace opacity={1 - soft(time, 4.4, 5)} share={share} />
        <g opacity={soft(time, 0, 0.3) * (1 - soft(time, 7, 7.4))}>
          <Joint x={x} y={mix(y, page.y + page.h - 18, beat(time, 4.6, 0.9))} r={ball} />
        </g>
        <Label quiet x={page.x + page.w / 2} y={page.y + page.h + 20}>
          Two ways out, and no other
        </Label>
      </>
    );
  },
});
