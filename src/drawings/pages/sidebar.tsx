import { type Box, box, circle, mix, soft, trip } from '@/drawings/geometry';
import { Clip, Ink, Label, makePlan, Solid, Span, Tint } from '@/drawings/plan';

const screen = { left: 20, right: 460, top: 14, bottom: 190 };
const units = 768;
const scale = (screen.right - screen.left) / units;
const [open, folded] = [256, 48];
const half = (folded * scale) / 2;
const axis = screen.left + half;
const wall = Array.from(
  { length: 22 },
  (_, index) => `M${screen.left} ${screen.top + index * 8}l-8 8`
);

const current = 'Stock';
const rows = [
  { name: 'Orders', y: 34, icon: 'M-6 -4h12v9h-12zl2 -3h8l2 3M-2 0h4' },
  {
    name: 'Stock',
    y: 68,
    icon: 'M-6 -3l6 -3.5 6 3.5v6.5l-6 3.5 -6 -3.5zl6 3.5 6 -3.5M0 0.5v6.5',
  },
  { name: 'People', y: 102, icon: `${circle(0, -3, 3)}M-6 6.5a6 6 0 0 1 12 0` },
  { name: 'Racks', y: 136, icon: 'M-5 -6.5h10v13h-10zM-5 -2.2h10M-5 2.2h10' },
  { name: 'Reports', y: 170, icon: 'M-6 6.5h12M-4 6.5v-5M0 6.5v-12M4 6.5v-8' },
];
const cells = [
  { share: 0, length: 40 },
  { share: 0.42, length: 30 },
  { share: 0.84, length: 24 },
];

const axisAt = (x: number) =>
  `M${x} 8V${rows.map(({ y }) => `${y - half}M${x} ${y + half}V`).join('')}${screen.bottom + 6}`;

const Rows = ({ id, edge }: { id: string; edge: number }) => {
  const pillAt = (y: number) =>
    box({ x: screen.left, y: y - half, w: edge - screen.left, h: 2 * half, r: half });
  return (
    <>
      <Clip id={`${id}-rows`} d={rows.map(({ y }) => pillAt(y)).join('')} />
      {rows.map(({ name, y, icon }) => (
        <g key={name}>
          {name === current ? <Tint d={pillAt(y)} opacity={2} /> : null}
          <Ink d={pillAt(y)} />
          <g transform={`translate(${axis} ${y})`}>
            <Ink d={icon} />
          </g>
          <g clipPath={`url(#${id}-rows)`}>
            <Label anchor="start" x={axis + 19} y={y} opacity={soft(edge, axis + 58, axis + 94)}>
              {name}
            </Label>
          </g>
        </g>
      ))}
    </>
  );
};

const Page = ({ edge }: { edge: number }) => {
  const width = screen.right - edge;
  const page: Box = { x: edge, y: screen.top, w: width, h: screen.bottom - screen.top, r: 14 };
  const lines = rows.flatMap(({ y }) =>
    cells.map(({ share, length }) => `M${edge + 26 + share * (width - 56)} ${y}h${length}`)
  );
  return (
    <>
      <Solid d={box(page)} />
      <Ink as="detail" d={lines.join('')} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 1,
  compact: { x: 8, y: 6, width: 460, height: 192 },
  draw: (time, id) => {
    const menu = mix(open, folded, trip(time, 1.4, 4.4, 1.2));
    const edge = screen.left + menu * scale;
    const foot = screen.bottom + 4;

    return (
      <>
        <Ink as="hatch" d={wall.join('')} />
        <Ink d={`M${screen.left} ${screen.top}V${screen.bottom}`} />
        <Ink as="axis" d={axisAt(axis)} />
        <Ink as="axis" d={axisAt(edge - half)} opacity={0.6} />
        <Rows id={id} edge={edge} />
        <Page edge={edge} />
        <Span from={screen.left} to={edge} at={211} foot={foot}>
          {`${Math.round(menu)}`}
        </Span>
        <Span from={edge} to={screen.right} at={211} foot={foot}>
          {`${units - Math.round(menu)}`}
        </Span>
        <Span from={screen.left} to={screen.right} at={236} foot={foot}>
          {`${units}`}
        </Span>
      </>
    );
  },
});
