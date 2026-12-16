'use client';

import { ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardAction, CardHeader, CardTitle } from '@/registry/default/ui/card';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const halls = ['Hall 1', 'Hall 2'];
const suppliers = ['Hartmann', 'Northlink'];

const devices = [
  { name: 'Core switch, 48 ports', rack: 'B1', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Core switch, 48 ports', rack: 'C1', hall: 'Hall 2', supplier: 'Northlink' },
  { name: 'Firewall', rack: 'A8', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Firewall', rack: 'D1', hall: 'Hall 2', supplier: 'Northlink' },
  { name: 'GPU server, 4U', rack: 'B4', hall: 'Hall 1', supplier: 'Hartmann' },
  { name: 'Rack server, 1U', rack: 'A4', hall: 'Hall 1', supplier: 'Hartmann' },
  { name: 'Rack server, 1U', rack: 'C2', hall: 'Hall 2', supplier: 'Hartmann' },
  { name: 'Rack server, 1U', rack: 'C3', hall: 'Hall 2', supplier: 'Hartmann' },
  { name: 'Rack server, 2U', rack: 'B2', hall: 'Hall 1', supplier: 'Hartmann' },
  { name: 'Rack server, 2U', rack: 'B5', hall: 'Hall 1', supplier: 'Hartmann' },
  { name: 'Rack server, 2U', rack: 'B7', hall: 'Hall 1', supplier: 'Hartmann' },
  { name: 'Rack server, 2U', rack: 'D4', hall: 'Hall 2', supplier: 'Hartmann' },
  { name: 'Storage, 4U', rack: 'A2', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Storage, 4U', rack: 'A7', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Storage, 4U', rack: 'D6', hall: 'Hall 2', supplier: 'Northlink' },
  { name: 'Switch, 48 ports', rack: 'A1', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Switch, 48 ports', rack: 'B6', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Switch, 48 ports', rack: 'C5', hall: 'Hall 2', supplier: 'Northlink' },
  { name: 'Tape drive, 2U', rack: 'B8', hall: 'Hall 1', supplier: 'Northlink' },
  { name: 'Tape drive, 2U', rack: 'D8', hall: 'Hall 2', supplier: 'Northlink' },
];

// A kind with nothing picked lets every device through.
const passes = (options: string[], picked: string[], value: string) =>
  picked.includes(value) || !options.some((option) => picked.includes(option));

const devicesFor = (picked: string[]) =>
  devices.filter(
    ({ hall, supplier }) => passes(halls, picked, hall) && passes(suppliers, picked, supplier)
  );

const countText = (count: number, picked: string[]) => {
  const only = picked.length === 1 ? picked.at(0) : undefined;
  if (only === undefined) return `${count} devices`;
  return `${count} ${halls.includes(only) ? 'in' : 'from'} ${only}`;
};

type FiltersProps = { picked: string[]; onChange: (picked: string[]) => void };

const Filters = ({ picked, onChange }: FiltersProps) => (
  <ScrollArea className="h-auto" overscrollContain scrollFade>
    <ToggleGroup
      aria-label="Filters"
      className="w-max gap-2 px-5 pt-1 pb-3.5"
      multiple
      onValueChange={onChange}
      value={picked}
    >
      {[...halls, ...suppliers].map((filter) => (
        <ToggleGroupItem
          className="border-input px-3 data-pressed:border-primary data-pressed:bg-primary/8 data-pressed:text-primary dark:data-pressed:bg-primary/16"
          key={filter}
          value={filter}
        >
          {filter}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </ScrollArea>
);

const DeviceRow = ({ name, rack, supplier }: (typeof devices)[number]) => (
  <li className="border-t first:border-t-0">
    <button
      className="flex w-full cursor-pointer items-center gap-3 px-5 py-2.5 text-start outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      type="button"
    >
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-sm leading-5">{name}</span>
        <span className="block text-muted-foreground text-xs leading-4">
          Rack {rack} · {supplier}
        </span>
      </span>
      <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
    </button>
  </li>
);

export function ScrollArea17() {
  const [picked, setPicked] = useState(['Hall 1']);
  const found = devicesFor(picked);

  return (
    <Card className="w-full max-w-82">
      <CardHeader className="pb-3">
        <CardTitle>Devices</CardTitle>
        <CardAction aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {countText(found.length, picked)}
        </CardAction>
      </CardHeader>
      <Filters onChange={setPicked} picked={picked} />
      <div className="h-66 border-t">
        {/* The key starts a new list at its top. */}
        <ScrollArea className="rounded-b-(--card-corner)" key={picked.toSorted().join()} scrollFade>
          <ul aria-label="Devices">
            {found.map((device) => (
              <DeviceRow key={`${device.name} ${device.rack}`} {...device} />
            ))}
          </ul>
        </ScrollArea>
      </div>
    </Card>
  );
}
