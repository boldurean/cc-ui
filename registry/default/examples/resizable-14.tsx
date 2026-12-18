'use client';

import { useState } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const racks = [
  { name: 'A1', used: 38 },
  { name: 'A2', used: 42 },
  { name: 'A3', used: 12 },
  { name: 'A4', used: 30 },
  { name: 'B1', used: 41 },
  { name: 'B2', used: 22 },
  { name: 'B3', used: 35 },
  { name: 'B4', used: 8 },
];

const units = 42;
const rows = ['A', 'B'];

type RackProps = { name: string; used: number; isOpen: boolean; onOpen: () => void };

// Seen from above. The gray grows with the servers in it.
const OnPlan = ({ name, used, isOpen, onOpen }: RackProps) => (
  <button
    aria-label={`Rack ${name}, ${units - used} units free`}
    aria-pressed={isOpen}
    className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-md border bg-background font-medium text-sm outline-none hover:border-foreground/24 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-foreground"
    onClick={onOpen}
    type="button"
  >
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 bg-foreground/8"
      style={{ height: `${(used / units) * 100}%` }}
    />
    <span className="relative">{name}</span>
  </button>
);

const InList = ({ name, used, isOpen, onOpen }: RackProps) => (
  <button
    aria-label={`Rack ${name}, ${units - used} units free`}
    aria-pressed={isOpen}
    className="flex h-8 shrink-0 items-center justify-between gap-3 rounded-lg px-3 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-pressed:bg-accent aria-pressed:font-medium"
    onClick={onOpen}
    type="button"
  >
    <span className="truncate">Rack {name}</span>
    <span className="shrink-0 text-muted-foreground tabular-nums">{units - used} free</span>
  </button>
);

export function Resizable14() {
  const list = useResizablePanel({ defaultSize: 220, maxSize: 320, minSize: 160 });
  const [openName, setOpenName] = useState('A3');
  const shared = (rack: (typeof racks)[number]) => ({
    ...rack,
    isOpen: rack.name === openName,
    onOpen: () => setOpenName(rack.name),
  });

  return (
    <ResizablePanelGroup className="@lg/resizable:h-76">
      <ResizablePanel panel={list}>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-0.5 p-1.5">
            {racks.map((rack) => (
              <InList key={rack.name} {...shared(rack)} />
            ))}
          </div>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the rack list" panel={list} />
      <ResizablePanel className="p-5" minSize={250}>
        <h3 className="font-semibold text-sm">Room 2, Dublin</h3>
        <div className="mt-4 flex min-h-48 flex-1 flex-col justify-between gap-10 rounded-lg bg-muted p-4">
          {rows.map((row) => (
            <div className="flex min-h-16 flex-1 gap-2" key={row}>
              {racks
                .filter(({ name }) => name.startsWith(row))
                .map((rack) => (
                  <OnPlan key={rack.name} {...shared(rack)} />
                ))}
            </div>
          ))}
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
