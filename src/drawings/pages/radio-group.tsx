import { circle, ease, journey, mix, part, soft } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan } from '@/drawings/plan';

const x = 154;
const [first, pitch, r] = [44, 50, 15];
const answers = ['Every day', 'Every week', 'Every month', 'Only when I ask'];
const yOf = (index: number) => first + index * pitch;
const slot = 9;

const picks = [
  { at: 1.2, to: 3 },
  { at: 3.2, to: 0 },
  { at: 5.2, to: 1 },
];
const loop = 6.4;

const dotAt = (time: number) =>
  picks.reduce((y, { at, to }) => mix(y, yOf(to), ease(part(time, at, at + 0.75))), yOf(1));

const channel = answers
  .slice(1)
  .map(
    (_, index) =>
      `M${x - slot} ${yOf(index)}V${yOf(index + 1)}M${x + slot} ${yOf(index)}V${yOf(index + 1)}`
  )
  .join('');

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.6,
  compact: { x: 116, y: 18, width: 236, height: 202 },
  draw: (time, id) => {
    const pointer = journey(
      time,
      { x: 292, y: yOf(1) },
      picks.map(({ at, to }) => ({ at, takes: 0.6, x: 292, y: yOf(to) + 2 }))
    );
    const pressed = picks.findLast(({ at }) => time >= at);
    const rings = answers.map((_, index) => circle(x, yOf(index), r));

    return (
      <>
        <Clip id={`${id}-between`} d={`M0 0H480V256H0z${rings.join('')}`} />
        <Ink as="detail" clip={`${id}-between`} d={channel} />
        <Ink as="axis" d={`M${x} ${first - 30}V${yOf(3) + 30}`} />
        <Ink d={rings.join('')} />
        {answers.map((answer, index) => (
          <Label anchor="start" key={answer} x={x + 34} y={yOf(index)}>
            {answer}
          </Label>
        ))}
        <circle cx={x} cy={dotAt(time)} fill="currentColor" r={slot - 2} />
        <Pointer press={pressed ? soft(time, pressed.at, pressed.at + 0.45) : 0} {...pointer} />
        <Label anchor="end" quiet x={x - 34} y={dotAt(time)}>
          The only dot
        </Label>
      </>
    );
  },
});
