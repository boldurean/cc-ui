import { type Box, box, ease, journey, part, soft } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const row = 30;
const trigger: Box = { x: 132, y: 113, w: 176, h: row, r: 9 };
const middle = trigger.y + row / 2;
const options = ['Low', 'Normal', 'High', 'Urgent'];
const list = { x: trigger.x - 6, w: trigger.w + 12, h: options.length * row + 12, r: 13 };

const picks = [
  { at: 1.4, to: 3 },
  { at: 3.8, to: 0 },
  { at: 6.2, to: 1 },
];
const loop = 7.2;
const slides = 0.7;

const pickedAt = (time: number) =>
  picks.reduce(
    (place, { at, to }) => place + (to - place) * ease(part(time, at + 0.15, at + 0.15 + slides)),
    1
  );

const targetOf = (index: number) => {
  const from = index === 0 ? 1 : (picks.at(index - 1)?.to ?? 1);
  return middle + ((picks.at(index)?.to ?? 1) - from) * row;
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.3,
  compact: { x: 96, y: 4, width: 288, height: 248 },
  draw: (time) => {
    const picked = pickedAt(time);
    const top = trigger.y - picked * row - 6;
    const pointer = journey(time, { x: 262, y: middle + 4 }, [
      ...picks.flatMap(({ at }, index) => [
        { at, takes: 0.7, x: 262, y: targetOf(index) + 4 },
        { at: at + 0.15 + slides, takes: slides, x: 262, y: middle + 4 },
      ]),
    ]);
    const press = picks.reduce((most, { at }) => Math.max(most, soft(time, at, at + 0.45) % 1), 0);

    return (
      <>
        <Ink d={box({ ...list, y: top })} />
        <Ink
          as="guide"
          d={options
            .slice(1)
            .map((_, index) => `M${list.x} ${top + 6 + (index + 1) * row}h${list.w}`)
            .join('')}
        />
        {options.map((name, index) => (
          <Label anchor="start" key={name} x={trigger.x + 34} y={top + 6 + (index + 0.5) * row}>
            {name}
          </Label>
        ))}
        <Ink
          as="axis"
          d={`M70 ${trigger.y}H${list.x - 6}M${list.x + list.w + 6} ${trigger.y}H410M70 ${trigger.y + row}H${list.x - 6}M${list.x + list.w + 6} ${trigger.y + row}H410`}
        />
        <Tint d={box(trigger)} opacity={2} />
        <Ink d={box(trigger)} />
        <Ink d={`M${trigger.x + 13} ${middle}l4 4l8 -9`} />
        <Ink
          d={`M${trigger.x + trigger.w - 20} ${middle - 3}l4 -4l4 4m0 6l-4 4l-4 -4`}
          opacity={0.6}
        />
        <Pointer press={press} {...pointer} />
        <Label anchor="start" quiet x={list.x + list.w + 14} y={middle - 8}>
          The picked one
        </Label>
        <Label anchor="start" quiet x={list.x + list.w + 14} y={middle + 8}>
          lies on the button
        </Label>
      </>
    );
  },
});
