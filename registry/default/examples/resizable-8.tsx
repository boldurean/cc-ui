'use client';

import { PanelRightIcon } from 'lucide-react';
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

const parts = [
  {
    title: '1. What we look after',
    text: '24 servers and 6 switches in Dublin. The list on page 4 names every one of them.',
  },
  {
    title: '2. When something breaks',
    text: 'We answer within 30 minutes, day and night. A new part is in the rack within 4 hours.',
  },
  {
    title: '3. What it costs',
    text: 'The price stays the same for one year. New parts are part of it, also on weekends.',
  },
  {
    title: '4. How it ends',
    text: 'The contract goes on for another year, unless one of us says no three months before.',
  },
];

const facts = [
  { label: 'Number', value: 'C-2207' },
  { label: 'Price', value: '€3,400 a month' },
  { label: 'Ends on', value: '31 March 2027' },
  { label: 'Last day to say no', value: '31 December 2026' },
];

export function Resizable8() {
  const details = useResizablePanel({
    collapsedSize: 0,
    defaultSize: 240,
    maxSize: 340,
    minSize: 200,
  });

  return (
    <ResizablePanelGroup className="@lg/resizable:h-80">
      <ResizablePanel minSize={260}>
        <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b ps-5 pe-2">
          <h3 className="truncate font-semibold text-sm">Care for 24 servers</h3>
          <Button
            aria-controls={details.id}
            aria-expanded={!details.isCollapsed}
            onClick={details.toggle}
            size="sm"
            variant="ghost"
          >
            <PanelRightIcon />
            Details
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <article className="flex max-w-prose flex-col gap-5 p-5">
            {parts.map(({ title, text }) => (
              <section key={title}>
                <h4 className="font-semibold text-sm">{title}</h4>
                <p className="mt-1 text-sm leading-6">{text}</p>
              </section>
            ))}
          </article>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the details" panel={details} />
      <ResizablePanel className="p-5" panel={details}>
        <DescriptionList layout="stacked">
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{value}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
