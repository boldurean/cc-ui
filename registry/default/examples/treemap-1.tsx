import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { tooltip } from '@tanstack/charts/tooltip';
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

const definition = defineChart({
  marks: [
    treemap(folders, {
      path: 'path',
      delimiter: '/',
      value: 'size',
      color: ({ parentId }) => parentId?.replace('/', '') ?? '',
      label: 'name',
      labelFill: ({ parentId }) =>
        parentId?.endsWith('Backups') ? 'var(--color-white)' : 'var(--color-neutral-950)',
      labelFontSize: 12,
      labelFontWeight: 500,
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'name', label: 'Folder' },
      { id: 'size', label: 'Size', text: ({ datum }) => `${datum.value} TB` },
    ],
  },
});

export function Treemap1() {
  return <Chart ariaLabel="What takes up the storage" definition={definition} height={300} />;
}
