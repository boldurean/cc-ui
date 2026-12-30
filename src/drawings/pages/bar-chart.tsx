import { box, slants, soft, trip } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Tint } from '@/drawings/plan';

const zero = 214;
const block = 29;
const width = 80;
const soil = { left: 112, right: 404, deep: 11 };
const [leeds, dublin] = [
  { name: 'Leeds', blocks: 5, x: 150 },
  { name: 'Dublin', blocks: 6, x: 266 },
];
const sites = [leeds, dublin];

const topOf = (blocks: number) => zero - blocks * block;
const bars = sites
  .map(({ blocks, x }) => box({ x, y: topOf(blocks), w: width, h: blocks * block, r: 0 }))
  .join('');
const joints = sites
  .flatMap(({ blocks, x }) =>
    Array.from({ length: blocks - 1 }, (_, index) => `M${x} ${topOf(index + 1)}h${width}`)
  )
  .join('');
const same = `M${leeds.x + width} ${topOf(leeds.blocks)}H${dublin.x}M${dublin.x + width} ${topOf(leeds.blocks)}h72`;
const earth = slants(
  { left: soil.left, right: soil.right, top: 0, bottom: leeds.blocks * block },
  9
);

const Bars = ({ id }: { id: string }) => (
  <>
    <g clipPath={`url(#${id}-soil)`}>
      <Ink as="hidden" d={bars + joints} />
    </g>
    <g clipPath={`url(#${id}-air)`}>
      <Tint d={bars} opacity={2} />
      <Ink as="detail" d={joints} />
      <Ink d={bars} />
    </g>
    <Ink as="transfer" d={same} />
    {sites.map(({ name, blocks, x }) => (
      <Label key={name} x={x + width / 2} y={topOf(blocks) - 14}>
        {`${name} ${blocks * 10}`}
      </Label>
    ))}
  </>
);

const Ground = ({ id, y, start }: { id: string; y: number; start: number }) => (
  <>
    <g clipPath={`url(#${id}-soil)`}>
      <g transform={`translate(0 ${y})`}>
        <Ink as="hatch" d={earth} />
      </g>
    </g>
    <Ink d={`M${soil.left - 24} ${y}H${soil.right}M${soil.left - 14} ${y}l-5.5 -9h11z`} />
    <Label note anchor="end" x={soil.left - 26} y={y - 4}>
      {`Starts at ${Math.round(start)}`}
    </Label>
  </>
);

const Verdict = ({ start }: { start: number }) => {
  const at = { x: dublin.x + width + 14, y: topOf((leeds.blocks + dublin.blocks) / 2) };
  return (
    <>
      <Label note anchor="start" {...at} opacity={1 - soft(start, 22, 28)}>
        A little more
      </Label>
      <Label note anchor="start" {...at} opacity={soft(start, 30, 36)}>
        Twice as much?
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7,
  still: 2.6,
  compact: { x: 82, y: 24, width: 344, height: 208 },
  draw: (time, id) => {
    const start = 40 * trip(time, 0.6, 4.2, 1.3);
    const ground = topOf(start / 10);

    return (
      <>
        <Clip id={`${id}-air`} d={`M0 -20H480V${ground}H0z`} />
        <Clip
          id={`${id}-soil`}
          d={`M${soil.left} ${ground}H${soil.right}V${zero + soil.deep}H${soil.left}z`}
        />
        <Ground id={id} start={start} y={ground} />
        <Bars id={id} />
        <Verdict start={start} />
      </>
    );
  },
});
