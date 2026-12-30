import {
  around,
  type Box,
  box,
  circle,
  cornersOf,
  journey,
  mix,
  part,
  path,
  scaled,
  settle,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const button: Box = { x: 26, y: 88, w: 236, h: 80, r: 25 };
const center: Spot = { x: button.x + button.w / 2, y: button.y + button.h / 2 };
const gives = 0.03;
const travel = (gives * button.w) / 2;

const dial = { x: 386, y: center.y, r: 82 };
const [small, wheel, pinion] = [8, 32, 9];
const rod = 4;
const axle = {
  x: dial.x - Math.sqrt((wheel + pinion) ** 2 - (rod + small) ** 2),
  y: dial.y + rod + small,
};
const swing = ((travel / small) * wheel) / pinion;
const meshes = 0.39;
const headingOf = (share: number) => (share - 0.5) * swing - Math.PI / 2;

const ticks = Array.from({ length: 13 }, (_, index) => index / 12)
  .map((share) => {
    const start = Number.isInteger(share * 3) ? 64 : 69;
    return path([around(dial, start, headingOf(share)), around(dial, 74, headingOf(share))]);
  })
  .join('');

const teeth = (count: number) =>
  Array.from({ length: count * 4 }, (_, index) => ({
    along: ((index + 0.5) * Math.PI) / 2,
    out: index % 4 < 2 ? 1.7 : -1.7,
  }));
const gear = (at: Spot, radius: number, turned: number) =>
  `${path(teeth(radius).map(({ along, out }) => around(at, radius + out, turned + along / radius)))}z`;
const rack = (start: number, end: number) => {
  const cuts = teeth(7).map(({ along, out }) => ({ x: end - along, y: dial.y + rod + out }));
  return `M${start} ${dial.y + rod}V${dial.y - rod}H${end}V${dial.y + rod + 1.7}${path(cuts).replace('M', 'L')}V${dial.y + rod}z`;
};

const marks = cornersOf(button)
  .map(({ x, y }) => {
    const [out, up] = [Math.sign(x - center.x), Math.sign(y - center.y)];
    return `M${x + 5 * out} ${y}h${11 * out}M${x} ${y + 5 * up}v${11 * up}`;
  })
  .join('');
const axes = `M${center.x} ${button.y - 22}V${center.y - 16}M${center.x} ${center.y + 16}V${button.y + button.h + 22}M${button.x - 16} ${center.y}H${center.x - 58}M${center.x + 58} ${center.y}H${button.x + button.w}`;

const [pressed, freed, loop] = [1, 3, 5.6];
const pressedAt = (time: number) =>
  settle(part(time, pressed, pressed + 0.4)) - settle(part(time, freed, freed + 0.5));

const Face = ({ by, tint }: { by: number; tint: number }) => {
  const face = box(scaled(button, center, by));
  const plus = mix(center.x, center.x - 33, by);
  return (
    <>
      <Tint d={face} opacity={tint} />
      <Ink d={face} />
      <Ink d={`M${plus - 6 * by} ${center.y}h${12 * by}M${plus} ${center.y - 6 * by}v${12 * by}`} />
      <Label anchor="start" x={mix(center.x, center.x - 19, by)} y={center.y}>
        New order
      </Label>
    </>
  );
};

const Gauge = ({ edge, share }: { edge: number; share: number }) => {
  const heading = headingOf(share);
  const moved = travel * share;
  return (
    <>
      <Ink as="detail" d={gear(axle, wheel, -moved / small)} />
      <Ink as="detail" d={gear(dial, pinion, meshes + swing * share)} />
      <Ink d={circle(dial.x, dial.y, dial.r)} />
      <Solid d={rack(edge + 9, axle.x + 6 * Math.PI - moved)} />
      <Ink as="detail" d={gear(axle, small, -moved / small)} />
      <Dot {...axle} />
      <Joint x={edge + 5} y={dial.y} r={5} />
      <Ink as="detail" d={ticks} />
      <Ink d={path([dial, around(dial, 67, heading)])} />
      <Joint x={dial.x} y={dial.y} r={4} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 2,
  compact: { x: 6, y: 38, width: 468, height: 180 },
  draw: (time) => {
    const share = pressedAt(time);
    const by = 1 - gives * share;
    const hand = journey(time, { x: 200, y: 226 }, [
      { at: pressed - 0.1, x: 224, y: 148 },
      { at: loop - 0.3, takes: 0.9, x: 200, y: 226 },
    ]);

    return (
      <>
        <Ink as="detail" d={marks} />
        <Ink as="axis" d={axes} />
        <Face by={by} tint={2 * share} />
        <Gauge edge={mix(center.x, button.x + button.w, by)} share={share} />
        <Label note opacity={1 - 0.5 * share} {...around(dial, 100, headingOf(0))}>
          100%
        </Label>
        <Label note opacity={0.5 + 0.5 * share} {...around(dial, 98, headingOf(1))}>
          97%
        </Label>
        <Label quiet x={dial.x} y={dial.y + 58}>
          of its size
        </Label>
        <Pointer press={soft(time, pressed - 0.05, pressed + 0.55)} {...hand} />
      </>
    );
  },
});
