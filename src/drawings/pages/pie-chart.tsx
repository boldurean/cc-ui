import { makeDrawing, opacity, shown } from '@/drawings/kit';
import { arcBetween, type Point } from '@/drawings/shapes';
import { Label, Quiet, Text } from '@/drawings/ui';
import { cn } from 'cn';

// First the whole, then one part after the other. The middle says the number of the one that is lit.
const loop = 9;
const center: Point = [72, 72];
const all = 498;
const parts = [
  { name: 'laptops', words: 'Laptops', count: 214, before: 0, color: 'petrol', from: 2 },
  { name: 'screens', words: 'Screens', count: 188, before: 214, color: 'orange', from: 4.2 },
  { name: 'phones', words: 'Phones', count: 96, before: 402, color: 'amber', from: 6.4 },
].map((part) => ({ ...part, to: part.from + 2.2 }));
const strokes: Record<string, string> = {
  petrol: 'stroke-(--chart-petrol)',
  orange: 'stroke-(--chart-orange)',
  amber: 'stroke-(--chart-amber)',
};
const fills: Record<string, string> = {
  petrol: 'fill-(--chart-petrol)',
  orange: 'fill-(--chart-orange)',
  amber: 'fill-(--chart-amber)',
};

const lit = (name: string, rest: number) =>
  opacity(
    [0, 1],
    [2, 1],
    ...parts.flatMap(
      ({ name: own, from, to }) =>
        [
          [from + 0.15, own === name ? 1 : rest],
          [Math.min(to, 8.6), own === name ? 1 : rest],
        ] as const
    ),
    [8.8, 1],
    [loop, 1]
  );

export const { Hero, Compact } = makeDrawing({
  name: 'pie-chart',
  loop,
  width: 270,
  height: 144,
  scale: 1.45,
  tracks: {
    whole: shown(loop, 0, 2),
    ...Object.fromEntries(
      parts.flatMap(({ name, from, to }) => [
        // The arcs step back further than the words, which people still read.
        [name, lit(name, 0.3)],
        [`${name}-row`, lit(name, 0.64)],
        [`${name}-count`, shown(loop, from, Math.min(to, 8.6))],
      ])
    ),
  },
  part: (
    <>
      {parts.map(({ name, words, count, before, color }, index) => (
        <g key={name}>
          <path
            className={cn(strokes[color], `pie-chart-${name}`)}
            d={arcBetween(before / all + 0.004, (before + count) / all - 0.004, 58, center)}
            strokeWidth="22"
          />
          <g className={`pie-chart-${name}-row`}>
            <circle className={fills[color]} cx={168} cy={44 + index * 28} r="4" />
            <Text size={13} x={180} y={44 + index * 28}>
              {words}
            </Text>
            <Label anchor="end" size={13} x={270} y={44 + index * 28}>
              {count}
            </Label>
          </g>
        </g>
      ))}
      <g className="pie-chart-whole">
        <Label anchor="middle" size={24} x={72} y={67}>
          {all}
        </Label>
        <Quiet anchor="middle" size={12} x={72} y={88}>
          devices
        </Quiet>
      </g>
      {parts.map(({ name, words, count }) => (
        <g className={`pie-chart-${name}-count`} key={name}>
          <Label anchor="middle" size={24} x={72} y={67}>
            {`${Math.round((count / all) * 100)}%`}
          </Label>
          <Quiet anchor="middle" size={12} x={72} y={88}>
            {words}
          </Quiet>
        </g>
      ))}
    </>
  ),
});
