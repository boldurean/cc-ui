import { type Box, box, ease, mix, part, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const cell = 20;
const left = 108;
const field: Box = { x: left - 16, y: 24, w: 13 * cell, h: 40, r: 10 };
const rows = ['patch cable', 'patch panel', 'paper roll', 'power cable'];
const [firstRow, pitch] = [102, 34];
const typed = ['p', 'a', 't', 'c', 'h', ' ', 'p'];
const word = 'patch panel';

const starts = 0.6;
const each = 0.5;
const accepts = starts + typed.length * each + 0.9;
const clears = accepts + 1.7;
const loop = clears + 0.7;

const lengthAt = (time: number) => {
  const letters = Math.min(typed.length, Math.max(0, Math.floor((time - starts) / each) + 1));
  return time < starts ? 0 : letters;
};
const middleOf = (index: number) => left + (index + 0.5) * cell;
const fitsUpTo = (row: string) => typed.findIndex((letter, index) => row.charAt(index) !== letter);

const Letters = ({ text, y, dark }: { text: string; y: number; dark: number }) =>
  [...text]
    .map((letter, index) => ({ letter, x: middleOf(index), isDark: index < dark }))
    .map(({ letter, x, isDark }) => (
      <Label key={x} opacity={isDark ? 1.2 : 0.55} x={x} y={y}>
        {letter}
      </Label>
    ));

const Row = ({
  text,
  index,
  count,
  time,
}: {
  text: string;
  index: number;
  count: number;
  time: number;
}) => {
  const misses = fitsUpTo(text);
  const leavesAt = misses < 0 ? Number.POSITIVE_INFINITY : starts + misses * each;
  const gone = soft(time, leavesAt, leavesAt + 0.3) * (1 - soft(time, clears, clears + 0.4));
  return (
    <g opacity={1 - 0.86 * gone}>
      <Ink as="guide" d={`M${left} ${firstRow + index * pitch + 16}h${11.4 * cell}`} />
      <Letters dark={count} text={text} y={firstRow + index * pitch} />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: starts + 2.3,
  compact: { x: 80, y: 14, width: 284, height: 214 },
  draw: (time) => {
    const count = time > clears + 0.3 ? 0 : lengthAt(time);
    const taken = ease(part(time, accepts, accepts + 0.4)) * (1 - soft(time, clears, clears + 0.3));
    const shown = Math.round(mix(count, word.length, taken));
    const edge = left + mix(count, word.length, taken) * cell;
    const suggestion = rows.find((one) => one.startsWith(typed.slice(0, count).join(''))) ?? '';
    const marked = rows.indexOf(count === typed.length ? word : suggestion);

    return (
      <>
        <Ink d={box(field)} />
        <Letters dark={99} text={word.slice(0, shown)} y={field.y + field.h / 2} />
        <Ink d={`M${edge + 1.5} ${field.y + 10}v20`} />
        <Ink as="axis" d={`M${edge} ${field.y + field.h + 6}V${firstRow + 3 * pitch + 22}`} />
        <Tint
          d={box({ x: left - 8, y: firstRow - 15 + marked * pitch, w: 12.2 * cell, h: 28, r: 7 })}
          opacity={count > 0 ? 1.6 : 0}
        />
        {rows.map((text, index) => (
          <Row count={count} index={index} key={text} text={text} time={time} />
        ))}
        <Label anchor="start" quiet x={field.x + field.w + 16} y={field.y + field.h / 2}>
          {taken > 0.5 ? 'Enter takes it' : 'Typed so far'}
        </Label>
      </>
    );
  },
});
