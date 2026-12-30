import { type Box, box, journey, mix, part, seen, soft } from '@/drawings/geometry';
import { Plate, Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Span } from '@/drawings/plan';

const [first, pitch, size] = [128, 56, 40];
const middle = 118;
const bar: Box = { x: first - 34, y: middle - 34, w: 4 * pitch + 68, h: 68, r: 14 };
const names = ['Print', 'Copy', 'Share', 'Move', 'Delete'];
const marks = [
  'm-7 -3v-5h14v5M-9 -3h18v8h-4M-9 -3v8h4M-5 2h10v7h-10z',
  'm-8 -8h11v11h-11zM-3 3v5h11v-11h-5',
  'm-8 0h14M1 -5l5 5l-5 5',
  'm0 -9v18M-9 0h18M-3 -6l3 -3l3 3M-3 6l3 3l3 -3M-6 -3l-3 3l3 3M6 -3l3 3l-3 3',
  'm-7 -5h14M-5 -5l1 13h8l1 -13M-2 -5v-3h4v3',
];
const xOf = (index: number) => first + index * pitch;

const arrives = 1;
const waits = 1.5;
const next = [3.4, 4.2, 5];
const leaves = 6.2;

const shownAt = (time: number) => next.filter((at) => time > at - 0.12).length + 1;
const labelAt = (time: number) =>
  next.reduce((x, at, index) => mix(x, xOf(index + 2), soft(time, at - 0.2, at + 0.1)), xOf(1));

const Clock = ({ share, opacity }: { share: number; opacity: number }) => (
  <g opacity={opacity} transform={`rotate(-90 ${xOf(1)} ${middle})`}>
    <circle
      cx={xOf(1)}
      cy={middle}
      r={27}
      pathLength={1}
      stroke="currentColor"
      strokeDasharray={`${share} 2`}
    />
  </g>
);

const Icons = () =>
  names.map((name, index) => (
    <g key={name}>
      <Ink
        as="detail"
        d={box({ x: xOf(index) - size / 2, y: middle - size / 2, w: size, h: size, r: 9 })}
      />
      <g transform={`translate(${xOf(index)} ${middle})`}>
        <Ink d={marks.at(index)?.replace('m', 'M') ?? ''} opacity={0.75} />
      </g>
    </g>
  ));

const Waits = ({ time }: { time: number }) => (
  <g opacity={soft(time, arrives, arrives + 0.3)}>
    <Span at={196} foot={bar.y + bar.h + 4} from={xOf(0) - 20} to={xOf(1)}>
      600 ms
    </Span>
    {next.map((at, index) => (
      <Label key={at} opacity={soft(time, at, at + 0.25)} quiet x={xOf(index + 2)} y={196}>
        At once
      </Label>
    ))}
  </g>
);

export const { Hero, Compact } = makePlan({
  loop: 7.4,
  still: 2.9,
  compact: { x: 84, y: 28, width: 312, height: 132 },
  draw: (time) => {
    const pointer = journey(time, { x: 58, y: 214 }, [
      { at: arrives, x: xOf(1) + 12, y: middle + 13 },
      ...next.map((at, index) => ({
        at,
        takes: 0.35,
        x: xOf(index + 2) + 12,
        y: middle + 13,
      })),
      { at: leaves + 0.8, x: 438, y: 214 },
      { at: 7.4, takes: 0.1, x: 58, y: 214 },
    ]);
    const share = part(time, arrives, arrives + waits);
    const name = names.at(shownAt(time)) ?? '';
    const shown = seen(time, arrives + waits, leaves, 0.12);
    const x = labelAt(time);

    return (
      <>
        <Ink d={box(bar)} />
        <Icons />
        <Clock opacity={1 - soft(time, arrives + waits, arrives + waits + 0.3)} share={share} />
        <g opacity={shown}>
          <Ink as="axis" d={`M${x} 66V${middle}`} />
          <Plate at={{ x: x - 28, y: 40, w: 56, h: 26, r: 8 }} name={name} tint={1.5} />
        </g>
        <g opacity={soft(time, 0, 0.2) * (1 - soft(time, 7, 7.2))}>
          <Pointer {...pointer} />
        </g>
        <Waits time={time} />
      </>
    );
  },
});
