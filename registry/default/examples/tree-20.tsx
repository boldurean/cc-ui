'use client';

import { CpuIcon, HardDriveIcon, MemoryStickIcon, PlugIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Part = { id: string; name: string; icon: React.ReactNode; price?: number; inside?: Part[] };

const parts: Part[] = [
  {
    id: 'server',
    name: 'Rack server, 2U',
    icon: <ServerIcon />,
    price: 1400,
    inside: [
      { id: 'cpu', name: '2 processors', icon: <CpuIcon />, price: 980 },
      { id: 'memory', name: 'Memory, 256 GB', icon: <MemoryStickIcon />, price: 720 },
      {
        id: 'disks',
        name: 'Disks',
        icon: <HardDriveIcon />,
        inside: [
          { id: 'ssd', name: '2 SSD, 960 GB', icon: <HardDriveIcon />, price: 310 },
          { id: 'hdd', name: '6 hard disks, 4 TB', icon: <HardDriveIcon />, price: 840 },
        ],
      },
      { id: 'power', name: '2 power supplies', icon: <PlugIcon />, price: 260 },
    ],
  },
];

const priceOf = ({ price = 0, inside = [] }: Part): number =>
  inside.reduce((sum, part) => sum + priceOf(part), price);

const euro = (price: number) => `€${price.toLocaleString('en-US')}`;
const branches = ['server', 'disks'];

const Item = ({ part }: { part: Part }) => (
  <TreeItem end={euro(priceOf(part))} icon={part.icon} label={part.name} value={part.id}>
    {part.inside?.map((one) => (
      <Item key={one.id} part={one} />
    ))}
  </TreeItem>
);

export function Tree20() {
  const [open, setOpen] = useState(branches);
  const isAllOpen = open.length === branches.length;

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="min-h-70 p-2">
        <Tree aria-label="Parts" onOpenChange={setOpen} open={open}>
          {parts.map((part) => (
            <Item key={part.id} part={part} />
          ))}
        </Tree>
      </CardPanel>
      <CardFooter>
        <Button onClick={() => setOpen(isAllOpen ? [] : branches)} variant="ghost">
          {isAllOpen ? 'Close all' : 'Open all'}
        </Button>
        <span className="ms-auto pe-3 font-semibold text-sm tabular-nums">
          {euro(parts.reduce((sum, part) => sum + priceOf(part), 0))}
        </span>
      </CardFooter>
    </Card>
  );
}
