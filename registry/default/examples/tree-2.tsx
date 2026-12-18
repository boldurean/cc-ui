'use client';

import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { checkedOf, toggleChecked, Tree, TreeItem } from '@/registry/default/ui/tree';

const rooms = [
  { id: 'room-1', name: 'Room 1', racks: ['Rack A4', 'Rack A5', 'Rack A6'] },
  { id: 'room-2', name: 'Room 2', racks: ['Rack B1', 'Rack B2'] },
];

const everyRack = rooms.flatMap(({ racks }) => racks);

export function Tree2() {
  const [checked, setChecked] = useState(['Rack A4', 'Rack A5', 'Rack B1', 'Rack B2']);
  const boxFor = (ends: string[]) => ({
    checked: checkedOf(ends, checked),
    onCheckedChange: () => setChecked(toggleChecked(ends, checked)),
  });

  return (
    <Card className="w-full max-w-xs">
      <CardPanel className="min-h-72 p-2">
        <Tree
          aria-label="Racks people may open"
          defaultOpen={['dublin', ...rooms.map(({ id }) => id)]}
        >
          <TreeItem label="Dublin" value="dublin" {...boxFor(everyRack)}>
            {rooms.map(({ id, name, racks }) => (
              <TreeItem end={racks.length} key={id} label={name} value={id} {...boxFor(racks)}>
                {racks.map((rack) => (
                  <TreeItem key={rack} label={rack} value={rack} {...boxFor([rack])} />
                ))}
              </TreeItem>
            ))}
          </TreeItem>
        </Tree>
      </CardPanel>
    </Card>
  );
}
