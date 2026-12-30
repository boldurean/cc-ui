import { around, box, mix, path, rod, seen, type Spot, trip } from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const hub: Spot = { x: 240, y: 128 };
const [inner, outer] = [14, 112];
const slider = box({ x: -12, y: -7.5, w: 24, h: 15, r: 4 });
const takes = 0.9;

const topics = [
  { name: 'Speed', grade: 4, moves: { to: 9, goes: 0.5, returns: 4.4 } },
  { name: 'Screen', grade: 6 },
  { name: 'Battery', grade: 8, moves: { to: 4, goes: 1.8, returns: 5.7 } },
  { name: 'Price', grade: 5 },
  { name: 'Weight', grade: 4, moves: { to: 9, goes: 3.1, returns: 7 } },
  { name: 'Repairs', grade: 7 },
].map((topic, index) => ({ ...topic, heading: ((index - 1) * Math.PI) / 3 }));

const spotOn = (heading: number, grade: number) =>
  around(hub, mix(inner, outer, grade / 10), heading);
const ringOf = (grade: number) => `${path(topics.map(({ heading }) => spotOn(heading, grade)))}z`;
const isSeen = (time: number, at: number) => seen(time, at - 0.25, at + takes + 0.4);

const armsAt = (time: number) =>
  topics.map(({ name, grade, moves, heading }) => {
    const end = { name, heading, tip: spotOn(heading, 10) };
    const still = spotOn(heading, grade);
    if (!moves) return { ...end, at: still, was: still, changes: 0 };
    const { to, goes, returns } = moves;
    return {
      ...end,
      at: spotOn(heading, mix(grade, to, trip(time, goes, returns, takes))),
      was: time < returns - 0.25 ? still : spotOn(heading, to),
      changes: Math.max(isSeen(time, goes), isSeen(time, returns)),
    };
  });

type Arm = ReturnType<typeof armsAt>[number];

const Rail = ({ name, heading, tip, changes }: Arm) => {
  const isRight = Math.cos(heading) > 0;
  const end = around(tip, 14, heading);
  return (
    <>
      <Ink as="detail" d={rod(spotOn(heading, 0), tip, 3.5)} />
      <Label
        anchor={isRight ? 'start' : 'end'}
        x={end.x + (isRight ? 8 : -8)}
        y={end.y}
        opacity={mix(0.65, 1, changes)}
      >
        {name}
      </Label>
    </>
  );
};

const Change = ({ arm, before, after }: Record<'arm' | 'before' | 'after', Arm>) => (
  <g opacity={arm.changes}>
    <Tint d={`${path([before.at, arm.was, after.at, arm.at])}z`} opacity={2} />
    <Ink as="hidden" d={path([before.at, arm.was, after.at])} />
  </g>
);

const Slider = ({ at, heading, changes }: Arm) => (
  <g transform={`translate(${at.x} ${at.y}) rotate(${(heading * 180) / Math.PI})`}>
    <Solid d={slider} />
    <Tint d={slider} opacity={3 * changes} />
  </g>
);

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 1.25,
  compact: { x: 62, y: 10, width: 356, height: 236 },
  draw: (time) => {
    const arms = armsAt(time);
    const shape = `${path(arms.map(({ at }) => at))}z`;

    return (
      <>
        <Ink as="guide" d={ringOf(5) + ringOf(10)} />
        {arms.map((arm) => (
          <Rail key={arm.name} {...arm} />
        ))}
        <Tint d={shape} opacity={1.6} />
        {arms.map((arm, index) => (
          <Change
            key={arm.name}
            arm={arm}
            before={arms.at(index - 1) ?? arm}
            after={arms.at((index + 1) % arms.length) ?? arm}
          />
        ))}
        {arms.map((arm) => (
          <Slider key={arm.name} {...arm} />
        ))}
        <Ink d={shape} />
        {arms.map(({ name, at }) => (
          <Joint key={name} {...at} />
        ))}
        <Joint {...hub} r={5} />
      </>
    );
  },
});
