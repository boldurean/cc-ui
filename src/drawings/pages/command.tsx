import { type Box, box, circle, part, seen, settle, soft } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Dot, Ink, Label, makePlan, Tint } from '@/drawings/plan';

const names = ['Orders', 'Stock', 'Swap a disk', 'Switch 48'];
const letters = [
  { letter: 's', x: 100, typed: 0.8, gone: 6.7 },
  { letter: 'w', x: 168, typed: 2, gone: 6.35 },
  { letter: 'i', x: 236, typed: 3.2, gone: 6 },
];
const field: Box = { x: 32, y: 18, w: 416, h: 36, r: 12 };
const [left, right] = [44, 292];
const first = { x: right, y: 74, w: field.x + field.w - right, h: 36, r: 10 };
const [top, pitch] = [first.y + first.h / 2, 40];
const bend = 27;

const fits = (name: string, count: number) =>
  letters.slice(0, count).every(({ letter }, index) => name.toLowerCase().at(index) === letter);
const ordered = letters.reduce(
  (orders, _, index) => {
    const before = orders.at(-1) ?? names;
    return [
      ...orders,
      [true, false].flatMap((isIn) => before.filter((name) => fits(name, index + 1) === isIn)),
    ];
  },
  [names]
);
const rankOf = (name: string, count: number) => ordered.at(count)?.indexOf(name) ?? 0;

const shareAt = (time: number, { typed, gone }: { typed: number; gone: number }) =>
  settle(part(time, typed, typed + 0.8)) - settle(part(time, gone, gone + 0.6));

const Row = ({ name, shares }: { name: string; shares: readonly number[] }) => {
  const heightAfter = (count: number) =>
    top +
    pitch *
      shares
        .slice(0, count)
        .reduce(
          (rank, share, index) => rank + share * (rankOf(name, index + 1) - rankOf(name, index)),
          rankOf(name, 0)
        );
  const bends = letters.map(({ x }, index) => {
    const [from, to] = [heightAfter(index), heightAfter(index + 1)];
    return `H${x - bend}C${x} ${from} ${x} ${to} ${x + bend} ${to}`;
  });
  const kept = letters.filter((_, index) => fits(name, index + 1)).length;
  const lost = shares.at(kept) ?? 0;
  const cut = (letters.at(kept)?.x ?? right + bend) - bend;
  const rest = `M${cut} ${heightAfter(kept)}${bends.slice(kept).join('')}H${right}`;

  return (
    <>
      <Dot x={left} y={heightAfter(0)} r={2} />
      <Ink d={`M${left} ${heightAfter(0)}${bends.slice(0, kept).join('')}H${cut}`} />
      <Ink d={rest} opacity={1 - lost} />
      <Ink as="hidden" d={rest} opacity={lost} />
      <Label
        anchor="start"
        x={right + 14}
        y={heightAfter(letters.length)}
        opacity={1 - soft(lost, 0, 0.3) + 0.6 * soft(lost, 0.75, 1)}
      >
        {name}
      </Label>
    </>
  );
};

const Field = ({ time, shares }: { time: number; shares: readonly number[] }) => {
  const typed = letters.filter((letter) => time >= letter.typed && time < letter.gone);
  const caret = (typed.at(-1)?.x ?? 72) + 9;
  return (
    <>
      <Ink d={box(field)} />
      <Ink as="detail" d={`${circle(53, 35, 5)}M56.5 38.5l4.5 4.5`} />
      <Ink d={`M${caret} 29v14`} />
      {typed.map(({ letter, x }) => (
        <Label key={letter} x={x} y={36}>
          {letter}
        </Label>
      ))}
      {letters.map(({ letter, x }, index) => (
        <Ink
          key={letter}
          as="guide"
          d={`M${x} ${field.y + field.h + 6}V${top + 3 * pitch + 12}`}
          opacity={shares.at(index)}
        />
      ))}
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.8,
  still: 4.4,
  compact: { x: 24, y: 10, width: 432, height: 222 },
  draw: (time) => {
    const shares = letters.map((letter) => shareAt(time, letter));
    const enter = { x: first.x + first.w - 54, y: first.y + 7, w: 46, h: 22, r: 7 };

    return (
      <>
        <Field time={time} shares={shares} />
        <Tint d={box(first)} opacity={2} />
        {names.map((name) => (
          <Row key={name} name={name} shares={shares} />
        ))}
        <Plate at={enter} name="Enter" tint={3 * seen(time, 5.1, 5.6, 0.12)} />
      </>
    );
  },
});
