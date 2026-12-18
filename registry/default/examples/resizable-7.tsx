'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const units = [
  { name: 'Switch 1', kind: 'Switch, 48 ports', unit: '20', height: 'h-8', power: '90 W' },
  { name: 'Switch 2', kind: 'Switch, 48 ports', unit: '19', height: 'h-8', power: '85 W' },
  { name: 'Server 1', kind: 'Server, 1U', unit: '18', height: 'h-8', power: '310 W' },
  { name: 'Server 2', kind: 'Server, 2U', unit: '16 and 17', height: 'h-14', power: '540 W' },
  { name: 'Storage 1', kind: 'Storage, 3U', unit: '13 to 15', height: 'h-20', power: '620 W' },
];

export function Resizable7() {
  const rack = useResizablePanel({ defaultSize: 260, maxSize: 360, minSize: 180 });
  const [openName, setOpenName] = useState('Server 2');
  const open = units.find(({ name }) => name === openName);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-86">
      <ResizablePanel className="p-4" panel={rack}>
        <h3 className="mb-3 font-semibold text-sm">Rack A4</h3>
        <div className="flex flex-col gap-1 rounded-lg bg-muted p-1.5">
          {units.map(({ name, unit, height }) => (
            <button
              aria-pressed={name === openName}
              className={`${height} flex items-center justify-between gap-3 rounded-md border bg-background px-3 text-sm outline-none hover:border-foreground/24 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-foreground/64 aria-pressed:font-medium`}
              key={name}
              onClick={() => setOpenName(name)}
              type="button"
            >
              <span className="truncate">{name}</span>
              <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{unit}</span>
            </button>
          ))}
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the rack" panel={rack} />
      <ResizablePanel className="px-5 py-4" minSize={250}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{open?.name}</h3>
          <Badge variant="success">Running</Badge>
        </div>
        <DescriptionList className="mt-1">
          <DescriptionItem>
            <DescriptionLabel>Kind</DescriptionLabel>
            <DescriptionValue>{open?.kind}</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Units</DescriptionLabel>
            <DescriptionValue>{open?.unit}</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Power</DescriptionLabel>
            <DescriptionValue>{open?.power}</DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
