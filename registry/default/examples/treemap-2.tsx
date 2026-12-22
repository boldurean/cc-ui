import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { sunburst } from '@tanstack/charts/hierarchy/sunburst';
import { polar } from '@tanstack/charts/polar';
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
    polar({
      scales: { angle: null, radius: null },
      marks: [
        sunburst(folders, {
          path: 'path',
          delimiter: '/',
          value: 'size',
          innerRadius: ({ radius }) => radius * 0.3,
          ringPadding: 2,
          color: ({ branchId }) => branchId?.replace('/', '') ?? '',
          fillOpacity: 0.9,
          stroke: 'var(--background)',
          strokeWidth: 1.5,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    legend: colorLegend({
      items: colorLegendItems({ justify: 'center', gap: 16 }),
      placement: 'bottom',
    }),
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

export function Treemap2() {
  return (
    <Chart
      ariaLabel="What takes up the storage. The inner ring holds the main folders"
      definition={definition}
      height={320}
    />
  );
}
