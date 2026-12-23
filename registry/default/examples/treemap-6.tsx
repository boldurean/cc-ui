'use client';

import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { tooltip } from '@tanstack/charts/tooltip';
import { ArrowLeftIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';

const folders = [
  { path: 'Backups/Servers', size: 38 },
  { path: 'Backups/Laptops', size: 22 },
  { path: 'Backups/Phones', size: 7 },
  { path: 'Video/Training', size: 19 },
  { path: 'Video/Meetings', size: 14 },
  { path: 'Files/Teams', size: 16 },
  { path: 'Files/Archive', size: 11 },
  { path: 'Files/Scans', size: 5 },
  { path: 'Mail/Boxes', size: 9 },
  { path: 'Mail/Archive', size: 6 },
];
const topOf = (path: string) => path.split('/').find((name) => name !== '') ?? '';

const chartOf = (open: string | null) =>
  defineChart({
    svgAnimation: { duration: 400, easing: 'ease-out' },
    marks: [
      treemap(
        folders.filter(({ path }) => open === null || topOf(path) === open),
        {
          path: 'path',
          delimiter: '/',
          value: 'size',
          color: ({ id }) => topOf(id),
          label: 'name',
          labelFill: ({ id }) =>
            topOf(id) === 'Backups' ? 'var(--color-white)' : 'var(--color-neutral-950)',
          labelFontSize: 12,
          labelFontWeight: 500,
          inset: 1,
          radius: 4,
        }
      ),
    ],
    scales: { x: null, y: null },
    // A folder keeps its color, also when the others are gone.
    color: {
      domain: ['Backups', 'Video', 'Files', 'Mail'],
      range: [
        'var(--chart-petrol)',
        'var(--chart-orange)',
        'var(--chart-amber)',
        'var(--chart-teal)',
      ],
      legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
    },
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { field: 'name', label: 'Folder' },
        { id: 'size', label: 'Size', text: ({ datum }) => `${datum.value} TB` },
      ],
    },
  });

export function Treemap6() {
  const [open, setOpen] = useState<string | null>(null);
  const definition = useMemo(() => chartOf(open), [open]);

  return (
    <div className="grid w-full gap-4">
      <div className="flex h-7 items-center gap-3">
        {open === null ? null : (
          <Button onClick={() => setOpen(null)} size="sm" variant="outline">
            <ArrowLeftIcon />
            All folders
          </Button>
        )}
        <p aria-live="polite" className="font-medium text-sm">
          {open ?? 'All folders'}
        </p>
      </div>
      <Chart
        ariaLabel={open === null ? 'What takes up the storage' : `What takes up room in ${open}`}
        definition={definition}
        height={300}
        onSelect={(point) => point && setOpen(topOf(point.datum.id))}
      />
    </div>
  );
}
