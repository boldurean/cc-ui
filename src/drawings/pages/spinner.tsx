import { type Box, box, circle, lineBetween, soft, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const pitch = 72;
const radius = 9;
const reach = 24;
const longest = { beat: 2.12, length: 76 };
const [ceiling, ground] = [14, 242];

const beats = [
  { beat: 2.12, column: 0, side: -1, order: 0 },
  { beat: 1.83, column: 1, side: -1, order: 2 },
  { beat: 1.98, column: 2, side: -1, order: 4 },
  { beat: 1.9, column: 0, side: 1, order: 3 },
  { beat: 2.05, column: 1, side: 1, order: 5 },
  { beat: 1.75, column: 2, side: 1, order: 1 },
];
const [begins, slows, rests] = [0.5, 5.9, 7.2];
const loop = 8.4;

const pendulums = beats.map(({ beat, column, side, order }) => {
  const length = longest.length * (beat / longest.beat) ** 2;
  const home: Spot = { x: 82 + column * pitch, y: 128 + (side * pitch) / 2 };
  const pivot: Spot = {
    x: home.x - reach,
    y: home.y + side * Math.sqrt(length ** 2 - reach ** 2),
  };
  return { beat, column, side, length, home, pivot, starts: begins + order * 0.22 };
});
type Pendulum = (typeof pendulums)[number];

const swingAt = ({ beat, starts }: Pendulum, time: number) =>
  time < starts
    ? 0
    : reach * (1 - soft(time, slows, rests)) * Math.sin((2 * Math.PI * (time - starts)) / beat);

const bobAt = (pendulum: Pendulum, time: number): Spot => {
  const { pivot, length, side } = pendulum;
  const away = swingAt(pendulum, time);
  return { x: pivot.x + away, y: pivot.y - side * Math.sqrt(length ** 2 - away ** 2) };
};

const litAt = (pendulum: Pendulum, time: number) =>
  soft(swingAt(pendulum, time) / reach, 0.55, 0.88);

const Swinging = ({ pendulum, time }: { pendulum: Pendulum; time: number }) => {
  const { pivot, home, side } = pendulum;
  const bob = bobAt(pendulum, time);
  return (
    <>
      <Ink as="detail" d={`M${pivot.x} ${side < 0 ? ceiling : ground}V${pivot.y}`} />
      <Ink as="hidden" d={circle(home.x, home.y, radius)} />
      <Ink d={lineBetween(pivot, bob, 0, radius)} />
      <Solid d={circle(bob.x, bob.y, radius)} />
      <g opacity={litAt(pendulum, time)}>
        <Dot {...bob} r={radius} />
      </g>
      <Joint {...pivot} r={3} />
    </>
  );
};

const button: Box = { x: 326, y: 107, w: 112, h: 42, r: 10 };
const small = { x: 352, y: 128, pitch: 8, radius: 2 };
const lens = 15;
const smallAt = ({ column, side }: Pendulum): Spot => ({
  x: small.x + (column - 1) * small.pitch,
  y: small.y + (side * small.pitch) / 2,
});

const Button = ({ time }: { time: number }) => (
  <>
    <Ink d={box(button)} />
    {pendulums.map((pendulum) => (
      <g key={pendulum.beat} opacity={0.14 + 0.86 * litAt(pendulum, time)}>
        <Dot {...smallAt(pendulum)} r={small.radius} />
      </g>
    ))}
    <Label anchor="start" x={small.x + 24} y={small.y}>
      {time > begins && time < rests ? 'Saving' : 'Saved'}
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop,
  still: 3,
  compact: { x: 18, y: 6, width: 430, height: 244 },
  draw: (time) => (
    <>
      <Ink d={`M36 ${ceiling}H222M36 ${ground}H222`} />
      <Ink
        as="guide"
        d={pendulums
          .filter(({ column }) => column === 2)
          .map((pendulum) => lineBetween(pendulum.home, smallAt(pendulum), radius + 4, lens + 8))
          .join('')}
      />
      <Ink as="guide" d={circle(small.x, small.y, lens)} />
      {pendulums.map((pendulum) => (
        <Swinging key={pendulum.beat} pendulum={pendulum} time={time} />
      ))}
      <Button time={time} />
      <Label quiet x={button.x + button.w / 2} y={176}>
        Each has its own beat
      </Label>
    </>
  ),
});
