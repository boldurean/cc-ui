'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { interactiveColorLegend } from '@tanstack/charts/legend';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const kinds = [
  { kind: 'Laptops', color: 'var(--chart-petrol)', counts: [212, 188, 246, 291, 274, 318] },
  { kind: 'Screens', color: 'var(--chart-orange)', counts: [131, 142, 128, 164, 181, 176] },
  { kind: 'Phones', color: 'var(--chart-amber)', counts: [74, 81, 69, 92, 88, 103] },
];
const names = kinds.map(({ kind }) => kind);
const orders = kinds.flatMap(({ kind, counts }) =>
  counts.map((count, index) => ({ kind, count, month: months.at(index) ?? '' }))
);

const chartOf = (shown: readonly string[], onChange: (next: readonly string[]) => void) =>
  defineChart({
    // A line fades in and out. The others stay where they are.
    svgAnimation: { duration: 200, easing: 'ease-out' },
    marks: [lineY(orders, { x: 'month', y: 'count', color: 'kind' })],
    scales: {
      x: { scale: () => scalePoint<string>().domain(months) },
      y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 4 } } },
    },
    color: {
      domain: names,
      range: kinds.map(({ color }) => color),
      legend: interactiveColorLegend({
        placement: 'top',
        visible: controlledSignal(shown, (next) => onChange(next)),
        ariaLabel: 'Lines in the chart',
        emptyLabel: 'All lines are hidden',
      }),
    },
    focus: 'group-x',
    tooltip,
  });

export function InteractiveChart3() {
  const [shown, setShown] = useState<readonly string[]>(['Laptops', 'Phones']);
  const definition = useMemo(() => chartOf(shown, setShown), [shown]);

  return (
    <Chart
      ariaLabel="Orders from July to December, one line for each kind"
      definition={definition}
      height={280}
    />
  );
}
