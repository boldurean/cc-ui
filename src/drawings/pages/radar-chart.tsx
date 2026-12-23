import { hidden, makeDrawing, shown } from '@/drawings/kit';
import { lineThrough, onCircle, type Point } from '@/drawings/shapes';
import { Label, Quiet } from '@/drawings/ui';

// One laptop, then the other one over it. People see at once where each of them is better.
const loop = 8;
const center: Point = [92, 84];
const radius = 62;
const topics = ['Speed', 'Battery', 'Screen', 'Weight', 'Price'].map((topic, index, list) => ({
  topic,
  share: index / list.length,
}));
const shapeOf = (scores: readonly number[]) =>
  `${lineThrough(scores.map((score, index) => onCircle(index / scores.length, (radius * score) / 10, center)))}Z`;
const rings = [10, 7.5, 5, 2.5].map((score) => shapeOf(topics.map(() => score)));

const anchorAt = (x: number) =>
  Math.abs(x - center[0]) < 6 ? 'middle' : x > center[0] ? 'start' : 'end';

export const { Hero, Compact } = makeDrawing({
  name: 'radar-chart',
  loop,
  width: 300,
  height: 156,
  scale: 1.4,
  tracks: { alone: hidden(loop, 2.4, 7), second: shown(loop, 2.4, 7) },
  part: (
    <>
      {rings.map((d) => (
        <path className="stroke-border" d={d} key={d} vectorEffect="non-scaling-stroke" />
      ))}
      {topics.map(({ topic, share }) => {
        const [x, y] = onCircle(share, radius + 12, center);
        return (
          <Quiet anchor={anchorAt(x)} key={topic} size={12} x={x} y={y}>
            {topic}
          </Quiet>
        );
      })}
      <path
        className="fill-(--chart-petrol)/24 stroke-(--chart-petrol)"
        d={shapeOf([9, 4, 8, 5, 4])}
        strokeWidth="2"
      />
      <path
        className="radar-chart-second fill-(--chart-orange)/20 stroke-(--chart-orange)"
        d={shapeOf([5, 9, 6, 9, 8])}
        strokeWidth="2"
      />
      <circle className="fill-(--chart-petrol)" cx={236} cy={70} r="4" />
      <Label size={13} x={246} y={70}>
        Pro 16
      </Label>
      <g className="radar-chart-second">
        <circle className="fill-(--chart-orange)" cx={236} cy={96} r="4" />
        <Label size={13} x={246} y={96}>
          Air 14
        </Label>
      </g>
    </>
  ),
});
