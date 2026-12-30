import { box, mix, path, soft, trip } from '@/drawings/geometry';
import { Dot, Drawn, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const axis = 100;
const [left, right, top, bottom] = [40, 296, 62, 138];
const [nose, travel] = [180, 92];
const words = [
  { name: 'Order number', wide: 82, x: 208, side: -1, y: 40 },
  { name: 'On the delivery note', wide: 112, x: 235, side: 1, y: 163 },
  { name: 'One digit is missing', wide: 108, x: 264, side: 1, y: 187 },
];

const [plugs, unplugs, takes] = [0.6, 5.5, 1.3];
const [reads, each, forgets] = [2, 0.45, 5.1];

const shaft = 13;
const profile = [
  { from: 0, to: 15, r: shaft },
  { from: 15, to: 28, r: 7.5 },
  { from: 28, to: 36, r: shaft },
];
const radiusAt = (far: number) =>
  profile.reduce((radius, { from, to, r }) => mix(radius, r, soft(far, from, to)), 3);
const steps = Array.from({ length: 62 }, (_, index) => index * 2);
const pin = `${path([
  ...steps.map((x) => ({ x, y: -radiusAt(x) })),
  ...steps.toReversed().map((x) => ({ x, y: radiusAt(x) })),
])}z`;
const rings = [39, 43, 67, 71].map((x) => `M${x} ${-shaft}v${2 * shaft}`).join('');
const cups = [110, 158].map((x) => box({ x, y: 84, w: 12, h: 26, r: 5 })).join('');

const Plug = ({ x }: { x: number }) => (
  <g transform={`translate(${x} ${axis})`}>
    <Solid d={pin} />
    <Ink d={rings} />
    <Solid d="M168 -10l12 5v10l-12 5z" />
    <Solid d={box({ x: 122, y: -22, w: 46, h: 44, r: 7 })} />
    <Ink as="detail" d="M138 -14v28M145 -14v28M152 -14v28" />
    <Ink d="M180 0C204 0 204 97 170 97" />
    <Ink d="M116 86a24 24 0 0 1 48 0" />
    <Solid d={cups} />
    <Label x={140} y={128}>
      Screen reader
    </Label>
  </g>
);

const Socket = () => (
  <>
    <Ink
      d={`M${right - 10} ${axis - 17}h10V${top + 14}a14 14 0 0 0 -14 -14H${left + 14}a14 14 0 0 0 -14 14V${bottom - 14}a14 14 0 0 0 14 14H${right - 14}a14 14 0 0 0 14 -14V${axis + 17}h-10`}
    />
    <Ink as="axis" d={`M144 ${axis}H${right}`} />
    <Label anchor="start" x={left + 16} y={axis}>
      PO-4821
    </Label>
  </>
);

type WordProps = (typeof words)[number] & { plug: number; heard: number };

const Word = ({ name, wide, x, side, y, plug, heard }: WordProps) => {
  const plate = { x: left, y: y - 10, w: wide, h: 20, r: 6 };
  const wall = side < 0 ? top : bottom;
  const touch = axis + side * radiusAt(x - plug);
  const wire = `M${left + wide} ${y}H${x + 16}V${wall}`;
  const leaf = `V${wall - side * 8}L${x} ${touch}`;
  return (
    <>
      <Tint d={box(plate)} opacity={0.6 + 1.6 * heard} />
      <Label anchor="start" opacity={0.65 + 0.55 * heard} x={left + 7} y={y}>
        {name}
      </Label>
      <Ink as="detail" d={wire} />
      <Ink d={`M${x + 16} ${wall}${leaf}l-7 ${side * 7}`} />
      <Drawn d={wire + leaf} opacity={heard > 0 ? 1 : 0} share={heard} />
      <Dot x={x} y={touch} r={2.5 * heard} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.2,
  still: 4.2,
  compact: { x: 30, y: 22, width: 446, height: 196 },
  draw: (time) => {
    const plug = nose + travel * (1 - trip(time, plugs, unplugs, takes));
    const kept = 1 - soft(time, forgets, forgets + 0.3);

    return (
      <>
        <Socket />
        <Plug x={plug} />
        {words.map((word, index) => {
          const at = reads + index * each;
          return (
            <Word key={word.name} {...word} heard={kept * soft(time, at, at + 0.35)} plug={plug} />
          );
        })}
      </>
    );
  },
});
