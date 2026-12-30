import { box, circle, mix, part, soft, swing } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Span, Tint } from '@/drawings/plan';

const rows = [
  { id: 'A', value: 146 },
  { id: 'B', value: 82 },
  { id: 'C', value: 232 },
  { id: 'D', value: 58 },
  { id: 'E', value: 196 },
  { id: 'F', value: 118 },
  { id: 'G', value: 262 },
];
const base = 64;
const top = 54;
const pitch = 22;
const height = 14;
const pile = { y: 214, pitch: 6, height: 3 };
const floor = top + rows.length * pitch - 6;
const edge = 360;

const limitAt = (time: number) =>
  34 + 138 * (swing(part(time, 0.8, 4)) - swing(part(time, 6, 8.6)));

const sum = (shares: readonly number[]) => shares.reduce((whole, share) => whole + share, 0);

const barsAt = (limit: number) => {
  const gone = rows.map(({ value }) => soft(limit, value - 2, value + 16));
  return rows.map((row, index) => {
    const share = gone.at(index) ?? 0;
    const lying = sum(gone.slice(0, index));
    return {
      ...row,
      gone: share,
      h: mix(height, pile.height, share),
      y: mix(top + (index - lying) * pitch, pile.y + lying * pile.pitch, share),
    };
  });
};

type BarProps = ReturnType<typeof barsAt>[number];

const Bar = ({ id, value, gone, h, y }: BarProps) => (
  <>
    <Ink d={box({ x: base, y: y - h / 2, w: value, h, r: h / 2 })} opacity={mix(1, 0.4, gone)} />
    <Ink d={circle(base + value - height / 2, y, 2)} opacity={1 - gone} />
    <Label quiet opacity={1 - soft(gone, 0, 0.3)} x={base - 18} y={y}>
      {id}
    </Label>
  </>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 9,
  still: 4.6,
  compact: { x: 58, y: 26, width: 308, height: 212 },
  draw: (time) => {
    const limit = limitAt(time);
    const gate = base + limit;
    const fits = rows.filter(({ value }) => value >= limit).length;

    return (
      <>
        <Tint d={`M${gate} 42H${edge}V${floor}H${gate}z`} />
        <Ink d={`M${base} 42V${floor}M${gate} 40V${floor}`} />
        {barsAt(limit).map((bar) => (
          <Bar key={bar.id} {...bar} />
        ))}
        <Joint x={gate} y={34} r={6} />
        <Span from={base} to={gate} at={14} foot={24}>
          {`${Math.round(limit)}`}
        </Span>
        <Label note anchor="start" x={gate + 14} y={32}>
          At least this much
        </Label>
        <Label anchor="start" x={edge + 8} y={206}>
          {`${fits} of ${rows.length} fit`}
        </Label>
        <Label quiet anchor="start" opacity={soft(rows.length - fits, 0, 1)} x={edge + 8} y={224}>
          {`${rows.length - fits} set aside`}
        </Label>
      </>
    );
  },
});
