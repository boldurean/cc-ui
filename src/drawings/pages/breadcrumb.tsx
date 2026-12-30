import {
  type Box,
  box,
  ease,
  middleOf,
  mix,
  part,
  rod,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Lines } from '@/drawings/parts';
import { Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const folds = ['Hall 2', 'Row C', 'Rack C4', 'Unit 12'];
const onLine = [0, 2, 4];
const hanging = [1, 3];
const center = 240;
const line = 72;
const [link, end] = [76, 64];
const half = 11;
const gap = 12;
const [wide, narrow] = [link, 8.5];

const reachAt = (time: number) =>
  mix(wide, narrow, ease(part(time, 1.2, 3.2)) - ease(part(time, 5.2, 7.2)));

const jointAt = (index: number, reach: number): Spot => ({
  x: center + (index - folds.length / 2) * reach,
  y: line + (index % 2) * Math.sqrt(link ** 2 - reach ** 2),
});

type LinkProps = { name: string; from: Spot; to: Spot; shown: number };

const Link = ({ name, from, to, shown }: LinkProps) => {
  const { x, y } = middleOf(from, to, 0.475);
  const turned = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  return (
    <>
      <Solid d={rod(from, to, half)} />
      <g transform={`rotate(${turned} ${x} ${y})`}>
        <Label x={x} y={y} opacity={shown}>
          {name}
        </Label>
      </g>
    </>
  );
};

const End = ({ name, at, side }: { name: string; at: Spot; side: number }) => (
  <>
    <Solid d={rod(at, { x: at.x + side * (end - half), y: at.y }, half)} />
    <Label x={at.x + side * 32} y={at.y}>
      {name}
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7.6,
  still: 2,
  compact: { x: 8, y: 24, width: 464, height: 206 },
  draw: (time) => {
    const reach = reachAt(time);
    const lean = Math.acos(reach / link);
    const [first, last] = [jointAt(0, reach), jointAt(folds.length, reach)];
    const [left, right] = [first.x - end - gap, last.x + end + gap];
    const page: Box = { x: left, y: 34, w: right - left, h: 186, r: 14 };

    return (
      <>
        <Ink as="detail" d={box(page)} />
        <Lines
          lengths={[0.3, 0.7, 0.55].map((share) => share * (page.w - 36))}
          opacity={0.7}
          x={left + 18}
          y={176}
        />
        <Ink as="axis" d={`M${first.x} ${line}H${last.x}`} />
        {folds.map((name, index) => (
          <Link
            key={name}
            name={name}
            from={jointAt(index, reach)}
            to={jointAt(index + 1, reach)}
            shown={1 - soft(lean, 0.72, 0.95)}
          />
        ))}
        <End name="Dublin" at={first} side={-1} />
        <End name="SR-220" at={last} side={1} />
        {hanging.map((index) => (
          <Joint key={index} {...jointAt(index, reach)} r={2.5} />
        ))}
        {onLine.map((index) => (
          <g key={index}>
            <Joint {...jointAt(index, reach)} />
            <Dot {...jointAt(index, reach)} r={3.5 * soft(lean, 1, 1.35)} />
          </g>
        ))}
        <Label note x={center} y={240}>
          Only the middle folds away
        </Label>
      </>
    );
  },
});
