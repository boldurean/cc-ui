'use client';

import { ChevronDownIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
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
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const facts = [
  { label: 'Place', value: 'Rack A4, unit 12' },
  { label: 'Address', value: '10.4.12.2' },
  { label: 'Memory', value: '256 GB' },
];

const events = [
  { time: '07:52', text: 'Disk 4 failed' },
  { time: '07:52', text: 'The other nine disks carry on' },
  { time: '08:10', text: 'Tim Collins ordered a new disk' },
  { time: '08:31', text: 'The disk is in stock in Dublin' },
  { time: '09:05', text: 'Anton Klymko takes it to rack A4' },
];

export function Resizable2() {
  const history = useResizablePanel({
    collapsedSize: 42,
    defaultSize: 140,
    maxSize: 220,
    minSize: 96,
  });

  return (
    <ResizablePanelGroup className="h-88" orientation="vertical">
      <ResizablePanel className="px-5 py-4" minSize={110}>
        <h3 className="font-semibold">Server 2</h3>
        <DescriptionList className="mt-1">
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{value}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </ResizablePanel>
      <ResizableHandle aria-label="Height of the history" panel={history} />
      <ResizablePanel panel={history}>
        <div className="flex h-10 shrink-0 items-center justify-between ps-5 pe-1.5">
          <h3 className="font-semibold text-sm">History</h3>
          <Button
            aria-controls={history.id}
            aria-expanded={!history.isCollapsed}
            aria-label={history.isCollapsed ? 'Open the history' : 'Fold the history'}
            onClick={history.toggle}
            size="icon-sm"
            variant="ghost"
          >
            <ChevronDownIcon className="transition-transform duration-200 group-data-collapsed/resizable-panel:rotate-180 motion-reduce:transition-none" />
          </Button>
        </div>
        <ScrollArea className="flex-1 group-data-collapsed/resizable-panel:invisible">
          <ol className="flex flex-col gap-1.5 px-5 pb-4 text-sm">
            {events.map(({ time, text }) => (
              <li className="flex gap-3" key={text}>
                <span className="w-10 shrink-0 text-muted-foreground tabular-nums">{time}</span>
                {text}
              </li>
            ))}
          </ol>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
