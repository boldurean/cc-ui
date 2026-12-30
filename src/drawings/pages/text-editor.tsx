import { beat, type Box, box, circle, part, seen, spring } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Dot, Ink, Label, makePlan, Solid } from '@/drawings/plan';

const [first, step] = [76, 88];
const stops = [0, 1, 2].map((level) => first + level * step);
const page: Box = { x: 40, y: 14, w: 400, h: 126, r: 12 };
const items = [
  { name: 'Rack A4', x: first, y: 40 },
  { name: 'Switch', x: first + step, y: 76 },
];
const written = { name: 'Patch cable', y: 112 };

const ruler = { left: 40, right: 340, top: 206, bottom: 230 };
const notch = 10;
const ball = 6;
const rail = 172;
const housing = { half: 17, top: 162, bottom: 203 };

const tab: Box = { x: 368, y: 162, w: 72, h: 30, r: 8 };
const shift: Box = { ...tab, y: 200 };

const [dashes, dots, types, erases] = [0.6, 0.95, 1.2, 7];
const moves = [
  { at: 2.5, by: 1 },
  { at: 3.4, by: 1 },
  { at: 5.3, by: -1 },
  { at: 6.1, by: -1 },
];

const levelAt = (time: number) =>
  moves.reduce((level, { at, by }) => level + by * beat(time, at, 0.55), 0);

const pressOf = (time: number, some: typeof moves) =>
  some.reduce((sum, { at }) => sum + seen(time, at - 0.15, at + 0.25, 0.1), 0);

const leavesFace = notch - ball * Math.SQRT1_2;
const ballAt = (x: number) => {
  const off = Math.min(...stops.map((stop) => Math.abs(x - stop)));
  if (off < leavesFace) return ruler.top + notch - ball * Math.SQRT2 - off;
  if (off < notch) return ruler.top - Math.sqrt(ball ** 2 - (notch - off) ** 2);
  return ruler.top - ball;
};

const rulerShape = `M${ruler.left} ${ruler.top}${stops.map((x) => `H${x - notch}l${notch} ${notch}l${notch} ${-notch}`).join('')}H${ruler.right}V${ruler.bottom}H${ruler.left}z`;
const ticks = Array.from({ length: 26 }, (_, index) => ruler.left + 14 + (index * step) / 8)
  .map((x) => `M${x} ${ruler.bottom}v-5`)
  .join('');
const rails = [rail - 3, rail + 3].map((y) => `M${ruler.left} ${y}H${ruler.right}`).join('');
const guides = stops
  .map((x, level) => {
    const above = items.at(level);
    const upTo = above ? `M${x} ${written.y - 10}V${above.y + 10}` : '';
    return `M${x} ${ruler.top}V${written.y + 10}${upTo}`;
  })
  .join('');

const Item = ({ x, y, name }: (typeof items)[number]) => (
  <>
    <Dot r={2.5} x={x} y={y} />
    <Label anchor="start" x={x + 14} y={y}>
      {name}
    </Label>
  </>
);

const Written = ({ time, x }: { time: number; x: number }) => {
  const { name, y } = written;
  const dash = seen(time, dashes, dots + 0.15, 0.12);
  const dot = seen(time, dots, erases + 0.6, 0.15);
  const typed = part(time, types, types + 0.75) - part(time, erases, erases + 0.45);
  return (
    <>
      <Ink d={`M${x} ${y - 9}v11`} opacity={1 - Math.max(dash, dot)} />
      <Ink d={`M${x - 4} ${y}h8`} opacity={dash} />
      <Dot r={2.5 * dot} x={x} y={y} />
      <Label anchor="start" x={x + 14} y={y}>
        {name.slice(0, Math.round(name.length * typed))}
      </Label>
    </>
  );
};

const Carriage = ({ x }: { x: number }) => {
  const y = ballAt(x);
  const { half, top, bottom } = housing;
  return (
    <>
      <Solid
        d={`M${x - half} ${bottom}V${top + 6}a6 6 0 0 1 6 -6h${2 * half - 12}a6 6 0 0 1 6 6V${bottom}`}
      />
      <Ink as="detail" d={spring(x, rail + 8, y - ball, 6, 3)} />
      <Solid d={circle(x, y, ball)} />
      <Ink d={`M${x} ${top}V${written.y + 6}`} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.8,
  still: 4.6,
  compact: { x: 32, y: 6, width: 416, height: 234 },
  draw: (time) => {
    const x = first + levelAt(time) * step;
    const [tabbed, shifted] = [
      pressOf(time, moves),
      pressOf(
        time,
        moves.filter(({ by }) => by < 0)
      ),
    ];

    return (
      <>
        <Ink as="detail" d={box(page) + rails + ticks} />
        <Ink as="guide" d={guides} />
        {items.map((item) => (
          <Item key={item.name} {...item} />
        ))}
        <Written time={time} x={x} />
        <Ink d={rulerShape} />
        <Carriage x={x} />
        <Plate at={{ ...tab, y: tab.y + 2 * tabbed }} name="Tab" tint={4 * tabbed} />
        <Plate at={{ ...shift, y: shift.y + 2 * shifted }} name="Shift" tint={4 * shifted} />
      </>
    );
  },
});
