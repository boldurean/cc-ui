import { defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const ways = [
  { way: 'Sold', laptops: 118, color: 'var(--chart-petrol)' },
  { way: 'Given', laptops: 62, color: 'var(--chart-teal)' },
  { way: 'Recycled', laptops: 32, color: 'var(--chart-amber)' },
];
const all = ways.reduce((sum, { laptops }) => sum + laptops, 0);
const recycled = ways.at(-1)?.laptops ?? 0;
const usedAgain = Math.round((1 - recycled / all) * 100);

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(pie(ways, { value: 'laptops' }), {
          innerRadius: ({ radius }) => radius * 0.68,
          color: 'way',
          key: 'way',
          stroke: 'var(--background)',
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: ways.map(({ way }) => way), range: ways.map(({ color }) => color) },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'way', label: 'Way' },
      { field: 'laptops', label: 'Laptops' },
      {
        id: 'share',
        label: 'Share',
        text: ({ datum }) => `${Math.round((datum.laptops / all) * 100)}%`,
      },
    ],
  },
});

export function PieChart13() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{all} old laptops</CardTitle>
        <CardDescription>Since January</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <div className="relative w-30">
          <Chart
            ariaLabel={`Where ${all} old laptops went. ${usedAgain}% are used again`}
            definition={definition}
            height={120}
            initialWidth={120}
          />
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-content-center text-center text-muted-foreground text-xs"
          >
            <span className="font-semibold text-foreground text-lg leading-5">{usedAgain}%</span>
            used again
          </p>
        </div>
        <ul className="grid min-w-32 flex-1 gap-2 text-sm">
          {ways.map(({ way, laptops, color }) => (
            <li className="flex items-center gap-2" key={way}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {way}
              <span className="ms-auto text-muted-foreground tabular-nums">{laptops}</span>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
