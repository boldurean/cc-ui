'use client';

import { defineChart } from '@tanstack/charts';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const topics = ['Speed', 'Battery', 'Screen', 'Weight', 'Price', 'Repair'];
const ours = 'Our laptop today';
const models = {
  [ours]: [5, 4, 6, 5, 7, 7],
  'Model A, 14 inch': [8, 6, 9, 5, 4, 7],
  'Model B, 13 inch': [6, 9, 7, 9, 6, 5],
  'Model C, 16 inch': [9, 5, 9, 2, 3, 8],
};
const others = Object.keys(models).filter((model) => model !== ours);
const scoresOf = (model: string) => models[model as keyof typeof models];

const next = 'Next laptop';
const pointsOf = (laptop: string, model: string) =>
  scoresOf(model).map((score, index) => ({ laptop, score, topic: topics.at(index) ?? '' }));

const chartOf = (picked: string) => {
  const points = [...pointsOf(ours, ours), ...pointsOf(next, picked)];

  return defineChart({
    // Every model is the next laptop here, so one shape turns into the other.
    svgAnimation: { duration: 400, easing: 'ease-out' },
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
            color: 'laptop',
            curve: curveLinearClosed,
            fillOpacity: 0.12,
            stroke: ({ laptop }) => (laptop === ours ? 'var(--chart-gray)' : 'var(--chart-petrol)'),
            strokeWidth: 2,
          }),
        ],
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: [ours, next], range: ['var(--chart-gray)', 'var(--chart-petrol)'] },
    focus: focusGroupAngle,
    tooltip,
  });
};

const Difference = ({ topic, by }: { topic: string; by: number }) => (
  <li className="flex justify-between gap-4 border-b py-1.5 last:border-0">
    <span className="text-muted-foreground">{topic}</span>
    <span className={by > 0 ? 'font-medium text-success-foreground' : 'font-medium'}>
      {by > 0 ? `+${by}` : `${by}`.replace('-', '−')}
    </span>
  </li>
);

export function RadarChart3() {
  const [picked, setPicked] = useState('Model B, 13 inch');
  const definition = useMemo(() => chartOf(picked), [picked]);
  const differences = topics.map((topic, index) => ({
    topic,
    by: (scoresOf(picked).at(index) ?? 0) - (scoresOf(ours).at(index) ?? 0),
  }));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>{next}</FrameTitle>
        <Select onValueChange={(model) => setPicked(model ?? picked)} value={picked}>
          <SelectTrigger aria-label="Model to compare" className="w-44" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {others.map((model) => (
              <SelectItem key={model} value={model}>
                {model}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_12rem] items-center gap-5 p-4">
        <Chart
          ariaLabel={`${picked} and our laptop today in six topics`}
          definition={definition}
          height={280}
          initialWidth={418}
        />
        <div aria-live="polite" className="text-sm">
          <p className="mb-1.5 font-medium">Against the one we have</p>
          <ul className="tabular-nums">
            {differences.map((row) => (
              <Difference key={row.topic} {...row} />
            ))}
          </ul>
        </div>
      </FramePanel>
    </Frame>
  );
}
