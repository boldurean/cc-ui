'use client';

import { defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const folders = [
  { path: 'Old backups', size: 21, note: 'Older than a year. Nobody opened them since March.' },
  { path: 'Server backups', size: 17, note: 'The last 30 days. They are needed.' },
  { path: 'Training videos', size: 13, note: 'Half of them show software we no longer use.' },
  { path: 'Team files', size: 11, note: 'In use every day.' },
  { path: 'Mail archive', size: 7, note: 'The law says to keep it for six years.' },
  { path: 'Scans', size: 4, note: 'In use every day.' },
  { path: 'Logs', size: 3, note: 'They go away on their own after 90 days.' },
];
const total = folders.reduce((sum, { size }) => sum + size, 0);

const chartOf = (picked: string) =>
  defineChart({
    marks: [
      treemap(folders, {
        path: 'path',
        delimiter: '/',
        value: 'size',
        color: ({ name }) => (name === picked ? 'Picked' : 'Other'),
        label: 'name',
        labelFill: ({ name }) => (name === picked ? 'var(--color-white)' : 'var(--foreground)'),
        labelFontSize: 12,
        labelFontWeight: 500,
        inset: 1,
        radius: 4,
        states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: ['Other', 'Picked'], range: ['var(--chart-soft)', 'var(--chart-petrol)'] },
    margin: 0,
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { id: 'folder', label: 'Folder', text: ({ datum }) => datum.name },
        { id: 'size', label: 'Size', text: ({ datum }) => `${datum.value} TB` },
      ],
    },
  });

const Details = ({ path, size, note }: (typeof folders)[number]) => (
  <div className="flex h-full flex-col gap-3 text-sm">
    <p>
      <span className="font-medium">{path}</span>
      <span className="block text-muted-foreground tabular-nums">
        {size} TB, {Math.round((size / total) * 100)}% of all
      </span>
    </p>
    <p className="text-muted-foreground">{note}</p>
    <Button className="mt-auto self-start" size="sm" variant="outline">
      Open folder
    </Button>
  </div>
);

export function Treemap4() {
  const [picked, setPicked] = useState('Old backups');
  const definition = useMemo(() => chartOf(picked), [picked]);
  const details = folders.find(({ path }) => path === picked);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>What fills the storage</FrameTitle>
        <FrameDescription>{total} of 80 TB. Press a folder to see more about it</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel="Seven folders by size. Old backups are the biggest, with 21 TB"
          definition={definition}
          height={240}
          initialWidth={434}
          onSelect={(point) => point && setPicked(point.datum.name)}
        />
        <div aria-live="polite">{details ? <Details {...details} /> : null}</div>
      </FramePanel>
    </Frame>
  );
}
