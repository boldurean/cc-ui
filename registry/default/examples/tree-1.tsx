'use client';

import { Building2Icon, DoorOpenIcon, HardDriveIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Place = { id: string; name: string; kind: keyof typeof icons; inside?: Place[] };

const icons = {
  rack: ServerIcon,
  room: DoorOpenIcon,
  server: HardDriveIcon,
  site: Building2Icon,
};

const places: Place[] = [
  {
    id: 'dublin',
    name: 'Dublin',
    kind: 'site',
    inside: [
      {
        id: 'dublin-1',
        name: 'Room 1',
        kind: 'room',
        inside: [
          {
            id: 'a4',
            name: 'Rack A4',
            kind: 'rack',
            inside: [
              { id: 'switch-1', name: 'Switch 1', kind: 'server' },
              { id: 'server-2', name: 'Server 2', kind: 'server' },
              { id: 'storage-1', name: 'Storage 1', kind: 'server' },
            ],
          },
          {
            id: 'a5',
            name: 'Rack A5',
            kind: 'rack',
            inside: [{ id: 'server-3', name: 'Server 3', kind: 'server' }],
          },
        ],
      },
      {
        id: 'dublin-2',
        name: 'Room 2',
        kind: 'room',
        inside: [{ id: 'b1', name: 'Rack B1', kind: 'rack' }],
      },
    ],
  },
  {
    id: 'leeds',
    name: 'Leeds',
    kind: 'site',
    inside: [{ id: 'leeds-1', name: 'Room 1', kind: 'room' }],
  },
  {
    id: 'cork',
    name: 'Cork',
    kind: 'site',
    inside: [{ id: 'cork-1', name: 'Room 1', kind: 'room' }],
  },
];

// The way from the top down to a place, such as Dublin, Room 1, Rack A4.
const pathTo = (id: string, from: Place[]): string[] =>
  from.flatMap((place) => {
    if (place.id === id) return [place.name];
    const rest = pathTo(id, place.inside ?? []);
    return rest.length > 0 ? [place.name, ...rest] : [];
  });

const Item = ({ place: { id, name, kind, inside } }: { place: Place }) => {
  const Icon = icons[kind];
  return (
    <TreeItem icon={<Icon />} label={name} value={id}>
      {inside?.map((place) => (
        <Item key={place.id} place={place} />
      ))}
    </TreeItem>
  );
};

export function Tree1() {
  const [value, setValue] = useState('server-2');

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="min-h-86 p-2">
        <Tree
          aria-label="Places"
          defaultOpen={['dublin', 'dublin-1', 'a4']}
          onValueChange={setValue}
          value={value}
        >
          {places.map((place) => (
            <Item key={place.id} place={place} />
          ))}
        </Tree>
      </CardPanel>
      <CardFooter className="ps-5 text-muted-foreground text-sm">
        <span className="truncate py-1">{pathTo(value, places).join(', ')}</span>
      </CardFooter>
    </Card>
  );
}
