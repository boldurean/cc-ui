import { defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const folders = [
  { path: 'Backups/Servers', size: 38 },
  { path: 'Backups/Laptops', size: 22 },
  { path: 'Backups/Phones', size: 9 },
  { path: 'Video/Training', size: 19 },
  { path: 'Video/Meetings', size: 14 },
  { path: 'Files/Teams', size: 16 },
  { path: 'Files/Archive', size: 11 },
];

const boxesBy = (paint: 'part' | 'group') =>
  defineChart({
    marks: [
      treemap(folders, {
        path: 'path',
        delimiter: '/',
        value: 'size',
        color: ({ id, parentId }) => (paint === 'part' ? id : (parentId ?? '')),
        inset: 1,
        radius: 4,
      }),
    ],
    scales: { x: null, y: null },
    ...still,
  });
const oneColorEach = boxesBy('part');
const oneColorForGroup = boxesBy('group');

export const LooseBoxes = () => (
  <Chart
    ariaLabel="Seven boxes, each in a color of its own"
    className="w-full"
    definition={oneColorEach}
    height={180}
  />
);
export const GroupedBoxes = () => (
  <Chart
    ariaLabel="Seven boxes in the colors of their three groups"
    className="w-full"
    definition={oneColorForGroup}
    height={180}
  />
);
