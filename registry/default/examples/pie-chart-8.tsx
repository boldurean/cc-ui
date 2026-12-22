import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const used = 7.1;
const limit = 8;
const parts = pie(
  [
    { id: 'used', power: used },
    { id: 'free', power: limit - used },
  ],
  { value: 'power', startAngle: -Math.PI / 2, endAngle: Math.PI / 2 }
);

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 1,
      scales: { angle: null, radius: null },
      marks: [
        radialArc(parts, {
          innerRadius: ({ radius }) => radius * 0.8,
          cornerRadius: 4,
          fill: ({ id }) => (id === 'used' ? 'var(--chart-orange)' : 'var(--muted)'),
          key: 'id',
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focus: focusDisabled,
  keyboard: false,
});

export function PieChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Power of rack RK-04</CardTitle>
        <CardAction>
          <Badge variant="warning">Almost full</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="relative">
        {/* The empty lower half of the circle is cut off. */}
        <div className="h-34 overflow-hidden">
          <Chart
            ariaLabel={`Rack RK-04 uses ${used} of ${limit} kilowatts`}
            definition={definition}
            height={256}
            initialWidth={286}
          />
        </div>
        <p className="absolute inset-x-0 bottom-5 text-center text-muted-foreground text-sm">
          <span className="block font-bold text-3xl text-foreground tabular-nums">{used} kW</span>
          of {limit} kW
        </p>
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Fits two more switches, but no server
      </CardFooter>
    </Card>
  );
}
