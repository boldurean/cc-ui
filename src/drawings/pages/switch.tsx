import { type Box, box, circle, ease, mix, part, path, soft, type Spot } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const track: Box = { x: 134, y: 28, w: 212, h: 92, r: 46 };
const thumb = 76;
const inset = 8;
const middle = track.x + track.w / 2;
const travel = track.w - thumb - 2 * inset;
const stretch = 10;

const [floor, hill, ball] = [214, 46, 8];
const heightAt = (place: number) => floor - hill * (1 - place ** 2) ** 2;
const toX = (place: number) => middle + (place * travel) / 2;
const curve = Array.from({ length: 97 }, (_, index) => -1.42 + (index * 2.84) / 96).map(
  (place) => ({
    x: toX(place),
    y: heightAt(place),
  })
);

const flips = [1, 3.8];
const loop = 5.6;
const pushes = 0.6;

const placeAfter = (since: number) => {
  if (since < pushes) return mix(-1, 0, ease(part(since, 0, pushes)));
  const falls = since - pushes;
  return 1 - Math.exp(-6 * falls) * Math.cos(9 * falls);
};

const placeAt = (time: number) => {
  const [on = 0, off = 0] = flips;
  if (time < on) return -1;
  return time < off ? placeAfter(time - on) : -placeAfter(time - off);
};

const pressAt = (time: number) =>
  flips.reduce(
    (sum, at) =>
      sum + soft(time, at - 0.15, at + 0.1) * (1 - soft(time, at + pushes, at + pushes + 0.2)),
    0
  );

const rests = (at: Spot, slope: number): Spot => ({
  x: at.x + ball * Math.sin(Math.atan(slope)),
  y: at.y - ball * Math.cos(Math.atan(slope)),
});

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.45,
  compact: { x: 118, y: 18, width: 244, height: 216 },
  draw: (time) => {
    const place = placeAt(time);
    const press = pressAt(time);
    const x = toX(place);
    const w = thumb + stretch * press;
    const plate: Box = {
      x: Math.min(Math.max(x - w / 2, track.x + inset), track.x + track.w - inset - w),
      y: track.y + inset,
      w,
      h: thumb,
      r: thumb / 2,
    };
    const slope = (heightAt(place + 0.01) - heightAt(place - 0.01)) / (toX(0.02) - toX(0));
    const spot = rests({ x, y: heightAt(place) }, slope);

    return (
      <>
        <Tint d={box(track)} opacity={2 * soft(place, -0.4, 0.8)} />
        <Ink d={box(track)} />
        <Solid d={box(plate)} />
        <Ink as="axis" d={`M${x} ${track.y - 14}V${spot.y - ball}`} />
        <Ink d={path(curve)} />
        <Joint {...spot} r={ball} />
        <Ink
          as="guide"
          d={`M${toX(-1)} ${floor + 6}v12M${toX(1)} ${floor + 6}v12M${middle} ${floor - hill + 8}v${hill + 10}`}
        />
        <Ink as="detail" d={circle(middle, floor - hill, 1.5)} />
        <Label quiet x={toX(-1)} y={floor + 28}>
          Off
        </Label>
        <Label quiet x={toX(1)} y={floor + 28}>
          On
        </Label>
        <Label quiet x={middle} y={floor + 28}>
          Never here
        </Label>
      </>
    );
  },
});
