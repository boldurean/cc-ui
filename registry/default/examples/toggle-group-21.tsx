'use client';

import { Fragment, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const suppliers = ['Hartmann', 'Northlink'] as const;

const parts = [
  { number: 'RA-420', name: 'Rack, 42U', supplier: 'Hartmann', price: '€1,250.00' },
  { number: 'PC-204', name: 'Patch cable, 3 m', supplier: 'Northlink', price: '€4.00' },
  { number: 'RK-220', name: 'Rail kit, 2U', supplier: 'Hartmann', price: '€5.00' },
  { number: 'SD-018', name: 'SSD, 960 GB', supplier: 'Northlink', price: '€50.00' },
  { number: 'CN-018', name: 'Cage nuts, 100', supplier: 'Northlink', price: '€9.00' },
  { number: 'FC-210', name: 'Fiber cable, 3 m', supplier: 'Hartmann', price: '€6.00' },
  { number: 'PW-112', name: 'Power cable set', supplier: 'Northlink', price: '€12.50' },
  { number: 'DK-040', name: 'Docking station', supplier: 'Northlink', price: '€95.00' },
];

export function ToggleGroup21() {
  const [picked, setPicked] = useState<string[]>(['Hartmann']);
  const supplier = picked.at(0);
  const shown = parts.filter((part) => supplier === undefined || part.supplier === supplier);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="min-h-12 flex-row flex-wrap items-center gap-x-2 gap-y-1.5 py-1.5 ps-4 pe-2 @max-sm:pe-4">
        <FrameTitle>Parts to order</FrameTitle>
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm tabular-nums">
          {supplier ? `${shown.length} of ${parts.length}` : `${parts.length} parts`}
        </p>
        <ToggleGroup
          aria-label="Supplier"
          className="@max-sm:w-full"
          // A second press gives an empty list, and the parts of both suppliers show.
          onValueChange={setPicked}
          value={picked}
          variant="outline"
        >
          {suppliers.map((name, place) => (
            <Fragment key={name}>
              {place > 0 && <ToggleGroupSeparator />}
              <ToggleGroupItem className="px-2.5 @max-sm:flex-1" value={name}>
                {name}
              </ToggleGroupItem>
            </Fragment>
          ))}
        </ToggleGroup>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {/* The key takes the list back to its top when the filter changes. */}
        <ScrollArea className="h-36.5" key={supplier ?? 'all'} scrollFade>
          <ul>
            {shown.map((part) => (
              <li
                className="flex h-12.25 items-center justify-between gap-4 border-t px-4 first:h-12 first:border-t-0"
                key={part.number}
              >
                <div>
                  <p className="font-medium text-sm leading-5">{part.name}</p>
                  <p className="text-muted-foreground text-xs leading-4">
                    {supplier ? part.number : `${part.number} · ${part.supplier}`}
                  </p>
                </div>
                <p className="text-sm tabular-nums">{part.price}</p>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
