import { type Box, box, morph, ease, part, type Spot } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid } from '@/drawings/plan';

const places: Box[] = [
  { x: 40, y: 24, w: 400, h: 200, r: 14 },
  { x: 88, y: 14, w: 214, h: 226, r: 14 },
  { x: 128, y: 44, w: 312, h: 168, r: 14 },
];
const each = 2.4;
const moves = 1.1;
const loop = places.length * each;

const placeAt = (time: number): Box => {
  const index = Math.floor(time / each);
  const [from, to] = [places.at(index), places.at((index + 1) % places.length)];
  if (!from || !to) return { x: 40, y: 24, w: 400, h: 200, r: 14 };
  return morph(from, to, ease(part(time % each, each - moves, each)));
};

const Message = ({ x, y }: Spot) => (
  <>
    <g transform={`rotate(-8 ${x} ${y - 38})`}>
      <Ink as="detail" d={box({ x: x - 22, y: y - 54, w: 32, h: 32, r: 8 })} />
    </g>
    <g transform={`rotate(8 ${x} ${y - 38})`}>
      <Ink as="detail" d={box({ x: x - 10, y: y - 54, w: 32, h: 32, r: 8 })} />
    </g>
    <Solid d={box({ x: x - 17, y: y - 56, w: 34, h: 34, r: 9 })} />
    <Ink d={`M${x - 7} ${y - 34}v-10h14v10zM${x - 3} ${y - 44}v-4h6v4`} />
    <Label x={x} y={y - 6}>
      No sites yet
    </Label>
    <Lines lengths={[96]} x={x - 48} y={y + 10} />
    <Plate at={{ x: x - 32, y: y + 24, w: 64, h: 24, r: 7 }} name="Add site" tint={1} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.4,
  compact: { x: 32, y: 6, width: 416, height: 242 },
  draw: (time, id) => {
    const place = placeAt(time);
    const { x, y, w, h } = place;
    const middle = { x: x + w / 2, y: y + h / 2 };
    const words: Box = { x: middle.x - 60, y: middle.y - 62, w: 120, h: 118, r: 14 };

    return (
      <>
        <Clip id={`${id}-around`} d={`M0 0H480V256H0z${box(words)}`} />
        <Clip id={`${id}-place`} d={box(place)} />
        <Ink d={box(place)} />
        <g clipPath={`url(#${id}-place)`}>
          <g clipPath={`url(#${id}-around)`}>
            <Ink as="axis" d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} />
          </g>
        </g>
        <Ink
          as="guide"
          d={`M${middle.x} ${y - 8}V${words.y}M${middle.x} ${words.y + words.h}V${y + h + 8}M${x - 8} ${middle.y}H${words.x}M${words.x + words.w} ${middle.y}H${x + w + 8}`}
          opacity={2}
        />
        <Message {...middle} />
      </>
    );
  },
});
