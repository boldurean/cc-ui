import { defineChart, dot, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const enough = 40;
const signals = [
  89, 85, 98, 79, 79, 76, 85, 75, 76, 73, 72, 73, 63, 58, 59, 66, 54, 64, 50, 45, 58, 49, 41, 42,
  39, 35, 40, 41, 35, 34, 43, 38, 21, 28, 30, 29, 26, 28, 8, 6,
];
const places = signals.map((signal, index) => ({
  meters: Math.round(2 + index * 0.93),
  signal,
  id: `${index}`,
}));
const strong = places.filter(({ signal }) => signal >= enough);
const weak = places.filter(({ signal }) => signal < enough);

const definition = defineChart({
  marks: [
    ruleY([enough], { stroke: 'var(--chart-orange)', strokeDasharray: '4 4' }),
    dot(strong, { x: 'meters', y: 'signal', key: 'id', r: 4, fill: 'var(--chart-petrol)' }),
    dot(weak, { x: 'meters', y: 'signal', key: 'id', r: 4, fill: 'var(--chart-orange)' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 40]),
      axis: {
        ticks: {
          values: [0, 10, 20, 30, 40],
          format: (meters) => (meters === 40 ? '40 m' : `${meters}`),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { values: [0, 50, 100], format: (signal) => `${signal}%` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { id: 'meters', label: 'Distance', text: ({ datum }) => `${datum.meters} m` },
      { id: 'signal', label: 'Signal', text: ({ datum }) => `${datum.signal}%` },
    ],
  },
});

export function ScatterChart12() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Wi-Fi signal by distance</CardTitle>
        <CardDescription>Second floor, {places.length} places</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Wi-Fi signal in 40 places by distance. Over 25 meters it falls below 40%"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Over 25 m calls start to break up
      </CardFooter>
    </Card>
  );
}
