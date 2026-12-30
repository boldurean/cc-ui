import { around, type Box, box, path, rod, seen, soft, type Spot, trip } from '@/drawings/geometry';
import { Plate, Pointer } from '@/drawings/parts';
import { Dot, Drawn, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const rail = 214;
const rows = [
  { value: 'Cork', answer: '', y: 50 },
  { value: 'Patch cable', answer: '', y: 90 },
  { value: '240 packs', answer: 'Only 96 left', y: 130 },
  { value: '18 December', answer: '', y: 170 },
];
const send: Box = { x: 20, y: rail - 14, w: 76, h: 28, r: 8 };
const place = { w: 104, h: 28, r: 8 };
const [home, away] = [20, 332];
const pin = home + place.w + 10;
const arm = { x: pin + 8, long: 174, clip: 5 };

const loop = 8.2;
const [presses, swings, leaves] = [0.6, 0.75, 1.6];
const [takes, answers, returns, lowers] = [3.3, 3.5, 4.4, 6.1];
const [clears, refills] = [7.1, 7.45];
const travel = 1.3;

const boxAt = (x: number, y: number, inset = 0): Box => ({
  x: x + inset,
  y: y - place.h / 2 + inset,
  w: place.w - 2 * inset,
  h: place.h - 2 * inset,
  r: place.r - inset,
});

const clipAt = (y: number) => {
  const at: Spot = { x: -8, y: y - rail };
  const [from, to] = [around(at, arm.clip, Math.PI - 0.95), around(at, arm.clip, Math.PI + 0.95)];
  return `M${from.x} ${from.y}A${arm.clip} ${arm.clip} 0 1 0 ${to.x} ${to.y}`;
};
const clips = rows.map(({ y }) => clipAt(y)).join('');
const sweep = path(
  Array.from({ length: 31 }, (_, index) =>
    around({ x: arm.x, y: rail }, arm.long, (-index * Math.PI) / 60)
  )
);

const Arm = ({ x, turned }: { x: number; turned: number }) => (
  <g transform={`translate(${x} ${rail}) rotate(${turned})`}>
    <Solid d={rod({ x: 0, y: 0 }, { x: 0, y: -arm.long }, 3)} />
    <Ink d={clips} />
    <Joint x={0} y={0} r={5} />
    <Dot x={0} y={0} />
  </g>
);

type ValueProps = (typeof rows)[number] & { time: number; carried: number };

const Value = ({ value, answer, y, time, carried }: ValueProps) => {
  const isNew = time > refills;
  const stays = answer ? 1 - soft(time, clears, refills) : 1 - soft(time, takes, takes + 0.35);
  const x = isNew ? home : home + (away - home) * carried;
  const plate = boxAt(x, y, 3);
  const isAnswered = answer.length > 0 && !isNew;
  return (
    <g opacity={isNew ? soft(time, refills, refills + 0.3) : stays}>
      <Ink d={`M${plate.x + plate.w} ${y}h13`} />
      <Dot x={x + place.w + 10} y={y} r={2.5} />
      <Solid d={box(plate)} />
      <Tint d={box(plate)} opacity={1.6} />
      <Label
        anchor="start"
        opacity={isAnswered ? 1 - soft(time, takes, answers) : 1}
        x={plate.x + 9}
        y={y}
      >
        {value}
      </Label>
      {isAnswered ? (
        <Label anchor="start" opacity={soft(time, answers, answers + 0.2)} x={plate.x + 9} y={y}>
          {answer}
        </Label>
      ) : null}
    </g>
  );
};

const Place = ({ y, answer, time }: { y: number; answer: string; time: number }) => {
  const middle = away + place.w / 2;
  const ticked = soft(time, answers + 0.2, answers + 0.5);
  return (
    <>
      <Ink as="detail" d={box(boxAt(home, y))} />
      <Ink as="hidden" d={box(boxAt(away, y))} />
      {answer ? null : (
        <Drawn
          d={`M${middle - 6} ${y}l4.500 4.500l8 -9`}
          opacity={ticked > 0 ? 1 - soft(time, clears, refills) : 0}
          share={ticked}
        />
      )}
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 2.1,
  compact: { x: 10, y: 18, width: 462, height: 218 },
  draw: (time) => {
    const carried = trip(time, leaves, returns, travel);
    const turned = 90 * (1 - trip(time, swings, lowers, 0.7));
    const wrong = rows.find(({ answer }) => answer);
    const marked = seen(time, returns + travel, refills);

    return (
      <>
        <Ink as="detail" d={`M${send.x + send.w} ${rail}H456`} />
        <Ink as="transfer" d={sweep} opacity={0.6 * (1 - seen(time, leaves, lowers))} />
        <Ink as="hidden" d="M324 34V222" />
        <Ink d="M324 28H454a12 12 0 0 1 12 12V216a12 12 0 0 1 -12 12H324" />
        {rows.map(({ y, value, answer }) => (
          <Place key={value} answer={answer} time={time} y={y} />
        ))}
        {wrong ? <Ink d={box(boxAt(home, wrong.y, -3))} opacity={marked} /> : null}
        {rows.map((row) => (
          <Value key={row.value} {...row} carried={carried} time={time} />
        ))}
        <Arm turned={turned} x={arm.x + (away - home) * carried} />
        <Plate at={send} name="Send" />
        <Pointer press={soft(time, presses, presses + 0.5)} x={send.x + 64} y={send.y + 24} />
        <Label quiet x={394} y={15}>
          Server
        </Label>
        <Label note x={208} y={240}>
          One press takes all four
        </Label>
      </>
    );
  },
});
