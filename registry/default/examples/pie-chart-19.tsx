import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const all = 10 * 60;
const left = 7 * 60 + 2;
const spoken = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 1,
      scales: { angle: null, radius: null },
      marks: [
        radialArc(
          pie(
            [
              { id: 'left', seconds: left },
              { id: 'gone', seconds: all - left },
            ],
            { value: 'seconds' }
          ),
          {
            innerRadius: ({ radius }) => radius * 0.88,
            cornerRadius: 4,
            fill: ({ id }) => (id === 'left' ? 'var(--chart-petrol)' : 'var(--muted)'),
            key: 'id',
          }
        ),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focus: focusDisabled,
  keyboard: false,
});

export function PieChart19() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your laptop will restart</CardTitle>
        <CardDescription>Save your files before that</CardDescription>
      </CardHeader>
      <CardPanel>
        <div className="relative mx-auto w-37">
          <Chart
            ariaLabel={`${spoken} minutes until the restart`}
            definition={definition}
            height={148}
            initialWidth={148}
          />
          <p
            aria-hidden="true"
            className="absolute inset-0 grid place-content-center text-center text-muted-foreground text-xs"
          >
            <span className="font-bold text-2xl text-foreground tabular-nums">{spoken}</span>
            minutes left
          </p>
        </div>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Tonight
        </Button>
        <Button size="sm" variant="outline">
          Restart now
        </Button>
      </CardFooter>
    </Card>
  );
}
