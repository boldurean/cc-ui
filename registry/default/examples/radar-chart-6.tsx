import { defineChart } from '@tanstack/charts';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const topics = ['Speed', 'Battery', 'Screen', 'Weight', 'Price', 'Repair'];
const laptops = [
  {
    model: 'LT-14',
    color: 'var(--chart-petrol)',
    scores: [8, 6, 9, 5, 4, 7],
    about: 'The faster one, with the better screen. It costs more.',
  },
  {
    model: 'LT-13',
    color: 'var(--chart-orange)',
    scores: [6, 9, 7, 8, 8, 5],
    about: 'Light, cheap, and lasts a day on the road.',
  },
];
const points = laptops.flatMap(({ model, color, scores }) =>
  scores.map((score, index) => ({ model, color, score, topic: topics.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.8,
      scales: {
        angle: { scale: scalePoint<string>().domain(topics), wrap: true },
        radius: { scale: scaleLinear().domain([0, 10]) },
      },
      guides: [
        radialGrid({
          values: [2.5, 5, 7.5, 10],
          shape: 'polygon',
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
        angleGrid({ labels: true, stroke: 'var(--border)', strokeOpacity: 1 }),
      ],
      marks: [
        radialArea(points, {
          angle: 'topic',
          radius: 'score',
          color: 'model',
          curve: curveLinearClosed,
          fillOpacity: 0.12,
          stroke: ({ color }) => color,
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    domain: laptops.map(({ model }) => model),
    range: laptops.map(({ color }) => color),
  },
  focus: focusGroupAngle,
  tooltip,
});

export function RadarChart6() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Two laptops for the sales team</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_16rem] items-center gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel="Two laptops in six topics. LT-14 is faster, LT-13 is lighter and cheaper"
          definition={definition}
          height={260}
          initialWidth={352}
        />
        <div className="grid gap-4 text-sm">
          {laptops.map(({ model, color, about }) => (
            <div key={model}>
              <p className="flex items-center gap-2 font-medium">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {model}
              </p>
              <p className="mt-1 text-muted-foreground">{about}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            {laptops.map(({ model }) => (
              <Button key={model} size="sm" variant="outline">
                Pick {model}
              </Button>
            ))}
          </div>
        </div>
      </FramePanel>
    </Frame>
  );
}
