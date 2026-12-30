import { beat, type Box, box, mix, path, type Spot } from '@/drawings/geometry';
import { Lines } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Solid, Tint, Words } from '@/drawings/plan';

const sections = [
  { name: 'Delivery times', lengths: [148, 176, 160, 96] },
  { name: 'Returns', lengths: [168, 140, 176, 120] },
  { name: 'Warranty', lengths: [156, 176, 132, 108] },
];
const heading = { x: 88, w: 260, h: 34, r: 9 };
const top = 16;
const [open, shut] = [102, 7];
const floor = top + sections.length * heading.h + open + 2 * shut;
const inside = { left: heading.x + 30, right: heading.x + heading.w - 30 };
const folds = 4;
const slat = 15;

const [each, takes] = [2.4, 1];
const loop = sections.length * each;
const placeAt = (time: number) => Math.floor(time / each) + beat(time % each, each - takes, takes);
const shareOf = (section: number, place: number) =>
  Math.max(0, 1 - Math.abs(place - section), 1 - Math.abs(place - section - sections.length));
const topOf = (section: number, place: number) =>
  sections
    .slice(0, section)
    .reduce((sum, _, index) => sum + heading.h + mix(shut, open, shareOf(index, place)), top);

const foldsOf = (x: number, from: number, height: number, side: number): Spot[] => {
  const step = height / (2 * folds);
  const out = Math.sqrt(slat ** 2 - step ** 2);
  return Array.from({ length: 2 * folds + 1 }, (_, index) => ({
    x: x + side * out * (index % 2),
    y: from + index * step,
  }));
};

type BellowsProps = { id: string; lengths: number[]; y: number; share: number };

const Bellows = ({ id, lengths, y, share }: BellowsProps) => {
  const height = mix(shut, open, share);
  const left = foldsOf(inside.left, y, height, -1);
  const right = foldsOf(inside.right, y, height, 1);
  const body = `${path([...left, ...right.toReversed()])}z`;
  return (
    <>
      <Clip id={id} d={body} />
      <Tint d={body} opacity={2 * share} />
      <g clipPath={`url(#${id})`}>
        <Lines lengths={lengths} pitch={18} x={inside.left + 14} y={y + 24} />
      </g>
      <Ink d={path(left) + path(right)} opacity={mix(0.4, 1, share)} />
    </>
  );
};

const Heading = ({ name, y, share }: { name: string; y: number; share: number }) => {
  const at: Box = { ...heading, y };
  const [end, middle] = [at.x + at.w - 20, at.y + at.h / 2];
  const bend = 2.5 * (1 - 2 * share);
  return (
    <>
      <Solid d={box(at)} />
      <Label anchor="start" x={at.x + 16} y={middle}>
        {name}
      </Label>
      <Ink d={`M${end - 5} ${middle - bend}l5 ${2 * bend}l5 ${-2 * bend}`} />
    </>
  );
};

const Height = () => {
  const x = heading.x + heading.w + 28;
  return (
    <>
      <Words>
        <Ink as="guide" d={`M${x - 20} ${top}h26M${x - 14} ${floor}h20`} />
        <Ink
          as="detail"
          d={`M${x} ${top}V${floor}M${x - 4} ${top + 4}l8 -8M${x - 4} ${floor + 4}l8 -8`}
        />
      </Words>
      <Label anchor="start" quiet x={x + 12} y={(top + floor) / 2}>
        Same height
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 0.4,
  compact: { x: 72, y: 6, width: 292, height: 230 },
  draw: (time, id) => {
    const place = placeAt(time);
    const rows = sections.map((section, index) => ({
      ...section,
      id: `${id}-${index}`,
      share: shareOf(index, place),
      y: topOf(index, place),
    }));

    return (
      <>
        {rows.map(({ name, y, ...row }) => (
          <Bellows key={name} {...row} y={y + heading.h} />
        ))}
        {rows.map(({ name, y, share }) => (
          <Heading key={name} name={name} share={share} y={y} />
        ))}
        <Ink d={`M${heading.x} ${floor}h${heading.w}`} />
        <Height />
      </>
    );
  },
});
