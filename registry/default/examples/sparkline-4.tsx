import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const chartOf = (values: number[], color: string) => {
  const points = values.map((value, index) => ({ index, value }));
  const low = Math.min(...values);
  const high = Math.max(...values);
  const room = (high - low) * 0.2;

  return defineChart({
    marks: [
      areaY(points, { x: 'index', y: 'value', y1: low - room, fill: color, fillOpacity: 0.12 }),
      lineY(points, { x: 'index', y: 'value', stroke: color, strokeWidth: 1.5 }),
      dot(points.slice(-1), { x: 'index', y: 'value', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([low - room, high + room]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// Every line has its own scale, because only the shape counts here.
const sites = [
  { name: 'Dublin', counts: [210, 218, 226, 231, 240, 238, 246, 252, 261, 268, 274, 284] },
  { name: 'Leeds', counts: [180, 176, 181, 174, 178, 171, 175, 168, 172, 166, 170, 165] },
  { name: 'Bristol', counts: [96, 98, 104, 101, 109, 112, 108, 117, 121, 119, 127, 131] },
  { name: 'Cork', counts: [60, 58, 62, 61, 57, 63, 60, 59, 62, 58, 61, 60] },
].map(({ name, counts }) => ({
  name,
  before: counts.at(0) ?? 0,
  now: counts.at(-1) ?? 0,
  definition: chartOf(counts, 'var(--chart-petrol)'),
}));
const all = sites.reduce((sum, { now }) => sum + now, 0);

export function Sparkline4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Accounts by site</CardTitle>
        <CardDescription>Last 12 months</CardDescription>
      </CardHeader>
      <CardPanel>
        <ul className="grid gap-3 text-sm">
          {sites.map(({ name, before, now, definition }) => (
            <li className="flex items-center gap-3" key={name}>
              <span className="flex-1">{name}</span>
              <Chart
                ariaLabel={`${name}, from ${before} to ${now} accounts`}
                className="w-20"
                definition={definition}
                height={24}
                initialWidth={80}
              />
              <span className="w-8 text-right font-medium tabular-nums">{now}</span>
            </li>
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        {all} accounts in all
      </CardFooter>
    </Card>
  );
}
