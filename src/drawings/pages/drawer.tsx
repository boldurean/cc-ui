import { beat, type Box, box, mix, part, path, settle, soft } from '@/drawings/geometry';
import { Lines, Pointer } from '@/drawings/parts';
import { Clip, Ink, Joint, Label, makePlan, Tint } from '@/drawings/plan';

const phone: Box = { x: 44, y: 8, w: 128, h: 240, r: 20 };
const floor = phone.y + phone.h;
const [rest, limit] = [112, 176];
const [from, until] = [206, 452];
const loop = 7.6;

const pulls = [
  { at: 0.8, takes: 1, to: 156 },
  { at: 3, takes: 1.1, to: 198 },
];
const back = { at: 1.9, takes: 0.7 };
const gone = { at: 4.2, takes: 0.45 };
const again = 6.2;

const topAt = (time: number) => {
  const first = mix(rest, 156, beat(time, 0.8, 1));
  const second = mix(first, rest, settle(part(time, back.at, back.at + back.takes)));
  const third = mix(second, 198, beat(time, 3, 1.1));
  const fourth = mix(third, floor + 2, part(time, gone.at, gone.at + gone.takes) ** 2);
  return mix(fourth, rest, settle(part(time, again, again + 0.8)));
};

const toX = (time: number) => mix(from, until, time / again);
const samples = Array.from({ length: 125 }, (_, index) => (index * again) / 124);

const Record = ({ time }: { time: number }) => {
  const now = Math.min(time, again);
  const line = [...samples.filter((at) => at < now), now];
  return <Ink d={path(line.map((at) => ({ x: toX(at), y: Math.min(topAt(at), floor) })))} />;
};

const Holds = ({ time }: { time: number }) =>
  pulls.map(({ at, takes, to }) => {
    const held = soft(time, at - 0.25, at) * (1 - soft(time, at + takes, at + takes + 0.15));
    return held > 0 ? (
      <g key={to} opacity={held}>
        <Pointer x={phone.x + phone.w / 2} y={topAt(time) + 10} />
      </g>
    ) : null;
  });

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.9,
  compact: { x: 36, y: 0, width: 424, height: 256 },
  draw: (time, id) => {
    const top = topAt(time);
    const drawn = 1 - soft(time, again, again + 0.5);
    const middle = phone.x + phone.w / 2;

    return (
      <>
        <Clip id={`${id}-phone`} d={box(phone)} />
        <Ink d={box(phone)} />
        <g clipPath={`url(#${id}-phone)`}>
          <Lines lengths={[56, 80, 72, 84]} pitch={16} x={phone.x + 18} y={34} />
          <Tint d={box({ x: phone.x, y: top, w: phone.w, h: 260, r: 14 })} opacity={2} />
          <Ink d={box({ x: phone.x, y: top, w: phone.w, h: 260, r: 14 })} />
          <Ink d={`M${middle - 13} ${top + 10}h26`} />
          <Lines lengths={[52, 84, 68]} pitch={20} x={phone.x + 18} y={top + 34} />
        </g>
        <Ink as="axis" d={`M${phone.x - 12} ${limit}H${until}`} />
        <g opacity={drawn}>
          <Ink as="guide" d={`M${phone.x + phone.w} ${Math.min(top, floor)}H${toX(time)}`} />
          <Record time={time} />
          <Joint x={toX(Math.min(time, again))} y={Math.min(top, floor)} r={3} />
          <Label note x={toX(2)} y={92} opacity={soft(time, 2, 2.3)}>
            Let go: it comes back
          </Label>
          <Label note anchor="end" x={toX(3.75)} y={limit + 18} opacity={soft(time, 4.1, 4.4)}>
            Let go: it leaves
          </Label>
        </g>
        <Holds time={time} />
      </>
    );
  },
});
