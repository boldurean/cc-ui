import { type Box, box, ease, journey, mix, morph, part, seen, soft } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const field: Box = { x: 84, y: 26, w: 312, h: 44, r: 11 };
const list: Box = { x: 84, y: 82, w: 312, h: 140, r: 12 };
const row = 32;
const names = ['Dublin', 'Leeds', 'Bristol', 'Cork'];
const rowAt = (index: number): Box => ({
  x: list.x + 6,
  y: list.y + 6 + index * row,
  w: list.w - 12,
  h: row,
  r: 8,
});
const chip = { w: 78, h: 28, r: 7 };
const chipAt = (place: number): Box => ({
  x: field.x + 8 + place * (chip.w + 8),
  y: field.y + 8,
  ...chip,
});

const picks = [
  { name: 'Leeds', from: 1, at: 1 },
  { name: 'Cork', from: 3, at: 2.4 },
  { name: 'Dublin', from: 0, at: 3.8 },
];
const removes = 5.4;
const clears = 7.2;
const loop = 8;
const flies = 0.6;

const Chip = ({
  name,
  from,
  at,
  index,
  time,
}: (typeof picks)[number] & { index: number; time: number }) => {
  const share = ease(part(time, at, at + flies));
  const slides = ease(part(time, removes, removes + 0.5));
  const leaves =
    index === 0 ? soft(time, removes, removes + 0.25) : soft(time, clears, clears + 0.4);
  const place = morph(rowAt(from), chipAt(index === 0 ? 0 : mix(index, index - 1, slides)), share);
  const opacity = (share > 0 ? 1 : 0) * (1 - leaves);
  return (
    <g opacity={opacity}>
      <Solid d={box(place)} />
      <Tint d={box(place)} opacity={1.8} />
      <Label anchor="start" x={place.x + mix(28, 12, share)} y={place.y + place.h / 2}>
        {name}
      </Label>
      <Ink
        d={`M${place.x + place.w - 18} ${place.y + place.h / 2 - 4}l8 8m0 -8l-8 8`}
        opacity={0.7 * soft(share, 0.8, 1)}
      />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.7,
  compact: { x: 76, y: 18, width: 328, height: 212 },
  draw: (time) => {
    const cross = { x: chipAt(0).x + chip.w - 10, y: chipAt(0).y + chip.h / 2 + 4 };
    const pointer = journey(time, { x: 330, y: 240 }, [
      ...picks.map(({ at, from }) => ({ at, x: 300, y: rowAt(from).y + 18 })),
      { at: removes, ...cross },
      { at: loop, x: 330, y: 240 },
    ]);
    const presses = [...picks.map(({ at }) => at), removes];
    const pressed = presses.findLast((at) => time >= at);

    return (
      <>
        <Ink d={box(field)} />
        <Ink d={box(list)} />
        {names.map((name, index) => {
          const pick = picks.find((one) => one.name === name);
          const isPicked = pick
            ? seen(time, pick.at, name === 'Leeds' ? removes + 0.2 : clears + 0.4)
            : 0;
          const { x, y, h } = rowAt(index);
          return (
            <g key={name}>
              <Ink d={`M${x + 9} ${y + h / 2}l3.500 4l6 -8`} opacity={0.8 * isPicked} />
              <Label anchor="start" x={x + 28} y={y + h / 2}>
                {name}
              </Label>
            </g>
          );
        })}
        {picks.map((pick, index) => (
          <Chip {...pick} index={index} key={pick.name} time={time} />
        ))}
        <Pointer
          press={pressed === undefined ? 0 : soft(time, pressed, pressed + 0.45)}
          {...pointer}
        />
      </>
    );
  },
});
