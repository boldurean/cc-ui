import { makeDrawing, shown } from '@/drawings/kit';
import { arcBetween, lineThrough, type Point } from '@/drawings/shapes';
import { Label, Quiet, Rule } from '@/drawings/ui';

// The same four numbers, asked three questions. Each question has its own kind of chart.
const loop = 9;
const floor = 136;
const sites = [
  { site: 'Dublin', tickets: 96, color: 'stroke-(--chart-petrol)' },
  { site: 'Leeds', tickets: 62, color: 'stroke-(--chart-orange)' },
  { site: 'Cork', tickets: 48, color: 'stroke-(--chart-amber)' },
  { site: 'Bristol', tickets: 34, color: 'stroke-(--chart-teal)' },
].map((row, index, list) => ({
  ...row,
  x: 40 + index * 70,
  before: list.slice(0, index).reduce((sum, { tickets }) => sum + tickets, 0),
}));
const all = sites.reduce((sum, { tickets }) => sum + tickets, 0);
const weeks = [52, 44, 60, 58, 74, 70, 96].map((tickets, index): Point => [
  16 + index * 43,
  floor - tickets,
]);
const center: Point = [145, 90];

const questions = [
  { name: 'bars', words: 'Which one has the most?', from: 0, to: 2.8 },
  { name: 'line', words: 'How does it change?', from: 2.8, to: 5.6 },
  { name: 'ring', words: 'What is it made of?', from: 5.6, to: 8.7 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'charts',
  loop,
  width: 290,
  height: 156,
  scale: 1.4,
  tracks: Object.fromEntries(questions.map(({ name, from, to }) => [name, shown(loop, from, to)])),
  part: (
    <>
      {questions.map(({ name, words }) => (
        <Label anchor="middle" className={`charts-${name}`} key={name} x={145} y={8}>
          {words}
        </Label>
      ))}
      <g className="charts-bars">
        <Rule d={`M0 ${floor}H290`} />
        {sites.map(({ site, tickets, x }) => (
          <g key={site}>
            <rect
              className="fill-(--chart-petrol)"
              height={tickets}
              rx={4}
              width={36}
              x={x - 18}
              y={floor - tickets}
            />
            <Quiet anchor="middle" size={12} x={x} y={floor + 13}>
              {site}
            </Quiet>
          </g>
        ))}
      </g>
      <g className="charts-line">
        <Rule d={`M0 ${floor}H290`} />
        <path className="stroke-(--chart-petrol)" d={lineThrough(weeks)} strokeWidth="2.5" />
        <Quiet size={12} x={0} y={floor + 13}>
          Monday
        </Quiet>
        <Quiet anchor="end" size={12} x={290} y={floor + 13}>
          Sunday
        </Quiet>
      </g>
      <g className="charts-ring">
        {sites.map(({ site, tickets, before, color }) => (
          <path
            className={color}
            d={arcBetween(before / all + 0.005, (before + tickets) / all - 0.005, 48, center)}
            key={site}
            strokeWidth="20"
          />
        ))}
        <Label anchor="middle" size={20} x={145} y={90}>
          {all}
        </Label>
      </g>
    </>
  ),
});
