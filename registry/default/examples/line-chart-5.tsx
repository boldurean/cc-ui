import { defineChart, dot, lineY, ruleY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { select } from '@tanstack/charts/transform/select';
import { Chart } from '@/registry/default/ui/charts';

const clock = (time: Date) => time.toISOString().slice(11, 16);
const minute = (value: number) => new Date(Date.UTC(2026, 11, 14, 9, value));
const values = [38, 41, 44, 43, 52, 78, 93, 91, 88, 62, 47, 42, 40];
const heat = values.map((load, index) => ({ time: minute(index * 5), load }));
const peak = select(heat, { value: 'load', select: 'max' });

const definition = defineChart({
  marks: [
    ruleY([85], { stroke: 'var(--chart-orange)', strokeDasharray: '4 3' }),
    decorative(
      text([{ time: minute(0), load: 85 }], {
        x: 'time',
        y: 'load',
        text: () => 'Too hot from 85°',
        anchor: 'start',
        dy: -10,
        fontSize: 12,
        fill: 'var(--muted-foreground)',
      })
    ),
    lineY(heat, { x: 'time', y: 'load' }),
    decorative(dot(peak, { x: 'time', y: 'load', r: 4 })),
    decorative(
      text(peak, {
        x: 'time',
        y: 'load',
        text: () => 'Fan stopped, 93°',
        dy: -14,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleUtc, axis: { ticks: { format: clock } } },
    y: {
      scale: scaleLinear().domain([20, 110]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value}°` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Time', text: ({ xValue }) => clock(xValue) },
      { channel: 'y', label: 'Heat', text: ({ yValue }) => `${yValue}°` },
    ],
  },
});

export function LineChart5() {
  return (
    <Chart
      ariaLabel="Heat of server RK-04 between 09:00 and 10:00"
      definition={definition}
      height={240}
    />
  );
}
