'use client';

import { Building2Icon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem, TreeNote } from '@/registry/default/ui/tree';

const sites = [
  { id: 'dublin', name: 'Dublin', racks: ['Rack A4', 'Rack A5', 'Rack B1'] },
  { id: 'leeds', name: 'Leeds', racks: ['Rack A1', 'Rack A2'] },
  { id: 'cork', name: 'Cork', racks: [] },
];

// Stands for your own request. It answers after a second.
const loadRacks = (id: string) =>
  new Promise<string[]>((resolve) => {
    setTimeout(() => resolve(sites.find((site) => site.id === id)?.racks ?? []), 1000);
  });

type RacksProps = { site: string; racks?: string[] };

const Racks = ({ site, racks }: RacksProps) => {
  if (racks === undefined) return <TreeNote loading>Loading racks</TreeNote>;
  if (racks.length === 0) return <TreeNote>No racks yet</TreeNote>;
  return racks.map((rack) => (
    <TreeItem icon={<ServerIcon />} key={rack} label={rack} value={`${site} ${rack}`} />
  ));
};

export function Tree3() {
  const [open, setOpen] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<Partial<Record<string, string[]>>>({});

  const change = (next: string[]) => {
    setOpen(next);
    next
      .filter((id) => !open.includes(id) && loaded[id] === undefined)
      .forEach(async (id) => {
        const racks = await loadRacks(id);
        setLoaded((before) => ({ ...before, [id]: racks }));
      });
  };

  return (
    <Card className="w-full max-w-xs">
      <CardPanel className="min-h-72 p-2">
        <Tree aria-label="Sites" onOpenChange={change} open={open}>
          {sites.map(({ id, name }) => (
            <TreeItem icon={<Building2Icon />} key={id} label={name} value={id}>
              <Racks racks={loaded[id]} site={id} />
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
    </Card>
  );
}
