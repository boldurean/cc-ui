'use client';

import { FolderIcon } from 'lucide-react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Folder = { name: string; size: number; inside?: Folder[] };

const disk = 960;

const folders: Folder[] = [
  {
    name: 'backup',
    size: 610,
    inside: [
      {
        name: 'daily',
        size: 480,
        inside: [
          { name: 'mail', size: 310 },
          { name: 'files', size: 170 },
        ],
      },
      { name: 'weekly', size: 130 },
    ],
  },
  { name: 'logs', size: 190 },
  { name: 'system', size: 42 },
];

const Size = ({ name, size }: Pick<Folder, 'name' | 'size'>) => (
  <>
    <Meter aria-label={`Share of ${name}`} className="w-16" max={disk} value={size}>
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator className="rounded-full bg-muted-foreground/72" />
      </MeterTrack>
    </Meter>
    <span className="w-12 text-end">{size} GB</span>
  </>
);

const Item = ({ folder: { name, size, inside } }: { folder: Folder }) => (
  <TreeItem end={<Size name={name} size={size} />} icon={<FolderIcon />} label={name} value={name}>
    {inside?.map((folder) => (
      <Item folder={folder} key={folder.name} />
    ))}
  </TreeItem>
);

export function Tree13() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Disk 1, SR-440</CardTitle>
        <CardAction className="font-semibold text-sm tabular-nums">842 of 960 GB</CardAction>
      </CardHeader>
      <CardPanel className="min-h-80 px-2 pb-2">
        <Tree aria-label="Folders by size" defaultOpen={['backup', 'daily']}>
          {folders.map((folder) => (
            <Item folder={folder} key={folder.name} />
          ))}
        </Tree>
      </CardPanel>
    </Card>
  );
}
