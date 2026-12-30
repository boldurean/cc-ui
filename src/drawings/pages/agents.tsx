import { around, beat, type Box, box, mix } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const page: Box = { x: 48, y: 12, w: 172, h: 212, r: 10 };
const across = 212;
const copy: Box = { ...page, x: page.x + across };
const [left, wide] = [page.x + 16, page.w - 32];
const middle = left + wide / 2;

const title = 44;
const frame: Box = { x: left, y: 62, w: wide, h: 60, r: 8 };
const button: Box = { x: middle - 32, y: 79, w: 64, h: 26, r: 7 };
const table: Box = { x: left, y: 140, w: wide, h: 54, r: 6 };
const rows = [
  { y: 149, first: 30, second: 42 },
  { y: 167, first: 44, second: 24 },
  { y: 185, first: 36, second: 32 },
];
const example = frame.y + frame.h / 2;
const heights = [title, example, ...rows.map(({ y }) => y)];

const words = rows
  .map(({ y, first, second }) => `M${left + 10} ${y}h${first}M${middle + 10} ${y}h${second}`)
  .join('');
const grid = `${box(table)}M${left} 158h${wide}M${left} 176h${wide}M${middle} ${table.y}v${table.h}`;
const pipes = [left, middle, left + wide]
  .flatMap((x) => rows.map(({ y }) => `M${x} ${y - 5}v10`))
  .join('');
const ways = heights.map((y) => `M${page.x + page.w - 8} ${y}H${copy.x + 8}`).join('');

const cords = { left: 24, right: 456, top: 8, bottom: 232 };
const wheel = 7;
const wheels = [
  { x: cords.left + wheel, turns: 1 },
  { x: cords.right - wheel, turns: -1 },
];
const pins = [cords.left, cords.right].flatMap((x) => [
  { x, y: cords.top },
  { x, y: cords.bottom },
]);

const top = 26;
const reads = [
  { at: 0.7, to: 54 },
  { at: 2, to: 131 },
  { at: 3.4, to: 208 },
];
const ruleAt = (time: number) => {
  const read = reads.reduce((y, { at, to }) => mix(y, to, beat(time, at, 0.95)), top);
  return mix(read, top, beat(time, 6, 1.5));
};

const Page = () => (
  <>
    <Label anchor="start" x={left} y={title}>
      Button
    </Label>
    <Ink as="detail" d={box(frame) + grid + words} />
    <Plate at={button} name="Order" />
  </>
);

const Copy = () => (
  <g transform={`translate(${across} 0)`}>
    <Label anchor="start" x={left} y={title}>
      # Button
    </Label>
    <Label anchor="start" x={left} y={example}>
      {'<Button>Order</Button>'}
    </Label>
    <Ink d={pipes} />
    <Ink as="detail" d={words} />
  </g>
);

const Rule = ({ y }: { y: number }) => (
  <>
    <Ink
      as="detail"
      d={`M${cords.left} ${cords.top}V${cords.bottom}M${cords.right} ${cords.top}V${cords.bottom}`}
    />
    <Solid d={box({ x: cords.left + wheel, y: y - 4, w: 418, h: 8, r: 4 })} />
    {wheels.map(({ x, turns }) => {
      const mark = around({ x, y }, wheel - 2, (turns * y) / wheel);
      return (
        <g key={x}>
          <Joint x={x} y={y} r={wheel} />
          <Ink d={`M${x} ${y}L${mark.x} ${mark.y}`} />
        </g>
      );
    })}
    {pins.map((pin) => (
      <Joint key={`${pin.x} ${pin.y}`} {...pin} r={3} />
    ))}
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8,
  still: 3.1,
  compact: { x: 16, y: 0, width: 448, height: 240 },
  draw: (time, id) => {
    const y = ruleAt(time);

    return (
      <>
        <Clip id={`${id}-read`} d={`M0 0H480V${y}H0z`} />
        <g clipPath={`url(#${id}-read)`}>
          <Tint d={box(page) + box(copy)} />
        </g>
        <Ink d={box(page) + box(copy)} />
        <Page />
        <g clipPath={`url(#${id}-read)`}>
          <Ink as="transfer" d={ways} />
          <Copy />
        </g>
        <Rule y={y} />
        <Label quiet x={page.x + page.w / 2} y={241}>
          For people
        </Label>
        <Label quiet x={copy.x + copy.w / 2} y={241}>
          For agents
        </Label>
      </>
    );
  },
});
