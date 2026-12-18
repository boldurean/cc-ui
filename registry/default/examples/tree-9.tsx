'use client';

import { Building2Icon, DoorOpenIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { SelectButton } from '@/registry/default/ui/select';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const rooms = [
  {
    id: 'd1',
    site: 'Dublin',
    name: 'Room 1',
    racks: [
      { name: 'A4', free: 12 },
      { name: 'A5', free: 30 },
    ],
  },
  {
    id: 'd2',
    site: 'Dublin',
    name: 'Room 2',
    racks: [
      { name: 'B1', free: 0 },
      { name: 'B2', free: 8 },
    ],
  },
  { id: 'l1', site: 'Leeds', name: 'Room 1', racks: [{ name: 'C1', free: 21 }] },
];

const sites = ['Dublin', 'Leeds'];
const racks = rooms.flatMap((room) => room.racks.map((rack) => ({ ...rack, room })));
const isRack = (value: string) => racks.some(({ name }) => name === value);

export function Tree9() {
  const [isOpen, setIsOpen] = useState(false);
  const [rack, setRack] = useState('A4');
  const place = racks.find(({ name }) => name === rack);

  const pick = (next: string) => {
    setRack(next);
    setIsOpen(false);
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>New server</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="srv-dub-a4-03" />
        </Field>
        <Field>
          <FieldLabel id="tree-9-place">Place</FieldLabel>
          <Popover onOpenChange={setIsOpen} open={isOpen}>
            <PopoverTrigger render={<SelectButton aria-labelledby="tree-9-place tree-9-value" />}>
              <span id="tree-9-value">
                {place?.room.site}, {place?.room.name}, rack {rack}
              </span>
            </PopoverTrigger>
            <PopoverPopup className="w-(--anchor-width) p-0 *:p-1.5">
              <Tree
                aria-label="Place"
                canPick={isRack}
                defaultOpen={['Dublin', 'd1']}
                onValueChange={pick}
                value={rack}
              >
                {sites.map((site) => (
                  <TreeItem icon={<Building2Icon />} key={site} label={site} value={site}>
                    {rooms
                      .filter((room) => room.site === site)
                      .map((room) => (
                        <TreeItem
                          icon={<DoorOpenIcon />}
                          key={room.id}
                          label={room.name}
                          value={room.id}
                        >
                          {room.racks.map(({ name, free }) => (
                            <TreeItem
                              disabled={free === 0}
                              end={free === 0 ? 'Full' : `${free} free`}
                              icon={<ServerIcon />}
                              key={name}
                              label={`Rack ${name}`}
                              value={name}
                            />
                          ))}
                        </TreeItem>
                      ))}
                  </TreeItem>
                ))}
              </Tree>
            </PopoverPopup>
          </Popover>
        </Field>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button>Add server</Button>
      </CardFooter>
    </Card>
  );
}
