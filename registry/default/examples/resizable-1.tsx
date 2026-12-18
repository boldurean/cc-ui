'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const tickets = [
  {
    id: 'T-4821',
    from: 'Anton Klymko',
    initials: 'AK',
    title: 'The laptop does not start',
    text: 'Since this morning the screen stays black. The light next to the power button is on, and the fan runs for a few seconds.',
  },
  {
    id: 'T-4819',
    from: 'Fergal Coffey',
    initials: 'FC',
    title: 'No picture on the second screen',
    text: 'The left screen works. The right one says No signal since I moved to desk 14.',
  },
  {
    id: 'T-4816',
    from: 'Tim Collins',
    initials: 'TC',
    title: 'VPN asks for a code twice',
    text: 'It asks, takes the code, and asks again after a minute. Both codes are right.',
  },
  {
    id: 'T-4812',
    from: 'Michael Lever',
    initials: 'ML',
    title: 'New badge for the server room',
    text: 'I start in the Leeds server room on Monday, and my badge only opens the front door.',
  },
];

type Ticket = (typeof tickets)[number];
type RowProps = { ticket: Ticket; isOpen: boolean; onOpen: () => void };

const Row = ({ ticket: { from, initials, title }, isOpen, onOpen }: RowProps) => (
  <button
    aria-current={isOpen ? 'true' : undefined}
    aria-label={`${title}, ${from}`}
    className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-start text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring aria-[current=true]:bg-accent"
    onClick={onOpen}
    type="button"
  >
    <Avatar className="size-7">
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
    <span className="min-w-0 flex-1 group-data-collapsed/resizable-panel:hidden">
      <span className="block truncate font-medium">{title}</span>
      <span className="block truncate text-muted-foreground text-xs">{from}</span>
    </span>
  </button>
);

export function Resizable1() {
  const list = useResizablePanel({
    collapsedSize: 54,
    defaultSize: 232,
    maxSize: 320,
    minSize: 168,
  });
  const [openId, setOpenId] = useState('T-4821');
  const open = tickets.find(({ id }) => id === openId);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-72">
      <ResizablePanel className="gap-0.5 p-1.5" panel={list}>
        {tickets.map((ticket) => (
          <Row
            isOpen={ticket.id === openId}
            key={ticket.id}
            onOpen={() => setOpenId(ticket.id)}
            ticket={ticket}
          />
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the ticket list" panel={list} />
      <ResizablePanel className="gap-3 p-5" minSize={240}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold">{open?.title}</h3>
          <Badge variant="outline">{open?.id}</Badge>
        </div>
        <p className="text-muted-foreground text-sm">{open?.text}</p>
        <p className="mt-auto text-sm">{open?.from}</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
