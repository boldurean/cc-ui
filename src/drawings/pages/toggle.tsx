import { type Box, box, ease, mix, part, path, seen, spring, type Spot } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const middle = 196;
const cap: Box = { x: middle - 58, y: 18, w: 116, h: 28, r: 9 };
const body: Box = { x: middle - 50, y: 90, w: 100, h: 152, r: 10 };
const plate: Box = { x: middle - 36, y: 100, w: 72, h: 78, r: 8 };
const pivot: Spot = { x: 348, y: 166 };
const lowest = 26;

const heart = [
  { x: 0, y: 16 },
  { x: -12, y: 3 },
  { x: -13, y: -9 },
  { x: -7, y: -14 },
  { x: 0, y: -4 },
  { x: 7, y: -14 },
  { x: 13, y: -9 },
  { x: 12, y: 3 },
];
const round = [
  { at: 0, x: 0, y: lowest },
  { at: 0.36, x: -21, y: -2 },
  { at: 0.5, x: -11, y: -23 },
  { at: 0.62, x: 0, y: -12 },
];
const again = [
  { at: 0, x: 0, y: -12 },
  { at: 0.14, x: 11, y: -23 },
  { at: 0.3, x: 21, y: -2 },
  { at: 0.62, x: 0, y: lowest },
];

const along = (stops: typeof round, time: number): Spot =>
  stops.reduce<Spot>(
    (place, { at, x, y }, index) => {
      const before = stops.at(Math.max(index - 1, 0))?.at ?? 0;
      const share = index === 0 ? 1 : part(time, before, at);
      return { x: mix(place.x, x, share), y: mix(place.y, y, ease(share)) };
    },
    { x: 0, y: 0 }
  );

const [first, second] = [1, 3.8];
const loop = 6;
const stays = lowest + 12;
const placeAt = (time: number) =>
  time < second ? along(round, time - first) : along(again, time - second);

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.6,
  compact: { x: 120, y: 10, width: 244, height: 232 },
  draw: (time) => {
    const place = placeAt(time);
    const down = lowest - place.y;
    const isOn = seen(time, first + 0.4, second + 0.4);
    const at = { x: middle + place.x, y: pivot.y };
    const slides = { ...plate, y: plate.y + down };

    return (
      <>
        <Ink as="detail" d={box(body)} />
        <Ink as="detail" d={spring(middle, slides.y + plate.h, body.y + body.h, 9, 4)} />
        <Ink
          d={`M${middle - 9} ${cap.y + cap.h + down}V${slides.y}M${middle + 9} ${cap.y + cap.h + down}V${slides.y}`}
        />
        <Solid d={box(slides)} />
        <g transform={`translate(${middle} ${pivot.y - lowest + down})`}>
          <Tint d={`${path(heart)}z`} opacity={2} />
          <Ink d={`${path(heart)}z`} />
        </g>
        <Plate at={{ ...cap, y: cap.y + down }} name="Pinned" tint={2.4 * isOn} />
        <Ink d={path([at, pivot])} />
        <Joint {...at} r={4.5} />
        <Joint {...pivot} r={5} />
        <Ink as="guide" d={`M${cap.x - 40} ${cap.y}h34M${cap.x - 40} ${cap.y + stays}h34`} />
        <Label anchor="end" quiet x={cap.x - 46} y={cap.y} opacity={1 - 0.6 * isOn}>
          Off
        </Label>
        <Label anchor="end" quiet x={cap.x - 46} y={cap.y + stays} opacity={0.4 + 0.6 * isOn}>
          On
        </Label>
        <Label anchor="start" quiet x={cap.x + cap.w + 40} y={cap.y + 12}>
          Press, and it stays
        </Label>
        <Label anchor="start" quiet x={cap.x + cap.w + 40} y={cap.y + 29}>
          Press again, and it is back
        </Label>
      </>
    );
  },
});
